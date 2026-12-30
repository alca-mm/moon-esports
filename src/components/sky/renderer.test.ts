import { describe, expect, it } from 'vitest';
import { createJudge } from './renderer';

const waits = (...ms: number[]) => ms.map(createJudge());

describe('frame judge', () => {
  it('ignores a fast GPU and single hiccups', () => {
    expect(waits(16, 900, 700, 16, 150, 130, 150, 120, 16, 1900, 16).filter(Boolean)).toEqual([]);
  });

  it('asks for fewer pixels first and gives up when that does not help', () => {
    expect(waits(500, 500, 500, 500, 500, 500, 500, 500)).toEqual([
      undefined, undefined, undefined, 'slow', undefined, undefined, undefined, 'tooSlow',
    ]);
  });

  it('keeps the moon when fewer pixels are enough', () => {
    expect(waits(900, 900, 900, ...Array(99).fill(80)).filter(Boolean)).toEqual(['slow']);
  });
});
