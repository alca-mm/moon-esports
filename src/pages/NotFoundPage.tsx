import Button from '../components/ui/Button';
import { moonStation } from '../components/sky/station';

interface NotFoundPageProps {
  title?: string;
  sub?: string;
  to?: string;
  linkLabel?: string;
}

export default function NotFoundPage({
  title = 'Seite nicht gefunden',
  sub = 'Neumond: Hier ist nichts zu sehen. Die Seite existiert nicht oder wurde verschoben.',
  to = '/',
  linkLabel = 'Zur Startseite',
}: NotFoundPageProps) {
  return (
    <section
      className="not-found"
      {...moonStation({ phase: 0.01, x: 0.5, y: 0.5, r: 0.42, mobile: { x: 0.5, y: 0.5, r: 0.56 } })}
    >
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">{title}</h1>
      <p className="not-found__sub">{sub}</p>
      <Button to={to}>{linkLabel}</Button>
    </section>
  );
}
