import mothlings from '../../assets/crests/mothlings.webp';

/** Crests by team slug. Kept out of teams.ts, because vite.config.ts loads that file without image support. */
const crests: Record<string, string> = { mothlings };

/** Decorative: the team name always stands next to it. Teams without a crest show nothing. */
export default function TeamCrest({ slug }: { slug: string }) {
  const src = crests[slug];
  return src ? <img className="team-crest" src={src} alt="" width="200" height="179" /> : null;
}
