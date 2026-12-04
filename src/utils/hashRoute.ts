/**
 * Address of the screen in the URL hash: « #M16 » is a room, « #M16:propofol » an item inside it.
 * Every move pushes a history entry, so the phone's back button goes back one screen instead of leaving
 * the app, and any screen can be shared as a link. « #state=… » (shared machine setup) is left alone.
 */
import { useEffect, useState } from 'react';

const EVENT = 'oa-route';

export interface Route {
  module: string | null;
  item: string | null;
}

export function parseHash(hash = typeof window === 'undefined' ? '' : window.location.hash): Route {
  if (!hash || hash === '#' || hash.startsWith('#state=')) return { module: null, item: null };
  // A link cut short (« #M16:% ») must not throw: fall back to the raw text.
  let text = hash.slice(1);
  try {
    text = decodeURIComponent(text);
  } catch {
    /* malformed escape: keep it as is */
  }
  const [m, ...rest] = text.split(':');
  return { module: m.toUpperCase().replace('+', '_') || null, item: rest.join(':') || null };
}

/** Go to a room (null = home) and optionally an item in it. */
export function pushRoute(module: string | null, item: string | null = null) {
  if (typeof window === 'undefined') return;
  const next = module ? `#${module}${item ? `:${item}` : ''}` : window.location.pathname + window.location.search;
  const now = window.location.hash || '';
  if ((module ? next : '') === now) return;
  window.history.pushState(null, '', next);
  window.dispatchEvent(new Event(EVENT));
}

/** Calls `f` whenever the route changes (back/forward button or pushRoute). */
export function onRouteChange(f: () => void): () => void {
  window.addEventListener('popstate', f);
  window.addEventListener(EVENT, f);
  return () => {
    window.removeEventListener('popstate', f);
    window.removeEventListener(EVENT, f);
  };
}

/** The open item of one room, kept in the URL. Setting it pushes a history entry and shows the new screen from its top. */
export function useRouteItem(module: string): [string | null, (item: string | null) => void] {
  const read = () => {
    const r = parseHash();
    return r.module === module ? r.item : null;
  };
  const [item, setItem] = useState<string | null>(read);
  useEffect(() => onRouteChange(() => setItem(read())), [module]); // eslint-disable-line react-hooks/exhaustive-deps
  return [
    item,
    (next) => {
      pushRoute(module, next);
      window.scrollTo({ top: 0 });
    },
  ];
}
