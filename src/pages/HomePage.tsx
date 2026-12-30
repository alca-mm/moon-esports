import HeroSection from '../components/sections/HeroSection';
import TeamPreviewSection from '../components/sections/TeamPreviewSection';
import AboutPreviewSection from '../components/sections/AboutPreviewSection';
import ContactCtaSection from '../components/sections/ContactCtaSection';

// One lunation: solar eclipse, waxing moon over the three teams, daylight, lunar eclipse.
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TeamPreviewSection />
      <AboutPreviewSection />
      <ContactCtaSection />
    </>
  );
}
