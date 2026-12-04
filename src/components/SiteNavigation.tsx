import { useLayoutEffect, useRef, useState } from 'react';
import { handleSectionLink } from '../sectionNavigation';
import { SharedLayoutBackground } from './motion/SharedLayoutBackground';
import { SiteThemeToggle, siteGlassAppearance } from './SiteThemeToggle';
import GlassSurface from './react-bits/GlassSurface';

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '/work' },
  { label: 'Clients', href: '#clients' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function SiteNavigation({ page = 'home' }: { page?: 'home' | 'work' }) {
  const headerRef = useRef<HTMLElement>(null);
  const [height, setHeight] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const measure = () => setHeight(header.getBoundingClientRect().height);
    let anchor = Math.max(0, window.scrollY);
    let pastTop = anchor > 8;
    let isHidden = false;
    let revealUntil = 0;
    const updateScroll = () => {
      const y = Math.max(0, window.scrollY);
      if ((y > 8) !== pastTop) {
        pastTop = y > 8;
        setScrolled(pastTop);
        if (pastTop) {
          anchor = y;
          revealUntil = performance.now() + 360;
        }
      }

      // Measure from the last high or low point to ignore small scroll reversals.
      anchor = isHidden ? Math.max(anchor, y) : Math.min(anchor, y);
      const nextHidden = y > 12 && (isHidden
        ? anchor - y < 10
        : y - anchor >= 16 && performance.now() >= revealUntil);
      if (nextHidden !== isHidden || y <= 12) anchor = y;
      if (nextHidden !== isHidden) {
        isHidden = nextHidden;
        setHidden(nextHidden);
      }
    };
    measure();
    setScrolled(pastTop);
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
      <header
        className={`site-header${scrolled ? ' site-header--scrolled' : ''}${hidden ? ' site-header--hidden' : ''}`}
        ref={headerRef}
      >
        <div className="site-header__shell">
          <GlassSurface className="site-nav-glass" width="100%" height="100%" borderRadius={38} {...siteGlassAppearance} />
          <nav className="site-header__nav" aria-label="Main navigation">
            <SharedLayoutBackground>
              {navigationItems.map(({ label, href }) => (
                <a
                  key={label}
                  href={page === 'work' && href.startsWith('#') ? (href === '#home' ? '/' : `/${href}`) : href}
                  onClick={page === 'home' && href.startsWith('#') ? handleSectionLink : undefined}
                  aria-current={page === 'work' && href === '/work' ? 'true' : undefined}
                >
                  {label}
                </a>
              ))}
            </SharedLayoutBackground>
          </nav>
        </div>
        <SiteThemeToggle />
      </header>
    </div>
  );
}

export { SiteNavigation };
