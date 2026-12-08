/**
 * Exam formats beyond the single best answer (Phase 1 of reports/AUDIT_CONTENT_AND_PLAN_2026-12-08.md).
 *
 * Formats and their scoring follow the documents listed in FORMAT_SOURCES (./sources.ts):
 * QRM, QROC and progressive cases as in the French EDN (CNG, scoring rules 2024-25; candidate memento 2025),
 * multiple true/false as in EDAIC Part I (ESAIC Diploma Guide 2025), and the résidanat essay
 * as in the FMPC Casablanca guide (June 2021). Ordering items have no official barème: the
 * application's own rule is stated on screen.
 *
 * Ratchet rule, as for the question bank: every item rests on claims with status `sourced`
 * (checked by `npm run sanity`, scripts/sanity/formats.ts) and never states more than they say.
 */
import type { Topic } from '../questionBank';

/** CNG 2024-25 marks for a QRM proposition. « indispensable » and « inacceptable » are both scored as true / false, plus their veto. */
export type Mark = 'vrai' | 'faux' | 'indispensable' | 'inacceptable';

interface Base {
  id: string;
  claimIds: string[];
  topic: Topic;
  /** 1 essentiel, 2 clinique, 3 approfondi */
  level: 1 | 2 | 3;
  vital?: boolean;
  stem: string;
  /** Explanation shown after the answer. */
  why: string;
}

/** QRM: 4–5 propositions, one or more right. */
export interface Qrm extends Base {
  kind: 'qrm';
  props: { text: string; mark: Mark }[];
}

/** QROC: free answer of at most 5 words. `accept` = category 1 (1 point), `partial` = category 2 (0.5 point). */
export interface Qroc extends Base {
  kind: 'qroc';
  accept: string[];
  partial?: string[];
  /** Hint shown under the box, e.g. « en mL/kg ». */
  unit?: string;
}

/** EDAIC Part I: one stem, five statements, each true or false. */
export interface Mtf extends Base {
  kind: 'mtf';
  statements: { text: string; true: boolean }[];
}

/** Put the steps back in order. `steps` is the right order. */
export interface Ordering extends Base {
  kind: 'ordre';
  steps: string[];
}

/** Single best answer inside a progressive case; `answer` is always 0 (options are shuffled on screen). */
export interface Qru extends Base {
  kind: 'qru';
  options: string[];
  answer: 0;
}

export type CaseStep = Qru | Qrm | Qroc;

/** Dossier progressif: 3 to 8 questions in a row; information is revealed as you go and answers cannot be changed. */
export interface ProgressiveCase {
  kind: 'dp';
  id: string;
  topic: Topic;
  level: 1 | 2 | 3;
  title: string;
  intro: string;
  /** `reveal` is shown before its step (new information). */
  steps: { reveal?: string; q: CaseStep }[];
}

export type FormatItem = Qrm | Qroc | Mtf | Ordering;
export type FormatKind = FormatItem['kind'] | 'dp';
