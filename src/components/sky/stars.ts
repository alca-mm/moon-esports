export type AnyCanvas = HTMLCanvasElement | OffscreenCanvas;

/** Deterministic random numbers, so the sky looks the same after a resize. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function valueNoise(seed: number) {
  const rnd = random(seed);
  const grid = Float32Array.from({ length: 4096 }, rnd);
  const at = (x: number, y: number) => grid[(x & 63) + (y & 63) * 64];
  const layer = (x: number, y: number) => {
    const i = Math.floor(x), j = Math.floor(y);
    let u = x - i, v = y - j;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
  };
  return (x: number, y: number) => {
    let sum = 0;
    for (let o = 0, f = 1, a = 0.5; o < 5; o++, f *= 2.03, a *= 0.55) sum += a * layer(x * f + o * 17, y * f + o * 9);
    return sum;
  };
}

/** Rough share of spectral classes among visible stars, from blue-white to orange. */
const COLOURS = ['190,208,255', '214,224,255', '240,240,255', '255,246,236', '255,226,196', '255,200,156'];

/**
 * Draws the star field once. canvases: far (with the milky way), middle, and two sets
 * of bright stars that twinkle independently.
 */
export function drawStars(canvases: AnyCanvas[], width: number, height: number, dpr: number) {
  const noise = valueNoise(7);
  canvases.forEach((canvas, layer) => {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = (canvas as OffscreenCanvas).getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const rnd = random(layer * 991 + 5);
    const unit = Math.max(width, height);

    // Brightness of the milky way: a diagonal band, split by dark dust.
    const band = (x: number, y: number) => {
      const u = x / unit, v = y / unit;
      const off = (u - 0.62) * 0.8 + (v - 0.3) * 0.6 + (noise(u * 3, v * 3) - 0.5) * 0.22;
      const dust = Math.max(0, noise(u * 7 + 9, v * 7 + 4) - 0.46) * 3.4 * Math.exp(-((off / 0.1) ** 2));
      return Math.max(0, Math.exp(-((off / 0.17) ** 2)) * (0.35 + 1.1 * noise(u * 5 + 3, v * 5)) - dust);
    };

    if (layer === 0) {
      const w = Math.ceil((width / unit) * 150), h = Math.ceil((height / unit) * 150);
      const glow = 'OffscreenCanvas' in globalThis ? new OffscreenCanvas(w, h) : document.createElement('canvas');
      [glow.width, glow.height] = [w, h];
      const glowCtx = (glow as OffscreenCanvas).getContext('2d')!;
      const image = glowCtx.createImageData(w, h);
      const { data } = image;
      for (let i = 0; i < w * h; i++) {
        const b = band(((i % w) / w) * width, (Math.floor(i / w) / h) * height);
        data[i * 4] = 196 + 40 * b;
        data[i * 4 + 1] = 176 + 30 * b;
        data[i * 4 + 2] = 238;
        data[i * 4 + 3] = 255 * b;
      }
      glowCtx.putImageData(image, 0, 0);
      ctx.imageSmoothingQuality = 'high';
      ctx.globalAlpha = 0.085;
      ctx.drawImage(glow, 0, 0, width, height);
      ctx.globalAlpha = 1;
    }

    const count = ((width * height) / 1e6) * [3600, 110, 9, 9][layer];
    for (let i = 0; i < count; i++) {
      const x = rnd() * width, y = rnd() * height;
      if (layer === 0 && rnd() > 0.16 + 0.95 * band(x, y)) continue;
      // Real star counts: each step in brightness has far fewer stars than the one below.
      const flux = Math.min([0.07, 0.24, 0.9, 0.9][layer] * (1 - rnd()) ** -0.8, 5);
      const colour = COLOURS[Math.floor((rnd() * 0.5 + rnd() * 0.5) * COLOURS.length)];
      const radius = 0.36 + 0.34 * Math.sqrt(flux);
      if (flux > 1.6) {
        const halo = ctx.createRadialGradient(x, y, 0, x, y, radius * 5);
        halo.addColorStop(0, `rgba(${colour},${0.05 * flux})`);
        halo.addColorStop(0.35, `rgba(${colour},${0.012 * flux})`);
        halo.addColorStop(1, `rgba(${colour},0)`);
        ctx.fillStyle = halo;
        ctx.fillRect(x - radius * 5, y - radius * 5, radius * 10, radius * 10);
      }
      ctx.fillStyle = `rgba(${colour},${Math.min(0.95, 0.15 + 0.75 * flux)})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 7);
      ctx.fill();
    }
  });
}
