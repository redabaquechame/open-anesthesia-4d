/**
 * Item-writing flaws that give the answer away to a test-wise student (NBME item-writing guide;
 * Haladyna, Downing and Rodriguez 2002). Checked on every build by `npm run sanity`
 * (scripts/sanity/formats.ts): a new flawed question is refused; the questions already flagged on
 * 2026-12-08 are listed in ./flawBaseline.ts and are rewritten progressively (the list may only shrink).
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

export const FLAW_CHECKS = {
  longest: longestIsAnswer,
  absolute: absoluteInDistractor,
} as const;
export type FlawKind = keyof typeof FLAW_CHECKS;
