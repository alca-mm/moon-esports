import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import Button from './Button';

// Smoke test: Button renders a <Link> when given a to prop, otherwise a <button>.
// Regressions pinned: element type, base class presence, and variant class.
describe('Button', () => {
  it('renders a router Link with btn classes when given a to prop', () => {
    render(
      <MemoryRouter>
        <Button to="/teams">Go</Button>
      </MemoryRouter>,
    );
    const link = screen.getByRole('link', { name: 'Go' });
    expect(link).toBeInTheDocument();
    expect(link.className).toContain('btn');
    expect(link.className).toContain('btn--primary');
  });

  it('renders a button element by default', () => {
    render(<Button>Click</Button>);
    expect(screen.getByRole('button', { name: 'Click' })).toBeInTheDocument();
  });

  it('applies btn--ghost class for ghost variant', () => {
    render(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByRole('button', { name: 'Ghost' }).className).toContain(
      'btn--ghost',
    );
  });
});
