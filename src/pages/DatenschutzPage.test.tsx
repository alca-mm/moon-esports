import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import DatenschutzPage from './DatenschutzPage';

const operator = {
  name: 'Beispiel e. V.', street: 'Weg 1', city: '12345 Ort', email: 'info@example.com', responsible: 'Alex Beispiel',
};
const data = vi.hoisted(() => ({ operator: null as object | null }));
vi.mock('../data/operator', () => data);

const renderPage = () => render(<MemoryRouter><DatenschutzPage /></MemoryRouter>);

describe('DatenschutzPage', () => {
  it('says that the controller is missing and describes no contact form', () => {
    data.operator = null;
    const { container } = renderPage();
    expect(screen.getByRole('heading', { name: 'Datenschutz', level: 1 })).toBeInTheDocument();
    expect(container.querySelectorAll('.missing')).toHaveLength(1);
    expect(screen.getByText(/kein Kontaktformular/)).toBeInTheDocument();
  });

  it('names the controller and the form once the data is there', () => {
    data.operator = operator;
    const { container } = renderPage();
    expect(container.querySelector('.missing')).toBeNull();
    expect(screen.getByRole('link', { name: 'info@example.com' })).toHaveAttribute('href', 'mailto:info@example.com');
    expect(screen.getByText(/Es öffnet Ihr E-Mail-Programm/)).toBeInTheDocument();
  });

  it('points every table of contents link at a heading with the same text', () => {
    const { container } = renderPage();
    const links = screen.getByRole('navigation', { name: 'Inhalt' }).querySelectorAll('a');
    expect(links).toHaveLength(container.querySelectorAll('h2').length);
    for (const link of links) {
      expect(container.querySelector(link.getAttribute('href')!)).toHaveTextContent(link.textContent!);
    }
  });
});
