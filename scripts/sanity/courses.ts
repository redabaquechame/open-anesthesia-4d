/** Courses: sourced content, answerable exercises, solvable labs and an honest mastery rule. */
import { BORROWED_CLAIMS, CLAIMS } from '../../src/standards/claimRegistry';
import { MA_SMAAR } from '../../src/standards/programmes/ma';
import { QUESTIONS } from '../../src/revision/questionBank';
import { COURSES } from '../../src/courses/machine';
import { EXERCISES, isRight, parseAnswer } from '../../src/courses/exercises';
import { DIAGNOSES, faultCase, faultReading, FAULT_FLOWS, lowFlowRun, ventilationCase, ventilationRun, VENTILATION_START, type Diagnosis } from '../../src/courses/labs';
import { emptyProgress, gain, lessonState, loadProgress, recordExercise, testResult, type LessonProgress } from '../../src/courses/progress';
import { rngFor } from '../../src/lesson/roomOfErrors';
import type { FaultFlags } from '../../src/physics/circuitLungKernel';

type Check = (name: string, ok: boolean, detail: string) => void;

export function runCourseChecks(check: Check) {
  const claim = new Map(CLAIMS.map((c) => [c.id, c.status]));
  const q = new Map(QUESTIONS.map((x) => [x.id, x]));
  const lessons = COURSES.flatMap((c) => c.lessons);

  const bad: string[] = [];
  for (const l of lessons) {
    const blocks = [...l.levels.essentiel, ...l.levels.clinique, ...l.levels.preuves];
    for (const b of [...blocks, { text: l.worked.title, claimIds: l.worked.claimIds }]) {
      if (!b.claimIds.length) bad.push(`${l.id}: block without claim`);
      for (const id of b.claimIds) if (claim.get(id) !== 'sourced') bad.push(`${l.id} → ${id}`);
    }
    for (const e of l.exercises) for (const id of EXERCISES[e]?.claimIds ?? [`missing ${e}`]) if (claim.get(id) !== 'sourced') bad.push(`${l.id}/${e} → ${id}`);
  }
  check('Courses: every text, example and exercise rests on sourced claims', bad.length === 0, bad.slice(0, 5).join(', ') || `${lessons.length} lessons`);

  const missing = lessons.flatMap((l) => [...l.mastery, ...l.pretest].filter((id) => !q.has(id)).map((id) => `${l.id}: ${id}`));
  const notSubset = lessons.filter((l) => l.pretest.some((id) => !l.mastery.includes(id))).map((l) => l.id);
  check('Courses: test questions exist; every pre-test question returns in the final test', missing.length === 0 && notSubset.length === 0, [...missing, ...notSubset].join(', ') || 'ok');
  check('Courses: each lesson has objectives, three depths, a worked example, ≥ 5 test questions and practice', lessons.every((l) => l.objectives.length >= 3 && l.levels.essentiel.length && l.levels.clinique.length && l.levels.preuves.length && l.worked.steps.length >= 3 && l.mastery.length >= 5 && (l.exercises.length || l.lab || l.task)), `${lessons.length} lessons, ids ${new Set(lessons.map((l) => l.id)).size}`);
  check('Courses: milestones exist', lessons.every((l) => l.jalons.every((n) => MA_SMAAR.stages.some((s) => s.id === `ma-j${n}`))), 'ok');

  const used = [...new Set(lessons.flatMap((l) => [...Object.values(l.levels).flat().flatMap((b) => b.claimIds), ...l.worked.claimIds, ...l.exercises.flatMap((e) => EXERCISES[e].claimIds)]))].sort();
  check('Courses: the module’s reliability panel lists exactly the claims the lessons use', used.join() === [...BORROWED_CLAIMS.M14].sort().join(), used.join(', '));

  // Exercises: over many draws the answer is finite, accepted when typed, and wrong answers are refused.
  const broken: string[] = [];
  for (const e of Object.values(EXERCISES)) {
    for (let seed = 1; seed <= 300; seed++) {
      const d = e.draw(rngFor(seed));
      const typed = parseAnswer(String(Math.round(d.answer * 100) / 100).replace('.', ','));
      if (!Number.isFinite(d.answer) || d.answer <= 0 || typed === null || !isRight(d, typed) || isRight(d, d.answer + d.tolerance * 3) || !d.question || !d.solution) broken.push(`${e.id}#${seed} ${d.answer}`);
    }
  }
  check('Courses: 300 draws of every exercise give a checkable positive answer', broken.length === 0, broken.slice(0, 4).join(', ') || `${Object.keys(EXERCISES).length} exercises`);
  check('Courses: answers accept comma or point and refuse text', parseAnswer(' 3,6 ') === 3.6 && parseAnswer('3.6') === 3.6 && parseAnswer('trois') === null && parseAnswer('') === null, 'ok');
  const x = EXERCISES.alveolar.draw(rngFor(7));
  const m = x.question.match(/Vt (\d+) mL, fréquence (\d+)/)!;
  check('Courses: the alveolar-ventilation answer matches its own numbers', Math.abs(x.answer - ((+m[1] - 150) * +m[2]) / 1000) < 1e-9, x.question);

  // Labs: the starting point fails, a good action succeeds, and every case can be solved.
  const unsolved: number[] = [];
  const startsSolved: number[] = [];
  const drawn = new Set<number>();
  for (let seed = 1; seed <= 200; seed++) drawn.add(ventilationCase(rngFor(seed)).vco2);
  for (const vco2 of drawn) {
    let ok = false;
    for (const rr of [8, 10, 12, 14, 16, 18, 7, 9, 11, 13, 15]) if (!ok) ok = ventilationRun({ vco2 }, 450, rr, 2).success;
    if (!ok) unsolved.push(vco2);
    if (ventilationRun({ vco2 }, VENTILATION_START.vtMl, VENTILATION_START.rrBpm, VENTILATION_START.fgfLpm).success) startsSolved.push(vco2);
  }
  check('Lab ventilation: every case can reach EtCO2 35–45 mmHg', unsolved.length === 0, unsolved.join(', ') || `${drawn.size} cases`);
  check('Lab ventilation: no case is solved by the starting settings', startsSolved.length === 0, startsSolved.join(', ') || 'ok');
  const verdicts: string[] = [];
  for (let rr = 8; rr <= 14; rr++) {
    const run = ventilationRun({ vco2: 200 }, 600, rr, 6);
    const shown = Math.round(run.reading.etco2);
    if (run.success !== (shown >= 35 && shown <= 45)) verdicts.push(`${rr}/min shows ${shown}`);
  }
  check('Lab ventilation: the verdict agrees with the number on screen', verdicts.length === 0, verdicts.join(', ') || 'ok');
  const poor = lowFlowRun(0.3, 0.6), good = lowFlowRun(0.6, 0.3), cheat = lowFlowRun(2, 2);
  check('Lab low flow: air-rich low flow fails, oxygen-rich succeeds, high flow does not count', !poor.success && good.success && !cheat.success && !cheat.lowEnough, `FiO2 ${poor.reading.fio2.toFixed(0)} / ${good.reading.fio2.toFixed(0)} % ; 4 L/min refused`);

  // Find the fault: the readings at the two flows separate the six diagnoses by the stated rule.
  const classify = (f: keyof FaultFlags | null): Diagnosis => {
    const [lo, hi] = FAULT_FLOWS.map((g) => faultReading(f, g));
    if (hi.vtMl < 100 && hi.peak < 3) return 'disconnect';
    if (lo.vtMl < 300 && hi.vtMl >= 300) return 'leak';
    if (hi.fico2 > 3) return 'exp-valve';
    if (lo.fico2 > 3) return 'rebreath-flow';
    if (lo.endExp > faultReading(null, 2).endExp + 3) return 'scavenging';
    return 'none';
  };
  const wrong: string[] = [];
  const seen = new Set<Diagnosis>();
  for (let seed = 1; seed <= 80; seed++) {
    const c = faultCase(rngFor(seed));
    seen.add(c.diagnosis);
    if (classify(c.fault) !== c.diagnosis) wrong.push(`${c.fault ?? 'none'} read as ${classify(c.fault)}`);
  }
  check('Lab find-the-fault: readings identify each diagnosis, all six occur', wrong.length === 0 && seen.size === DIAGNOSES.length, [...new Set(wrong)].join(', ') || `${seen.size} diagnoses`);

  // Mastery rule.
  const lesson = lessons[2];
  const vital = (id: string) => !!q.get(id)!.vital;
  const all = Object.fromEntries(lesson.mastery.map((id) => [id, true]));
  const v = lesson.mastery.find(vital)!;
  check('Courses: a missed vital question fails the test even above 80 %', testResult(lesson.mastery, all, vital).passed && !testResult(lesson.mastery, { ...all, [v]: false }, vital).passed, `${v}`);
  let p: LessonProgress = {};
  p = recordExercise(p, true, true);
  p = recordExercise(p, true, true);
  p = recordExercise(p, true, true);
  const aidedOnly = !!p.exercisesDone;
  p = recordExercise(p, true, false);
  const one = !!p.exercisesDone;
  p = recordExercise(p, true, false);
  check('Courses: calculations need three right in a row, the last two without the formula', !aidedOnly && !one && !!p.exercisesDone, `aided only ${aidedOnly}, one unaided ${one}, two unaided ${p.exercisesDone}`);
  check('Courses: a lesson is mastered only when test, calculations and lab are all done', !lessonState(lesson, { mastery: { answers: all, at: 'x' } }, vital).mastered && lessonState(lesson, { mastery: { answers: all, at: 'x' }, exercisesDone: true, labDone: true }, vital).mastered, 'ok');
  const pre = Object.fromEntries(lesson.pretest.map((id, i) => [id, i === 0]));
  const g = gain(lesson, { pretest: pre, firstMastery: { answers: all, at: 'x' } });
  check('Courses: progress compares the same questions before and after; bad storage is ignored', g?.before === 1 && g.after === 3 && g.total === 3 && Object.keys(loadProgress('{oops').lessons).length === 0 && loadProgress(null).v === emptyProgress().v, `${g?.before} → ${g?.after} of ${g?.total}`);
}
