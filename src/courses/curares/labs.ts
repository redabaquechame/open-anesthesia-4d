/**
 * Practice lab on the M5 rocuronium / sugammadex model: read the monitor, choose the dose.
 * The dose rule is the marketed label (claim m5-sugammadex-doses); the time course comes from the model,
 * whose published misses are repeated on screen. Pure TypeScript (tested by `npm run sanity`).
 */
import { freshNmj, giveRocuroniumDose, giveSugammadexDose, NMJ_STEP_SEC, readNmj, REFERENCE_ADULT, stepNmj, type NmjSim } from '../../modules/m5-nmj-tof/nmjDynamics';
import type { Rng } from '../../lesson/roomOfErrors';

export type Depth = 'immediate' | 'deep' | 'moderate' | 'recovered';
/** Sugammadex choices offered, mg/kg. */
export const DOSE_CHOICES = [0, 2, 4, 16] as const;
export type DoseChoice = (typeof DOSE_CHOICES)[number];

export const EXPECTED: Record<Depth, DoseChoice> = { immediate: 16, deep: 4, moderate: 2, recovered: 0 };

export const WHY: Record<Depth, string> = {
  immediate: 'Levée immédiate quelques minutes après 1,2 mg/kg : le libellé prévoit 16 mg/kg.',
  deep: 'Aucune réponse au TOF mais au moins 1 à 2 réponses post-tétaniques : 4 mg/kg.',
  moderate: 'La deuxième réponse du TOF est revenue : 2 mg/kg.',
  recovered: 'Rapport T4/T1 déjà supérieur à 0,9 à l’adducteur du pouce : pas de bloc résiduel à lever.',
};

export interface ReversalCase {
  depth: Depth;
  doseMgKg: number;
  minutes: number;
  sim: NmjSim;
}

const advance = (s: NmjSim, until: (s: NmjSim) => boolean, maxSec: number) => {
  while (s.tSec < maxSec && !until(s)) stepNmj(s, NMJ_STEP_SEC);
  return s;
};

/** A patient at a moment of the block. The monitor reading, not the clock, tells the depth. */
export function reversalCase(r: Rng): ReversalCase {
  const depths: Depth[] = ['immediate', 'deep', 'moderate', 'recovered'];
  const depth = depths[Math.floor(r() * depths.length)];
  const weightKg = 55 + 5 * Math.floor(r() * 9); // 55–95 kg
  const sim = freshNmj('', { ...REFERENCE_ADULT, weightKg });
  const dose = depth === 'immediate' ? 1.2 : 0.6;
  giveRocuroniumDose(sim, dose);
  const t1 = (s: NmjSim) => readNmj(s).thumb;
  if (depth === 'immediate') advance(sim, () => false, 180);
  else if (depth === 'deep') advance(sim, (s) => s.tSec > 300 && t1(s).count === 0 && readNmj(s).ptc >= 3, 3 * 3600);
  else if (depth === 'moderate') advance(sim, (s) => s.tSec > 300 && t1(s).count >= 2, 3 * 3600);
  else advance(sim, (s) => s.tSec > 300 && t1(s).count === 4 && t1(s).ratio >= 0.93, 6 * 3600);
  return { depth, doseMgKg: dose, minutes: Math.round(sim.tSec / 60), sim };
}

export interface MonitorView {
  count: number;
  ratio: number | null;
  ptc: number | null;
}
export function monitorView(c: ReversalCase): MonitorView {
  const r = readNmj(c.sim);
  return { count: r.thumb.count, ratio: r.thumb.count === 4 ? r.thumb.ratio : null, ptc: r.thumb.count === 0 ? r.ptc : null };
}

export function reverse(c: ReversalCase, dose: DoseChoice) {
  const s: NmjSim = JSON.parse(JSON.stringify(c.sim));
  const start = s.tSec;
  if (dose > 0) giveSugammadexDose(s, dose);
  const ok = (x: NmjSim) => readNmj(x).thumb.count === 4 && readNmj(x).thumb.ratio >= 0.9;
  advance(s, ok, start + 30 * 60);
  return { correct: dose === EXPECTED[c.depth], minutesTo09: ok(s) ? (s.tSec - start) / 60 : null };
}
