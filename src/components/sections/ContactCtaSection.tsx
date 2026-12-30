import { operator } from '../../data/operator';
import { team } from '../../data/team';
import { moonStation } from '../sky/station';
import Button from '../ui/Button';

export default function ContactCtaSection() {
  return (
    <section
      className="contact-cta"
      {...moonStation({
        phase: 0.5, umbra: 1, x: 0.5, y: 1.04, r: 0.48,
        mobile: { x: 0.5, y: 0.96, r: 0.62 },
      })}
    >
      <div className="container">
        {operator ? (
          <>
            <h2>Bereit, Teil von Moon zu werden?</h2>
            <p>
              Ob Spieler-Bewerbung, Sponsoring oder Kooperation – wir freuen uns
              auf deine Nachricht.
            </p>
            <div className="actions">
              <Button to="/contact">Kontakt aufnehmen</Button>
              <Button to="/team" variant="ghost">Zum Team</Button>
            </div>
          </>
        ) : (
          // Without a confirmed address nobody is invited to write.
          <>
            <h2>Begleite uns durch die Liga.</h2>
            <p>Die Teamseite von {team.name} findest du in der Prime League.</p>
            <div className="actions">
              <Button href={team.primeLeagueUrl}>Prime League</Button>
              <Button to="/team" variant="ghost">Zum Team</Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
