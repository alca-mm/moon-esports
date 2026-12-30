import { type ReactNode } from 'react';
import { moonStation, type MoonStation } from '../sky/station';

interface PageHeroProps {
  title: string;
  sub?: string;
  moon: MoonStation;
  short?: boolean;
  /** Shown above the title, e.g. a crest. */
  above?: ReactNode;
  children?: ReactNode;
}

export default function PageHero({ title, sub, moon, short, above, children }: PageHeroProps) {
  return (
    <header className={`page-hero${short ? ' page-hero--short' : ''}`} {...moonStation(moon)}>
      <div className="container">
        {above}
        <h1 className="page-hero__title">{title}</h1>
        {sub && <p className="page-hero__sub">{sub}</p>}
        {children && <div className="page-hero__extra">{children}</div>}
      </div>
    </header>
  );
}
