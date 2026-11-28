/** Sanity checks for the Chambre des erreurs: fair rooms, readings on the right side of each criterion. */
import { BORROWED_CLAIMS, CLAIMS } from '../../src/standards/claimRegistry';
import { buildScenario, CHECKS, grade, rngFor, STATIONS, testLung, type Decisions } from '../../src/lesson/roomOfErrors';

type Check = (name: string, ok: boolean, detail: string) => void;

/** Numeric criterion per check: true when the value is acceptable. */
const ACCEPT: Record<string, (v: number) => boolean> = {
  'reseau-o2': (v) => v >= 3.45,
  'reserve-o2': (v) => v > 150,
  analyseur: (v) => v >= 19 && v <= 23,
  'alarme-fio2': (v) => v === 1,
  bypass: (v) => v >= 30,
  fuite: (v) => v <= 50,
  evacuation: (v) => v <= 3,
  'poumon-test': (v) => v >= 400,
  reglages: (v) => v >= 400,
};

export function runRoomChecks(check: Check) {
  const claim = new Map(CLAIMS.map((c) => [c.id, c.status]));
  const unsourced = CHECKS.flatMap((c) => c.claimIds.filter((id) => claim.get(id) !== 'sourced').map((id) => `${c.id} → ${id}`));
  check('Room: every check cites sourced claims', unsourced.length === 0, unsourced.join(', ') || `${CHECKS.length} checks`);
  const used = [...new Set(CHECKS.flatMap((c) => c.claimIds))].sort();
  check('Room: the module’s reliability panel lists exactly the claims it uses', used.join() === [...BORROWED_CLAIMS.M13].sort().join(), used.join(', '));
  check('Room: at least 14 possible faults, every station used, unique ids', CHECKS.length >= 14 && STATIONS.every((s) => CHECKS.some((c) => c.station === s.id)) && new Set(CHECKS.map((c) => c.id)).size === CHECKS.length, `${CHECKS.length} faults, ${CHECKS.filter((c) => c.vital).length} vital`);

  // Over many seeds, every reading falls on the right side of its criterion and faulty ≠ normal text.
  const wrong = new Set<string>();
  for (let seed = 1; seed <= 300; seed++) {
    const r = rngFor(seed);
    for (const c of CHECKS) {
      const ok = c.normal(r), bad = c.faulty(r);
      if (ok.text === bad.text) wrong.add(`${c.id}: same text`);
      const acc = ACCEPT[c.id];
      if (acc && (ok.value === undefined || !acc(ok.value))) wrong.add(`${c.id}: normal ${ok.value}`);
      if (acc && (bad.value === undefined || acc(bad.value))) wrong.add(`${c.id}: faulty ${bad.value}`);
    }
  }
  check('Room: readings agree with each criterion over 300 seeds', wrong.size === 0, [...wrong].slice(0, 5).join('; ') || 'ok');

  const normal = testLung(), disc = testLung('circuitDisconnect'), scav = testLung('scavengingObstruction');
  check('Room: test-lung readings come from the circuit kernel', normal.vtMl >= 450 && disc.vtMl === 0 && disc.alarms.length > 0 && scav.endExpCmH2O > normal.endExpCmH2O + 3, `Vt ${normal.vtMl}/${disc.vtMl} mL, end-expiratory ${normal.endExpCmH2O.toFixed(1)}/${scav.endExpCmH2O.toFixed(1)} cmH2O`);

  const sizes = new Set<number>();
  let fair = true, deterministic = true;
  const seen = new Set<string>();
  for (let seed = 1; seed <= 500; seed++) {
    const s = buildScenario(seed);
    sizes.add(s.faults.length);
    s.faults.forEach((f) => seen.add(f));
    fair &&= s.faults.filter((f) => CHECKS.find((c) => c.id === f)!.vital).length >= 2 && new Set(s.faults).size === s.faults.length;
    deterministic &&= JSON.stringify(s) === JSON.stringify(buildScenario(seed));
  }
  check('Room: 3–5 faults, at least two vital, every fault reachable, same number → same room', fair && deterministic && [...sizes].sort().join() === '3,4,5' && seen.size === CHECKS.length, `sizes ${[...sizes].sort().join('/')}, ${seen.size}/${CHECKS.length} reachable`);

  const s = buildScenario(42);
  const perfect: Decisions = Object.fromEntries(CHECKS.map((c) => [c.id, !s.faults.includes(c.id)]));
  const vital = s.faults.find((f) => CHECKS.find((c) => c.id === f)!.vital)!;
  const missOne = grade(s, { ...perfect, [vital]: true });
  const allBad = grade(s, Object.fromEntries(CHECKS.map((c) => [c.id, false])));
  const allGood = grade(s, Object.fromEntries(CHECKS.map((c) => [c.id, true])));
  const partial = grade(s, Object.fromEntries(Object.entries(perfect).slice(1)));
  check('Room: perfect answers pass', grade(s, perfect).passed, `${grade(s, perfect).correct}/${CHECKS.length}`);
  check('Room: one missed vital fault fails, even with every other answer right', !missOne.passed && missOne.missedVital.includes(vital) && missOne.correct === CHECKS.length - 1, `${missOne.correct}/${CHECKS.length}`);
  check('Room: calling everything faulty, or everything fine, fails', !allBad.passed && !allGood.passed && allBad.falseAlarms.length === CHECKS.length - s.faults.length, `${allBad.correct} and ${allGood.correct} right`);
  check('Room: an unanswered check blocks the pass', !partial.passed && partial.unanswered.length === 1, `${partial.unanswered.length} unanswered`);
}
