import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import TeamPage from './TeamPage';
import { team } from '../data/team';

describe('TeamPage', () => {
  it('shows the team with its facts and the league link', () => {
    render(<MemoryRouter><TeamPage /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: team.name, level: 1 })).toBeInTheDocument();
    for (const label of ['Liga-Stufe', 'Team seit', 'Spieler', 'Region']) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: 'Prime League (neuer Tab)' })).toHaveAttribute('href', team.primeLeagueUrl);
  });

  it('puts starters and substitute into the line-up and the coach below', () => {
    const { container } = render(<MemoryRouter><TeamPage /></MemoryRouter>);
    const names = (area: string) =>
      [...container.querySelectorAll(`${area} h3`)].map((heading) => heading.textContent);
    expect(names('.players-grid')).toEqual(['Pazu', 'Oner', 'Lux', 'Znoosle', 'Ippondatara', 'Cori']);
    expect(names('.bench')).toEqual(['Zanny']);
  });
});
