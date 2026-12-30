import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import TeamDetailPage from './TeamDetailPage';
import { teams } from '../data/teams';

// TeamDetailPage reads the :slug param and looks the team up via getTeamBySlug.
// We mount it behind the same route shape used in AppRouter and drive the URL
// with MemoryRouter (read-only use of the real data to get a guaranteed-valid slug).
function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/teams/:slug" element={<TeamDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('TeamDetailPage', () => {
  it('renders the matching team name and roster for a known slug', () => {
    const team = teams[0];
    const player = team.players[0];

    renderAt(`/teams/${team.slug}`);

    // The team name is rendered as the page <h1>.
    expect(
      screen.getByRole('heading', { name: team.name, level: 1 }),
    ).toBeInTheDocument();
    // Roster members render through PlayerCard (gamertag shown more than once).
    expect(screen.getAllByText(player.gamertag).length).toBeGreaterThan(0);
  });

  it('states the facts and leads back to all teams', () => {
    const team = teams[0];
    renderAt(`/teams/${team.slug}`);

    for (const label of ['Liga-Stufe', 'Gegründet', 'Spieler', 'Region']) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByText(team.tier)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Zurück zu den Teams' })).toHaveAttribute('href', '/teams');
    expect(screen.getByRole('link', { name: 'Alle Teams' })).toHaveAttribute('href', '/teams');
  });

  it('separates substitutes and staff from the line-up and hides empty sections', () => {
    const withExtras = teams.find((t) => t.players.some((p) => p.staffRole))!;
    const without = teams.find((t) => !t.players.some((p) => p.staffRole || p.isSubstitute))!;

    const { container, unmount } = renderAt(`/teams/${withExtras.slug}`);
    expect(screen.getByRole('heading', { name: 'Substitutes & Staff' })).toBeInTheDocument();
    expect(container.querySelectorAll('.players-grid .player-card')).toHaveLength(5);
    expect(screen.queryByRole('heading', { name: 'Errungenschaften' })).not.toBeInTheDocument();
    unmount();

    renderAt(`/teams/${without.slug}`);
    expect(screen.queryByRole('heading', { name: 'Substitutes & Staff' })).not.toBeInTheDocument();
  });

  it('shows the Prime League link only when the league page is known', () => {
    const known = teams.find((t) => t.primeLeague && t.primeLeague.url !== '#')!;
    const placeholder = teams.find((t) => t.primeLeague?.url === '#')!;

    const { unmount } = renderAt(`/teams/${known.slug}`);
    expect(screen.getByRole('link', { name: /Prime League/ })).toHaveAttribute(
      'href',
      known.primeLeague!.url,
    );
    unmount();

    renderAt(`/teams/${placeholder.slug}`);
    expect(screen.queryByRole('link', { name: /Prime League/ })).not.toBeInTheDocument();
  });

  it('renders the safe "Team nicht gefunden" fallback for an unknown slug', () => {
    renderAt('/teams/__this-slug-does-not-exist__');

    // Regression guard: an unknown slug must show the in-page 404 fallback,
    // NOT crash on an undefined team.
    expect(
      screen.getByRole('heading', { name: 'Team nicht gefunden' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Dieses Team existiert nicht.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Alle Teams ansehen' })).toHaveAttribute(
      'href',
      '/teams',
    );
  });
});
