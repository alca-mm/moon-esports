import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import ContactCtaSection from './ContactCtaSection';
import { team } from '../../data/team';

const data = vi.hoisted(() => ({ operator: null as object | null }));
vi.mock('../../data/operator', () => data);

const renderSection = () => render(<MemoryRouter><ContactCtaSection /></MemoryRouter>);

// The closing call to action. Regression pinned: nobody is invited to write
// as long as there is no confirmed address.
describe('ContactCtaSection', () => {
  it('leads to the league and the team while there is no contact address', () => {
    data.operator = null;
    renderSection();
    expect(screen.getByRole('link', { name: 'Prime League (neuer Tab)' })).toHaveAttribute('href', team.primeLeagueUrl);
    expect(screen.getByRole('link', { name: 'Zum Team' })).toHaveAttribute('href', '/team');
    expect(screen.queryByRole('link', { name: 'Kontakt aufnehmen' })).not.toBeInTheDocument();
  });

  it('invites to write once the operator is known', () => {
    data.operator = {};
    renderSection();
    expect(screen.getByRole('heading', { name: 'Bereit, Teil von Moon zu werden?' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Kontakt aufnehmen' })).toHaveAttribute('href', '/contact');
  });
});
