import type { MouseEvent } from 'react';

export function scrollToSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return false;

  if (window.location.hash) {
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, '', pathname + search);
  }

  section.scrollIntoView();
  return true;
}

export function handleSectionLink(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  if (scrollToSection(event.currentTarget.hash.slice(1))) {
    event.preventDefault();
  }
}
