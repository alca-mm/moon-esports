import Button from '../ui/Button';
import { moonStation } from '../sky/station';

export default function ContactCtaSection() {
  return (
    <section
      className="contact-cta"
      {...moonStation({
        phase: 0.5, umbra: 1, x: 0.5, y: 0.98, r: 0.48,
        mobile: { x: 0.5, y: 0.88, r: 0.62 },
      })}
    >
      <div className="container">
        <h2>Bereit, Teil von Moon zu werden?</h2>
        <p>
          Ob Spieler-Bewerbung, Sponsoring oder Kooperation – wir freuen uns
          auf deine Nachricht.
        </p>
        <div className="actions">
          <Button to="/contact">Kontakt aufnehmen</Button>
          <Button to="/teams" variant="ghost">Teams ansehen</Button>
        </div>
      </div>
    </section>
  );
}
