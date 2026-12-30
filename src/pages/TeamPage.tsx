import PageHero from '../components/layout/PageHero';
import PlayerCard from '../components/team/PlayerCard';
import TeamCrest from '../components/team/TeamCrest';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import { lineup, staff, team } from '../data/team';

const facts = [
  { label: 'Liga-Stufe', value: team.tier },
  { label: 'Team seit', value: team.founded },
  { label: 'Spieler', value: lineup.length },
  { label: 'Region', value: 'DACH' },
];

export default function TeamPage() {
  return (
    <div className="team-page">
      <PageHero
        title={team.name}
        sub={team.tagline}
        moon={{
          phase: 0.13, tint: '#eba2d4', x: 0.75, y: 0.5, r: 0.46,
          mobile: { x: 0.47, y: 0.16, r: 0.46, opacity: 0.2 },
        }}
        above={<TeamCrest />}
      >
        <p className="team-desc">{team.description}</p>
        <dl className="team-facts">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Button href={team.primeLeagueUrl}>Prime League</Button>
      </PageHero>

      <section className="roster">
        <div className="container">
          <SectionHeading title="Die Spieler" />
        </div>
        <div className="players-grid">
          {lineup.map((player) => <PlayerCard key={player.id} player={player} />)}
        </div>
      </section>

      <section className="regolith regolith--horizon section">
        <div className="container">
          <SectionHeading title="Hinter dem Team" />
          <div className="bench">
            {staff.map((player) => <PlayerCard key={player.id} player={player} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
