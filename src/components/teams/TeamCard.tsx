import { Link } from 'react-router-dom';
import { type Team } from '../../types/teams';
import { moonOnHover, moonStation } from '../sky/station';
import Splash from './Splash';
import { startsWithSymbol } from './symbol';
import TeamFacts from './TeamFacts';

interface TeamCardProps {
  team: Team;
}

export default function TeamCard({ team }: TeamCardProps) {
  const moon = { phase: team.phase, tint: team.accentColor };
  const starters = team.players.filter((p) => !p.isSubstitute && !p.staffRole);

  return (
    <article
      className={`team-card${startsWithSymbol(team.name) ? ' has-symbol' : ''}`}
      style={{ '--team-accent': team.accentColor, '--phase': team.phase } as React.CSSProperties}
      // The thinner the crescent, the further left the disc, so that its lit edge stays on screen.
      {...moonStation({
        ...moon, x: 0.68 + team.phase * 0.26, y: 0.52, r: 0.4,
        mobile: { x: 0.3 + team.phase * 1.2, y: 0.3, r: 0.5, opacity: 0.2 },
      })}
      {...moonOnHover({ ...moon, r: 0.43 })}
    >
      <div className="container team-card__inner">
        <div className="team-card__head">
          <h3 className="team-card__name team-name">{team.name}</h3>
          <p className="team-card__tagline">{team.tagline}</p>
        </div>
        <div className="team-card__art" aria-hidden="true">
          {starters.map((player) => <Splash key={player.id} player={player} />)}
        </div>
        <div className="team-card__body">
          <p className="team-card__desc">{team.description}</p>
          <TeamFacts team={team} />
          <Link to={`/teams/${team.slug}`} className="btn btn--ghost team-card__link" viewTransition>
            Mehr erfahren <span className="visually-hidden">über {team.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
