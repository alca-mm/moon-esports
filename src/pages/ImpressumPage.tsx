import PageHero from '../components/layout/PageHero';
import { operator } from '../data/operator';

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
            <h2>Angaben gemäß § 5 DDG</h2>
            {operator ? (
              <p>
                {operator.name}<br />
                {operator.street}<br />
                {operator.city}
                {operator.representative && <><br />Vertreten durch: {operator.representative}</>}
              </p>
            ) : (
              <p className="missing">Name und Anschrift des Betreibers sind noch nicht hinterlegt.</p>
            )}

            <h2>Kontakt</h2>
            {operator ? (
              <p>E-Mail: <a href={`mailto:${operator.email}`}>{operator.email}</a></p>
            ) : (
              <p className="missing">Eine bestätigte E-Mail-Adresse gibt es noch nicht.</p>
            )}

            <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            {operator ? (
              <p>
                {operator.responsible}<br />
                {operator.street}<br />
                {operator.city}
              </p>
            ) : (
              <p className="missing">Die verantwortliche Person ist noch nicht hinterlegt.</p>
            )}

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
