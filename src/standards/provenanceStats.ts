/**
 * Live counts for the « Qui a écrit, qui a relu » page and the sanity ratchet: how much of the teaching
 * rests on French or Moroccan texts, and how many sources carry the date they were opened.
 * Import from lazy screens only (it pulls every claim and every course).
 */
import { ALL_CLAIMS, CLAIM_BY_ID } from './allClaims';
import { checkedOnOf, LOCAL_ORIGINS, originOf, type Origin } from './provenance';
import { COURSES } from '../courses';

export interface CourseProvenance {
  id: string;
  title: string;
  blocks: number;
  /** blocks with at least one French or Moroccan source */
  localBlocks: number;
}

export function courseProvenance(): CourseProvenance[] {
  return COURSES.map((c) => {
    let blocks = 0;
    let localBlocks = 0;
    for (const l of c.lessons) {
      for (const b of [...l.levels.essentiel, ...l.levels.clinique, ...l.levels.preuves]) {
        blocks++;
        if (b.claimIds.some((id) => { const k = CLAIM_BY_ID.get(id); return !!k && LOCAL_ORIGINS.includes(originOf(k)); })) localBlocks++;
      }
    }
    return { id: c.id, title: c.title, blocks, localBlocks };
  });
}

export function claimProvenance() {
  const byOrigin = {} as Record<Origin, number>;
  let dated = 0;
  for (const c of ALL_CLAIMS) {
    const o = originOf(c);
    byOrigin[o] = (byOrigin[o] ?? 0) + 1;
    if (checkedOnOf(c)) dated++;
  }
  const byStatus = { sourced: 0, 'from-memory': 0, illustrative: 0 };
  for (const c of ALL_CLAIMS) byStatus[c.status]++;
  return { total: ALL_CLAIMS.length, byOrigin, dated, byStatus, reviewed: ALL_CLAIMS.filter((c) => c.reviewedBy).length };
}
