import { describe, it, expect } from 'vitest';
import type { Team } from '../types/teams';
import { countPlayers, getTeamBySlug, teams } from './teams';

describe('getTeamBySlug', () => {
  it('returns the matching team for every existing slug', () => {
    expect(teams.length).toBeGreaterThan(0);
    for (const team of teams) {
      const found = getTeamBySlug(team.slug);
      expect(found).toBeDefined();
      expect(found?.slug).toBe(team.slug);
      // Returns the actual source object, not a copy.
      expect(found).toBe(team);
    }
  });

  it('returns undefined for an unknown slug', () => {
    expect(getTeamBySlug('definitely-not-a-real-slug')).toBeUndefined();
    expect(getTeamBySlug('')).toBeUndefined();
  });

  it('does not mutate the source data when called repeatedly', () => {
    const lengthBefore = teams.length;
    const firstSlug = teams[0].slug;
    const callA = getTeamBySlug(firstSlug);
    const callB = getTeamBySlug(firstSlug);
    // Identity is stable across calls and the array is untouched.
    expect(callA).toBe(callB);
    expect(teams.length).toBe(lengthBefore);
  });
});

describe('countPlayers', () => {
  it('counts starters and substitutes but not staff without a role', () => {
    const team: Team = {
      ...teams[0],
      players: [
        { id: 'p-1', gamertag: 'Starter', role: 'Top' },
        { id: 'p-2', gamertag: 'Sub', role: 'Support', isSubstitute: true },
        { id: 'p-3', gamertag: 'Coach', staffRole: 'Head Coach' },
      ],
    };
    expect(countPlayers(team)).toBe(2);
  });
});
