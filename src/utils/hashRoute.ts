/**
 * Address of the screen in the URL hash, readable: « #/medicaments » is a room, « #/medicaments/propofol »
 * an item inside it. Old links (« #M16 », « #M16:propofol ») still open the same screen and are rewritten to
 * the readable form. Every move pushes a history entry, so the phone's back button goes back one screen
 * instead of leaving the app, and any screen can be shared as a link. « #state=… » (shared machine setup)
 * is left alone.
 */
import { useEffect, useState } from 'react';

const EVENT = 'oa-route';

/** Readable name of each room in the address. Never change one: shared links would break. */
export const ROOM_SLUG: Record<string, string> = {
  M1_M2: 'appareil',
  M3: 'halogenes',
  M4: 'aivoc',
  M5: 'curares',
  M6: 'echographie',
  M7: 'peridurale',
  M8: 'fibroscopie',
  M9: 'crises',
  M10: 'consultation',
  M11: 'maroc',
  M12: 'revision',
  M13: 'chambre-des-erreurs',
  M14: 'cours',
  M15: 'protocoles',
  M16: 'medicaments',
};
const ROOM_BY_SLUG: Record<string, string> = Object.fromEntries(Object.entries(ROOM_SLUG).map(([id, s]) => [s, id]));

/** The address of a screen, for links and sharing. */
export function routeHash(module: string, item: string | null = null): string {
  const slug = ROOM_SLUG[module] ?? module;
  return `#/${slug}${item ? `/${encodeURIComponent(item)}` : ''}`;
}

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
  if (text.startsWith('/')) {
    const [slug, ...rest] = text.slice(1).split('/');
    const module = ROOM_BY_SLUG[slug.toLowerCase()] ?? (slug ? slug.toUpperCase().replace('+', '_') : null);
    return { module, item: rest.join('/') || null };
  }
  const [m, ...rest] = text.split(':');
  return { module: m.toUpperCase().replace('+', '_') || null, item: rest.join(':') || null };
}

/** An old « #M16:propofol » address becomes « #/medicaments/propofol » in place (no new history entry). */
export function canonicaliseHash() {
  if (typeof window === 'undefined') return;
  const h = window.location.hash;
  if (!h || h.startsWith('#/') || h.startsWith('#state=')) return;
  const r = parseHash(h);
  if (r.module && ROOM_SLUG[r.module]) window.history.replaceState(null, '', routeHash(r.module, r.item));
}

/** Go to a room (null = home) and optionally an item in it. */
export function pushRoute(module: string | null, item: string | null = null) {
  if (typeof window === 'undefined') return;
  const next = module ? routeHash(module, item) : window.location.pathname + window.location.search;
  const now = window.location.hash || '';
  if ((module ? next : '') === now) return;
  // Same screen under its old address: rewrite it, do not stack a second history entry.
  const cur = parseHash(now);
  if (module && cur.module === module && cur.item === item) {
    window.history.replaceState(null, '', next);
    return;
  }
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
