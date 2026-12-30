import PageHero from '../components/layout/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { moonStation } from '../components/sky/station';

const values = [
  {
    title: 'Leistung',
    desc: 'Wir trainieren hart, analysieren konsequent und streben auf jeder Ebene nach dem höchsten Niveau.',
  },
  {
    title: 'Teamgeist',
    desc: 'Zusammenhalt und gegenseitiger Respekt sind die Basis unserer Spielerkultur – im Spiel und außerhalb.',
  },
  {
    title: 'Entwicklung',
    desc: 'Jeder Spieler verdient eine echte Perspektive. Wir investieren in Menschen, nicht nur in Ergebnisse.',
  },
  {
    title: 'Integrität',
    desc: 'Faire Strukturen, transparente Kommunikation und klare Werte bestimmen alles, was wir tun.',
  },
];

const valuesMoon = moonStation({ phase: 0.46, x: 0.88, y: 0.5, r: 0.3, mobile: { x: 0.9, y: 0.2, opacity: 0.25 } });

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Über Moon Esports"
        sub="Eine Organisation, die Esport ernst nimmt – für Spieler, Fans und die Szene."
        moon={{ phase: 0.36, x: 0.77, y: 0.46, r: 0.38, mobile: { x: 0.74, y: 0.3, r: 0.36 } }}
      />

      {/* Already here, so that the moon has dimmed before the values scroll over it. */}
      <section className="regolith regolith--horizon section" {...valuesMoon}>
        <div className="container">
          <p className="about-lead">
            Moon Esports wurde 2022 gegründet, um eine nachhaltige, spielerorientierte
            Esports-Organisation in der DACH-Region aufzubauen. Unser Fokus liegt auf
            League of Legends – dem meistgespielten PC-Spiel Europas.
          </p>
          <div className="about-body">
            <p>
              Mit drei Teams auf unterschiedlichen Leistungsebenen bieten wir Talenten in
              jeder Phase ihrer Karriere einen Platz. Von MOON Mothlings, das sich gerade im
              Aufbau befindet, über EnviXus Luna im Gold- und Platin-Bereich bis zu Nightlights
              auf Emerald- und Diamond-Niveau.
            </p>
            <p>
              Wir glauben daran, dass Esport mehr ist als Ergebnisse. Professionelles
              Coaching, mentale Stärke und ein positives Teamumfeld sind genauso wichtig
              wie mechanisches Können. Dieser Ansatz prägt alles, was wir tun.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section"
        {...valuesMoon}
      >
        <div className="container">
          <SectionHeading
            title="Was uns antreibt"
            sub="Diese vier Grundsätze bestimmen, wie wir als Organisation denken, handeln und wachsen."
          />
          <ul className="about-values">
            {values.map(({ title, desc }) => (
              <li key={title}>
                <h3 className="about-values__word sweep">{title}</h3>
                <p className="about-values__desc">{desc}</p>
              </li>
            ))}
          </ul>
          <div className="actions">
            <Button to="/contact">Kontakt aufnehmen</Button>
          </div>
        </div>
      </section>
    </>
  );
}
