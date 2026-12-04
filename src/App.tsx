import { useLayoutEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { heroThumbnails } from './assets/heroThumbnails';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { SiteFooter } from './components/SiteFooter';
import FlexCarousel from './components/react-bits/FlexCarousel';
import Grainient from './components/react-bits/Grainient';
import SpecularButton from './components/react-bits/SpecularButton';
import SplitText from './components/react-bits/SplitText';
import { SiteNavigation } from './components/SiteNavigation';
import { handleSectionLink, scrollToSection } from './sectionNavigation';

const emberColors = ['#120f17', '#2a0f0a', '#9a3412', '#f97316', '#fed7aa'];
const daylightColors = ['#fff1e2', '#f9e4ce', '#f5c5a0', '#efaa82', '#ffe2c6'];

const achievements = [
  ['6+', 'years of experience'],
  ['3,000+', 'thumbnails created'],
  ['200+ million', 'views generated'],
];

function App() {
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === 'light';
  const galleryRef = useRef<HTMLElement>(null);
  const [carouselBend, setCarouselBend] = useState(0.08);

  useLayoutEffect(() => {
    const section = window.location.hash.slice(1);
    if (section) scrollToSection(section);
  }, []);

  useLayoutEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    // The lens scales with width. Limit its bend using the available vertical space.
    const fitCarouselBend = () => {
      if (gallery.clientWidth > 0) {
        setCarouselBend(Math.min(0.22, (0.3 * gallery.clientHeight) / gallery.clientWidth));
      }
    };

    fitCarouselBend();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(fitCarouselBend);
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <div className="portfolio" id="home">
        <div className="hero-backdrop" aria-hidden="true">
          <Grainient
            colors={light ? daylightColors : emberColors}
            grainAmount={0.08}
            grainSize={1.2}
            speed={0}
            grainAnimated={false}
            interactive={false}
            clickSwirl={false}
            intro={false}
            dpr={1}
          />
        </div>
        <SiteNavigation />
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__intro">
            <SplitText
              id="hero-title"
              tag="h1"
              text="Skiter"
              className="hero__title"
              trigger="load"
              delay={55}
              duration={0.85}
            />
            <SplitText
              text="thumbnail designer"
              className="hero__subtitle"
              trigger="load"
              delay={28}
              duration={0.9}
            />
          </div>

          <figure ref={galleryRef} className="hero-gallery" aria-label="Thumbnail portfolio" tabIndex={-1}>
            <FlexCarousel
              items={heroThumbnails}
              cardHeight={0.64}
              bend={carouselBend}
              gap={16}
              radius={10}
              intro="none"
              autoplay
              interval={3}
              lazyImages
              captions={false}
              captureWheel={false}
            />
          </figure>

          <div className="hero__closing">
            <ul className="hero__achievements" aria-label="Achievements">
              {achievements.map(([value, label]) => (
                <li key={label}><strong>{value}</strong> {label}</li>
              ))}
            </ul>

            <div className="hero__actions">
              <SpecularButton
                  size="md"
                  radius={40}
                  tint={light ? '#120f17' : '#120f17'}
                  tintOpacity={light ? 0.82 : 0.25}
                  textColor="#fff2e4"
                  lineColor={light ? '#080712' : '#120f17'}
                  baseColor={light ? '#080712' : '#120f17'}
                  intensity={0.95}
                  idleIntensity={0.35}
                  shineSize={45}
                  shineFade={40}
                  thickness={4}
                  glow={2}
                  followMouse
                  proximity={250}
                  onClick={() => window.location.assign('/work')}
              >
                My Work
              </SpecularButton>
              <a className="hero-contact link-lift" href="#contact" onClick={handleSectionLink}>Get in touch</a>
            </div>
          </div>
        </section>
      </div>
      <ClientsSection />
      <AchievementsSection />
      <AboutSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}

export default App;
