import SplitText from './react-bits/SplitText';
import './ContactSection.css';

const methods = [
  { label: 'X', detail: '@skiterdzn', href: 'https://x.com/skiterdzn' },
  { label: 'Email', detail: 'ilibasicnikola10@gmail.com', href: 'mailto:ilibasicnikola10@gmail.com' },
  { label: 'Discord', detail: '@skiterrrr' },
  { label: 'Payhip', detail: 'skiter', href: 'https://payhip.com/skiter' },
  { label: 'Behance', detail: 'skiterdzn', href: 'https://www.behance.net/skiterdzn' },
];

function ContactSection() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <SplitText
        id="contact-title"
        tag="h2"
        text="Let’s work together"
        className="hero__title contact__title"
        delay={45}
        duration={0.85}
      />

      <div className="contact__card">
        <div className="contact__copy">
          <p>Looking to take your content to the next level?</p>
          <p>Let’s create a thumbnail that will do that.</p>
          <p>Send me the video title or the thumbnail idea. I will reply within 24h.</p>
        </div>
        <ul className="contact__methods" aria-label="Contact methods">
          {methods.map(({ label, detail, href }) => {
            const Row = href ? 'a' : 'div';
            const opensNewTab = href?.startsWith('https://');
            return (
              <li key={label}>
                <Row
                  className={href ? 'contact__method link-lift-trigger' : 'contact__method'}
                  href={href}
                  target={opensNewTab ? '_blank' : undefined}
                  rel={opensNewTab ? 'noopener noreferrer' : undefined}
                >
                  <strong className={href ? 'link-lift' : undefined}>{label}</strong>
                  <span className={href ? 'link-lift' : undefined}>{detail}</span>
                </Row>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export { ContactSection };
