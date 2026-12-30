import { startsWithSymbol } from './symbol';

describe('startsWithSymbol', () => {
  it.each([
    ['✨ EnviXus Luna', true],
    ['🕯️ Nightlights', true],
    ['MOON Mothlings', false],
    ['4 Moons', false],
  ])('%s: %s', (name, expected) => {
    expect(startsWithSymbol(name)).toBe(expected);
  });
});
