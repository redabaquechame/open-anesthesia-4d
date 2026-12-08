/**
 * Questions flagged by ./flaws.ts. The 118 items flagged on 2026-12-08 were rewritten the same day, so the
 * list is empty. It may only shrink: `npm run sanity` fails if a question not listed here is flagged, or if a
 * listed one is no longer flagged (then remove it from the list).
 */
import type { FlawKind } from './flaws';

export const FLAW_BASELINE: Record<FlawKind, readonly string[]> = {
  longest: [],
  absolute: [],
};
