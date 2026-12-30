import { describe, expect, it } from 'vitest';
import type { Player, Team } from '../types/team';
import { artOf } from '../components/team/art';
import { lineup, staff, starters, team } from './team';
import { validateTeam } from './validateTeam';

const make = (overrides: Partial<Team>): Team => ({ ...team, ...overrides });
const player = (overrides: Partial<Player> = {}): Player => ({ id: 'p-1', gamertag: 'Tester', role: 'Mid', ...overrides });

describe('team data', () => {
  it('is valid', () => {
    expect(validateTeam(team)).toEqual([]);
  });

  it('has five starters in lane order, one substitute and one coach', () => {
    expect(starters.map((p) => [p.role, p.gamertag])).toEqual([
      ['Top', 'Pazu'], ['Jungle', 'Oner'], ['Mid', 'Lux'], ['ADC', 'Znoosle'], ['Support', 'Ippondatara'],
    ]);
    expect(lineup.map((p) => p.gamertag)).toEqual([...starters.map((p) => p.gamertag), 'Cori']);
    expect(staff.map((p) => p.gamertag)).toEqual(['Zanny']);
  });

  it('links the OP.GG profile that belongs to the Riot ID', () => {
    for (const { summonerName, socials } of team.players) {
      if (!summonerName) continue;
      const slug = encodeURIComponent(summonerName.replace('#', '-'));
      expect(socials?.opgg).toBe(`https://op.gg/de/lol/summoners/euw/${slug}`);
    }
  });

  it('has both pictures for everyone', () => {
    for (const p of team.players) {
      expect(artOf(p), p.gamertag).toEqual({ splash: expect.any(String), portrait: expect.any(String) });
    }
  });
});

describe('validateTeam', () => {
  it.each([
    ['an empty field', make({ tagline: ' ' }), 'tagline'],
    ['no players', make({ players: [] }), 'no players'],
    ['the same id twice', make({ players: [player(), player()] }), 'p-1'],
    ['a player without any role', make({ players: [player({ role: undefined })] }), 'staffRole'],
    ['a splashPosition with a keyword', make({ players: [player({ splashPosition: '70% center' })] }), 'percentages'],
  ])('reports %s', (_, broken, hint) => {
    const issues = validateTeam(broken);
    expect(issues).toHaveLength(1);
    expect(issues[0]).toContain(hint);
  });
});
