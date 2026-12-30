import { describe, it, expect } from 'vitest';
import { teams } from '../data/teams';
import { getPageTitle, pageMeta } from './pageMeta';

describe('pageMeta', () => {
  it('has an entry for every team', () => {
    for (const team of teams) {
      expect(pageMeta[`/teams/${team.slug}`]?.title).toContain(team.name);
    }
  });

  it('resolves titles with and without a trailing slash', () => {
    expect(getPageTitle('/')).toBe('Moon Esports – League of Legends Organisation');
    expect(getPageTitle('/teams')).toBe('Unsere Teams – Moon Esports');
    expect(getPageTitle('/teams/')).toBe('Unsere Teams – Moon Esports');
  });

  it('falls back to the not-found title for an unknown path', () => {
    expect(getPageTitle('/teams/unknown')).toBe('Seite nicht gefunden – Moon Esports');
  });
});
