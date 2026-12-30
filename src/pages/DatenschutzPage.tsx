import PageHero from '../components/layout/PageHero';
import { CONTACT_EMAIL } from '../data/contact';

const toc = [
  ['erklaerung', 'Datenschutzerklärung'],
  ['verantwortlicher', 'Verantwortlicher'],
  ['erhebung', 'Erhebung und Verarbeitung personenbezogener Daten'],
  ['kontaktformular', 'Kontaktformular'],
  ['rechte', 'Ihre Rechte'],
  ['kontakt', 'Kontakt'],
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
            <h2 id="erklaerung">Datenschutzerklärung</h2>
            <p>
              Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir
              verarbeiten Ihre Daten daher ausschließlich auf Grundlage der gesetzlichen
              Bestimmungen (DSGVO, TMG).
            </p>

            <h2 id="verantwortlicher">Verantwortlicher</h2>
            <p>
              Moon Esports GbR<br />
              Musterstraße 1, 12345 Musterstadt<br />
              E-Mail: {CONTACT_EMAIL}
            </p>

            <h2 id="erhebung">Erhebung und Verarbeitung personenbezogener Daten</h2>
            <p>
              Diese Website erhebt und speichert automatisch Informationen in sogenannten
              Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:
              Browsertyp und -version, verwendetes Betriebssystem, Referrer-URL, Hostname
              des zugreifenden Rechners sowie Uhrzeit der Serveranfrage.
            </p>
            <p>
              Diese Daten sind nicht bestimmten Personen zuordenbar. Eine Zusammenführung
              dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
            </p>

            <h2 id="kontaktformular">Kontaktformular</h2>
            <p>
              Wenn Sie uns per Formular Anfragen zukommen lassen, werden Ihre Angaben aus
              dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten
              zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns
              gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>

            <h2 id="rechte">Ihre Rechte</h2>
            <p>
              Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung,
              Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu. Wenn Sie
              glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt
              oder Ihre datenschutzrechtlichen Ansprüche sonst in einer Weise verletzt worden
              sind, können Sie sich bei der Aufsichtsbehörde beschweren.
            </p>

            <h2 id="kontakt">Kontakt</h2>
            <p>
              Bei Fragen zur Erhebung, Verarbeitung oder Nutzung Ihrer personenbezogenen
              Daten wenden Sie sich an: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
