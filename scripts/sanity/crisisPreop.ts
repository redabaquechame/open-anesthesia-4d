/**
 * Sanity checks for M9 (crisis trainer) and M10 (pre-operative assessment).
 * These check data integrity (every step/score is backed by a registered claim, risk tables have
 * no gaps) and that each crisis behaves as taught: untreated → worse, guideline sequence → better.
 */
import { CLAIMS } from '../../src/standards/claimRegistry';
import { EVIDENCE_REGISTRY } from '../../src/evidence/evidenceRegistry';
import { CRISES } from '../../src/modules/m9-crisis/crisisProtocols';
import { protocolStages } from '../../src/modules/m15-protocols/protocolStages';
import { ROUTINE_GROUPS, ROUTINE_SHEETS, resolveLine } from '../../src/modules/m15-protocols/routineSheets';
import { computeDose, doAction, modelSequence, orderAgreement, startRun, stepRun } from '../../src/modules/m9-crisis/crisisEngine';
import { CASES, FASTING, SCORES } from '../../src/modules/m10-preop/preopScores';
import { bandFor, earliestInduction, scoreTotal } from '../../src/modules/m10-preop/preopMath';

type Check = (name: string, ok: boolean, detail: string) => void;

const claimIds = new Set(CLAIMS.map((c) => c.id));
const evidenceIds = new Set(EVIDENCE_REGISTRY.map((e) => e.id));

function simulate(id: string, actions: string[], weightKg = 70) {
  const p = CRISES.find((c) => c.id === id)!;
  let run = startRun(p);
  // Do the actions in order, 10 s apart, then let the scenario run to its end.
  for (const a of actions) {
    run = doAction(p, run, a);
    for (let i = 0; i < 20; i++) run = stepRun(p, run, 0.5, weightKg);
  }
  while (!run.ended) run = stepRun(p, run, 0.5, weightKg);
  return run.vitals;
}

/** Do actions at given scenario times (s), then run to the end. */
function simulateTimeline(id: string, timeline: { id: string; atSec: number }[], weightKg = 70) {
  const p = CRISES.find((c) => c.id === id)!;
  let run = startRun(p);
  const todo = [...timeline].sort((a, b) => a.atSec - b.atSec);
  while (!run.ended) {
    while (todo.length && todo[0].atSec <= run.tSec + 1e-9) run = doAction(p, run, todo.shift()!.id);
    run = stepRun(p, run, 0.5, weightKg);
  }
  return run;
}

/** The guideline-correct run: the protocol's timeline when it has timing rules, else the sequence 10 s apart. */
function simulateGuideline(id: string, weightKg = 70) {
  const p = CRISES.find((c) => c.id === id)!;
  return p.modelTimeline ? simulateTimeline(id, p.modelTimeline, weightKg).vitals : simulate(id, modelSequence(p), weightKg);
}

/** Crude severity: lower is better. */
const badness = (v: { sbp: number; spo2: number; rhythm: string; tempC: number }) =>
  (v.rhythm === 'VF' || v.rhythm === 'PEA' || v.rhythm === 'asystole' ? 100 : 0) + Math.max(0, 90 - v.sbp) + Math.max(0, 94 - v.spo2) + Math.max(0, v.tempC - 38) * 10;

