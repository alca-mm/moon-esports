import { describe, expect, it } from 'vitest';
import { stateAt, toOverride, toState } from './path';

const a = toState({ phase: 0, eclipse: 1, x: 0.5, y: 0.5, r: 0.2, mobile: { r: 0.4 } }, false);
const b = toState({ phase: 0.5, tint: '#ff0080', x: 0.9, y: 0.5, r: 0.4 }, false);
const stops = [{ center: 100, state: a }, { center: 300, state: b }];

describe('moon path', () => {
  it('rests at a station, is clamped at the ends and blends in between', () => {
    expect(stateAt(stops, -50)).toEqual(a);
    expect(stateAt(stops, 120)).toEqual(a);
    expect(stateAt(stops, 900)).toEqual(b);
    const half = stateAt(stops, 200);
    expect(half.phase).toBeCloseTo(0.25);
    expect(half.eclipse).toBeCloseTo(0.5);
    expect(half.x).toBeCloseTo(0.7);
  });

  it('jumps from station to station for reduced motion', () => {
    expect(stateAt(stops, 190, true)).toEqual(a);
    expect(stateAt(stops, 210, true)).toEqual(b);
  });

  it('applies mobile values only on narrow screens and keeps overrides partial', () => {
    expect(a.r).toBe(0.2);
    expect(toState({ phase: 0, x: 0, y: 0, r: 0.2, mobile: { r: 0.4 } }, true).r).toBe(0.4);
    expect(toOverride({ phase: 0.3, tint: '#ff0000' }, false)).toEqual({ phase: 0.3, red: 1, green: 0, blue: 0 });
  });
});
