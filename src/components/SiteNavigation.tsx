import { useLayoutEffect, useRef, useState } from 'react';
import { handleSectionLink } from '../sectionNavigation';
import { SharedLayoutBackground } from './motion/SharedLayoutBackground';
import GlassSurface from './react-bits/GlassSurface';

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Clients', href: '#clients' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function SiteNavigation() {
  const headerRef = useRef<HTMLElement>(null);
  const [height, setHeight] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const measure = () => setHeight(header.getBoundingClientRect().height);
    const updateScroll = () => setScrolled(window.scrollY > 8);
    measure();
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(header);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', updateScroll);
    };
  }, []);

  return (
    <div style={{ height }}>
      <header className={scrolled ? 'site-header site-header--scrolled' : 'site-header'} ref={headerRef}>
        <GlassSurface
          className="site-header__glass"
          width="100%"
          height="auto"
          borderRadius={38}
          backgroundOpacity={0.1}
          displace={0.5}
        >
          <nav className="site-header__nav" aria-label="Main navigation">
            <SharedLayoutBackground>
              {navigationItems.map(({ label, href }) => href ? (
                <a key={label} href={href} onClick={handleSectionLink}>{label}</a>
              ) : (
                <span key={label} role="link" aria-disabled="true">{label}</span>
              ))}
            </SharedLayoutBackground>
          </nav>
        </GlassSurface>
      </header>
    </div>
  );
}

export { SiteNavigation };
