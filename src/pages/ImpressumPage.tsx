import PageHero from '../components/layout/PageHero';
import { CONTACT_EMAIL } from '../data/contact';

export default function ImpressumPage() {
  return (
    <div className="legal-page">
      <PageHero
        short
        title="Impressum"
        moon={{ phase: 0.62, x: 0.82, y: 0.28, r: 0.11, mobile: { x: 0.82, y: 0.17, r: 0.11 } }}
      />

      <section className="regolith regolith--horizon section">
        <div className="container">
          <div className="legal-content">
            <h2>Angaben gemäß § 5 TMG</h2>
            <p>
              Moon Esports GbR<br />
              Musterstraße 1<br />
              12345 Musterstadt<br />
              Deutschland
            </p>

            <h2>Kontakt</h2>
            <p>
              E-Mail: {CONTACT_EMAIL}
            </p>

            <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <p>
              Moon Esports GbR<br />
              Musterstraße 1<br />
              12345 Musterstadt
            </p>

            <h2>Haftungsausschluss</h2>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die
              Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch
              keine Gewähr übernehmen.
            </p>

            <h2>Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
              Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors
              bzw. Erstellers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
