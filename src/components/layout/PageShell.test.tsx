import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PageShell from './PageShell';

// PageShell is the layout route around every page. Regressions pinned: the title
// follows the route, and only a click navigation scrolls up and moves the focus.
describe('PageShell', () => {
  it('updates the title and moves focus to <main> after a click navigation', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    render(
      <MemoryRouter>
        <Routes>
          <Route element={<PageShell />}>
            <Route path="/" element={<h1>Start</h1>} />
            <Route path="/impressum" element={<h1>Ziel</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    // First load: the browser keeps control of focus and scroll position.
    expect(document.title).toBe('Moon Esports – League of Legends Organisation');
    expect(document.body).toHaveFocus();
    expect(scrollTo).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('link', { name: 'Impressum' }));

    expect(screen.getByRole('heading', { name: 'Ziel' })).toBeInTheDocument();
    expect(document.title).toBe('Impressum – Moon Esports');
    expect(screen.getByRole('main')).toHaveFocus();
    expect(scrollTo).toHaveBeenCalledOnce();
    scrollTo.mockRestore();
  });
});
