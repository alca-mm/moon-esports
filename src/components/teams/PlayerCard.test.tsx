import { fireEvent, render, screen } from '@testing-library/react';
import { type Player } from '../../types/teams';
import PlayerCard from './PlayerCard';

// PlayerCard receives heterogeneous data: most fields on Player are optional.
// These tests are the null-safety net that proves optional fields STAY optional
// and the documented fallbacks STAY safe. Fixtures are built locally on purpose
// (no dependency on the real data) so behavior is pinned regardless of content.

describe('PlayerCard', () => {
  it('renders a minimal player (only id + gamertag) without crashing', () => {
    const player: Player = { id: 'min-1', gamertag: 'Moonshadow' };

    const { container } = render(<PlayerCard player={player} />);

    // Gamertag is shown (name bar + hover panel -> appears more than once).
    expect(screen.getAllByText('Moonshadow').length).toBeGreaterThan(0);
    // No splashImage -> initials fallback ("MO") instead of an <img>.
    expect(screen.getByText('MO')).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
    // Nothing known -> no empty detail list either.
    expect(container.querySelector('dl')).toBeNull();
    // No role / staffRole / isSubstitute -> no role badge is rendered.
    expect(container.querySelector('.role-badge')).toBeNull();
  });

  it('renders no link for a placeholder "#" profile and makes the card itself focusable', () => {
    const player: Player = {
      id: 'sub-1',
      gamertag: 'Benchy',
      socials: { opgg: '#' },
    };

    render(<PlayerCard player={player} />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    // Without a link the card takes focus, otherwise keyboards could not open the panel.
    expect(screen.getByRole('group', { name: 'Benchy' })).toHaveAttribute('tabindex', '0');
  });

  it('renders a real op.gg value as an external link opened in a new tab', () => {
    const url = 'https://op.gg/de/lol/summoners/euw/Example';
    const player: Player = {
      id: 'real-1',
      gamertag: 'Starlight',
      socials: { opgg: url },
    };

    render(<PlayerCard player={player} />);

    const opgg = screen.getByRole('link', { name: 'OP.GG von Starlight (neuer Tab)' });
    expect(opgg).toHaveAttribute('href', url);
    expect(opgg).toHaveAttribute('target', '_blank');
    // The link is the tab stop, so the card must not add a second one.
    expect(screen.getByRole('group', { name: 'Starlight' })).not.toHaveAttribute('tabindex');
  });

  it('renders provided non-op.gg socials (e.g. Twitch) as external links', () => {
    const twitch = 'https://twitch.tv/example';
    const player: Player = {
      id: 'soc-1',
      gamertag: 'Comet',
      socials: { twitch },
    };

    render(<PlayerCard player={player} />);

    const link = screen.getByRole('link', { name: 'Twitch von Comet (neuer Tab)' });
    expect(link).toHaveAttribute('href', twitch);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('names champion, skin, country and age, because the art itself has no alt text', () => {
    const player: Player = {
      id: 'full-1',
      gamertag: 'Halo',
      role: 'Mid',
      nationality: 'AT',
      age: 21,
      champion: 'Ahri',
      skinName: 'Immortalized Legend Ahri',
      splashImage: '/splash/Ahri_86.jpg',
    };

    const { container } = render(<PlayerCard player={player} />);

    for (const text of ['Ahri', 'Immortalized Legend Ahri', 'Österreich', '21 Jahre']) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(container.querySelector('.role-badge--Mid')).not.toBeNull();
    // Small portrait by default, the large splash art only for wide screens.
    expect(container.querySelector('img')).toHaveAttribute('src', '/loading/Ahri_86.jpg');
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
    expect(container.querySelector('source')).toHaveAttribute('srcset', '/splash/Ahri_86.jpg');
  });

  it('shows a country code without a known name as it is', () => {
    render(<PlayerCard player={{ id: 'nat-1', gamertag: 'Orbit', nationality: 'DACH' }} />);
    expect(screen.getByText('DACH')).toBeInTheDocument();
  });

  it('falls back to the initials when the splash image fails to load', () => {
    const player: Player = { id: 'img-1', gamertag: 'Eclipse', splashImage: '/broken.jpg' };

    const { container } = render(<PlayerCard player={player} />);
    fireEvent.error(container.querySelector('img')!);

    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText('EC')).toBeInTheDocument();
  });

  it('shows the status of a substitute without a role badge', () => {
    const player: Player = {
      id: 'sub-2',
      gamertag: 'Reserve',
      role: 'Support',
      isSubstitute: true,
    };

    const { container } = render(<PlayerCard player={player} />);

    // Substitutes show their status ("Substitute"), not the role badge.
    expect(screen.getByText('Substitute')).toBeInTheDocument();
    expect(container.querySelector('.role-badge')).toBeNull();
  });
});
