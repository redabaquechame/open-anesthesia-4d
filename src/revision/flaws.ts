/**
 * Item-writing flaws that give the answer away to a test-wise student (NBME item-writing guide;
 * Haladyna, Downing and Rodriguez 2002). Checked on every build by `npm run sanity`
 * (scripts/sanity/formats.ts): a new flawed question is refused. ./flawBaseline.ts lists the questions still
 * flagged (empty since the 2026-12-08 rewrite; the list may only shrink).
 */
import type { Question } from './questionBank';

/** The right option is clearly the longest: more than 20 % longer than the longest wrong option. */
export function longestIsAnswer(q: Pick<Question, 'options' | 'answer'>): boolean {
  const right = q.options[q.answer].length;
  const longestWrong = Math.max(...q.options.filter((_, i) => i !== q.answer).map((o) => o.length));
  return right > longestWrong * 1.2;
}

const ABSOLUTE = /\b(toujours|jamais|systématiquement|exclusivement|uniquement)\b/i;

/** A wrong option uses an absolute word that the right option does not: students learn to strike them. */
export function absoluteInDistractor(q: Pick<Question, 'options' | 'answer'>): boolean {
  if (ABSOLUTE.test(q.options[q.answer])) return false;
  return q.options.some((o, i) => i !== q.answer && ABSOLUTE.test(o));
}

/** « Toutes / aucune des réponses ci-dessus »: never allowed. */
export function allOrNoneOfTheAbove(q: Pick<Question, 'options'>): boolean {
  return q.options.some((o) => /\b(toutes|aucune) (les|des) (réponses|propositions)\b|ci-dessus/i.test(o));
}

const SPECIFIC_PATIENT =
  /(\b\d+\s*(ans|mois|jours?|kg|SA)\b)|(\b(une?|cette|ce|votre)\s+(patiente?|enfant|nourrisson|nouveau-né|femme|homme|parturiente|garçon|fille|fillette|adolescente?|opérée?|blessée?|adulte|sujet|malade|victime|jeune)(?![\wÀ-ÿ]))|(^\s*(Patiente?|Enfant|Nourrisson|Nouveau-né|Femme|Homme|Parturiente|Garçon|Fille|Adolescente?|Opérée?|Blessée?|Adulte|Victime)(?![\wÀ-ÿ]))/i;

/**
 * The stem is a clinical case: it describes one specific patient (an age, a weight, or « un patient »,
 * « une parturiente »…), not « le patient » in general. NBME item-writing guide: application items start
 * from a patient. Target 60 % of the bank; `npm run sanity` refuses a drop below CLINICAL_CASE_FLOOR.
 */
export function isClinicalCase(q: Pick<Question, 'stem'>): boolean {
  return SPECIFIC_PATIENT.test(q.stem);
}

/** Lowest clinical-case share `npm run sanity` accepts. Raise it when the bank improves; never lower it. */
export const CLINICAL_CASE_FLOOR = 0.69;

export const FLAW_CHECKS = {
  longest: longestIsAnswer,
  absolute: absoluteInDistractor,
} as const;
export type FlawKind = keyof typeof FLAW_CHECKS;
