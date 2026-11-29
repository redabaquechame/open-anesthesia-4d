import type { Rng } from '../lesson/roomOfErrors';
import type { Drawn } from './types';

/** A whole step between lo and hi, both included. */
export const int = (r: Rng, lo: number, hi: number, step = 1) => lo + step * Math.floor(r() * (Math.floor((hi - lo) / step) + 1));
export const pick = <T,>(r: Rng, list: readonly T[]): T => list[Math.floor(r() * list.length)];
export const fmt = (v: number, d = 0) => v.toFixed(d).replace('.', ',');

/** Accepts « 3,6 », « 3.6 » and surrounding spaces; null when it is not a number. */
export function parseAnswer(text: string): number | null {
  const t = text.trim().replace(/\s/g, '').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return Number(t);
}
export const isRight = (d: Drawn, v: number) => Math.abs(v - d.answer) <= d.tolerance + 1e-9;
