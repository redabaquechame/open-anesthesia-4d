/**
 * Sanity checks for M12 (Centre de révision): the question bank keeps the ratchet rule
 * (every item rests on sourced claims), every item is well formed, and the FSRS scheduler
 * behaves (wrong shortens, right lengthens, vital items relearn sooner, storage round-trips).
 */
import { CLAIMS } from '../../src/standards/claimRegistry';
import { QUESTIONS, TOPIC_LABEL } from '../../src/revision/questionBank';
import {
  buildQueue,
  emptyDeck,
  gradeAnswer,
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

  const reviewed = QUESTIONS.filter((q) => q.reviewedBy.length > 0).map((q) => q.id);
  check('M12: no question claims a reviewer yet (badge « Non relue »)', reviewed.length === 0, reviewed.join(', ') || 'ok');

  const vital = QUESTIONS.filter((q) => q.vital).length;
  check('M12: bank size and vital items', QUESTIONS.length >= 100 && vital >= 30, `${QUESTIONS.length} questions, ${vital} vital`);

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
  check('M12: a due card comes before new ones', q2[0]?.id === QUESTIONS[5].id && q2.length === 11, q2[0]?.id ?? 'none');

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
