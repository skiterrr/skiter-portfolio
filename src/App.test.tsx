import { fireEvent, render, screen, waitForElementToBeRemoved, within } from '@testing-library/react';
import { ThemeProvider } from 'next-themes';
import App from './App';
import { ContactSection } from './components/ContactSection';
import WorkPage from './components/WorkSection';
import { SiteNavigation } from './components/SiteNavigation';
import { ThemeToggle } from './components/motion/ThemeToggle';

jest.mock('ogl', () => ({}));

test('copies the Discord username and confirms it with a toast', async () => {
  const previous = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
  const writeText = jest.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
  try {
    render(<ContactSection />);
    fireEvent.click(screen.getByRole('button', { name: /copy discord username/i }));
    expect(writeText).toHaveBeenCalledWith('skiterrrr');
    const toast = await screen.findByRole('region', { name: 'Notifications' });
    expect(within(toast).getByText('Copied to clipboard')).toBeInTheDocument();
  } finally {
    if (previous) Object.defineProperty(navigator, 'clipboard', previous);
    else Reflect.deleteProperty(navigator, 'clipboard');
  }
});

test('introduces the glass on first scroll, hides the navbar on continued descent and clears the glass at the top', () => {
  const scrollY = Object.getOwnPropertyDescriptor(window, 'scrollY');
  const now = jest.spyOn(performance, 'now').mockReturnValue(0);
  const scrollTo = (y: number) => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
    fireEvent.scroll(window);
  };

  try {
    scrollTo(0);
    render(<SiteNavigation />);
    const header = screen.getByRole('banner');
    expect(header).not.toHaveClass('site-header--scrolled');
    scrollTo(64);
    expect(header).toHaveClass('site-header--scrolled');
    expect(header).not.toHaveClass('site-header--hidden');
    now.mockReturnValue(400);
    scrollTo(96);
    expect(header).toHaveClass('site-header--hidden');
    scrollTo(92);
    expect(header).toHaveClass('site-header--hidden');
    scrollTo(80);
    expect(header).not.toHaveClass('site-header--hidden');
    scrollTo(112);
    scrollTo(0);
    expect(header).not.toHaveClass('site-header--hidden');
    expect(header).not.toHaveClass('site-header--scrolled');
  } finally {
    now.mockRestore();
    if (scrollY) Object.defineProperty(window, 'scrollY', scrollY);
  }
});

test('applies and remembers the theme when reduced motion is enabled', () => {
  const storageKey = 'skiter-theme-test';
  const { unmount } = render(
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} enableColorScheme={false} storageKey={storageKey}>
      <ThemeToggle variant="circle" />
    </ThemeProvider>
  );

  try {
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(window.localStorage.getItem(storageKey)).toBe('light');
    expect(document.documentElement).not.toHaveAttribute('data-beui-vt');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  } finally {
    unmount();
    window.localStorage.removeItem(storageKey);
    delete document.documentElement.dataset.theme;
  }
});

test('renders the hero and clients with navigation to a separate work page', () => {
  const canvasContext = jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  render(<App />);

  expect(screen.getByRole('heading', { name: /skiter/i })).toBeInTheDocument();
  expect(screen.getByRole('list', { name: 'Achievements' })).toHaveTextContent('200+ million views generated');
  expect(within(screen.getByRole('figure', { name: 'Thumbnail portfolio' })).getAllByRole('img')).toHaveLength(14);
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#home');
  expect(screen.getByRole('link', { name: 'Clients' })).toHaveAttribute('href', '#clients');

  const clients = within(screen.getByRole('region', { name: 'Clients' }));
  expect(clients.getByText("Creators I've made thumbnails for")).toBeInTheDocument();
  const clientProfiles = clients.getByRole('region', { name: 'Client profiles' });
  expect(clientProfiles).toHaveAttribute('data-shape', 'panorama');
  expect(clients.getByRole('link', { name: 'AsianJeff, 1.52M subscribers, 1 of 12' })).toHaveAttribute('href', 'https://www.youtube.com/@realasianjeff');
  expect(clientProfiles.querySelector('a[href*="FN_Competitive"]')).toBeNull();
  expect(clientProfiles.querySelector('a[aria-label^="Pollo, 190K subscribers"]')).toHaveAttribute('href', 'https://www.youtube.com/@pollofn1');

  expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work');
  expect(screen.queryByRole('heading', { name: 'My Work' })).not.toBeInTheDocument();

  canvasContext.mockRestore();
});

