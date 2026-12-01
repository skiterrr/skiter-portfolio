import { render, screen, within } from '@testing-library/react';
import App from './App';

jest.mock('ogl', () => ({}));

test('renders the hero, linked client profiles and work categories', () => {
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
  expect(clients.getByRole('link', { name: 'AsianJeff, 1.52M subscribers, 1 of 13' })).toHaveAttribute('href', 'https://www.youtube.com/@realasianjeff');
  expect(clientProfiles.querySelector('a[aria-label^="Pollo, 190K subscribers"]')).toHaveAttribute('href', 'https://www.youtube.com/@pollofn1');

  const work = within(screen.getByRole('region', { name: 'My Work' }));
  expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
  expect(work.getAllByRole('heading', { level: 3 })).toHaveLength(6);

  canvasContext.mockRestore();
});
