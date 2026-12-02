import DecryptedText from './react-bits/DecryptedText';
import './NotFound.css';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1 className="not-found__heading" aria-label="404 Page Not Found">
        <DecryptedText text="404" animateOn="view" speed={200} sequential parentClassName="not-found__code" />
        <DecryptedText text="Page Not Found" animateOn="view" speed={20} sequential />
      </h1>
      <a className="not-found__home link-lift" href="/">Return to Home</a>
    </main>
  );
}
