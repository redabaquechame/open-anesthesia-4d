/**
 * A line of a protocol sheet that holds no text of its own: either a sourced claim (its French text is
 * shown) or a key point of an official library resource, found by the start of its text.
 * Used by the routine sheets (M15) and by the « si un médicament manque » blocks of the crises (M9, M15).
 * Imports the full claim text: lazy screens only.
 */
import { ALL_CLAIM_FR, CLAIM_BY_ID } from './allClaims';
import { OFFICIAL_RESOURCES } from './officialResources';

export type SheetLine = { claim: string } | { resource: string; startsWith: string };

export interface ResolvedLine {
  text: string;
  source: string;
  url?: string;
  /** False when the line's claim is not marked sourced; shown as « à vérifier ». */
  sourced: boolean;
}

/** The text and source of one line, or null if it does not resolve to exactly one sourced text. */
export function resolveLine(line: SheetLine): ResolvedLine | null {
  if ('claim' in line) {
    const c = CLAIM_BY_ID.get(line.claim);
    const fr = ALL_CLAIM_FR[line.claim]?.claim;
    if (!c || !fr) return null;
    return { text: fr, source: c.source ?? '', sourced: c.status === 'sourced' };
  }
  const r = OFFICIAL_RESOURCES.find((x) => x.id === line.resource);
  const hits = (r?.keyPoints ?? []).filter((k) => k.startsWith(line.startsWith));
  if (!r || hits.length !== 1) return null;
  const claim = CLAIM_BY_ID.get(`m11-${r.id}`);
  return { text: hits[0], source: `${r.title}. ${r.body}`, url: r.url, sourced: claim?.status === 'sourced' };
}
