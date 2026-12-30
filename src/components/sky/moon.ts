import type { SkyState } from './path';
import type { AnyCanvas } from './stars';

const VERTEX = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D disc;       // tiles: albedo, slope to the east / horizon to the east, to the west
uniform vec2 size, center;    // px, y up
uniform float radius, phase, eclipse, umbra, opacity, time;
uniform float sun;            // how far the solar disc looks out behind the moon, sign = side
uniform vec3 tint, top, middle, bottom;
out vec4 color;

const float PI = 3.14159265;
const float ROLL = .21;       // the moon seldom stands upright in the sky

float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
float noise(float x) {
  float i = floor(x), f = x - i;
  return mix(hash(i), hash(i + 1.), f * f * (3. - 2. * f));
}
// The same around the limb: n cells per turn, without a seam.
float ring(float t, float n) {
  float x = (t / (2. * PI) + .5) * n, i = floor(x), f = x - i;
  return mix(hash(mod(i, n) + n), hash(mod(i + 1., n) + n), f * f * (3. - 2. * f));
}
vec3 linear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 display(vec3 c) { return pow(c, vec3(1. / 2.2)); }

// No automatic derivatives in this shader: with them, Direct3D needs seconds to compile it.
float tile(vec2 q, vec2 which) {
  float lod = log2(float(textureSize(disc, 0).x) * .245 / radius) - .4;
  return textureLod(disc, (vec2(.5 + q.x * .49, .5 - q.y * .49) + which) * .5, lod).r;
}
float horizon(float v) {
  float h = (v * v * .62 - .12) * .85;
  return h / (1. + 1.8 * max(h, 0.));   // the relief is exaggerated: without this, craters look like holes at noon
}

vec3 surface(vec2 p, vec3 sky) {
  vec2 q = p / max(1., length(p) * 1.001);
  vec3 n = vec3(q, sqrt(max(0., 1. - dot(q, q))));
  vec3 east = normalize(vec3(n.z + 1e-4, 0., -n.x));
  float a = phase * 2. * PI;
  vec3 l = vec3(sin(a), 0., -cos(a));

  float albedo = pow(tile(q, vec2(0)), 2.) * 1.9;
  float s = clamp(tile(q, vec2(1, 0)) * 2. - 1., -.96, .96);
  float slope = .85 * .45 * .5 * log((1. + s) / (1. - s));
  float high = dot(n, l), side = dot(east, l);
  // A young crescent only gets grazing light. Scaled to it, the crescent stays a clean bright line.
  float grazing = cos(a) > 0. ? max(abs(l.x), .12) : 1.;
  float edge = grazing * horizon(tile(q, vec2(side > 0. ? 0. : 1., 1)));
  float lit = smoothstep(-.025 * grazing, .05 * grazing, high - edge);
  lit = max(lit, smoothstep(.93, 1., l.z));   // at full moon every shadow hides behind its mountain
  float toSun = max(0., (high - slope * side * grazing) / sqrt(1. + slope * slope)) * lit;
  // Lommel-Seeliger: the full moon is flat to the limb, not shaded like a ball.
  float reflected = 2. * toSun / (toSun + n.z + .06);
  reflected *= mix(.42, 1., smoothstep(-.05, .55, high / grazing));
  vec3 light = tint * albedo * reflected * 1.38 * (1. - .75 * eclipse);

  // Light of the full earth on the night side.
  float night = .5 + .5 * cos(a);
  light += vec3(.30, .28, .85) * albedo * .068 * night * (.75 + .5 * (1. - n.z)) * (1. - eclipse * .85);

  // Shadow of the earth, 2.7 times as large as the moon. It moves in from the left.
  vec2 e = p - mix(vec2(-4.4, 1.6), vec2(-1.28, .52), umbra);
  float depth = 2.7 - length(e);
  float inside = smoothstep(-.10, .16, depth);
  vec3 copper = mix(vec3(.66, .50, .52), vec3(.80, .22, .075), smoothstep(-.05, .42, depth));
  copper = mix(copper, vec3(.20, .020, .012), smoothstep(.25, 1.75, depth));
  float penumbra = mix(1., .35, smoothstep(-1.5, 0., depth));
  light = mix(light, mix(light * penumbra, copper * (albedo * 1.25 + .02), inside), smoothstep(0., .15, umbra));

  light *= opacity;
  // Film: bright parts lose their colour before they clip.
  light = mix(light, vec3(dot(light, vec3(.3, .5, .2))), smoothstep(.2, 1.5, dot(light, vec3(.333))) * .6);
  light = light * (1. + light * .16) / (1. + light * .5);
  return display(linear(sky * (1. - .62 * eclipse)) + light);
}

