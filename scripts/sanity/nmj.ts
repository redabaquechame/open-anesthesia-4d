/** Behaviour a learner relies on in the neuromuscular room, plus mass conservation. */
import {
  deepBlockDrill, freshNmj, giveRocuroniumDose, giveSugammadexDose, readNmj, stepNmj, NMJ_STEP_SEC, REFERENCE_ADULT, type NmjSim,
} from '../../src/modules/m5-nmj-tof/nmjDynamics';

type Check = (name: string, ok: boolean, detail: string) => void;
const run = (s: NmjSim, sec: number) => { for (let i = 0; i < Math.round(sec / NMJ_STEP_SEC); i++) stepNmj(s, NMJ_STEP_SEC); return s; };
const onset = (dose: number) => {
  const s = freshNmj('');
  giveRocuroniumDose(s, dose);
  while (s.tSec < 900) {
    stepNmj(s, NMJ_STEP_SEC);
    if (readNmj(s).thumb.t1 <= 0.05) return s.tSec;
  }
  return null;
};

export function runNmjChecks(check: Check) {
  const a = onset(0.6), b = onset(1.2);
  check('M5: rocuronium 0.6 mg/kg reaches full block (T1 ≤ 5 %) within 3 min', a !== null && a <= 180, a === null ? 'never' : `${a.toFixed(0)} s`);
  check('M5: 1.2 mg/kg is faster than 0.6 mg/kg', a !== null && b !== null && b < a, `${b?.toFixed(0)} vs ${a?.toFixed(0)} s`);

  const early = run((() => { const s = freshNmj(''); giveRocuroniumDose(s, 0.6); return s; })(), 60);
  check('M5: the eyebrow equilibrates faster than the thumb', early.ceBrow / early.ceThumb > 1, `effect concentration ratio ${(early.ceBrow / early.ceThumb).toFixed(2)} at 1 min`);

  const rev = freshNmj('');
  giveRocuroniumDose(rev, 1.2);
  run(rev, 180);
  const before = readNmj(rev).thumb;
  giveSugammadexDose(rev, 16);
  run(rev, 300);
  const after = readNmj(rev).thumb;
  check('M5: sugammadex 16 mg/kg restores TOF ≥ 0.9 within 5 min of a deep block', before.count === 0 && after.count === 4 && after.ratio >= 0.9, `count ${before.count} → ${after.count}, ratio ${after.ratio.toFixed(2)}`);

  const under = deepBlockDrill('', 135);
  giveSugammadexDose(under, 200 / 135);
  run(under, 600);
  check('M5: the underdosing drill (200 mg, 135 kg, intense block) has not recovered at 10 min', readNmj(under).thumb.ratio < 0.9, `ratio ${readNmj(under).thumb.ratio.toFixed(2)}, count ${readNmj(under).thumb.count}`);

  // Mass balance: nothing is created. Free + complexed rocuronium never exceeds the dose, and falls only by clearance.
  const m = freshNmj('', REFERENCE_ADULT);
  giveRocuroniumDose(m, 1.2);
  const dose = m.r1;
  let prev = dose, monotone = true, finite = true;
  for (let i = 0; i < 36000; i++) {
    if (i === 1800) giveSugammadexDose(m, 4);
    stepNmj(m, NMJ_STEP_SEC);
    const total = m.r1 + m.r2 + m.x1 + m.x2;
    monotone &&= total <= prev + 1e-6;
    finite &&= [m.r1, m.r2, m.s1, m.s2, m.x1, m.x2, m.ceTof, m.ceThumb].every((v) => Number.isFinite(v) && v >= 0);
    prev = total;
  }
  check('M5: rocuronium (free + complexed) is conserved apart from elimination; amounts stay ≥ 0', monotone && finite && prev < dose, `${prev.toFixed(1)} of ${dose.toFixed(1)} µmol left after 1 h`);
}
