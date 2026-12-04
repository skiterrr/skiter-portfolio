import { Copy, ExternalLink } from 'lucide-react';
import { AnimatedToastStack, useAnimatedToastStack } from './motion/AnimatedToastStack';
import SplitText from './react-bits/SplitText';
import './ContactSection.css';

const methods = [
  { label: 'X', detail: '@skiterdzn', href: 'https://x.com/skiterdzn' },
  { label: 'Email', detail: 'ilibasicnikola10@gmail.com', href: 'mailto:ilibasicnikola10@gmail.com' },
  { label: 'Discord', detail: 'skiterrrr' },
  { label: 'Payhip', detail: 'skiter', href: 'https://payhip.com/skiter' },
  { label: 'Behance', detail: 'skiterdzn', href: 'https://www.behance.net/skiterdzn' },
];

function ContactSection() {
  const { toasts, showToast, dismissToast, pause, resume } = useAnimatedToastStack({
    defaultDuration: 2600,
    limit: 1,
  });

  const copyDiscord = async (detail: string) => {
    const username = detail.replace(/^@/, '');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(username);
      } else {
        const input = document.createElement('textarea');
        input.value = username;
        input.readOnly = true;
        input.style.cssText = 'position: fixed; top: 0; left: 0; opacity: 0';
        const focused = document.activeElement;
        document.body.appendChild(input);
        try {
          input.select();
          input.setSelectionRange(0, username.length);
          if (!document.execCommand('copy')) throw new Error('Copy failed');
        } finally {
          input.remove();
          if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
        }
      }
      showToast({ title: 'Copied to clipboard', status: 'success' });
    } catch {
      showToast({ title: 'Could not copy username', status: 'error' });
    }
  };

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
            if (!href) {
              return (
                <li key={label}>
                  <button className="contact__method contact__copy-button link-lift-trigger" type="button" aria-label={`Copy Discord username ${detail}`} onClick={() => void copyDiscord(detail)}>
                    <strong>{label}</strong>
                    <span className="contact__method-detail">
                      <Copy className="contact__method-icon contact__copy-icon" size={15} aria-hidden="true" />
                      <span className="link-lift">{detail}</span>
                    </span>
                  </button>
                </li>
              );
            }
            const opensNewTab = href?.startsWith('https://');
            return (
              <li key={label}>
                <a
                  className="contact__method link-lift-trigger"
                  href={href}
                  target={opensNewTab ? '_blank' : undefined}
                  rel={opensNewTab ? 'noopener noreferrer' : undefined}
                >
                  <strong>{label}</strong>
                  <span className="contact__method-detail">
                    {opensNewTab && <ExternalLink className="contact__method-icon contact__external-icon" size={15} aria-hidden="true" />}
                    <span className="link-lift">{detail}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <AnimatedToastStack
        toasts={toasts}
        onDismiss={dismissToast}
        onPause={pause}
        onResume={resume}
        position="bottom-right"
        placement="fixed"
        className="contact-copy-toast"
      />
    </section>
  );
}

export { ContactSection };
