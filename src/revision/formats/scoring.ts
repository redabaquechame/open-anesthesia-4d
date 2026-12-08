/**
 * Scoring of the exam formats. Every rule cites its document in ./sources.ts.
 * Pure functions: tested in scripts/sanity/formats.ts with the worked examples of the CNG document.
 */
import type { Mark, Mtf, Ordering, Qrm, Qroc } from './types';

const isRight = (m: Mark) => m === 'vrai' || m === 'indispensable';

/**
 * QRM, CNG 2024-25 (§1): 1 point for 0 discordance, 0.5 for 1, 0.2 for 2, 0 for 3 or more;
 * 0 if an « inacceptable » proposition is ticked or an « indispensable » one is left out.
 */
export function scoreQrm(item: Pick<Qrm, 'props'>, ticked: ReadonlySet<number>): number {
  let discord = 0;
  for (let i = 0; i < item.props.length; i++) {
    const m = item.props[i].mark;
    const t = ticked.has(i);
    if ((m === 'inacceptable' && t) || (m === 'indispensable' && !t)) return 0;
    if (t !== isRight(m)) discord++;
  }
  return discord === 0 ? 1 : discord === 1 ? 0.5 : discord === 2 ? 0.2 : 0;
}

/** Lower case, no accents, French decimal comma as a point, units and signs that do not change the answer removed. */
export function normaliseAnswer(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/[≥≤><=~≈]/g, ' ')
    .replace(/\b(a|à)\b/g, '-')
    .replace(/[’'`´]/g, ' ')
    .replace(/[^a-z0-9.%/\- ]/g, ' ')
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

export const QROC_MAX_WORDS = 5;
export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/**
 * QROC, CNG 2024-25 (§6): at most 5 words; category 1 (exact) 1 point, category 2 (acceptable) 0.5, else 0.
 * A number may be written with or without its unit: « 4 », « 4 mg/kg ».
 */
export function scoreQroc(item: Pick<Qroc, 'accept' | 'partial' | 'unit'>, answer: string): number {
  if (!answer.trim() || wordCount(answer) > QROC_MAX_WORDS) return 0;
  const a = normaliseAnswer(answer);
  const unit = item.unit ? normaliseAnswer(item.unit) : '';
  const variants = new Set([a, unit && a.endsWith(` ${unit}`) ? a.slice(0, -unit.length - 1).trim() : a, a.replace(/\s/g, '')]);
  const hit = (list?: string[]) => (list ?? []).some((x) => {
    const n = normaliseAnswer(x);
    return variants.has(n) || variants.has(n.replace(/\s/g, ''));
  });
  return hit(item.accept) ? 1 : hit(item.partial) ? 0.5 : 0;
}

/**
 * EDAIC Part I, ESAIC Diploma Guide 2025: each right response earns one mark, a wrong or blank one none.
 * Returned as a fraction of the 5 marks so it adds up with the other formats.
 */
export function scoreMtf(item: Pick<Mtf, 'statements'>, answers: ReadonlyArray<boolean | null>): { marks: number; score: number } {
  const marks = item.statements.reduce((n, s, i) => n + (answers[i] === s.true ? 1 : 0), 0);
  return { marks, score: marks / item.statements.length };
}

/** Ordering, application's rule (no official barème): share of steps placed at their right rank. */
export function scoreOrdering(item: Pick<Ordering, 'steps'>, order: readonly string[]): number {
  const right = item.steps.reduce((n, s, i) => n + (order[i] === s ? 1 : 0), 0);
  return right / item.steps.length;
}

/** Progressive case, CNG 2024-25 (§7a iii): each question of the case is marked on one point. */
export function scoreCase(stepScores: readonly number[]): number {
  return stepScores.length ? stepScores.reduce((a, b) => a + b, 0) / stepScores.length : 0;
}

/** Single best answer: 1 or 0 (CNG §2). */
export const scoreQru = (pickedRight: boolean) => (pickedRight ? 1 : 0);
