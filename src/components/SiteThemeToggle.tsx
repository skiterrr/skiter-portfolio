import { ThemeToggle } from './motion/ThemeToggle';
import GlassSurface from './react-bits/GlassSurface';

export const siteGlassAppearance = { backgroundOpacity: 0.1, displace: 0.5 };

export function SiteThemeToggle({ standalone = false }: { standalone?: boolean }) {
  return (
    <div className={`site-theme-toggle-frame${standalone ? ' site-theme-toggle-frame--standalone' : ''}`}>
      <GlassSurface className="site-nav-glass" width="100%" height="100%" borderRadius={38} {...siteGlassAppearance}>
        <ThemeToggle variant="circle" className="site-theme-toggle" iconClassName="site-theme-toggle__icon" />
      </GlassSurface>
    </div>
  );
}
