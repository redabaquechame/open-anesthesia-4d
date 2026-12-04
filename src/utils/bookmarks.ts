/**
 * Favourites and recently opened pages (drug cards, protocol sheets, lessons), kept on this device only.
 * Shown on the home page; « Effacer mes données » (TrustPages) removes them with the rest (prefix oa4d.).
 */
import { useSyncExternalStore } from 'react';

export interface Bookmark {
  module: string;
  item: string;
  label: string;
  /** Kind shown before the label: « Médicament », « Fiche », « Leçon ». */
  kind: string;
}

const FAV = 'oa4d.favourites.v1';
const RECENT = 'oa4d.recent.v1';
export const MAX_RECENT = 8;
const MAX_FAV = 30;

const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; list: Bookmark[] }>();

function isBookmark(x: unknown): x is Bookmark {
  if (!x || typeof x !== 'object') return false;
  const b = x as Record<string, unknown>;
  return typeof b.module === 'string' && typeof b.item === 'string' && typeof b.label === 'string' && typeof b.kind === 'string';
}

/** Same array while the stored text is unchanged (useSyncExternalStore needs a stable snapshot). */
function read(key: string): Bookmark[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    /* storage blocked */
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.list;
  let list: Bookmark[] = [];
  try {
    const parsed: unknown = JSON.parse(raw ?? '[]');
    if (Array.isArray(parsed)) list = parsed.filter(isBookmark);
  } catch {
    /* damaged entry: start again */
  }
  cache.set(key, { raw, list });
  return list;
}

function write(key: string, list: Bookmark[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* storage full or blocked: keep working without it */
  }
  listeners.forEach((l) => l());
}

const same = (a: Bookmark, b: { module: string; item: string }) => a.module === b.module && a.item === b.item;

export function addRecent(b: Bookmark) {
  const list = read(RECENT).filter((x) => !same(x, b));
  write(RECENT, [b, ...list].slice(0, MAX_RECENT));
}

export function toggleFavourite(b: Bookmark) {
  const list = read(FAV);
  write(FAV, list.some((x) => same(x, b)) ? list.filter((x) => !same(x, b)) : [b, ...list].slice(0, MAX_FAV));
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  window.addEventListener('storage', l);
  return () => {
    listeners.delete(l);
    window.removeEventListener('storage', l);
  };
};

export const useFavourites = () => useSyncExternalStore(subscribe, () => read(FAV), () => []);
export const useRecent = () => useSyncExternalStore(subscribe, () => read(RECENT), () => []);
