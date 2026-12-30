import Button from '../ui/Button';
import { moonOnHover, moonStation } from '../sky/station';

export default function HeroSection() {
  return (
    <section
      className="hero"
      {...moonStation({
        phase: 0, eclipse: 1, x: 0.5, y: 0.41, r: 0.25,
        mobile: { x: 0.5, y: 0.32, r: 0.34 },
      })}
    >
      {/* On wide screens the eclipse stands between the two O; the label keeps it one word for screen readers. */}
      <h1 className="hero__title" aria-label="MOON ESPORTS">
        <span className="hero__word"><span>MO</span><span>ON</span></span>{' '}
        <span className="hero__org">ESPORTS</span>
      </h1>
      <div className="hero__foot container">
        <p className="hero__subtitle">
          Ein Team. Eine Vision. Wir entwickeln die nächste Generation
          professioneller LoL-Spieler in der DACH-Region.
        </p>
        <div className="actions">
          {/* Pointing at the way in lets the first sunlight out: the diamond ring. */}
          <span {...moonOnHover({ phase: 0.006, eclipse: 0.94 })}><Button to="/team">Zum Team</Button></span>
          <Button to="/about" variant="ghost">Mehr erfahren</Button>
        </div>
      </div>
    </section>
  );
}
