import small from '../../assets/moon/disc-640.webp';
import large from '../../assets/moon/disc-1152.webp';
import type { MoonStation } from './station';
import { smooth, stateAt, toOverride, toState, type SkyState, type Stop } from './path';

type Rgb = [number, number, number];

/** For pages without a station: small and out of the way. */
const DEFAULT: MoonStation = { phase: 0.1, x: 0.86, y: 0.24, r: 0.1 };
const STIFFNESS = 6.5; // about 0.75 s until the moon has arrived
const OPENING = 2.2;

async function loadDisc(narrow: boolean) {
  const response = await fetch(narrow ? small : large);
  return createImageBitmap(await response.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
}

/** Outline of the sunlit part, for the picture that replaces WebGL. */
function litPath(phase: number, r: number) {
  const right = phase < 0.5 ? 1 : 0;
  const bulge = Math.cos(phase * 2 * Math.PI);
  return `path("M${r} 0A${r} ${r} 0 0 ${right} ${r} ${2 * r}A${Math.abs(bulge) * r} ${r} 0 0 ${bulge > 0 ? 1 - right : right} ${r} 0")`;
}

export function startSky(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('.sky-moon')!;
  const flat = root.querySelector<HTMLElement>('.sky-flat')!;
  const stars = [...root.querySelectorAll<HTMLCanvasElement>('.sky-stars canvas')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const { signal } = listeners;

  let width = 0, height = 0, narrow = false;
  let stops: Stop[] = [];
  let hovered: Element | null = null;
  let focused: Element | null = null;
  let draw: ((frame: SkyState & { time: number; sun: number }) => void) | undefined;
  let state: SkyState | undefined;
  const speed = {} as SkyState;
  let raf = 0, timer = 0, last = 0, time = 0, slowFrames = 0;
  let opening = Infinity; // seconds since the first contact, Infinity when it is over

  function goal(): SkyState {
    const target = stops.length ? stateAt(stops, scrollY + innerHeight / 2, reduced.matches) : toState(DEFAULT, narrow);
    const override = (hovered ?? focused)?.getAttribute('data-moon-hover');
    return {
      ...target,
      ...(override && toOverride(JSON.parse(override), narrow)),
      depth: reduced.matches ? 0 : 1 - Math.exp(-Math.max(0, scrollY) / 4000),
    };
  }

  /** Critically damped spring, exact for any frame rate. Returns true while something moves. */
  function chase(now: SkyState, target: SkyState, dt: number) {
    let moving = false;
    const decay = Math.exp(-STIFFNESS * dt);
    for (const key of Object.keys(target) as (keyof SkyState)[]) {
      const gap = now[key] - target[key];
      const v = speed[key] ?? 0;
      const push = (v + STIFFNESS * gap) * dt;
      speed[key] = (v - STIFFNESS * push) * decay;
      now[key] = target[key] + (gap + push) * decay;
      if (Math.abs(gap) > 2e-4 || Math.abs(v) > 2e-3) moving = true;
      else [now[key], speed[key]] = [target[key], 0];
    }
    return moving;
  }

  function frame(now: number) {
    raf = 0;
    // Software WebGL (no GPU, remote desktop) manages 2 frames a second: the static moon is better.
    slowFrames = draw && now - last > 150 ? slowFrames + 1 : 0;
    if (slowFrames === 4) {
      draw = undefined;
      root.classList.add('sky--flat');
    }
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    const target = goal();
    let moving = false;
    if (state && !reduced.matches) moving = chase(state, target, dt);
    else state = target;

    stars.forEach((layer, i) => {
      layer.style.transform = `translate3d(0,${-state!.depth * [0.03, 0.08, 0.18, 0.18][i] * height}px,0)`;
    });

    if (draw) {
      time += dt;
      // Second and third contact: the last bit of sun is a diamond on the ring.
      const side = state.phase % 1 > 0.5 ? -1 : 1;
      const offset = Math.min(state.phase % 1, 1 - (state.phase % 1));
      let sun = side * smooth(0.0005, 0.012, offset) * smooth(0.12, 0.6, state.eclipse) * smooth(0.99, 0.9, state.eclipse);
      let { eclipse } = state;
      if (opening < OPENING) {
        opening += dt;
        sun = -(1 - smooth(0.1, 0.62, opening / OPENING)) || 0;
        eclipse *= 0.12 + 0.88 * smooth(0.3, 1, opening / OPENING);
        moving = true;
      }
      draw({ ...state, eclipse, sun, time });
    } else if (root.classList.contains('sky--flat')) {
      const r = state.r * Math.min(width, height);
      // While the texture loads there is only the dark disc of the eclipse, no lit phases yet.
      const loading = root.classList.contains('sky--loading');
      flat.style.cssText = `width:${2 * r}px;transform:translate(${state.x * width - r}px,${state.y * height - r}px);`
        + `--lit:${litPath(state.phase % 1, r)};--light:${state.opacity};--corona:${state.eclipse * (loading ? 0.3 : 1)};opacity:${loading ? state.eclipse : 1};--umbra:${state.umbra};`
        + `--tint:rgb(${[state.red, state.green, state.blue].map((v) => Math.round(v * 255))})`;
    }

    if (moving) wake();
    else if (draw && state.eclipse > 0.05 && !reduced.matches) timer = window.setTimeout(wake, 34);
  }

  function wake() {
    clearTimeout(timer);
    if (raf) return;
    // After a pause the clock starts again, otherwise the first step would be too large.
    if (performance.now() - last > 100) last = performance.now() - 16;
    raf = requestAnimationFrame(frame);
  }

  function collect() {
    narrow = innerWidth < 768;
    if (!hovered?.isConnected) hovered = null;
    if (!focused?.isConnected) focused = null;
    stops = [...document.querySelectorAll('[data-moon]')]
      .map((el) => {
        const box = el.getBoundingClientRect();
        return { center: box.top + scrollY + box.height / 2, state: toState(JSON.parse(el.getAttribute('data-moon')!), narrow) };
      })
      .sort((a, b) => a.center - b.center);
    wake();
  }

  let paintStars: (() => void) | undefined;
  let starTimer = 0;
  function resize() {
    if (root.clientWidth === width && root.clientHeight === height) return;
    width = root.clientWidth;
    height = root.clientHeight;
    const dpr = Math.min(devicePixelRatio, innerWidth < 768 ? 2 : 1.75, Math.sqrt(4.5e6 / (width * height)));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    clearTimeout(starTimer);
    starTimer = window.setTimeout(() => paintStars?.(), 150);
  }

  async function load() {
    try {
      const [{ createMoon }, atlas] = await Promise.all([import('./moon'), loadDisc(narrow)]);
      if (signal.aborted) return;
      const css = getComputedStyle(root);
      const token = (name: string) => css.getPropertyValue(name).trim().match(/\w\w/g)!.map((v) => parseInt(v, 16) / 255) as Rgb;
      const ready = await createMoon(canvas, atlas, { top: token('--night-deep'), middle: token('--night'), bottom: token('--indigo') });
      atlas.close();
      if (signal.aborted) return;
      draw = ready;
      root.classList.remove('sky--flat');
      root.classList.add('sky--ready');
    } catch (error) {
      if (import.meta.env.DEV) console.info('Sky uses the static moon:', error);
      draw = undefined;
      root.classList.add('sky--flat');
    }
    root.classList.remove('sky--loading');
    wake();
  }

  const observer = new ResizeObserver(() => {
    resize();
    collect();
    // Resizing empties the canvas: fill it before the browser paints.
    cancelAnimationFrame(raf);
    frame(performance.now());
  });
  observer.observe(document.body);
  observer.observe(root);
  resize();
  collect();
  // The word MOON is built around the eclipse: its dark disc must not wait for the texture.
  if (goal().eclipse > 0) root.classList.add('sky--flat', 'sky--loading');

  addEventListener('scroll', wake, { passive: true, signal });
  reduced.addEventListener('change', wake, { signal });
  const under = (target: EventTarget | null) => (target instanceof Element ? target.closest('[data-moon-hover]') : null);
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const next = under(e.target);
    if (next === hovered) return;
    hovered = next;
    wake();
  }, { signal });
  document.addEventListener('pointerout', (e) => {
    if (e.relatedTarget || !hovered) return;
    hovered = null;
    wake();
  }, { signal });
  document.addEventListener('focusin', (e) => { focused = under(e.target); wake(); }, { signal });
  document.addEventListener('focusout', (e) => { focused = under(e.relatedTarget); wake(); }, { signal });

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    draw = undefined;
    root.classList.add('sky--flat');
    wake();
  }, { signal });
  canvas.addEventListener('webglcontextrestored', load, { signal });

  // After the first paint, so the text of the page comes first.
  const start = window.setTimeout(async () => {
    load().then(() => {
      if (!reduced.matches && draw && goal().eclipse > 0) opening = 0;
    });
    const { drawStars } = await import('./stars');
    if (signal.aborted) return;
    paintStars = () => drawStars(stars, stars[0].clientWidth, Math.min(devicePixelRatio, 1.5, Math.sqrt(3e6 / (width * height))));
    paintStars();
    root.classList.add('sky--stars');
  });

  return {
    collect,
    stop() {
      listeners.abort();
      observer.disconnect();
      clearTimeout(start);
      clearTimeout(timer);
      clearTimeout(starTimer);
      cancelAnimationFrame(raf);
    },
  };
}
