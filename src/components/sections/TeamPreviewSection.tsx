import { Link } from 'react-router-dom';
import { teamsByPhase } from '../../data/teams';
import { type Team } from '../../types/teams';
import Splash from '../teams/Splash';
import { startsWithSymbol } from '../teams/symbol';
import TeamCrest from '../teams/TeamCrest';
import { moonStation } from '../sky/station';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

function TeamChapter({ team, flip }: { team: Team; flip: boolean }) {
  const starters = team.players.filter((p) => p.role && !p.isSubstitute);
  return (
    <article
      className={`chapter${flip ? ' chapter--flip' : ''}${startsWithSymbol(team.name) ? ' has-symbol' : ''}`}
      style={{ '--team-accent': team.accentColor, '--phase': team.phase } as React.CSSProperties}
      {...moonStation({
        phase: team.phase, tint: team.accentColor,
        x: flip ? 0.22 : 0.78, y: 0.47, r: 0.36,
        mobile: { x: flip ? 0.42 : 0.56, y: 0.27, r: 0.34 },
      })}
    >
      <div className="container">
        <div className="chapter__body">
          <TeamCrest slug={team.slug} />
          <h3 className="chapter__name">
            <Link to={`/teams/${team.slug}`} viewTransition>
              {/* The mask of .sweep would also clip the link area, so it sits on the text only. */}
              <span className="team-name sweep">{team.name}</span>
            </Link>
          </h3>
          <p className="chapter__tier">{team.tier}</p>
          <p className="chapter__desc">{team.description}</p>
          <ul className="chapter__roster">
            {starters.map((player) => (
              <li key={player.id}>
                <div className="chapter__art"><Splash player={player} /></div>
                <span className="chapter__name-tag">{player.gamertag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function TeamPreviewSection() {
  return (
    <section className="chapters">
      <div
        className="container chapters__intro"
        {...moonStation({
          phase: 0.05, x: 0.66, y: 0.56, r: 0.46,
          mobile: { x: 0.5, y: 0.74, r: 0.42 },
        })}
      >
        <SectionHeading
          title={'Drei Kader. Eine\u00a0Organisation.'}
          sub="Von der Nachwuchsförderung bis zur Prime League – Moon Esports steht auf jedem Level des Wettbewerbs."
        />
      </div>
      {teamsByPhase.map((team, i) => <TeamChapter key={team.id} team={team} flip={i % 2 === 1} />)}
      <div className="container chapters__more">
        <Button to="/teams" variant="ghost">Alle Teams ansehen</Button>
      </div>
    </section>
  );
}
