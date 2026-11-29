/**
 * Practice labs on the M3 uptake kernel: the learner sets the vaporizer and the fresh gas flow, the
 * model answers. Pure TypeScript (tested by `npm run sanity`).
 *
 * Every target here is an exercise goal chosen by the simulator, not a clinical threshold. The model's
 * published misses (late washout) are repeated on screen next to the labs.
 */
import { VolatileKineticsKernel, type VolatileParams } from '../../physics/volatileKineticsKernel';
import { VOLATILE_AGENTS, type VolatileAgentId } from '../../standards/clinicalStandards';
import type { Rng } from '../../lesson/roomOfErrors';

export const LAB_AGENTS = ['sevoflurane', 'isoflurane', 'desflurane'] as const;
export type LabAgent = (typeof LAB_AGENTS)[number];

export const DIAL_MAX: Record<LabAgent, number> = { sevoflurane: 8, isoflurane: 5, desflurane: 18 };
export const DIAL_STEP: Record<LabAgent, number> = { sevoflurane: 0.2, isoflurane: 0.2, desflurane: 1 };

const base: VolatileParams = {
  agent: 'sevoflurane', misfillVaporizerAs: null, weightKg: 70, fgfLpm: 6, vaporizerDialPct: 0, n2oPct: 0,
  cardiacOutputScale: 1, ventilationScale: 1, rightToLeftShuntFrac: 0, o2ConcentratorMode: false, gwpStandard: 'IPCC_AR6',
};
const DT_MIN = 1 / 60;
export const mac = (agent: VolatileAgentId) => VOLATILE_AGENTS[agent].macPct;

export interface Sample {
  min: number;
  /** Inspired and end-tidal concentrations, %, and the brain partial pressure in MAC. */
  fi: number;
  fa: number;
  brainMac: number;
}

function run(kernel: VolatileKineticsKernel, p: VolatileParams, minutes: number, from: number, keep: number[], out: Sample[]) {
  let state = kernel.step(p, DT_MIN);
  let peakFaMac = state.faPct / mac(p.agent);
  const steps = Math.round(minutes * 60);
  for (let i = 1; i <= steps; i++) {
    if (i > 1) state = kernel.step(p, DT_MIN);
    peakFaMac = Math.max(peakFaMac, state.faPct / mac(p.agent));
    if (i % 60 === 0 && keep.includes(from + i / 60)) out.push({ min: from + i / 60, fi: state.fiPct, fa: state.faPct, brainMac: state.macBrain });
  }
  return { state, peakFaMac };
}

// ── Lab « montée » ─────────────────────────────────────────────────────────
export const WASHIN_MINUTES = 10;
export const WASHIN_GOAL = { brainMin: 0.8, faMax: 1.5 };
export const WASHIN_START = { fgfLpm: 1, dialPct: 0 };

export function washinRun(agent: LabAgent, fgfLpm: number, dialPct: number) {
  const samples: Sample[] = [];
  const { state, peakFaMac } = run(new VolatileKineticsKernel(), { ...base, agent, fgfLpm, vaporizerDialPct: dialPct }, WASHIN_MINUTES, 0, [2, 5, 10], samples);
  const brain = Math.round(state.macBrain * 100) / 100;
  const peak = Math.round(peakFaMac * 100) / 100;
  return { samples, brain, peak, liquidMl: state.liquidMlConsumed, success: brain >= WASHIN_GOAL.brainMin && peak <= WASHIN_GOAL.faMax };
}

// ── Lab « économie » ───────────────────────────────────────────────────────
/** One hour: a fixed 10-minute start, then the learner's settings for 50 minutes. */
export const ECONOMY_START = { fgfLpm: 6, dialMac: 1.8, minutes: 10 };
export const ECONOMY_GOAL = { brainLo: 0.8, brainHi: 1.2, liquidShare: 0.6 };
/** The comparison: the same hour kept at 6 L/min. */
export const ECONOMY_REFERENCE = { fgfLpm: 6, dialMac: 1.2 };