/** Field lines of a solar magnetic field as contours of one function; open and radial outside R. */
float field(float r, float t, float seed, out float open, out float steep) {
  const float R = 1.75;
  float q = min(r, R), up = R / q, down = q / R, pu = 1., pd = 1., R1 = 1., R2 = 1., sum = 0.;
  vec2 grad = vec2(0.);
  open = 0.;
  for (int i = 1; i <= 7; i++) {
    float n = float(i);
    pu *= up; pd *= down; R1 *= R; R2 /= R;
    float k = 1. / (R1 + R2);
    float amp = (hash(seed + n) * .9 + .25) / n, at = n * t + hash(seed * 3. + n * 7.) * 2. * PI;
    sum += amp * (pu + pd) * k * sin(at);
    grad += amp * k * n * vec2((pd - pu) * sin(at) * step(r, R), (pu + pd) * cos(at));
    open += amp * 2. * k * n * cos(at);
  }
  steep = length(grad) / r;
  return sum;
}

vec3 corona(vec2 p, float r) {
  float t = atan(p.y, p.x), light = 0.;
  for (int i = 0; i < 4; i++) {
    float seed = 11. + float(i) * 5.7, open, steep;
    float line = field(r, t, seed, open, steep);
    float w = steep * 1.3 / radius, threads = 0., f = 9., a = .42;
    for (int o = 0; o < 6; o++) {
      threads += a * (noise(line * f + seed * 9. + time * .03 * float(o + 1)) - .5) * (1. - smoothstep(.35, .9, w * f));
      f *= 2.1; a *= .8;
    }
    // Streamers stand where the field changes its direction.
    float streamer = exp(-open * open * 34.);
    float swell = .7 + .6 * ring(t, 7. + float(i) * 4.);
    light += max(.1, 1. + threads * 1.15) * swell * (.62 * pow(r, -7.) + mix(.30, .95, streamer) * pow(r, -mix(3.3, 1.7, streamer)));
  }
  light = light / 4. * smoothstep(3.35, 1.4, r);
  return mix(vec3(1., .74, .89), vec3(1., .95, .96), smoothstep(.08, .6, light)) * light;
}

