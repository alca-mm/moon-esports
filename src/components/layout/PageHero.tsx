import { type ReactNode } from 'react';
import { moonStation, type MoonStation } from '../sky/station';

interface PageHeroProps {
  title: string;
  sub?: string;
  moon: MoonStation;
  short?: boolean;
  /** Shown above the title, e.g. the way back to the parent page. */
  nav?: ReactNode;
  children?: ReactNode;
}

export default function PageHero({ title, sub, moon, short, nav, children }: PageHeroProps) {
  return (
    <header className={`page-hero${short ? ' page-hero--short' : ''}`} {...moonStation(moon)}>
      <div className="container">
        {nav}
        <h1 className="page-hero__title">{title}</h1>
        {sub && <p className="page-hero__sub">{sub}</p>}
        {children && <div className="page-hero__extra">{children}</div>}
      </div>
    </header>
  );
}
