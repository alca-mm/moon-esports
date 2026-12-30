import { useParams, Link } from 'react-router-dom';
import PageHero from '../components/layout/PageHero';
import PlayerCard from '../components/teams/PlayerCard';
import { startsWithSymbol } from '../components/teams/symbol';
import TeamCrest from '../components/teams/TeamCrest';
import TeamFacts from '../components/teams/TeamFacts';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { BackIcon } from '../components/ui/icons';
import NotFoundPage from './NotFoundPage';
import { getTeamBySlug } from '../data/teams';

export default function TeamDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const team = getTeamBySlug(slug);

  if (!team) {
    return (
      <NotFoundPage
        title="Team nicht gefunden"
        sub="Dieses Team existiert nicht."
        to="/teams"
        linkLabel="Alle Teams ansehen"
      />
    );
  }

  const starters = team.players.filter((p) => !p.isSubstitute && !p.staffRole);
  const extras = team.players.filter((p) => p.isSubstitute || p.staffRole);

  const hasMore = extras.length > 0 || team.achievements.length > 0;

  return (
    <div
      className={`team-page${startsWithSymbol(team.name) ? ' has-symbol' : ''}`}
      style={{ '--team-accent': team.accentColor, '--phase': team.phase } as React.CSSProperties}
    >
      <PageHero
        title={team.name}
        sub={team.tagline}
        // The thinner the crescent, the smaller and further left the disc, so that its lit edge stays on screen.
        moon={{
          phase: team.phase, tint: team.accentColor, x: 0.66 + team.phase * 0.66, y: 0.5, r: 0.4 + team.phase * 0.5,
          mobile: { x: 0.3 + team.phase * 1.3, y: 0.16, r: 0.46, opacity: 0.2 },
        }}
        nav={<>
          <Link to="/teams" className="team-back" viewTransition><BackIcon />Zurück zu den Teams</Link>
          <TeamCrest slug={team.slug} />
        </>}
      >
        <p className="team-desc">{team.description}</p>
        <TeamFacts team={team} />
        {/* '#' marks a league page that is not known yet. */}
        {team.primeLeague && team.primeLeague.url !== '#' && (
          <a href={team.primeLeague.url} className="btn btn--primary team-league" target="_blank" rel="noopener noreferrer">
            {team.primeLeague.label}{' '}<span className="visually-hidden">(neuer Tab)</span>
          </a>
        )}
      </PageHero>

      <section className="roster">
        <div className="container">
          <SectionHeading title="Die Spieler" />
        </div>
        <div className="players-grid" style={{ '--n': starters.length } as React.CSSProperties}>
          {starters.map((player) => <PlayerCard key={player.id} player={player} />)}
        </div>
      </section>

      <section className={hasMore ? 'regolith section' : undefined}>
        <div className={`container team-end${hasMore ? '' : ' team-end--night'}`}>
          {extras.length > 0 && (
            <div>
              <SectionHeading title="Substitutes &amp; Staff" />
              <div className="bench">
                {extras.map((player) => <PlayerCard key={player.id} player={player} />)}
              </div>
            </div>
          )}

          {team.achievements.length > 0 && (
            <div>
              <SectionHeading title="Errungenschaften" />
              <ul className="achievements">
                {team.achievements.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          )}

          <Button to="/teams" variant="ghost">Alle Teams</Button>
        </div>
      </section>
    </div>
  );
}
