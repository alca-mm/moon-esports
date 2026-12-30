import { Link } from 'react-router-dom';
import { teamsByPhase } from '../../data/teams';
import { startsWithSymbol } from '../teams/symbol';
import MoonMark from './MoonMark';

const pages = [
  { to: '/',        label: 'Home'     },
  { to: '/teams',   label: 'Teams'    },
  { to: '/about',   label: 'Über uns' },
  { to: '/contact', label: 'Kontakt'  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <MoonMark />
            <p>
              Professionelle League-of-Legends-Organisation aus der DACH-Region.
              Drei Teams, eine Mission – Exzellenz im Wettbewerb.
            </p>
          </div>

          <ul className="footer__teams">
            {teamsByPhase.map(({ slug, name, accentColor }) => (
              <li
                key={slug}
                className={startsWithSymbol(name) ? 'has-symbol' : undefined}
                style={{ '--team-accent': accentColor } as React.CSSProperties}
              >
                <Link to={`/teams/${slug}`} viewTransition>{name}</Link>
              </li>
            ))}
          </ul>

          <ul className="footer__pages">
            {pages.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} viewTransition>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Moon Esports. Alle Rechte vorbehalten.</span>
          <nav className="footer__legal" aria-label="Rechtliches">
            <Link to="/impressum" viewTransition>Impressum</Link>
            <Link to="/datenschutz" viewTransition>Datenschutz</Link>
          </nav>
        </div>
        <p className="footer__credits">
          Mondkarte: NASA/GSFC/Arizona State University. Champion-Artworks: © Riot Games.
          Moon Esports wird nicht von Riot Games unterstützt oder gesponsert.
        </p>
      </div>
    </footer>
  );
}
