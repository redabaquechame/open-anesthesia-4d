/**
 * M9 crisis engine — pure TS (no DOM) so `npm run sanity` can drive it.
 *
 * Simulator model (illustrative): each vital sign relaxes exponentially towards the protocol's
 * target with its own time constant. The targets encode "untreated → worse, treated → better";
 * they are teaching shapes, not measured time courses.
 */
import type { CrisisProtocol, DoseRule, DoseUnit, LogEntry, TimingIssue, Txt, Vitals } from './crisisTypes';

const TAU_SEC: Record<keyof Omit<Vitals, 'rhythm'>, number> = {
  hr: 20,
  sbp: 25,
  dbp: 25,
  spo2: 30,
  etco2: 40,
  tempC: 240,
};

export interface CrisisRun {
  tSec: number;
  vitals: Vitals;
  /** action id → first time done (s) */
  done: Map<string, number>;
  /** chronological log; `seq` is strictly increasing */
  log: LogEntry[];
  ended: boolean;
}

export function startRun(p: CrisisProtocol): CrisisRun {
  return { tSec: 0, vitals: { ...p.initial }, done: new Map(), log: [], ended: false };
}

export function stepRun(p: CrisisProtocol, run: CrisisRun, dt: number, weightKg: number): CrisisRun {
  if (run.ended) return run;
  const t = run.tSec + dt;
  const tgt = p.target(t, run.done, weightKg, actionCounts(run), run.log);
  const v: Vitals = { ...run.vitals };
  (Object.keys(TAU_SEC) as (keyof typeof TAU_SEC)[]).forEach((k) => {
    const goal = tgt[k];
    if (goal === undefined) return;
    const a = 1 - Math.exp(-dt / TAU_SEC[k]);
    v[k] = v[k] + (goal - v[k]) * a;
  });
  if (tgt.rhythm) v.rhythm = tgt.rhythm;
  // No cardiac output → no pressure, no measured HR, EtCO2 falls unless compressions (handled by target).
  v.spo2 = Math.max(0, Math.min(100, v.spo2));
  return { ...run, tSec: t, vitals: v, ended: t >= p.durationSec };
}

/** How many times each action was done (repeatable steps such as shocks or boluses). */
export function actionCounts(run: CrisisRun): Map<string, number> {
  const m = new Map<string, number>();
  for (const l of run.log) m.set(l.id, (m.get(l.id) ?? 0) + 1);
  return m;
}

/** The guideline order with repeats; defaults to the critical actions once each. */
export function modelSequence(p: CrisisProtocol): string[] {
  return p.modelSequence ?? p.actions.filter((a) => a.critical).map((a) => a.id);
}

export function doAction(p: CrisisProtocol, run: CrisisRun, id: string): CrisisRun {
  if (run.ended) return run;
  const isAction = p.actions.some((a) => a.id === id);
  const done = new Map(run.done);
  if (!done.has(id)) done.set(id, run.tSec);
  const seq = run.log.length === 0 ? 1 : run.log[run.log.length - 1].seq + 1;
  return { ...run, done, log: [...run.log, { seq, tSec: run.tSec, id, kind: isAction ? 'action' : 'distractor' }] };
}

/** Dose for a given weight, capped at the source's maximum. Returns null when there is no rule. */
export function computeDose(
  rule: DoseRule | undefined,
  weightKg: number
): { amount: number; amountHigh?: number; capped: boolean; unit: DoseUnit } | null {
  if (!rule) return null;
  if (rule.fixedAboveKg && weightKg > rule.fixedAboveKg.kg) return { amount: rule.fixedAboveKg.amount, capped: false, unit: rule.fixedAboveKg.unit ?? rule.unit };
  if (rule.perKg !== undefined) {
    const cap = (x: number) => (rule.max !== undefined && x > rule.max ? rule.max : x);
    const raw = rule.perKg * weightKg;
    const rawHigh = rule.perKgHigh !== undefined ? rule.perKgHigh * weightKg : undefined;
    const capped = rule.max !== undefined && (raw > rule.max || (rawHigh ?? 0) > rule.max);
    return { amount: cap(raw), amountHigh: rawHigh !== undefined ? cap(rawHigh) : undefined, capped, unit: rule.unit };
  }
  if (rule.fixed !== undefined) return { amount: rule.fixed, capped: false, unit: rule.unit };
  return null;
}

const roundDose = (x: number) => (x >= 100 ? Math.round(x) : x >= 10 ? Math.round(x * 10) / 10 : Math.round(x * 100) / 100);

