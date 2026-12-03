/**
 * Calculation exercises with new numbers every time. The answer is computed from the same formula
 * as the worked solution. Each formula rests on the cited claims, or is arithmetic on them.
 */
import type { Exercise } from './types';
import { MACHINE_EXERCISES } from './machine/exercises';
import { VOLATILS_EXERCISES } from './volatils/exercises';
import { IV_EXERCISES } from './iv/exercises';
import { DEROULEMENT_EXERCISES } from './deroulement/exercises';
import { AIRWAY_EXERCISES } from './airway/exercises';
import { CRISES_EXERCISES } from './crises/exercises';

export const EXERCISES: Record<string, Exercise> = {
  ...MACHINE_EXERCISES,
  ...VOLATILS_EXERCISES,
  ...IV_EXERCISES,
  ...DEROULEMENT_EXERCISES,
  ...AIRWAY_EXERCISES,
  ...CRISES_EXERCISES,
};

export { fmt, isRight, parseAnswer } from './helpers';
export type { Drawn, Exercise } from './types';
