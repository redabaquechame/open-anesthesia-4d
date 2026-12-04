/**
 * Light « paper » theme for the reading rooms (Cours M14, Protocoles M15, Médicaments M16): long texts read
 * better dark-on-light, in daylight and on paper. Simulators keep the dark instrument theme.
 * The choice is stored on the device; default is light. Colours: `.oa-paper` in src/index.css.
 */
import { useSyncExternalStore } from 'react';

export const READING_ROOMS = new Set(['M14', 'M15', 'M16']);
const KEY = 'oa4d.paper';
export type Paper = 'clair' | 'sombre';

const listeners = new Set<() => void>();

export function getPaper(): Paper {
  try {
    return localStorage.getItem(KEY) === 'sombre' ? 'sombre' : 'clair';
  } catch {
    return 'clair';
  }
}

export function setPaper(p: Paper) {
  try {
    localStorage.setItem(KEY, p);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  listeners.forEach((l) => l());
}

export function usePaper(): Paper {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    getPaper,
    () => 'clair',
  );
}
