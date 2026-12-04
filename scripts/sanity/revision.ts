/**
 * Sanity checks for M12 (Centre de révision): the question bank keeps the ratchet rule
 * (every item rests on sourced claims), every item is well formed, and the FSRS scheduler
 * behaves (wrong shortens, right lengthens, vital items relearn sooner, storage round-trips).
 */
import { ALL_CLAIMS as CLAIMS } from '../../src/standards/allClaims';
import { QUESTIONS, TOPIC_LABEL } from '../../src/revision/questionBank';
import { questionFingerprint, reviewState, REVIEWS } from '../../src/revision/reviews';
import { MA_SMAAR } from '../../src/standards/programmes/ma';
import {
  buildQueue,
  emptyDeck,
  gradeAnswer,
  introducedToday,
  loadDeck,
  nextConcoursItem,
  saveDeck,
  shuffledOptions,
  stepConcours,
  STORAGE_KEY,
  type KeyValueStore,
} from '../../src/revision/scheduler';

type Check = (name: string, ok: boolean, detail: string) => void;

export function runRevisionChecks(check: Check) {
  const claimById = new Map(CLAIMS.map((c) => [c.id, c]));

  const ids = new Set<string>();
  const dup: string[] = [];
  for (const q of QUESTIONS) {
    if (ids.has(q.id)) dup.push(q.id);
    ids.add(q.id);
  }
  check('M12: question ids are unique', dup.length === 0, dup.join(', ') || `${QUESTIONS.length} questions`);

  const unsourced = QUESTIONS.flatMap((q) =>
    q.claimIds.length === 0
      ? [`${q.id}: no claim`]
      : q.claimIds.filter((c) => claimById.get(c)?.status !== 'sourced').map((c) => `${q.id} → ${c} (${claimById.get(c)?.status ?? 'missing'})`),
  );
  check('M12: every question rests on claims with status sourced', unsourced.length === 0, unsourced.join('; ') || 'ok');

  const malformed = QUESTIONS.filter(
    (q) =>
      q.options.length < 3 ||
      q.options.length > 5 ||
      new Set(q.options).size !== q.options.length ||
      !Number.isInteger(q.answer) ||
      q.answer < 0 ||
      q.answer >= q.options.length ||
      q.stem.trim().length < 10 ||
      q.why.trim().length < 15 ||
      q.audience.length === 0 ||
      !(q.topic in TOPIC_LABEL),
  ).map((q) => q.id);
  check('M12: options 3–5 and distinct, answer in range, stem and explanation present', malformed.length === 0, malformed.join(', ') || 'ok');

  // Review records: each one names an existing question, a person, a role and a real date.
  const badReviews = Object.entries(REVIEWS).flatMap(([id, list]) =>
    !ids.has(id)
      ? [`${id}: unknown question`]
      : list.filter((r) => !r.name.trim() || !r.role.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !/^[0-9a-f]{8}$/.test(r.fingerprint)).map(() => `${id}: incomplete record`),
  );
  const states = QUESTIONS.map((q) => reviewState(q));
  const staleCount = states.reduce((a, st) => a + st.stale, 0);
  check('M12: review records are complete and point at real questions', badReviews.length === 0, badReviews.join('; ') || `${states.filter((st) => st.status === 'reviewed').length} reviewed, ${staleCount} stale record(s)`);

  // The review rule itself, on made-up records.
  const q0 = QUESTIONS[0];
  const fp = questionFingerprint(q0);
  const rec = (name: string, fingerprint = fp) => ({ name, role: 'test', date: '2026-01-01', fingerprint });
  const st1 = reviewState(q0, { [q0.id]: [rec('A')] }).status;
  const st1b = reviewState(q0, { [q0.id]: [rec('A'), rec(' a ')] }).status;
  const st2 = reviewState(q0, { [q0.id]: [rec('A'), rec('B')] }).status;
  const edited = reviewState({ ...q0, why: q0.why + ' ' }, { [q0.id]: [rec('A'), rec('B')] });
  check('M12: one reviewer (even twice) is partial, two different ones make it reviewed', st1 === 'partial' && st1b === 'partial' && st2 === 'reviewed', `${st1} / ${st1b} / ${st2}`);
  check('M12: editing a question cancels its reviews', edited.status === 'unreviewed' && edited.stale === 2, `${edited.status}, ${edited.stale} stale`);

  const badJalons = QUESTIONS.filter((q) => q.jalons.length === 0 || q.jalons.some((n) => !MA_SMAAR.stages.some((st) => st.id === `ma-j${n}`))).map((q) => q.id);
  check('M12: every question points at existing SMAAR milestones', badJalons.length === 0, badJalons.join(', ') || 'ok');

  const vital = QUESTIONS.filter((q) => q.vital).length;
  check('M12: bank size and vital items', QUESTIONS.length >= 100 && vital >= 30, `${QUESTIONS.length} questions, ${vital} vital`);

  // Answer cues: guessing from option length alone must not beat chance by much (it scored 51 % before).
  const strat = { longest: 0, shortest: 0, notLongest: 0, notShortest: 0 };
  for (const q of QUESTIONS) {
    const n = q.options.map((o) => o.length), c = n[q.answer];
    for (const [key, edge, avoid] of [['longest', Math.max(...n), false], ['shortest', Math.min(...n), false], ['notLongest', Math.max(...n), true], ['notShortest', Math.min(...n), true]] as const) {
      const picks = n.map((_, i) => i).filter((i) => (n[i] === edge) !== avoid);
      const pool = picks.length ? picks : n.map((_, i) => i);
      if (pool.includes(q.answer) && (picks.length === 0 || (c === edge) !== avoid)) strat[key] += 1 / pool.length;
    }
  }
  const cue = Object.entries(strat).map(([k, v]) => [k, v / QUESTIONS.length] as const);
  check('M12: no length-based guessing strategy scores above 35 % (chance 25 %)', cue.every(([, v]) => v <= 0.35), cue.map(([k, v]) => `${k} ${(v * 100).toFixed(0)} %`).join(', '));

  // ── Scheduler ────────────────────────────────────────────────────────────
  const t0 = new Date('2026-11-28T08:00:00Z');
  const plain = { id: 'x-plain', vital: false };
  const vitalQ = { id: 'x-vital', vital: true };
  const dueMs = (d: ReturnType<typeof emptyDeck>, id: string) => new Date(d.cards[id].due).getTime() - t0.getTime();

  const right = gradeAnswer(emptyDeck(), plain, true, t0, 'review', 'easy');
  const wrong = gradeAnswer(emptyDeck(), plain, false, t0, 'review');
  check('M12: a wrong answer comes back sooner than a right one', dueMs(wrong, plain.id) < dueMs(right, plain.id), `${dueMs(wrong, plain.id) / 60000} min vs ${dueMs(right, plain.id) / 864e5} d`);

  // Learn a card to the review state, then miss it: vital relearns at 1 min, plain at 10 min.
  let dp = emptyDeck(), dv = emptyDeck();
  let t = t0;
  for (let i = 0; i < 3; i++) {
    dp = gradeAnswer(dp, plain, true, t, 'review', 'easy');
    dv = gradeAnswer(dv, vitalQ, true, t, 'review', 'easy');
    t = new Date(Math.max(new Date(dp.cards[plain.id].due).getTime(), new Date(dv.cards[vitalQ.id].due).getTime()));
  }
  const longGap = new Date(dp.cards[plain.id].due).getTime() - t0.getTime();
  dp = gradeAnswer(dp, plain, false, t, 'review');
  dv = gradeAnswer(dv, vitalQ, false, t, 'review');
  const relearnP = (new Date(dp.cards[plain.id].due).getTime() - t.getTime()) / 60000;
  const relearnV = (new Date(dv.cards[vitalQ.id].due).getTime() - t.getTime()) / 60000;
  check('M12: three right answers space the card out by days', longGap > 3 * 864e5, `${(longGap / 864e5).toFixed(1)} d`);
  check('M12: a missed vital item relearns sooner (1 min) than a plain one (10 min)', relearnV < relearnP && Math.round(relearnV) === 1, `${relearnV} vs ${relearnP} min`);
  check('M12: a wrong answer cannot be graded easy', dueMs(gradeAnswer(emptyDeck(), plain, false, t0, 'review', 'easy'), plain.id) === dueMs(wrong, plain.id), 'graded again');

  // Storage round-trip, corrupt data and a missing store.
  const mem: Record<string, string> = {};
  const store: KeyValueStore = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
  saveDeck(store, right);
  const back = loadDeck(store);
  check('M12: deck survives JSON storage (dates revived)', back.cards[plain.id]?.due === right.cards[plain.id].due && back.log.length === 1, back.cards[plain.id]?.due ?? 'missing');
  mem[STORAGE_KEY] = '{not json';
  check('M12: corrupt storage falls back to an empty deck', Object.keys(loadDeck(store).cards).length === 0, 'ok');
  mem[STORAGE_KEY] = JSON.stringify({ v: 1, cards: { a: { due: 'garbage' } }, log: [] });
  check('M12: cards with unreadable dates are dropped', !('a' in loadDeck(store).cards), 'ok');
  check('M12: no storage available still works', Object.keys(loadDeck(null).cards).length === 0, 'ok');

  // Queue: due cards first, then new ones (vital first), capped.
  const q = buildQueue(emptyDeck(), QUESTIONS, t0, 10);
  check('M12: a new learner gets 10 new questions, vital first', q.length === 10 && q.every((x) => x.vital), `${q.length} items, ${q.filter((x) => x.vital).length} vital`);
  const after = gradeAnswer(emptyDeck(), QUESTIONS[5], false, t0, 'review');
  const q2 = buildQueue(after, QUESTIONS, new Date(t0.getTime() + 11 * 60000), 10);
  check('M12: a due card comes before new ones, which use only what is left of today’s allowance', q2[0]?.id === QUESTIONS[5].id && q2.length === 10, `${q2.length} items, first ${q2[0]?.id}`);

  // Daily limit: finishing a queue and asking again the same day introduces nothing new.
  let dd = emptyDeck();
  const day1 = new Date(2026, 10, 28, 9, 0);
  const introduced: number[] = [];
  for (let round = 0; round < 3; round++) {
    const now = new Date(day1.getTime() + round * 3600e3);
    const queue = buildQueue(dd, QUESTIONS, now, 10);
    introduced.push(queue.filter((x) => !dd.cards[x.id]).length);
    for (const x of queue) dd = gradeAnswer(dd, x, true, now, 'review', 'good');
  }
  check('M12: at most 10 new questions a day, however often the review is opened', introduced.join(',') === '10,0,0', introduced.join(', '));
  const next = buildQueue(dd, QUESTIONS, new Date(2026, 10, 29, 9, 0), 10).filter((x) => !dd.cards[x.id]).length;
  check('M12: the allowance returns the next day', next === 10, `${next} new`);
  let dt = emptyDeck();
  for (const x of QUESTIONS.slice(0, 15)) dt = gradeAnswer(dt, x, true, day1, 'theme', 'good');
  check('M12: topic and mock-exam answers do not use the daily allowance', introducedToday(dt, day1) === 0, `${introducedToday(dt, day1)}`);

  // Regrading the same answer from the deck as it was before must not count it twice.
  const before = emptyDeck();
  const first = gradeAnswer(before, plain, true, t0, 'review', 'good');
  const regraded = gradeAnswer(before, plain, true, t0, 'review', 'easy');
  check('M12: regrading an answer does not count it twice', regraded.log.length === 1 && regraded.cards[plain.id].reps === 1 && dueMs(regraded, plain.id) > dueMs(first, plain.id) && before.log.length === 0, `log ${regraded.log.length}, reps ${regraded.cards[plain.id].reps}`);

  // Concours blanc: staircase stays in 1..3, never repeats, and shuffling keeps one right answer.
  let st = { asked: [] as string[], correct: 0, level: 2 as 1 | 2 | 3 };
  let rng = 1;
  const rand = () => ((rng = (rng * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 20; i++) {
    const item = nextConcoursItem(QUESTIONS, st, rand);
    if (!item) break;
    st = stepConcours(st, item.id, i % 3 !== 0);
  }
  check('M12: concours blanc asks 20 distinct items, level stays 1–3', st.asked.length === 20 && new Set(st.asked).size === 20 && st.level >= 1 && st.level <= 3, `level ${st.level}, ${st.correct}/20`);
  const shuffleOk = QUESTIONS.every((x) => {
    const o = shuffledOptions(x, rand);
    return o.filter((y) => y.correct).length === 1 && o.find((y) => y.correct)!.text === x.options[x.answer];
  });
  check('M12: shuffled options keep exactly one right answer', shuffleOk, 'ok');
}
