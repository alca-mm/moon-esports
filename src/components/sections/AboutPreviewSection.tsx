import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import { lineup, staff } from '../../data/team';

const facts = [
  { label: 'Gegründet', value: '2022' },
  { label: 'Region', value: 'DACH' },
  { label: 'Kader', value: `${lineup.length} Spieler, ${staff.length} Coach` },
];

export default function AboutPreviewSection() {
  return (
    <section className="regolith regolith--horizon section">
      <div className="container about-preview">
        <SectionHeading title="Mehr als ein Esports-Team." />
        <div>
          <p className="about-preview__body">
            Moon Esports wurde 2022 mit dem Ziel gegründet, eine nachhaltige,
            spielerorientierte Organisation in der deutschsprachigen League-of-Legends-Szene
            aufzubauen. Wir stehen für faire Strukturen, professionelles Coaching und
            echte Entwicklungsperspektiven.
          </p>
          <dl className="facts">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Button to="/about">Unsere Geschichte</Button>
        </div>
      </div>
    </section>
  );
}