export function runCrisisPreopChecks(check: Check) {
  // ── M9 data integrity
  for (const p of CRISES) {
    const missing = [
      ...p.actions.map((a) => a.claimId),
      ...p.distractors.map((d) => d.claimId).filter(Boolean),
      ...p.claimIds,
    ].filter((id) => !claimIds.has(id as string));
    check(`M9 ${p.id}: every step backed by a claim`, missing.length === 0, missing.length ? `missing ${[...new Set(missing)].join(', ')}` : `${p.actions.length} steps`);
    check(`M9 ${p.id}: evidence entry exists`, evidenceIds.has(p.evidenceId), p.evidenceId);
    const untreated = simulate(p.id, []);
    const treated = simulateGuideline(p.id);
    check(
      `M9 ${p.id}: guideline sequence beats no treatment`,
      badness(treated) < badness(untreated),
      `treated ${treated.rhythm} ${Math.round(treated.sbp)} mmHg SpO2 ${Math.round(treated.spo2)} vs untreated ${untreated.rhythm} ${Math.round(untreated.sbp)}`
    );
  }

  // The home page « Votre entraînement » says « sur 9 »: keep it in step with the crisis list.
  check('M9: 9 crisis scenarios (HomePage « sur 9 » text)', CRISES.length === 9, `${CRISES.length}`);
  // The weight control must reach the case weight (the child scorpion case is 20 kg; adult scenarios 40-150 kg).
  for (const p of CRISES) {
    const r = p.weightRange ?? { min: 40, max: 150 };
    check(`M9 ${p.id}: case weight inside the weight control`, p.caseWeightKg >= r.min && p.caseWeightKg <= r.max, `${p.caseWeightKg} kg in ${r.min}-${r.max}`);
  }
  for (const p of CRISES) {
    const shown = protocolStages(p).flatMap((s) => s.actions.map((a) => a.id));
    const once = shown.length === p.actions.length && new Set(shown).size === p.actions.length;
    check(`M15 ${p.id}: the protocol sheet shows every step once`, once, `${shown.length}/${p.actions.length}`);
  }
  for (const s of ROUTINE_SHEETS) {
    const lines = s.sections.flatMap((sec) => sec.lines);
    const bad = lines.filter((l) => { const r = resolveLine(l); return !r || !r.sourced; });
    check(`M15 routine ${s.id}: every line is one sourced text`, lines.length > 0 && bad.length === 0, bad.length ? JSON.stringify(bad) : `${lines.length} lines`);
  }
  for (const s of ROUTINE_SHEETS.filter((x) => x.practice?.crisis)) {
    check(`M15 routine ${s.id}: its drill opens an existing crisis`, s.practice!.module === 'M9' && CRISES.some((c) => c.id === s.practice!.crisis), s.practice!.crisis!);
  }
  // « Si un médicament ou un matériel manque » (CHU vs CHR/CHP): every crisis has the block; every fact
  // is one sourced text; the advice holds no number of its own; every step exists in the crisis.
  for (const p of CRISES) {
    const sh = p.shortages ?? [];
    const badFacts = sh.flatMap((s) => s.facts).filter((l) => { const r = resolveLine(l); return !r || !r.sourced; });
    const numbered = sh.filter((s) => /\d/.test(s.instead)).map((s) => s.item);
    const badSteps = sh.flatMap((s) => (s.steps ?? []).filter((id) => !p.actions.some((a) => a.id === id)));
    check(
      `M15 ${p.id}: « si un médicament manque » block is sourced`,
      sh.length > 0 && sh.every((s) => s.facts.length > 0) && badFacts.length === 0 && numbered.length === 0 && badSteps.length === 0,
      badFacts.length ? `facts ${JSON.stringify(badFacts)}` : numbered.length ? `number in advice: ${numbered.join(', ')}` : badSteps.length ? `steps ${badSteps.join(', ')}` : `${sh.length} items`
    );
  }
  const grouped = ROUTINE_GROUPS.flatMap((g) => g.ids);
  check('M15 routine: every sheet sits in exactly one group', grouped.length === ROUTINE_SHEETS.length && ROUTINE_SHEETS.every((s) => grouped.includes(s.id)), `${grouped.length}/${ROUTINE_SHEETS.length}`);
  // ── M9 order scoring: steps of one stage are unordered (the LAST error found on 2026-12-03:
  // airway + benzodiazepine before the lipid bolus must not be marked wrong); the guideline order scores 100 %.
  for (const p of CRISES) {
    let run = startRun(p);
    for (const id of modelSequence(p)) run = doAction(p, run, id);
    const { score: s, pairs } = orderAgreement(p, run.log);
    // A crisis whose key steps all belong to one stage has no order to judge: the debrief says « non évaluable ».
    const oneStage = new Set(p.actions.filter((a) => a.critical).map((a) => a.phase)).size === 1;
    check(`M9 ${p.id}: reference sequence scores 100 % for order (or not judged if one stage)`, oneStage ? pairs === 0 : s === 1, oneStage ? 'one stage: not judged' : `${Math.round(s * 100)} %`);
  }
  {
    const p = CRISES.find((c) => c.id === 'last')!;
    let run = startRun(p);
    for (const id of ['help', 'stopInj', 'airway', 'benzo', 'lipidBolus', 'lipidInfusion']) run = doAction(p, run, id);
    const s = orderAgreement(p, run.log);
    check('M9 LAST: airway and benzodiazepine before the lipid bolus are not penalised', s.score === 1, `${Math.round(s.score * 100)} % ${s.violations.map((v) => v.join('>')).join(' ')}`);
    let bad = startRun(p);
    for (const id of ['lipidInfusion', 'lipidBolus', 'help']) bad = doAction(p, bad, id);
    check('M9 LAST: infusion before bolus and help last are penalised', orderAgreement(p, bad.log).score < 0.5, `${Math.round(orderAgreement(p, bad.log).score * 100)} %`);
  }
  // ── M9 dose arithmetic (ASRA lipid: > 70 kg fixed 100 mL, otherwise 1.5 mL/kg)
  const last = CRISES.find((c) => c.id === 'last');
  if (last) {
    const bolus = last.actions.find((a) => a.id === 'lipidBolus')!.dose;
    check('M9 LAST lipid bolus 60 kg = 90 mL', computeDose(bolus, 60)!.amount === 90, `${computeDose(bolus, 60)!.amount} mL`);
    check('M9 LAST lipid bolus 90 kg = 100 mL', computeDose(bolus, 90)!.amount === 100, `${computeDose(bolus, 90)!.amount} mL`);
  }
  // ── M9 dantrolene range (QRH 3-8: 2–3 mg/kg) and the arrest's shock counting
  const mh = CRISES.find((c) => c.id === 'mh');
  if (mh) {
    const d = computeDose(mh.actions.find((a) => a.id === 'dantrolene')!.dose, 70)!;
    check('M9 MH dantrolene 70 kg = 175 mg (SFAR 2,5 mg/kg; table: 8,75 vials)', d.amount === 175 && d.amountHigh === undefined, `${d.amount} mg`);
    const both = simulateTimeline('mh', [{ id: 'help', atSec: 0 }, { id: 'trigger', atSec: 10 }, { id: 'dantrolene', atSec: 20 }]).vitals;
    const dantOnly = simulateTimeline('mh', [{ id: 'help', atSec: 0 }, { id: 'dantrolene', atSec: 20 }]).vitals;
    const lowered = simulateTimeline('mh', [{ id: 'help', atSec: 0 }, { id: 'lowerSevo', atSec: 10 }, { id: 'dantrolene', atSec: 20 }]).vitals;
    check('M9 MH: trigger off + dantrolene resolves; dantrolene with trigger on does not', both.etco2 < 50 && both.hr < 100 && (dantOnly.rhythm === 'VF' || (dantOnly.etco2 > 60 && dantOnly.hr > 120)), `both HR ${Math.round(both.hr)} EtCO2 ${Math.round(both.etco2)} / dantrolene only HR ${Math.round(dantOnly.hr)} EtCO2 ${Math.round(dantOnly.etco2)}`);
    check('M9 MH: turning the volatile down is not removing the trigger', lowered.rhythm === 'VF' || lowered.etco2 > 60, `${lowered.rhythm} EtCO2 ${Math.round(lowered.etco2)}`);
  }
  if (CRISES.some((c) => c.id === 'arrest')) {
    const at = (ids: [string, number][]) => ids.map(([id, atSec]) => ({ id, atSec }));
    const oneShock = simulateTimeline('arrest', at([['help', 0], ['cpr', 5], ['pads', 30], ['shock', 40]])).vitals;
    const timed = simulateTimeline('arrest', at([['help', 0], ['cpr', 5], ['pads', 30], ['shock', 40], ['shock', 160], ['shock', 280]]));
    // Three shocks 10 s apart (stacked, pads put on after the arrest): only the first counts → still VF.
    const rapid = simulateTimeline('arrest', at([['help', 0], ['cpr', 5], ['pads', 30], ['shock', 40], ['shock', 50], ['shock', 60]]));
    // Correct shocks but no CPR: no ROSC in this scenario.
    const noCpr = simulateTimeline('arrest', at([['help', 0], ['pads', 30], ['shock', 40], ['shock', 160], ['shock', 280]])).vitals;
    const rosc = timed.log.length > 0 && timed.vitals.rhythm === 'ROSC';
    check('M9 arrest: one shock leaves refractory VF, three shocks 2 min apart + CPR → ROSC', oneShock.rhythm === 'VF' && rosc, `${oneShock.rhythm} / ${timed.vitals.rhythm}`);
    check('M9 arrest: three rapid shocks do not count as three cycles (still VF)', rapid.vitals.rhythm === 'VF', rapid.vitals.rhythm);
    check('M9 arrest: correct shocks without CPR → no ROSC', noCpr.rhythm === 'VF', noCpr.rhythm);
    const arrestP = CRISES.find((c) => c.id === 'arrest')!;
    const rapidIssues = arrestP.timingIssues?.(rapid.log, rapid.tSec) ?? [];
    check('M9 arrest: premature shocks are reported in the debrief', rapidIssues.filter((i) => i.id === 'shock').length === 2, `${rapidIssues.length} issue(s)`);
    const timedIssues = arrestP.timingIssues?.(timed.log, timed.tSec) ?? [];
    check('M9 arrest: the guideline timeline has no timing issue', timedIssues.length === 0, timedIssues.map((i) => i.text.en).join(' | ') || 'none');
  }
  // ── M9 eclampsia: BP treated below 160/110 but not below normal; the loading dose controls the seizures within
  // the scenario (Moroccan 2014 document: a single loading dose may be enough for most women; maintenance is still scored)
  if (CRISES.some((c) => c.id === 'eclampsia')) {
    const full = simulate('eclampsia', ['help', 'position', 'mgLoad', 'bp', 'mgMaint', 'monitor', 'birth']);
    check('M9 eclampsia: treated BP < 160/110 and SBP ≥ 120', full.sbp < 160 && full.dbp < 110 && full.sbp >= 120, `${Math.round(full.sbp)}/${Math.round(full.dbp)}`);
    const p = CRISES.find((c) => c.id === 'eclampsia')!;
    let run = startRun(p);
    for (const a of ['help', 'position', 'mgLoad', 'bp']) run = doAction(p, run, a);
    let minSpo2 = 100;
    while (!run.ended) {
      run = stepRun(p, run, 0.5, 68);
      if (run.tSec > 420) minSpo2 = Math.min(minSpo2, run.vitals.spo2);
    }
    check('M9 eclampsia: loading dose controls the seizures within the scenario', minSpo2 >= 93, `SpO2 nadir ${Math.round(minSpo2)} % after 7 min`);
  }

  for (const p of CRISES) {
    const ids = new Set([...p.actions.map((a) => a.id), ...p.distractors.map((d) => d.id)]);
    const unknown = modelSequence(p).filter((id) => !ids.has(id));
    const clash = p.actions.filter((a) => p.distractors.some((d) => d.id === a.id)).map((a) => a.id);
    check(`M9 ${p.id}: model sequence and ids are consistent`, unknown.length === 0 && clash.length === 0, unknown.concat(clash).join(', ') || `${modelSequence(p).length} steps`);
  }
  for (const p of CRISES)
    for (const a of p.actions)
      if (a.dose?.max !== undefined) {
        const d = computeDose(a.dose, 200)!;
        check(`M9 ${p.id}/${a.id}: dose capped at source maximum`, d.amount <= a.dose.max, `${d.amount} ${a.dose.unit} ≤ ${a.dose.max}`);
      }

  // ── M10 data integrity
  for (const s of SCORES) {
    check(`M10 ${s.id}: claim registered`, claimIds.has(s.claimId), s.claimId);
    const max = s.items.reduce((m, it) => m + Math.max(...it.options.map((o) => o.points)), 0);
    const min = s.items.reduce((m, it) => m + Math.min(...it.options.map((o) => o.points)), 0);
    const gaps: number[] = [];
    for (let t = min; t <= max; t++) if (!bandFor(s, t)) gaps.push(t);
    check(`M10 ${s.id}: risk table covers ${min}–${max}`, gaps.length === 0, gaps.length ? `no band for ${gaps.join(',')}` : `${s.bands.length} bands`);
  }
  for (const c of CASES) {
    const bad: string[] = [];
    for (const [sid, items] of Object.entries(c.answers)) {
      const s = SCORES.find((x) => x.id === sid);
      if (!s) { bad.push(sid); continue; }
      for (const [iid, idx] of Object.entries(items)) {
        const it = s.items.find((x) => x.id === iid);
        if (!it || !it.options[idx]) bad.push(`${sid}.${iid}`);
      }
    }
    for (const t of c.teaching) if (!claimIds.has(t.claimId)) bad.push(t.claimId);
    check(`M10 case ${c.id}: answer key and claims valid`, bad.length === 0, bad.length ? bad.join(', ') : 'ok');
  }
  for (const f of FASTING) check(`M10 fasting ${f.id}: claim registered`, claimIds.has(f.claimId), `${f.hours} h`);
  const fastWrap = earliestInduction(
    [
      { time: '22:00', dayOffset: -1, hours: 6 },
      { time: '06:00', dayOffset: 0, hours: 2 },
    ],
    new Date(2026, 11, 3, 7, 0, 0, 0)
  );
  check(
    'M10 fasting: yesterday 22:00 solid + today 06:00 clear water → today 08:00 (no midnight wrap bug)',
    fastWrap !== null && fastWrap.dayDiff === 0 && fastWrap.ready.getHours() === 8 && fastWrap.ready.getMinutes() === 0,
    fastWrap ? `${fastWrap.ready.toISOString()} (dayDiff ${fastWrap.dayDiff})` : 'null'
  );
  void scoreTotal;
}
