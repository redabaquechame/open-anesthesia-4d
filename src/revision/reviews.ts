/**
 * Clinical review records for the question bank.
 *
 * A review applies to one exact wording: it stores the fingerprint of the question (stem, options,
 * right answer, explanation, claims) at the time it was read. Change any of these and the review
 * stops counting until the reviewer reads the new wording.
 *
 * A question shows « Relue » only with two different named reviewers on the current wording.
 * Only add a record when that person really reviewed the question and agreed to be named.
 */
import type { Question } from './questionBank';

export interface Review {
  /** Reviewer's name, as they agreed to be shown. */
  name: string;
  /** Their role, e.g. « Anesthésiste-réanimateur, CHU … » or « Enseignant ISPITS ». */
  role: string;
  /** Date of the review, YYYY-MM-DD. */
  date: string;
  /** \`questionFingerprint\` of the wording they read. */
  fingerprint: string;
}

/** Question id → reviews. Empty until clinicians have reviewed. */
export const REVIEWS: Record<string, Review[]> = {};

/** FNV-1a (32 bit): a change detector, not a security measure. */
export function questionFingerprint(q: Pick<Question, 'stem' | 'options' | 'answer' | 'why' | 'claimIds'>): string {
  const text = JSON.stringify([q.stem, q.options, q.answer, q.why, q.claimIds]);
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

export type ReviewStatus = 'unreviewed' | 'partial' | 'reviewed';

export function reviewState(
  q: Pick<Question, 'id' | 'stem' | 'options' | 'answer' | 'why' | 'claimIds'>,
  all: Record<string, Review[]> = REVIEWS,
): { status: ReviewStatus; current: Review[]; stale: number } {
  const records = all[q.id] ?? [];
  const fp = questionFingerprint(q);
  const current = records.filter((r) => r.fingerprint === fp && r.name.trim() && r.role.trim());
  const names = new Set(current.map((r) => r.name.trim().toLowerCase()));
  const status: ReviewStatus = names.size >= 2 ? 'reviewed' : names.size === 1 ? 'partial' : 'unreviewed';
  return { status, current, stale: records.length - current.length };
}
