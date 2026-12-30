import { teams } from '../data/teams.ts';

export interface PageMeta {
  title: string;
  description: string;
}

/** Title and description per route. Also drives the static HTML files built in vite.config.ts. */
export const pageMeta: Record<string, PageMeta> = {
  // Must match the strings in index.html: the build replaces them per route.
  '/': {
    title: 'Moon Esports – League of Legends Organisation',
    description: 'Moon Esports – Professionelle League-of-Legends-Organisation mit drei Teams.',
  },
  '/teams': {
    title: 'Unsere Teams – Moon Esports',
    description: `Die League-of-Legends-Teams von Moon Esports: ${teams.map((t) => t.name).join(', ')}.`,
  },
  ...Object.fromEntries(
    teams.map((t) => [`/teams/${t.slug}`, { title: `${t.name} – Moon Esports`, description: t.description }]),
  ),
  '/about': {
    title: 'Über uns – Moon Esports',
    description: 'Wer hinter Moon Esports steht und welche Werte unsere drei League-of-Legends-Teams verbinden.',
  },
  '/contact': {
    title: 'Kontakt – Moon Esports',
    description: 'Kontakt zu Moon Esports: Fragen, Bewerbungen, Sponsoring und Kooperationen.',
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

export function getPageTitle(pathname: string): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  return pageMeta[path]?.title ?? 'Seite nicht gefunden – Moon Esports';
}
