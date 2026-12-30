import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactPage from './ContactPage';
import { buildContactMailto } from '../data/contact';

// jsdom cannot navigate to mailto:, but it can follow a hash link.
vi.mock('../data/contact', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../data/contact')>()),
  buildContactMailto: vi.fn(() => '#mailto-opened'),
}));

// Smoke test: ContactPage must render the h1 heading, all four labelled form fields,
// the submit button, and the displayed contact e-mail address.
// Regressions pinned: form accessibility (label/input associations) and key copy.
describe('ContactPage', () => {
  it('renders the page heading, all form fields, submit button, and contact e-mail', () => {
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    // Page heading
    expect(
      screen.getByRole('heading', { name: 'Kontakt', level: 1 }),
    ).toBeInTheDocument();

    // Form fields are accessible via their <label htmlFor> associations
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('E-Mail')).toBeInTheDocument();
    expect(screen.getByLabelText('Betreff')).toBeInTheDocument();
    expect(screen.getByLabelText('Nachricht')).toBeInTheDocument();

    // Submit button
    expect(
      screen.getByRole('button', { name: 'Nachricht senden' }),
    ).toBeInTheDocument();

    // Displayed contact e-mail address
    expect(screen.getByRole('link', { name: 'contact@moon-esports.gg' })).toHaveAttribute(
      'href',
      'mailto:contact@moon-esports.gg',
    );
  });

  it('opens the mail program with the entered values and says so', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('status')).toBeEmptyDOMElement();

    await user.type(screen.getByLabelText('Name'), 'Luna');
    await user.type(screen.getByLabelText('E-Mail'), 'luna@example.com');
    await user.type(screen.getByLabelText('Nachricht'), ' Hallo ');
    await user.click(screen.getByRole('button', { name: 'Nachricht senden' }));

    expect(buildContactMailto).toHaveBeenCalledWith({
      name: 'Luna',
      email: 'luna@example.com',
      subject: '',
      message: 'Hallo',
    });
    expect(window.location.hash).toBe('#mailto-opened');
    expect(screen.getByRole('status')).toHaveTextContent('Dein E-Mail-Programm');
  });

  it('does not send a message of only spaces', async () => {
    vi.mocked(buildContactMailto).mockClear();
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );
    await user.type(screen.getByLabelText('Name'), 'Luna');
    await user.type(screen.getByLabelText('E-Mail'), 'luna@example.com');
    await user.type(screen.getByLabelText('Nachricht'), '   ');
    await user.click(screen.getByRole('button', { name: 'Nachricht senden' }));

    expect(buildContactMailto).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
