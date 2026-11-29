/**
 * Practice labs on the M4 propofol model (Eleveld 2018, claim m4-eleveld): the learner doses, the
 * model predicts the effect-site concentration. Pure TypeScript (tested by `npm run sanity`).
 *
 * The target band is an exercise goal expressed as a multiple of the model's Ce50 for that patient;
 * it is not a clinical target and the screen says so.
 */
import { computePropofolPk, SYNTHETIC_AVATARS, ThreeCompartmentEngine, type VirtualAvatar } from '../../physics/aivocEegKernel';
import type { Rng } from '../../lesson/roomOfErrors';

export interface DosingPatient {
  id: 'std-adult' | 'bariatric' | 'elderly';
  label: string;
  avatar: VirtualAvatar;
}

const LABEL: Record<DosingPatient['id'], string> = {
  'std-adult': 'Homme de 35 ans, 70 kg, 170 cm',
  bariatric: 'Femme de 44 ans, 155 kg, 165 cm',
  elderly: 'Homme de 82 ans, 62 kg, 166 cm',
};
export const PATIENTS: DosingPatient[] = (['std-adult', 'bariatric', 'elderly'] as const).map((id) => ({ id, label: LABEL[id], avatar: SYNTHETIC_AVATARS.find((a) => a.id === id)! }));

export const DOSING_GOAL = { fromMin: 3, toMin: 20, low: 0.9, high: 1.4, ceiling: 1.6 };
export const DOSING_START = { bolusMgKg: 0, infusionMgKgH: 0 };

export const dosingCase = (r: Rng): DosingPatient => PATIENTS[Math.floor(r() * PATIENTS.length)];

export interface CurvePoint {
  min: number;
  cp: number;
  ce: number;
}

/** A bolus (mg/kg of actual body weight) then a constant infusion (mg/kg/h), for 20 minutes. */
export function dosingRun(p: DosingPatient, bolusMgKg: number, infusionMgKgH: number) {
  const pk = computePropofolPk('eleveld', p.avatar);
  const engine = new ThreeCompartmentEngine();
  engine.bolus(bolusMgKg * p.avatar.weightKg);
  const rate = (infusionMgKgH * p.avatar.weightKg) / 60; // mg/min
  const curve: CurvePoint[] = [];
  let peak = 0;
  let low = Infinity;
  let high = 0;
  for (let s = 1; s <= DOSING_GOAL.toMin * 60; s++) {
    const r = engine.stepRate(pk, rate, 1 / 60);
    const min = s / 60;
    peak = Math.max(peak, r.ce);
    if (min >= DOSING_GOAL.fromMin) {
      low = Math.min(low, r.ce);
      high = Math.max(high, r.ce);
    }
    if ([60, 120, 180, 300, 600, 900, 1200].includes(s)) curve.push({ min, cp: r.cp, ce: r.ce });
  }
  const x = (v: number) => Math.round((v / pk.ce50) * 100) / 100;
  const success = x(low) >= DOSING_GOAL.low && x(high) <= DOSING_GOAL.high && x(peak) <= DOSING_GOAL.ceiling;
  return { ce50: pk.ce50, curve, peak, peakX: x(peak), lowX: x(low), highX: x(high), totalMg: (bolusMgKg + (infusionMgKgH * DOSING_GOAL.toMin) / 60) * p.avatar.weightKg, success };
}

// ── Lab « décroissance selon la durée » ────────────────────────────────────
export const DURATIONS_MIN = [10, 60, 240] as const;

/** Constant plasma-holding infusion for `minutes`, then time for the effect-site concentration to halve. */
export function halvingAfter(minutes: number, p: DosingPatient = PATIENTS[0], targetCp = 3): { ceAtStop: number; halfMin: number } {
  const pk = computePropofolPk('eleveld', p.avatar);
  const engine = new ThreeCompartmentEngine();
  engine.bolus(targetCp * pk.v1);
  // Each second the pump replaces what left the central compartment (a perfect plasma-target controller).
  const dt = 1 / 60;
  let ce = 0;
  let cp = targetCp;
  for (let s = 0; s < minutes * 60; s++) {
    if (cp < targetCp) engine.bolus((targetCp - cp) * pk.v1);
    ({ cp, ce } = engine.stepRate(pk, 0, dt));
  }
  const stop = ce;
  let t = 0;
  while (ce > stop / 2 && t < 24 * 3600) {
    ({ ce } = engine.stepRate(pk, 0, dt));
    t++;
  }
  return { ceAtStop: stop, halfMin: t / 60 };
}