test('scrolls to sections without adding a fragment to the address', () => {
  const canvasContext = jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  const originalUrl = window.location.href;
  render(<App />);

  try {
    window.history.replaceState(null, '', '/?ref=portfolio#about');
    const destinations = [
      [screen.getByRole('link', { name: 'Clients' }), 'clients'],
      [screen.getByRole('link', { name: 'Get in touch' }), 'contact'],
      [screen.getByRole('link', { name: 'Back to top' }), 'home'],
    ] as const;

    for (const [control, id] of destinations) {
      const section = document.getElementById(id)!;
      section.scrollIntoView = jest.fn();

      expect(fireEvent.click(control)).toBe(false);
      expect(section.scrollIntoView).toHaveBeenCalledTimes(1);
      expect(window.location.search).toBe('?ref=portfolio');
      expect(window.location.hash).toBe('');
    }
  } finally {
    window.history.replaceState(null, '', originalUrl);
    canvasContext.mockRestore();
  }
});

test('renders category links and keeps the home sections reachable from Work', () => {
  render(<WorkPage categorySlug="" />);
  expect(screen.getByRole('heading', { name: 'My Work', level: 1 })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(7);
  expect(screen.getByRole('link', { name: 'Creative Map Thumbnails' })).toHaveAttribute('href', '/work/creative-map');
  expect(screen.getByRole('link', { name: 'Clients' })).toHaveAttribute('href', '/#clients');

  const redesigns = within(screen.getByRole('region', { name: 'Thumbnail Redesigns' }));
  expect(redesigns.getAllByRole('slider')).toHaveLength(4);
  const gtaSlider = redesigns.getByRole('slider', { name: 'Stru Extra — GTA 6 before and after comparison' });
  fireEvent.keyDown(gtaSlider, { key: 'ArrowRight', shiftKey: true });
  expect(gtaSlider).toHaveAttribute('aria-valuenow', '60');
});

test('includes all three STRU thumbnails in the Live Channel gallery', () => {
  render(<WorkPage categorySlug="live-channel" />);

  expect(screen.getAllByRole('button', { name: /^Enlarge Stru Extra/ })).toHaveLength(3);
  expect(screen.queryByRole('region', { name: 'Thumbnail Redesigns' })).not.toBeInTheDocument();
});

test('opens the selected thumbnail, navigates images and closes the viewer', async () => {
  const showModal = jest.fn(function (this: HTMLDialogElement) { this.open = true; });
  const close = jest.fn(function (this: HTMLDialogElement) { this.open = false; });
  const originalMethods = Object.getOwnPropertyDescriptors(HTMLDialogElement.prototype);
  Object.assign(HTMLDialogElement.prototype, { showModal, close });

  try {
    const { unmount } = render(<WorkPage categorySlug="fortnite" />);
    try {
      const thumbnails = screen.getAllByRole('button', { name: /^enlarge/i });
      expect(thumbnails).toHaveLength(15);
      thumbnails[1].focus();
      fireEvent.click(thumbnails[1]);

      const dialog = screen.getByRole('dialog', { name: 'Enlarged thumbnail' });
      const viewer = within(dialog);
      expect(viewer.getByText('2 / 15')).toBeInTheDocument();
      fireEvent.click(viewer.getByRole('button', { name: 'Next thumbnail' }));
      expect(viewer.getByText('3 / 15')).toBeInTheDocument();
      expect(viewer.getByRole('img', { name: 'Deckzee SECRET' })).toBeInTheDocument();
      fireEvent.keyDown(dialog, { key: 'ArrowLeft' });
      expect(viewer.getByText('2 / 15')).toBeInTheDocument();
      expect(viewer.getByRole('img', { name: 'AsianJeff RANKED' })).toBeInTheDocument();

      const removed = waitForElementToBeRemoved(dialog);
      fireEvent.click(dialog);
      await removed;
      expect(thumbnails[1]).toHaveFocus();

      fireEvent.click(thumbnails[0]);
      fireEvent.click(screen.getByRole('button', { name: 'Previous thumbnail' }));
      expect(screen.getByText('15 / 15')).toBeInTheDocument();
      const reopened = screen.getByRole('dialog', { name: 'Enlarged thumbnail' });
      const closed = waitForElementToBeRemoved(reopened);
      fireEvent.click(screen.getByRole('button', { name: 'Close enlarged thumbnail' }));
      await closed;
    } finally {
      unmount();
    }
  } finally {
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
    Object.defineProperties(HTMLDialogElement.prototype, originalMethods);
  }
});
