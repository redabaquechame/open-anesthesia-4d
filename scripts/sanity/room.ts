/** Sanity checks for the Chambre des erreurs: fair rooms, readings on the right side of each criterion. */
import { BORROWED_CLAIMS, CLAIMS } from '../../src/standards/claimRegistry';
import { buildScenario, CHECKS, grade, rngFor, STATIONS, testLung, type Decisions } from '../../src/lesson/roomOfErrors';
import { BOX_CHECKS, BOX_STATIONS } from '../../src/lesson/boxRea';
import { CLAIM_BY_ID } from '../../src/standards/allClaims';
import { roomClaims } from '../../src/standards/roomClaims';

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

/** Box room: numeric criterion per check, true when the value is acceptable. */
const BOX_ACCEPT: Record<string, (v: number) => boolean> = {
  aspiration: (v) => v >= 80 && v <= 200,
  relais: (v) => v >= 1,
  ballonnet: (v) => v >= 20 && v <= 30,
};

export async function runBoxChecks(check: Check) {
  const unsourced = BOX_CHECKS.flatMap((c) => c.claimIds.filter((id) => CLAIM_BY_ID.get(id)?.status !== 'sourced').map((id) => `${c.id} → ${id}`));
  check('Box room: every check cites sourced course claims', unsourced.length === 0, unsourced.join(', ') || `${BOX_CHECKS.length} checks`);
  const panel = new Set((await roomClaims('M13')).claims.map((c) => c.id));
  const used = [...new Set([...BORROWED_CLAIMS.M13, ...BOX_CHECKS.flatMap((c) => c.claimIds)])];
  check('Box room: the M13 reliability panel lists the claims of both rooms', used.every((id) => panel.has(id)) && panel.size === used.length, `${panel.size} claims`);
  check('Box room: at least 14 possible faults, every station used, unique ids, enough vital ones', BOX_CHECKS.length >= 14 && BOX_STATIONS.every((s) => BOX_CHECKS.some((c) => c.station === s.id)) && BOX_CHECKS.every((c) => BOX_STATIONS.some((s) => s.id === c.station)) && new Set(BOX_CHECKS.map((c) => c.id)).size === BOX_CHECKS.length && BOX_CHECKS.filter((c) => c.vital).length >= 4, `${BOX_CHECKS.length} faults, ${BOX_CHECKS.filter((c) => c.vital).length} vital`);
  const wrong = new Set<string>();
  for (let seed = 1; seed <= 300; seed++) {
    const r = rngFor(seed);
    for (const c of BOX_CHECKS) {
      const ok = c.normal(r), bad = c.faulty(r);
      if (ok.text === bad.text) wrong.add(`${c.id}: same text`);
      const acc = BOX_ACCEPT[c.id];
      if (acc && (ok.value === undefined || !acc(ok.value))) wrong.add(`${c.id}: normal ${ok.value}`);
      if (acc && (bad.value === undefined || acc(bad.value))) wrong.add(`${c.id}: faulty ${bad.value}`);
    }
  }
  check('Box room: readings agree with each criterion over 300 seeds', wrong.size === 0, [...wrong].slice(0, 5).join('; ') || 'ok');
  const seen = new Set<string>();
  let fair = true, deterministic = true;
  for (let seed = 1; seed <= 500; seed++) {
    const s = buildScenario(seed, BOX_CHECKS);
    s.faults.forEach((f) => seen.add(f));
    fair &&= s.faults.length >= 3 && s.faults.length <= 5 && s.faults.filter((f) => BOX_CHECKS.find((c) => c.id === f)!.vital).length >= 2;
    deterministic &&= JSON.stringify(s) === JSON.stringify(buildScenario(seed, BOX_CHECKS));
  }
  check('Box room: 3–5 faults, at least two vital, every fault reachable, same number → same box', fair && deterministic && seen.size === BOX_CHECKS.length, `${seen.size}/${BOX_CHECKS.length} reachable`);
  const s = buildScenario(7, BOX_CHECKS);
  const perfect: Decisions = Object.fromEntries(BOX_CHECKS.map((c) => [c.id, !s.faults.includes(c.id)]));
  const vital = s.faults.find((f) => BOX_CHECKS.find((c) => c.id === f)!.vital)!;
  const missOne = grade(s, { ...perfect, [vital]: true }, BOX_CHECKS);
  check('Box room: perfect answers pass, one missed vital fault fails', grade(s, perfect, BOX_CHECKS).passed && !missOne.passed && missOne.total === BOX_CHECKS.length, `${missOne.correct}/${BOX_CHECKS.length}`);
}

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
