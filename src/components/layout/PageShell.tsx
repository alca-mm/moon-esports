import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { getPageTitle } from '../../routes/pageMeta';
import Sky from '../sky/Sky';
import Navbar from './Navbar';
import Footer from './Footer';

export default function PageShell() {
  const { pathname, key } = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef<HTMLElement>(null);

  // Layout effect: the view transition must capture the new page already scrolled to the top.
  useLayoutEffect(() => {
    document.title = getPageTitle(pathname);
    // POP is the first load or back/forward: the browser restores the position itself.
    if (navigationType === 'POP') return;
    window.scrollTo(0, 0);
    // Moves keyboard and screen-reader users to the new page instead of the old link.
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, key, navigationType]);

  return (
    <>
      <a className="skip-link" href="#main">Zum Inhalt springen</a>
      <Sky />
      <Navbar />
      <div className="page">
        <main id="main" ref={mainRef} tabIndex={-1}><Outlet /></main>
        <Footer />
      </div>
    </>
  );
}
