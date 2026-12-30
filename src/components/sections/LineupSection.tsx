import { starters, team } from '../../data/team';
import { type Player } from '../../types/team';
import { moonStation } from '../sky/station';
import RoleBadge from '../team/RoleBadge';
import Splash from '../team/Splash';
import TeamCrest from '../team/TeamCrest';
import Button from '../ui/Button';

/** Every starter adds a slice of light: thin crescent with the first, full moon once all five are there. */
function Starter({ player, share }: { player: Player; share: number }) {
  return (
    <li
      className="starter"
      {...moonStation({
        phase: share / 2, tint: '#eba2d4',
        x: 0.81, y: 0.49, r: 0.3,
        mobile: { x: 0.76, y: 0.31, r: 0.36 },
      })}
    >
      <div className="container starter__inner">
        <div className="starter__art"><Splash player={player} /></div>
        <div className="starter__text">
          <h3 className="starter__name sweep">{player.gamertag}</h3>
          <RoleBadge role={player.role!} />
        </div>
      </div>
    </li>
  );
}

export default function LineupSection() {
  return (
    <section className="lineup">
      <div
        className="container lineup__intro"
        {...moonStation({
          phase: 0.04, x: 0.72, y: 0.52, r: 0.46,
          mobile: { x: 0.56, y: 0.68, r: 0.42 },
        })}
      >
        <TeamCrest />
        <h2 className="lineup__title sweep">{team.name}</h2>
        <p className="lineup__desc">
          Unser Team aus der DACH-Region, gerade im Aufbau. Mit jedem Starter kommt mehr Licht dazu.
        </p>
      </div>
      <ul>
        {starters.map((player, i) => (
          <Starter key={player.id} player={player} share={(i + 1) / starters.length} />
        ))}
      </ul>
      <div className="container lineup__more">
        <Button to="/team">Zum Team</Button>
      </div>
    </section>
  );
}