void main() {
  vec2 p = (gl_FragCoord.xy - center) / radius;
  float cr = cos(ROLL), sr = sin(ROLL);
  p = mat2(cr, sr, -sr, cr) * p;
  float r = length(p), px = 1. / radius;
  float cover = clamp((1. - r) * radius + .5, 0., 1.);

  float h = 1. - gl_FragCoord.y / size.y;
  vec3 sky = h < .5 ? mix(top, middle, h * 2.) : mix(middle, bottom, h * 2. - 1.);

  vec3 c = vec3(0.);
  if (eclipse > .002 && r > 1. - 2. * px) {
    float grow = max(1., 1. + (r - 1.) / mix(.35, 1., eclipse));
    c = corona(p, grow) * eclipse;
    // Chromosphere: a thin rim with a few prominences.
    float t = atan(p.y, p.x);
    float flame = smoothstep(.80, 1., ring(t, 29.)) * (.35 + .65 * ring(t, 340.)) * (.5 + .5 * ring(t, 130.));
    float rim = exp(-(r - 1.) / (.0035 + .016 * flame)) * (.25 + .5 * ring(t, 17.) + flame);
    c = mix(c, vec3(1., .36, .47), min(1., rim * 1.1) * eclipse);
  }

  float away = abs(sun);
  if (away > .001) {
    // The sun itself, seen between the mountains of the limb.
    vec2 side = vec2(sign(sun), 0.) * mat2(.94, -.34, .34, .94);
    float width = away * away * .042, d = length(p - side * (width + .012));
    float ang = atan(p.y, p.x);
    float mountains = (ring(ang, 380.) + ring(ang, 140.) - .9) * .009;
    float disc = smoothstep(px, -px, d - .988) * smoothstep(-px, px, r - 1. - mountains);
    vec2 b = p - side;
    float q = length(b), rays = .75 + .5 * ring(atan(b.y, b.x), 34.) * ring(atan(b.y, b.x), 13.);
    float glow = away * (.0055 / (q * q + .0022) + rays * .060 / (q + .09)) * smoothstep(2.6, .4, q);
    vec3 flare = vec3(1., .95, .92) * disc * 1.5 + mix(vec3(1., .74, .86), vec3(1.), min(1., glow)) * glow;
    c = c + flare * (1. - min(c, 1.) * .5);
    vec3 over = min(vec3(1.), mix(vec3(1., .74, .86), vec3(1.), min(1., glow)) * glow * .8);
    vec3 s = cover > 0. ? surface(p, sky) : vec3(0.);
    c = mix(min(c, 1.), 1. - (1. - s) * (1. - over), cover);
  } else if (cover > 0.) c = mix(min(c, 1.), surface(p, sky), cover);

  // Noise below one step of 8 bit, against banding in the soft gradients.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  float alpha = max(cover, min(1., max(c.r, max(c.g, c.b))));
  color = vec4(clamp(c + grain / 255. * step(.002, alpha), 0., alpha), alpha);
}`;

type Rgb = [number, number, number];
export interface SkyColours { top: Rgb; middle: Rgb; bottom: Rgb }

export interface MoonFrame extends SkyState {
  /** Seconds, moves the threads of the corona. */
  time: number;
  /** -1 to 1: how much of the sun looks out behind the left or right limb. */
  sun: number;
}

/** Throws when WebGL 2 is missing or the shader does not compile. */
export async function createMoon(canvas: AnyCanvas, atlas: ImageBitmap, sky: SkyColours) {
  // preserveDrawingBuffer: without it, WebKit shows an empty canvas as soon as the moon rests.
  const context = (canvas as OffscreenCanvas).getContext('webgl2', { antialias: false, depth: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  if (!context) throw new Error('WebGL 2 is not available');
  const gl = context; // for the functions below: never null

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  // Compiling takes some 100 ms. Where the driver can do it in the background, do not wait: it would hold up the page or the GPU process.
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'Moon shader failed');
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, atlas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const at = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform3fv(at('top'), sky.top);
  gl.uniform3fv(at('middle'), sky.middle);
  gl.uniform3fv(at('bottom'), sky.bottom);
  const [size, center, tint] = [at('size'), at('center'), at('tint')];
  const single = (['phase', 'eclipse', 'umbra', 'opacity', 'time', 'sun'] as const).map((key) => [key, at(key)] as const);
  const radius = at('radius');

  function draw(s: MoonFrame) {
    const { width, height } = canvas;
    const r = Math.max(1, s.r * Math.min(width, height));
    const x = s.x * width, y = (1 - s.y) * height;
    // Only the disc is shaded, and the corona around it when there is one.
    const reach = Math.ceil(r * (s.eclipse > 0.002 || s.sun ? 3.4 : 1) + 2);
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(Math.floor(x - reach), Math.floor(y - reach), reach * 2, reach * 2);
    gl.uniform2f(size, width, height);
    gl.uniform2f(center, x, y);
    gl.uniform1f(radius, r);
    gl.uniform3f(tint, s.red ** 2.2, s.green ** 2.2, s.blue ** 2.2);
    for (const [key, location] of single) gl.uniform1f(location, s[key]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.SCISSOR_TEST);
  }

  /** Returns a test: has the GPU finished everything drawn so far? */
  function fence() {
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!;
    gl.flush();
    return () => {
      const done = gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.SIGNALED;
      if (done) gl.deleteSync(sync);
      return done;
    };
  }

  return { draw, fence };
}
