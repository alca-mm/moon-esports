import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { startSky } from './engine';

/** The night sky behind the whole site. Sections steer the moon with moonStation(). */
export default function Sky() {
  const root = useRef<HTMLDivElement>(null);
  const sky = useRef<ReturnType<typeof startSky>>(undefined);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!('ResizeObserver' in window)) return; // unit tests run without layout
    sky.current = startSky(root.current!);
    return () => sky.current?.stop();
  }, []);

  useEffect(() => sky.current?.collect(), [pathname]);

  return (
    <div className="sky" aria-hidden="true" ref={root}>
      <div className="sky-stars">
        <canvas />
        <canvas />
        <canvas />
        <canvas />
      </div>
      <div className="sky-flat" />
      <canvas className="sky-moon" />
    </div>
  );
}
