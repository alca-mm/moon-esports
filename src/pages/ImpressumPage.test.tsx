import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import ImpressumPage from './ImpressumPage';

const operator = {
  name: 'Beispiel e. V.', representative: 'Kim Beispiel', street: 'Weg 1', city: '12345 Ort', email: 'info@example.com', responsible: 'Alex Beispiel',
};
const data = vi.hoisted(() => ({ operator: null as object | null }));
vi.mock('../data/operator', () => data);

const renderPage = () => render(<MemoryRouter><ImpressumPage /></MemoryRouter>);

// Regressions pinned: the required headings, and that missing details are named
// as missing instead of being filled with a placeholder.
describe('ImpressumPage', () => {
  it('names every missing detail while the operator is unknown', () => {
    data.operator = null;
    const { container } = renderPage();
    expect(screen.getByRole('heading', { name: 'Impressum', level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Angaben gemäß § 5 DDG', level: 2 })).toBeInTheDocument();
    expect(container.querySelectorAll('.missing')).toHaveLength(3);
  });

  it('shows the operator once the data is there', () => {
    data.operator = operator;
    const { container } = renderPage();
    expect(container.querySelector('.missing')).toBeNull();
    expect(screen.getByText(/Beispiel e\. V\./)).toBeInTheDocument();
    expect(screen.getByText(/Vertreten durch: Kim Beispiel/)).toBeInTheDocument();
    expect(screen.getByText(/Alex Beispiel/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'info@example.com' })).toHaveAttribute('href', 'mailto:info@example.com');
  });
});
