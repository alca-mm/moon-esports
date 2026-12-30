import { useState, type FormEvent } from 'react';
import PageHero from '../components/layout/PageHero';
import Button from '../components/ui/Button';
import { buildContactMailto } from '../data/contact';
import { operator } from '../data/operator';
import { team } from '../data/team';

function ContactForm({ to }: { to: string }) {
  const [submitted, setSubmitted] = useState(false);

  // No backend: the visitor's own mail program sends the message.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // "required" accepts spaces, so trim first and let the browser check again.
    for (const el of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')) {
      el.value = el.value.trim();
    }
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? '');
    window.location.href = buildContactMailto(to, {
      name: field('name'),
      email: field('email'),
      subject: field('subject'),
      message: field('message'),
    });
    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" type="text" placeholder="Dein Name" required />
        <span className="contact-field__error">Bitte gib deinen Namen ein.</span>
      </div>
      <div className="contact-field">
        <label htmlFor="email">E-Mail</label>
        <input id="email" name="email" autoComplete="email" type="email" placeholder="deine@email.de" required />
        <span className="contact-field__error">Bitte gib eine gültige E-Mail-Adresse ein.</span>
      </div>
      <div className="contact-field contact-field--wide">
        <label htmlFor="subject">Betreff</label>
        <input id="subject" name="subject" type="text" placeholder="Worum geht es?" />
      </div>
      <div className="contact-field contact-field--wide">
        <label htmlFor="message">Nachricht</label>
        <textarea id="message" name="message" rows={5} placeholder="Deine Nachricht..." required />
        <span className="contact-field__error">Bitte schreib eine Nachricht.</span>
      </div>
      <div className="contact-field--wide">
        <Button type="submit">Nachricht senden</Button>
      </div>
      <p className="contact-status contact-field--wide" role="status">
        {submitted && (
          <>
            Dein E-Mail-Programm sollte sich jetzt mit der fertigen Nachricht öffnen.
            Falls nicht, schreib uns direkt an {to}.
          </>
        )}
      </p>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        short
        title="Kontakt"
        sub={operator
          ? 'Fragen, Bewerbungen, Sponsoring oder Kooperationen – wir freuen uns auf deine Nachricht.'
          : 'Hier entsteht der Weg zu uns.'}
        moon={{ phase: 0.75, x: 0.8, y: 0.3, r: 0.2, mobile: { x: 0.82, y: 0.2, r: 0.18 } }}
      />

      <section className="regolith regolith--horizon contact-section">
        <div className="container">
          {operator ? (
            <div className="contact-grid">
              <ContactForm to={operator.email} />
              <p className="contact-mail">
                Oder direkt per E-Mail:<br />
                <a href={`mailto:${operator.email}`}>{operator.email}</a>
              </p>
            </div>
          ) : (
            <div className="contact-pending">
              <h2>Noch keine Kontaktadresse</h2>
              <p>
                Unsere E-Mail-Adresse ist noch nicht bestätigt. Damit keine Nachricht verloren
                geht, öffnen wir das Kontaktformular erst danach.
              </p>
              <p>Die Teamseite von {team.name} findest du schon jetzt in der Prime League.</p>
              <div className="actions">
                <Button href={team.primeLeagueUrl}>Prime League</Button>
                <Button to="/team" variant="ghost">Zum Team</Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
