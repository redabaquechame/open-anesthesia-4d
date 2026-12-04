/** Every course lab: it can be solved, its starting settings do not solve it, and its verdict is stable. */
import { DIAL_MAX, DIAL_STEP, ECONOMY_REFERENCE, economyRun, LAB_AGENTS, mac, wakeRun, WAKE_START, washinRun, WASHIN_START } from '../../src/courses/volatils/labs';
import { DOSING_START, dosingRun, DURATIONS_MIN, halvingAfter, PATIENTS } from '../../src/courses/iv/labs';
import { DOSE_CHOICES, EXPECTED, monitorView, reversalCase, reverse, type Depth } from '../../src/courses/curares/labs';
import { rngFor } from '../../src/lesson/roomOfErrors';
import { classify, correctedGap, gasCase, phOf } from '../../src/courses/rea/labs';

type Check = (name: string, ok: boolean, detail: string) => void;

const range = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step + 1e-9) + 1 }, (_, i) => Math.round((from + i * step) * 100) / 100);

export function runCourseLabChecks(check: Check) {
  // ── Inhaled agents ───────────────────────────────────────────────────────
  const noWashin = LAB_AGENTS.filter((a) => ![1, 2, 4].some((f) => range(DIAL_STEP[a], DIAL_MAX[a], DIAL_STEP[a] * 2).some((d) => washinRun(a, f, d).success)));
  check('Lab wash-in: solvable for each agent, not by the starting settings', noWashin.length === 0 && LAB_AGENTS.every((a) => !washinRun(a, WASHIN_START.fgfLpm, WASHIN_START.dialPct).success), noWashin.join(', ') || 'ok');
  const noEconomy = LAB_AGENTS.filter((a) => !range(DIAL_STEP[a], DIAL_MAX[a], DIAL_STEP[a]).some((d) => economyRun(a, 1, d).success || economyRun(a, 0.5, d).success));
  const refPasses = LAB_AGENTS.filter((a) => economyRun(a, ECONOMY_REFERENCE.fgfLpm, mac(a) * ECONOMY_REFERENCE.dialMac).success);
  check('Lab economy: solvable at low flow, never by the high-flow reference', noEconomy.length === 0 && refPasses.length === 0, [...noEconomy, ...refPasses].join(', ') || 'ok');
  const wake = LAB_AGENTS.map((agent) => ({ agent, start: wakeRun({ agent }, WAKE_START.fgfLpm, WAKE_START.ventilationScale), best: wakeRun({ agent }, 10, 1.4) }));
  check('Lab wake-up: high flow and ventilation reach the goal, the starting settings do not', wake.every((w) => !w.start.success && w.best.success), wake.map((w) => `${w.agent} ${w.start.minutes} → ${w.best.minutes} min`).join(', '));

  // ── Intravenous ──────────────────────────────────────────────────────────
  const unsolved = PATIENTS.filter((p) => !range(0.2, 3, 0.2).some((b) => range(1, 12, 0.5).some((r) => dosingRun(p, b, r).success)));
  const lazy = PATIENTS.filter((p) => dosingRun(p, DOSING_START.bolusMgKg, DOSING_START.infusionMgKgH).success);
  const sameDose = PATIENTS.map((p) => dosingRun(p, 2, 8));
  check('Lab dosing: solvable for each patient, not by doing nothing', unsolved.length === 0 && lazy.length === 0, unsolved.map((p) => p.id).join(', ') || 'ok');
  check('Lab dosing: the same mg/kg dose passes in the adult and overshoots in the elderly', sameDose[0].success && !sameDose[2].success && sameDose[2].peakX > sameDose[0].peakX, sameDose.map((r) => `${r.peakX} × Ce50`).join(', '));
  const half = DURATIONS_MIN.map((m) => halvingAfter(m).halfMin);
  check('Lab duration: the effect-site halving time grows with infusion duration', half.every((v, i) => i === 0 || v > half[i - 1]), half.map((v) => v.toFixed(1)).join(' < '));

  // ── Reversal ─────────────────────────────────────────────────────────────
  const bad: string[] = [];
  const depths = new Set<Depth>();
  for (let seed = 1; seed <= 80; seed++) {
    const c = reversalCase(rngFor(seed));
    depths.add(c.depth);
    const v = monitorView(c);
    // What the learner reads must match the depth the label rule is about.
    const readable =
      c.depth === 'immediate' ? v.count === 0 :
      c.depth === 'deep' ? v.count === 0 && (v.ptc ?? 0) >= 1 :
      c.depth === 'moderate' ? v.count >= 2 && v.count < 4 || (v.count === 4 && (v.ratio ?? 1) < 0.9) :
      v.count === 4 && (v.ratio ?? 0) > 0.9;
    const r = reverse(c, EXPECTED[c.depth]);
    if (!readable || !r.correct || r.minutesTo09 === null) bad.push(`${c.depth}#${seed} count ${v.count} ptc ${v.ptc} ratio ${v.ratio?.toFixed(2)} → ${r.minutesTo09}`);
    if (DOSE_CHOICES.filter((d) => reverse(c, d).correct).length !== 1) bad.push(`${c.depth}#${seed}: not exactly one right dose`);
  }
  check('Lab reversal: the monitor shows the depth, one dose is right and it restores TOF 0.9', bad.length === 0 && depths.size === 4, bad.slice(0, 3).join('; ') || `${depths.size} depths`);

  // ── Blood gas (SRLF/SFMU 2019 reading rules) ─────────────────────────────
  const kinds = new Set<string>();
  let hiddenGap = 0;
  const wrongGas: string[] = [];
  for (let seed = 1; seed <= 400; seed++) {
    const c = gasCase(rngFor(seed));
    kinds.add(c.intended);
    const cg = correctedGap(c);
    if (cg > 12 && c.na - c.cl - c.hco3 <= 12) hiddenGap++;
    if (classify(c) !== c.intended || phOf(c.hco3, c.paco2) !== c.ph || (cg > 11 && cg < 14)) wrongGas.push(`seed ${seed}`);
  }
  check('Lab blood gas: every case reads as intended, gap never borderline, all three disorders and the albumin trap occur', wrongGas.length === 0 && kinds.size === 3 && hiddenGap > 0, wrongGas.slice(0, 4).join(', ') || `${kinds.size} disorders, ${hiddenGap}/400 gaps hidden by low albumin`);
}
