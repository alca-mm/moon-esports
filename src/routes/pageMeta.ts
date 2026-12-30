import { team } from '../data/team.ts';

export interface PageMeta {
  title: string;
  description: string;
}

/** Title and description per route. Also drives the static HTML files built in vite.config.ts. */
export const pageMeta: Record<string, PageMeta> = {
  // Must match the strings in index.html: the build replaces them per route.
  '/': {
    title: 'Moon Esports – League of Legends Organisation',
    description: 'Moon Esports ist eine League-of-Legends-Organisation aus der DACH-Region. Ihr Team: MOON Mothlings.',
  },
  '/team': {
    title: `${team.name} – Moon Esports`,
    description: team.description,
  },
  '/about': {
    title: 'Über uns – Moon Esports',
    description: 'Wer hinter Moon Esports steht und welche Werte Organisation und Team verbinden.',
  },
  '/contact': {
    title: 'Kontakt – Moon Esports',
    description: 'Kontakt zu Moon Esports und zum Team MOON Mothlings.',
  },
  '/impressum': {
    title: 'Impressum – Moon Esports',
    description: 'Impressum von Moon Esports.',
  },
  '/datenschutz': {
    title: 'Datenschutz – Moon Esports',
    description: 'Datenschutzerklärung von Moon Esports.',
  },
};

/** Old addresses that are still linked elsewhere, and where they lead now. */
export const movedPages: Record<string, string> = {
  '/teams': '/team',
  '/teams/mothlings': '/team',
};

export function getPageTitle(pathname: string): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  return pageMeta[path]?.title ?? 'Seite nicht gefunden – Moon Esports';
}
