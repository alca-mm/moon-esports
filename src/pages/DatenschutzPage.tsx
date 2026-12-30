import PageHero from '../components/layout/PageHero';
import { operator } from '../data/operator';

const toc = [
  ['verantwortlicher', 'Verantwortlicher'],
  ['hosting', 'Hosting bei GitHub Pages'],
  ['speicher', 'Cookies, Statistik und Browserspeicher'],
  ['links', 'Links zu anderen Seiten'],
  ['kontaktaufnahme', 'Kontaktaufnahme'],
  ['rechte', 'Ihre Rechte'],
];

export default function DatenschutzPage() {
  return (
    <div className="legal-page">
      <PageHero
        short
        title="Datenschutz"
        moon={{ phase: 0.62, x: 0.82, y: 0.28, r: 0.11, mobile: { x: 0.82, y: 0.17, r: 0.11 } }}
      />

      <section className="regolith regolith--horizon section">
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="Inhalt">
            <ul>
              {toc.map(([id, title]) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
          <div className="legal-content">
            <h2 id="verantwortlicher">Verantwortlicher</h2>
            {operator ? (
              <p>
                {operator.name}<br />
                {operator.street}, {operator.city}<br />
                E-Mail: <a href={`mailto:${operator.email}`}>{operator.email}</a>
              </p>
            ) : (
              <p className="missing">
                Name, Anschrift und E-Mail-Adresse des Verantwortlichen sind noch nicht hinterlegt.
              </p>
            )}

            <h2 id="hosting">Hosting bei GitHub Pages</h2>
            <p>
              Diese Website liegt bei GitHub Pages, einem Dienst der GitHub, Inc. in den USA.
              Beim Aufruf überträgt Ihr Browser technisch notwendige Daten an GitHub, darunter
              Ihre IP-Adresse. GitHub speichert die IP-Adresse nach eigenen Angaben aus
              Sicherheitsgründen. Wir selbst erhalten diese Protokolle nicht.
            </p>
            <p>
              Mehr dazu steht in der{' '}
              <a
                href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datenschutzerklärung von GitHub <span className="visually-hidden">(neuer Tab)</span>
              </a>.
            </p>

            <h2 id="speicher">Cookies, Statistik und Browserspeicher</h2>
            <p>
              Diese Website setzt keine Cookies und nutzt keine Statistik- oder Werbedienste.
              Schriften und Bilder, auch die Champion-Bilder, kommen vom selben Server wie die
              Website. Ihr Browser fragt dafür keine weiteren Anbieter an.
            </p>
            <p>
              Damit „Zurück“ an die richtige Stelle führt, merkt sich Ihr Browser im
              Sitzungsspeicher die Scrollposition und zwischen welchen Seiten dieser Website Sie
              gewechselt haben. Diese Angaben verlassen Ihr Gerät nicht und werden gelöscht,
              wenn Sie den Tab schließen.
            </p>

            <h2 id="links">Links zu anderen Seiten</h2>
            <p>
              Spielerprofile und Ergebnisse sind mit OP.GG und der Prime League verlinkt.
              Daten gehen erst dorthin, wenn Sie einen solchen Link öffnen. Dann gelten die
              Datenschutzhinweise des jeweiligen Anbieters.
            </p>

            <h2 id="kontaktaufnahme">Kontaktaufnahme</h2>
            {operator ? (
              <p>
                Das Kontaktformular sendet selbst keine Daten. Es öffnet Ihr E-Mail-Programm mit
                der vorbereiteten Nachricht. Erst wenn Sie diese E-Mail abschicken, erhalten wir
                Ihre Angaben und nutzen sie, um Ihre Anfrage zu beantworten.
              </p>
            ) : (
              <p>
                Zurzeit gibt es auf dieser Website kein Kontaktformular und keine E-Mail-Adresse.
                Sie können uns hier also keine Daten senden.
              </p>
            )}

            <h2 id="rechte">Ihre Rechte</h2>
            <p>
              Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung,
              Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu. Wenn Sie
              glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt
              oder Ihre datenschutzrechtlichen Ansprüche sonst in einer Weise verletzt worden
              sind, können Sie sich bei der Aufsichtsbehörde beschweren.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
