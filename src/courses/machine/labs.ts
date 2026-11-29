/**
 * Practice labs on the M1 circuit kernel: the learner acts, the physics answers, the goal is checked.
 * Pure TypeScript (tested by `npm run sanity`). Targets other than the normal EtCO2 range are
 * exercise goals chosen by the simulator, not clinical thresholds.
 */
import { CircuitLungKernel, PHYSICS_DT, type FaultFlags, type MachineAndPatientParams } from '../../physics/circuitLungKernel';
import type { Rng } from '../../lesson/roomOfErrors';

export const LAB_BASE: MachineAndPatientParams = {
  driveType: 'ascending_bellows', ventMode: 'VCV', o2Source: 'pipeline', fgfO2Lpm: 1, fgfAirLpm: 1, fgfN2OLpm: 0,
  vaporizerDialPct: 0, vtMl: 500, rrBpm: 12, ieExpiratoryPart: 2, peepSetCmH2O: 5, pcvPinspCmH2O: 15, aplCmH2O: 10,
  resistanceCmH2OPerLps: 5, complianceMlPerCmH2O: 60, bronchospasmHeterogeneity: 0, metabolicVO2MlMin: 250, metabolicVCO2MlMin: 200,
  faults: {
    stuckInspiratoryValve: false, stuckExpiratoryValve: false, exhaustedSodaLime: false, circuitDisconnect: false,
    bellowsLeak: false, samplingLineLeak: false, curareCleft: false, scavengingObstruction: false, wallO2Failure: false, o2FlushActive: false,
  },
};

export interface Reading {
  vtMl: number;
  peak: number;
  endExp: number;
  etco2: number;
  fico2: number;
  fio2: number;
}

/** Simulate `minutes` with these settings and read the machine as it stands at the end. */
export function observe(params: MachineAndPatientParams, minutes = 5): Reading {
  const k = new CircuitLungKernel();
  const n = Math.round((minutes * 60) / PHYSICS_DT);
  const window = Math.round(20 / PHYSICS_DT);
  let s = k.step(params, PHYSICS_DT);
  let peak = 0;
  let endExp = 0;
  let wasInsp = false;
  let prev = s.pawCmH2O;
  for (let i = 1; i < n; i++) {
    s = k.step(params, PHYSICS_DT);
    if (i >= n - window) {
      peak = Math.max(peak, s.pawCmH2O);
      if (s.isInspiration && !wasInsp) endExp = prev;
    }
    wasInsp = s.isInspiration;
    prev = s.pawCmH2O;
  }
  return { vtMl: s.deliveredVtMl, peak, endExp, etco2: s.etco2MmHg, fico2: s.fico2MmHg, fio2: s.circuitFiO2Pct };
}

// ── Lab « ventilation » ────────────────────────────────────────────────────
export interface VentilationCase {
  vco2: number;
}
export const ventilationCase = (r: Rng): VentilationCase => ({ vco2: 160 + 10 * Math.floor(r() * 13) });
/** The settings the learner finds on arrival: too much ventilation for every case. */
export const VENTILATION_START = { vtMl: 600, rrBpm: 18, fgfLpm: 6 };

export function ventilationRun(c: VentilationCase, vtMl: number, rrBpm: number, fgfLpm: number) {
  const reading = observe({ ...LAB_BASE, vtMl, rrBpm, fgfO2Lpm: fgfLpm / 2, fgfAirLpm: fgfLpm / 2, metabolicVCO2MlMin: c.vco2 }, 10);
  // Judge the number the learner sees (whole mmHg).
  const shown = Math.round(reading.etco2);
  return { reading, success: shown >= 35 && shown <= 45 };
}

// ── Lab « bas débit » ──────────────────────────────────────────────────────
export const LOW_FLOW_LIMIT = 1; // L/min in total
export const LOW_FLOW_FIO2_GOAL = 30; // %, exercise goal

export function lowFlowRun(o2Lpm: number, airLpm: number) {
  const reading = observe({ ...LAB_BASE, fgfO2Lpm: o2Lpm, fgfAirLpm: airLpm }, 15);
  const lowEnough = o2Lpm + airLpm <= LOW_FLOW_LIMIT + 1e-9;
  return { reading, lowEnough, success: lowEnough && Math.round(reading.fio2) >= LOW_FLOW_FIO2_GOAL };
}

// ── Lab « trouver la panne » ───────────────────────────────────────────────
export type Diagnosis = 'none' | 'disconnect' | 'leak' | 'rebreath-flow' | 'exp-valve' | 'scavenging';

export const DIAGNOSES: { id: Diagnosis; label: string; why: string }[] = [
  { id: 'none', label: 'Aucune anomalie', why: 'Volume délivré, pressions et CO₂ cohérents aux deux débits.' },
  { id: 'disconnect', label: 'Déconnexion du circuit', why: 'Volume nul et pression presque nulle, même avec un haut débit de gaz frais.' },
  { id: 'leak', label: 'Fuite importante du circuit', why: 'La ventilation s’effondre à bas débit et réapparaît quand le gaz frais compense la fuite.' },
  { id: 'rebreath-flow', label: 'Réinhalation corrigée par un haut débit (chaux épuisée ou valve inspiratoire)', why: 'CO₂ inspiré élevé à bas débit, qui disparaît quand le gaz frais lave le circuit. Il reste à regarder la chaux et la valve.' },
  { id: 'exp-valve', label: 'Valve expiratoire incompétente', why: 'CO₂ inspiré qui persiste malgré un haut débit de gaz frais.' },
  { id: 'scavenging', label: 'Évacuation des gaz obstruée', why: 'La pression en fin d’expiration reste au-dessus de la PEP réglée.' },
];

const FAULTS_FOR: Record<Diagnosis, (keyof FaultFlags)[]> = {
  none: [],
  disconnect: ['circuitDisconnect'],
  leak: ['bellowsLeak'],
  'rebreath-flow': ['exhaustedSodaLime', 'stuckInspiratoryValve'],
  'exp-valve': ['stuckExpiratoryValve'],
  scavenging: ['scavengingObstruction'],
};

export interface FaultCase {
  diagnosis: Diagnosis;
  fault: keyof FaultFlags | null;
}

export function faultCase(r: Rng): FaultCase {
  const d = DIAGNOSES[Math.floor(r() * DIAGNOSES.length)].id;
  const options = FAULTS_FOR[d];
  return { diagnosis: d, fault: options.length ? options[Math.floor(r() * options.length)] : null };
}

export const FAULT_FLOWS = [2, 10] as const;

const cache = new Map<string, Reading>();
export function faultReading(fault: keyof FaultFlags | null, fgfLpm: number): Reading {
  const key = `${fault}-${fgfLpm}`;
  let hit = cache.get(key);
  if (!hit) {
    hit = observe({ ...LAB_BASE, fgfO2Lpm: fgfLpm / 2, fgfAirLpm: fgfLpm / 2, faults: { ...LAB_BASE.faults, ...(fault ? { [fault]: true } : {}) } }, 5);
    cache.set(key, hit);
  }
  return hit;
}
