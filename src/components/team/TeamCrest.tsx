import crest from '../../assets/crests/mothlings.webp';

/** Decorative: the team name always stands next to it. */
export default function TeamCrest() {
  return <img className="team-crest" src={crest} alt="" width="200" height="179" />;
}
