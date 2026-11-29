/**
 * Calculation exercises with new numbers every time. The answer is computed from the same formula
 * as the worked solution. Each formula rests on the cited claims, or is arithmetic on them.
 */
import type { Exercise } from './types';
import { MACHINE_EXERCISES } from './machine/exercises';

export const EXERCISES: Record<string, Exercise> = {
  ...MACHINE_EXERCISES,
};

export { fmt, isRight, parseAnswer } from './helpers';
export type { Drawn, Exercise } from './types';
