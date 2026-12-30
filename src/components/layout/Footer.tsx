import { Link } from 'react-router-dom';
import { team } from '../../data/team';
import MoonMark from './MoonMark';

const pages = [
  { to: '/',        label: 'Home'     },
  { to: '/team',    label: 'Team'     },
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
              Ein Team, eine Mission – Exzellenz im Wettbewerb.
            </p>
          </div>

          <Link to="/team" className="footer__team" viewTransition>{team.name}</Link>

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
        </p>
        {/* Wording required by Riot, not to be translated or shortened. */}
        <p className="footer__credits" lang="en">
          Moon Esports was created under Riot Games&apos; &quot;Legal Jibber Jabber&quot; policy using assets
          owned by Riot Games. Riot Games does not endorse or sponsor this project.
        </p>
      </div>
    </footer>
  );
}
