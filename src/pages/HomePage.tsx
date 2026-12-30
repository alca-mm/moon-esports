import HeroSection from '../components/sections/HeroSection';
import LineupSection from '../components/sections/LineupSection';
import AboutPreviewSection from '../components/sections/AboutPreviewSection';
import ContactCtaSection from '../components/sections/ContactCtaSection';

// One lunation: solar eclipse, moon that waxes with every starter, daylight, lunar eclipse.
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LineupSection />
      <AboutPreviewSection />
      <ContactCtaSection />
    </>
  );
}
