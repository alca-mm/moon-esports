import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, ScrollRestoration } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import HomePage from '../pages/HomePage';
import TeamsPage from '../pages/TeamsPage';
import TeamDetailPage from '../pages/TeamDetailPage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import ImpressumPage from '../pages/ImpressumPage';
import DatenschutzPage from '../pages/DatenschutzPage';
import NotFoundPage from '../pages/NotFoundPage';

// The view transition swaps the page after the browser has restored the scroll position, so the
// router does it. The hash in the key keeps "back" between anchors of one page working.
const shell = (
  <>
    <PageShell />
    <ScrollRestoration getKey={({ key, hash }) => key + hash} />
  </>
);

// A data router, because <Link viewTransition> does nothing inside <BrowserRouter>.
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={shell}>
      <Route path="/"               element={<HomePage />} />
      <Route path="/teams"          element={<TeamsPage />} />
      <Route path="/teams/:slug"    element={<TeamDetailPage />} />
      <Route path="/about"          element={<AboutPage />} />
      <Route path="/contact"        element={<ContactPage />} />
      <Route path="/impressum"      element={<ImpressumPage />} />
      <Route path="/datenschutz"    element={<DatenschutzPage />} />
      <Route path="*"               element={<NotFoundPage />} />
    </Route>,
  ),
  { basename: '/moon-esports' },
);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