export function formatDose(rule: DoseRule | undefined, weightKg: number, pick: (t: Txt) => string = (t) => t.en): string | null {
  const d = computeDose(rule, weightKg);
  if (!d || !rule) return null;
  const route = typeof rule.route === 'string' ? rule.route : pick(rule.route);
  const n = d.amountHigh !== undefined && d.amountHigh !== d.amount ? `${roundDose(d.amount)}–${roundDose(d.amountHigh)}` : `${roundDose(d.amount)}`;
  // French screens write « UI », not « IU » (audit 2026-12-04).
  const unit = d.unit === 'IU' ? pick({ fr: 'UI', en: 'IU' }) : d.unit;
  return `${n} ${unit} ${route}${d.capped ? ' (max)' : ''}`;
}

export interface Debrief {
  criticalDone: { id: string; tSec: number; late: boolean }[];
  criticalMissed: string[];
  distractorsChosen: string[];
  /**
   * Pairwise order agreement with the guideline (0–1): over every pair of critical actions done, the share
   * done in the guideline's order, judged by log sequence number (never by timestamp, so equal times and
   * rapid clicks cannot hide a reversed order: audit F03). A completely reversed sequence scores 0.
   */
  orderScore: number;
  /** Number of pairs compared; 0 means the order cannot be judged (fewer than two key steps of different stages). */
  orderPairs: number;
  /** Pairs done in the wrong order (earlier-in-guideline id, later id). */
  orderViolations: [string, string][];
  /** Protocol timing errors (premature shock, drug before the right shock, …). */
  timingIssues: TimingIssue[];
  finalVitals: Vitals;
}

/**
 * Position of each critical action in the guideline. When the protocol gives phases, the phase is the
 * rank, so steps the source asks to do together are never scored against each other. Otherwise the
 * first appearance in the model sequence.
 */
export function guidelineRank(p: CrisisProtocol): Map<string, number> {
  const rank = new Map<string, number>();
  if (p.actions.some((a) => a.phase !== undefined)) {
    for (const a of p.actions) if (a.phase !== undefined) rank.set(a.id, a.phase);
    return rank;
  }
  modelSequence(p).forEach((id, i) => {
    if (!rank.has(id)) rank.set(id, i);
  });
  return rank;
}

/** The guideline as ordered groups of steps done together (for the debrief's reference answer). */
export function guidelinePhases(p: CrisisProtocol): string[][] {
  const rank = guidelineRank(p);
  const groups = new Map<number, string[]>();
  for (const id of modelSequence(p)) {
    const r = rank.get(id);
    if (r === undefined) continue;
    const g = groups.get(r) ?? [];
    if (!g.includes(id)) g.push(id);
    groups.set(r, g);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([, g]) => g);
}

export function orderAgreement(p: CrisisProtocol, log: LogEntry[]): { score: number; pairs: number; violations: [string, string][] } {
  const rank = guidelineRank(p);
  const critical = new Set(p.actions.filter((a) => a.critical).map((a) => a.id));
  // First occurrence of each critical action, by sequence number.
  const first: { id: string; seq: number }[] = [];
  const seen = new Set<string>();
  for (const l of [...log].sort((x, y) => x.seq - y.seq)) {
    if (!critical.has(l.id) || seen.has(l.id) || !rank.has(l.id)) continue;
    seen.add(l.id);
    first.push({ id: l.id, seq: l.seq });
  }
  let pairs = 0;
  let good = 0;
  const violations: [string, string][] = [];
  for (let i = 0; i < first.length; i++)
    for (let j = i + 1; j < first.length; j++) {
      const ri = rank.get(first[i].id)!;
      const rj = rank.get(first[j].id)!;
      if (ri === rj) continue;
      pairs++;
      // first[i] was done before first[j]; it is right when the guideline also puts it first.
      if (ri < rj) good++;
      else violations.push([first[j].id, first[i].id]);
    }
  // No pair to compare is « not judged », never « perfect »: score 0 and pairs 0, and the screen says so.
  return { score: pairs === 0 ? 0 : good / pairs, pairs, violations };
}

export function buildDebrief(p: CrisisProtocol, run: CrisisRun): Debrief {
  const critical = p.actions.filter((a) => a.critical);
  const criticalDone = critical
    .filter((a) => run.done.has(a.id))
    .map((a) => ({ id: a.id, tSec: run.done.get(a.id)!, late: a.targetSec !== undefined && run.done.get(a.id)! > a.targetSec }));
  const criticalMissed = critical.filter((a) => !run.done.has(a.id)).map((a) => a.id);
  const distractorsChosen = [...new Set(run.log.filter((l) => l.kind === 'distractor').map((l) => l.id))];
  const { score, pairs, violations } = orderAgreement(p, run.log);
  const timingIssues = p.timingIssues?.(run.log, run.tSec) ?? [];
  return { criticalDone, criticalMissed, distractorsChosen, orderScore: score, orderPairs: pairs, orderViolations: violations, timingIssues, finalVitals: run.vitals };
}
