import type { MoonStation } from './station';

/** What the renderer needs, every field a number so that all of it can be blended. */
export interface SkyState {
  x: number;
  y: number;
  r: number;
  phase: number;
  eclipse: number;
  umbra: number;
  opacity: number;
  red: number;
  green: number;
  blue: number;
  /** Parallax of the stars, 0 at the top of a page, close to 1 far below. */
  depth: number;
}

export interface Stop {
  /** Vertical centre of the section in the document, px. */
  center: number;
  state: SkyState;
}

const NEUTRAL = '#fbf3ec';

function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return { red: (n >> 16) / 255, green: ((n >> 8) & 255) / 255, blue: (n & 255) / 255 };
}

export function toState(station: MoonStation, narrow: boolean): SkyState {
  const { mobile, tint = NEUTRAL, ...rest } = station;
  return { eclipse: 0, umbra: 0, opacity: 1, depth: 0, ...rest, ...(narrow && mobile), ...rgb(tint) };
}

/** Only the fields that the override really names. */
export function toOverride(override: Partial<MoonStation>, narrow: boolean): Partial<SkyState> {
  const { mobile, tint, ...rest } = override;
  return { ...rest, ...(narrow && mobile), ...(tint && rgb(tint)) };
}

export const smooth = (from: number, to: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** The state at document position y. The moon rests while a section is near the centre. With `jump` it never travels. */
export function stateAt(stops: Stop[], y: number, jump = false): SkyState {
  const next = stops.findIndex((s) => s.center > y);
  if (next === 0) return stops[0].state;
  if (next === -1) return stops[stops.length - 1].state;
  const a = stops[next - 1];
  const b = stops[next];
  const way = smooth(0.18, 0.82, (y - a.center) / (b.center - a.center));
  const t = jump ? Math.round(way) : way;
  const mixed = { ...a.state };
  for (const key of Object.keys(mixed) as (keyof SkyState)[]) mixed[key] += (b.state[key] - mixed[key]) * t;
  return mixed;
}