function economyHour(agent: LabAgent, fgfLpm: number, dialPct: number) {
  const k = new VolatileKineticsKernel();
  const samples: Sample[] = [];
  run(k, { ...base, agent, fgfLpm: ECONOMY_START.fgfLpm, vaporizerDialPct: Math.min(DIAL_MAX[agent], mac(agent) * ECONOMY_START.dialMac) }, ECONOMY_START.minutes, 0, [10], samples);
  const { state } = run(k, { ...base, agent, fgfLpm, vaporizerDialPct: dialPct }, 60 - ECONOMY_START.minutes, ECONOMY_START.minutes, [20, 40, 60], samples);
  return { samples, state };
}

export function economyRun(agent: LabAgent, fgfLpm: number, dialPct: number) {
  const mine = economyHour(agent, fgfLpm, dialPct);
  const ref = economyHour(agent, ECONOMY_REFERENCE.fgfLpm, mac(agent) * ECONOMY_REFERENCE.dialMac);
  const brain = Math.round(mine.state.macBrain * 100) / 100;
  // The goal band must hold at 20, 40 and 60 minutes, not only at the end.
  const held = mine.samples.filter((s) => s.min >= 20).every((s) => Math.round(s.brainMac * 100) / 100 >= ECONOMY_GOAL.brainLo && Math.round(s.brainMac * 100) / 100 <= ECONOMY_GOAL.brainHi);
  const share = mine.state.liquidMlConsumed / ref.state.liquidMlConsumed;
  return {
    samples: mine.samples,
    brain,
    liquidMl: mine.state.liquidMlConsumed,
    co2eKg: mine.state.co2eKgCumulative,
    refLiquidMl: ref.state.liquidMlConsumed,
    refCo2eKg: ref.state.co2eKgCumulative,
    held,
    thrifty: share <= ECONOMY_GOAL.liquidShare,
    success: held && share <= ECONOMY_GOAL.liquidShare,
  };
}

// ── Lab « réveil » ─────────────────────────────────────────────────────────
export interface WakeCase {
  agent: LabAgent;
}
export const wakeCase = (r: Rng): WakeCase => ({ agent: LAB_AGENTS[Math.floor(r() * LAB_AGENTS.length)] });
/** The exercise: reach this brain level (in MAC) within the limit. */
export const WAKE_GOAL = { brainMac: 0.33, minutes: 10 };
export const WAKE_START = { fgfLpm: 1, ventilationScale: 0.5 };
/** One hour at low flow before the vaporizer is closed. */
export function wakeRun(c: WakeCase, fgfLpm: number, ventilationScale: number) {
  const k = new VolatileKineticsKernel();
  const p = { ...base, agent: c.agent };
  const sink: Sample[] = [];
  run(k, { ...p, fgfLpm: 6, vaporizerDialPct: Math.min(DIAL_MAX[c.agent], mac(c.agent) * 1.8) }, 10, 0, [], sink);
  const before = run(k, { ...p, fgfLpm: 1, vaporizerDialPct: mac(c.agent) * 1.5 }, 50, 10, [], sink).state.macBrain;
  const off = { ...p, vaporizerDialPct: 0, fgfLpm, ventilationScale };
  const samples: Sample[] = [];
  let minutes: number | null = null;
  for (let i = 1; i <= 60 * 60 && minutes === null; i++) {
    const s = k.step(off, DT_MIN);
    if (i % 120 === 0 && samples.length < 6) samples.push({ min: i / 60, fi: s.fiPct, fa: s.faPct, brainMac: s.macBrain });
    if (s.macBrain <= WAKE_GOAL.brainMac) minutes = i / 60;
  }
  const shown = minutes === null ? null : Math.round(minutes * 10) / 10;
  return { startBrainMac: before, samples, minutes: shown, success: shown !== null && shown <= WAKE_GOAL.minutes };
}
