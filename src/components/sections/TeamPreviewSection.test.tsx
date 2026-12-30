import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import TeamPreviewSection from './TeamPreviewSection';
import { teams } from '../../data/teams';

// Smoke test: TeamPreviewSection is data-driven from src/data/teams.ts. It must
// render a chapter for each team in the data array. MemoryRouter required for Link.
// Regressions pinned: section heading, "Alle Teams ansehen" link, and per team an h3
// with the link to that team.
describe('TeamPreviewSection', () => {
  it('renders the section heading, every team chapter, and the footer CTA', () => {
    render(
      <MemoryRouter>
        <TeamPreviewSection />
      </MemoryRouter>,
    );

    // SectionHeading title rendered as h2
    expect(
      screen.getByRole('heading', {
        name: /^Drei Kader\. Eine\sOrganisation\.$/,
        level: 2,
      }),
    ).toBeInTheDocument();

    // "Alle Teams ansehen" CTA link at the bottom of the section
    expect(
      screen.getByRole('link', { name: 'Alle Teams ansehen' }),
    ).toBeInTheDocument();

    for (const { name, slug } of teams) {
      expect(screen.getByRole('heading', { name, level: 3 })).toBeInTheDocument();
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', `/teams/${slug}`);
    }
  });
});
