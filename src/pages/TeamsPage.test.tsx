import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import TeamsPage from './TeamsPage';
import { teamsByPhase } from '../data/teams';

// Smoke test: TeamsPage renders its hero title and maps the teams data into
// TeamCards. Guards against the page hero or the team rows disappearing.
describe('TeamsPage', () => {
  it('renders the page title and one link per team', () => {
    render(
      <MemoryRouter>
        <TeamsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Unsere Teams', level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Vom Aufbau bis Diamond' }),
    ).toBeInTheDocument();

    // One link per team, in the order in which the moon waxes.
    const links = screen.getAllByRole('link', { name: /Mehr erfahren/ });
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      teamsByPhase.map((team) => `/teams/${team.slug}`),
    );
    links.forEach((link, i) => expect(link).toHaveAccessibleName(`Mehr erfahren über ${teamsByPhase[i].name}`));
  });
});
