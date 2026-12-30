import { describe, it, expect } from 'vitest';
import html from '../../index.html?raw';
import { team } from '../data/team';
import { getPageTitle, movedPages, pageMeta } from './pageMeta';

describe('pageMeta', () => {
  it('matches index.html, where the build replaces these strings per route', () => {
    expect(html).toContain(pageMeta['/'].title);
    expect(html).toContain(pageMeta['/'].description);
  });

  it('resolves titles with and without a trailing slash', () => {
    expect(getPageTitle('/')).toBe('Moon Esports – League of Legends Organisation');
    expect(getPageTitle('/team')).toBe(`${team.name} – Moon Esports`);
    expect(getPageTitle('/team/')).toBe(`${team.name} – Moon Esports`);
  });

  it('sends moved pages to a page that exists', () => {
    for (const target of Object.values(movedPages)) expect(pageMeta[target]).toBeDefined();
  });

  it('falls back to the not-found title for an unknown path', () => {
    expect(getPageTitle('/teams/unknown')).toBe('Seite nicht gefunden – Moon Esports');
  });
});
