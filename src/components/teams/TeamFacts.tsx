import { countPlayers } from '../../data/teams';
import { type Team } from '../../types/teams';

export default function TeamFacts({ team }: { team: Team }) {
  const facts = [
    { label: 'Liga-Stufe', value: team.tier },
    { label: 'Gegründet', value: team.founded },
    { label: 'Spieler', value: countPlayers(team) },
    { label: 'Region', value: 'DACH' },
  ];

  return (
    <dl className="team-facts">
      {facts.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
