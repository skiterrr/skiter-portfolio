import { handleSectionLink } from '../sectionNavigation';

export function SiteFooter({ topId = 'home' }: { topId?: string }) {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__inner">
        <small>© 2026 Skiter</small>
        <a className="site-footer__top link-lift" href={`#${topId}`} onClick={handleSectionLink}>Back to top</a>
      </div>
    </footer>
  );
}
