import Button from '../components/ui/Button';
import { moonStation } from '../components/sky/station';

export default function NotFoundPage() {
  return (
    <section
      className="not-found"
      {...moonStation({ phase: 0.01, x: 0.5, y: 0.5, r: 0.42, mobile: { x: 0.5, y: 0.5, r: 0.56 } })}
    >
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">Seite nicht gefunden</h1>
      <p className="not-found__sub">
        Neumond: Hier ist nichts zu sehen. Die Seite existiert nicht oder wurde verschoben.
      </p>
      <Button to="/">Zur Startseite</Button>
    </section>
  );
}
