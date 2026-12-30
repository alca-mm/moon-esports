import { useState, type FormEvent } from 'react';
import PageHero from '../components/layout/PageHero';
import Button from '../components/ui/Button';
import { buildContactMailto, CONTACT_EMAIL } from '../data/contact';

export default function ContactPage() {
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
    window.location.href = buildContactMailto({
      name: field('name'),
      email: field('email'),
      subject: field('subject'),
      message: field('message'),
    });
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        short
        title="Kontakt"
        sub="Fragen, Bewerbungen, Sponsoring oder Kooperationen – wir freuen uns auf deine Nachricht."
        moon={{ phase: 0.75, x: 0.8, y: 0.3, r: 0.2, mobile: { x: 0.82, y: 0.2, r: 0.18 } }}
      />

      <section className="regolith regolith--horizon contact-section">
        <div className="container contact-grid">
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
                  Falls nicht, schreib uns direkt an {CONTACT_EMAIL}.
                </>
              )}
            </p>
          </form>

          <dl className="contact-channels">
            <div>
              <dt>E-Mail</dt>
              <dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd>
            </div>
            {/* Unverified accounts: plain text, no links. */}
            <div>
              <dt>Discord</dt>
              <dd>discord.gg/moon-esports</dd>
            </div>
            <div>
              <dt>Twitter / X</dt>
              <dd>@MoonEsportsGG</dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>@moonesports.gg</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
