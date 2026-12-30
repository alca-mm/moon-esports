import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import HomePage from './HomePage';
import { starters, team } from '../data/team';

// Smoke test: HomePage composes several sections that use router links, so it must
// render inside a Router without crashing and expose stable anchor content from the
// hero and the line-up.
describe('HomePage', () => {
  it('renders the hero subtitle and the line-up without crashing', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    // Hero copy is a stable anchor for the landing section.
    expect(screen.getByText(/Ein Team\. Eine Vision\./)).toBeInTheDocument();
    // Team name and starters prove the data-driven section mounted.
    expect(screen.getByRole('heading', { name: team.name, level: 2 })).toBeInTheDocument();
    for (const { gamertag } of starters) {
      expect(screen.getByRole('heading', { name: gamertag, level: 3 })).toBeInTheDocument();
    }
  });
});
