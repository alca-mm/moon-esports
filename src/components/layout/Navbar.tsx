import { Link, NavLink } from 'react-router-dom';
import MoonMark from './MoonMark';

const links = [
  { to: '/',        label: 'Home'     },
  { to: '/team',    label: 'Team'     },
  { to: '/about',   label: 'Über uns' },
  { to: '/contact', label: 'Kontakt'  },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo" viewTransition>
          <MoonMark />
          <span className="navbar__logo-text">MOON <span>ESPORTS</span></span>
        </Link>

        <nav className="navbar__nav" aria-label="Hauptnavigation">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className="navbar__link" viewTransition>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
