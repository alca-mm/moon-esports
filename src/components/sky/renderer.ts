import small from '../../assets/moon/disc-640.webp';
import large from '../../assets/moon/disc-1152.webp';
import { createMoon, type MoonFrame, type SkyColours } from './moon';
import { drawStars, type AnyCanvas } from './stars';

export type SkyMessage =
  | { type: 'start'; moon: AnyCanvas; stars: AnyCanvas[]; narrow: boolean; colours: SkyColours }
  | { type: 'stars'; width: number; height: number; dpr: number }
  | { type: 'frame'; frame: MoonFrame; width: number; height: number };

/**
 * failed: no WebGL 2 here. lost: the context is gone, it may come back.
 * slow: use fewer pixels. tooSlow: still slow after that.
 */
export type SkyAnswer = 'ready' | 'stars' | 'failed' | 'lost' | 'slow' | 'tooSlow';

/** Everything that draws. Runs in a worker, or on the page where workers have no canvas. */
export function createRenderer(answer: (message: SkyAnswer) => void) {
  let moon: AnyCanvas;
  let stars: AnyCanvas[];
  let gpu: Awaited<ReturnType<typeof createMoon>> | undefined;
  let next: Extract<SkyMessage, { type: 'frame' }> | undefined;
  let fresh = false; // next is not drawn yet
  let probe: { since: number; done: () => boolean } | undefined;
  let raf = 0;
  const judge = createJudge();

  async function load(narrow: boolean, colours: SkyColours) {
    try {
      const response = await fetch(narrow ? small : large);
      const atlas = await createImageBitmap(await response.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
      gpu = await createMoon(moon, atlas, colours);
      atlas.close();
      probe = undefined;
      render(); // after a context loss: the canvas is empty and becomes visible again
      answer('ready');
    } catch (error) {
      if (import.meta.env.DEV) console.info('Sky without WebGL:', error);
      gpu = undefined;
      answer('failed');
    }
  }

  function render() {
    if (!gpu || !next) return;
    // Resized and drawn in one step, so that an empty canvas is never shown.
    if (moon.width !== next.width) moon.width = next.width;
    if (moon.height !== next.height) moon.height = next.height;
    gpu.draw(next.frame);
    fresh = false;
    probe ??= { since: performance.now(), done: gpu.fence() };
  }

  function onFrame() {
    raf = 0;
    if (!gpu) return;
    if (probe) {
      const wait = performance.now() - probe.since;
      if (probe.done()) {
        probe = undefined;
        const verdict = judge(wait);
        if (verdict) answer(verdict);
        if (verdict === 'tooSlow') gpu = undefined;
      } else if (wait > 50) {
        raf = requestAnimationFrame(onFrame); // no queue for a GPU that is behind
        return;
      }
    }
    if (fresh) render();
    if (probe) raf = requestAnimationFrame(onFrame);
  }

  return (data: SkyMessage) => {
    if (data.type === 'start') {
      ({ moon, stars } = data);
      moon.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        gpu = undefined;
        answer('lost');
      });
      moon.addEventListener('webglcontextrestored', () => load(data.narrow, data.colours));
      load(data.narrow, data.colours);
    } else if (data.type === 'stars') {
      drawStars(stars, data.width, data.height, data.dpr);
      answer('stars');
    } else {
      next = data;
      fresh = true;
      raf ||= requestAnimationFrame(onFrame);
    }
  };
}

/**
 * Judges how long the GPU needs for a frame. Software WebGL (no GPU, remote desktop) manages only
 * 2 frames a second: first with fewer pixels, and if that does not help, the static moon.
 * A busy GPU also has slow frames, so only an unbroken row of 2 s counts.
 */
export function createJudge() {
  let lag = 0, reduced = false;
  return (wait: number): 'slow' | 'tooSlow' | undefined => {
    lag = wait > (reduced ? 100 : 60) ? lag + wait : 0;
    if (lag < 2000) return;
    lag = 0;
    if (reduced) return 'tooSlow';
    reduced = true;
    return 'slow';
  };
}
