/**
 * Spaced repetition for the Centre de révision, built on ts-fsrs (MIT, FSRS-6).
 * Pure functions (no DOM) so `npm run sanity` can test them; storage is injected.
 *
 * Rules:
 * - A wrong answer is always graded "Again"; a right one is "Good" unless the learner picks
 *   "Difficile" or "Facile".
 * - Vital items (piège vital) relearn after 1 minute instead of 10 when missed.
 * - Due cards come first (oldest due first), then new cards, vital ones first.
 * - The daily review introduces at most `newLimit` unseen questions per calendar day (device time),
 *   however many times it is opened. Questions met through a topic or a mock exam do not count.
 * - An answer is recorded the moment it is given. Choosing « Difficile » or « Facile » afterwards
 *   regrades the same answer from the deck as it was before (see `gradeAnswer`: it never mutates).
 */
import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from 'ts-fsrs';
import type { Question } from './questionBank';

export const STORAGE_KEY = 'oa4d.revision.v1';
const LOG_MAX = 2000;

export type Grading = 'again' | 'hard' | 'good' | 'easy';
const GRADE: Record<Grading, Grade> = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy };

export interface StoredCard extends Omit<Card, 'due' | 'last_review'> {
  due: string;
  last_review?: string;
  /** Local calendar day (YYYY-MM-DD) on which the daily review first showed this question. */
  introduced?: string;
}

export function localDay(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export interface LogEntry {
  id: string;
  /** ISO time */
  t: string;
  ok: boolean;
  mode: 'review' | 'theme' | 'concours';
}

export interface Deck {
  v: 1;
  cards: Record<string, StoredCard>;
  log: LogEntry[];
}

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const params = generatorParameters({ enable_fuzz: false, request_retention: 0.9, maximum_interval: 365 });
const standard = fsrs(params);
const vital = fsrs({ ...params, relearning_steps: ['1m'] });

export function emptyDeck(): Deck {
  return { v: 1, cards: {}, log: [] };
}

export function toStored(c: Card): StoredCard {
  const { due, last_review, ...rest } = c;
  return { ...rest, due: due.toISOString(), last_review: last_review ? last_review.toISOString() : undefined };
}

export function fromStored(s: StoredCard): Card {
  const { due, last_review, introduced: _introduced, ...rest } = s;
  return { ...rest, due: new Date(due), last_review: last_review ? new Date(last_review) : undefined } as Card;
}

function isDeck(x: unknown): x is Deck {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return false;
  const d = x as Partial<Deck>;
  return d.v === 1 && typeof d.cards === 'object' && d.cards !== null && !Array.isArray(d.cards) && Array.isArray(d.log);
}

export function loadDeck(store: KeyValueStore | null): Deck {
  if (!store) return emptyDeck();
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return emptyDeck();
    const parsed: unknown = JSON.parse(raw);
    if (!isDeck(parsed)) return emptyDeck();
    // Drop cards whose dates or FSRS numbers no longer parse and damaged log lines, rather than crash the screen.
    for (const [id, c] of Object.entries(parsed.cards)) {
      const sc = c as Partial<StoredCard> | null;
      const dueOk = !!sc && typeof sc === 'object' && !Array.isArray(sc) && typeof sc.due === 'string' && !Number.isNaN(new Date(sc.due).getTime());
      const lastOk = sc?.last_review === undefined || (typeof sc.last_review === 'string' && !Number.isNaN(new Date(sc.last_review).getTime()));
      const numsOk =
        !!sc &&
        [sc.stability, sc.difficulty, sc.scheduled_days, sc.reps, sc.lapses, sc.state].every(
          (n) => typeof n === 'number' && Number.isFinite(n) && n >= 0,
        );
      if (!dueOk || !lastOk || !numsOk) delete parsed.cards[id];
    }
    parsed.log = parsed.log.filter((e) => e && typeof e === 'object' && !Array.isArray(e) && typeof e.ok === 'boolean' && !Number.isNaN(new Date(e.t).getTime()));
    return parsed;
  } catch {
    return emptyDeck();
  }
}

export function saveDeck(store: KeyValueStore | null, deck: Deck): void {
  if (!store) return;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(deck));
  } catch {
    // Storage full or blocked (private mode): the session still works, it is just not kept.
  }
}

/** Grade one answer and return a new deck (the input is not mutated). */
export function gradeAnswer(
  deck: Deck,
  q: Pick<Question, 'id' | 'vital'>,
  ok: boolean,
  now: Date,
  mode: LogEntry['mode'],
  chosen: Grading = 'good',
): Deck {
  const grading: Grading = ok ? (chosen === 'again' ? 'good' : chosen) : 'again';
  const prev = deck.cards[q.id];
  const card = prev ? fromStored(prev) : createEmptyCard(now);
  const engine = q.vital ? vital : standard;
  const next = engine.next(card, now, GRADE[grading]).card;
  const log = [...deck.log, { id: q.id, t: now.toISOString(), ok, mode }];
  return {
    v: 1,
    cards: {
      ...deck.cards,
      [q.id]: { ...toStored(next), introduced: prev ? prev.introduced : mode === 'review' ? localDay(now) : undefined },
    },
    log: log.length > LOG_MAX ? log.slice(log.length - LOG_MAX) : log,
  };
}

export function isDue(deck: Deck, id: string, now: Date): boolean {
  const c = deck.cards[id];
  return !!c && new Date(c.due).getTime() <= now.getTime();
}

/** How many new questions the daily review has already introduced today. */
export function introducedToday(deck: Deck, now: Date): number {
  const today = localDay(now);
  return Object.values(deck.cards).filter((c) => c.introduced === today).length;
}

/** Today's queue: every due card (oldest first), then unseen cards (vital first) up to today's remaining allowance. */
export function buildQueue(deck: Deck, pool: Question[], now: Date, newLimit = 10): Question[] {
  const allowance = Math.max(0, newLimit - introducedToday(deck, now));
  const due = pool
    .filter((q) => isDue(deck, q.id, now))
    .sort((a, b) => new Date(deck.cards[a.id].due).getTime() - new Date(deck.cards[b.id].due).getTime());
  const fresh = pool
    .filter((q) => !deck.cards[q.id])
    .sort((a, b) => Number(!!b.vital) - Number(!!a.vital) || a.level - b.level)
    .slice(0, allowance);
  return [...due, ...fresh];
}

export interface DeckStats {
  seen: number;
  due: number;
  mastered: number;
  lapses: number;
  accuracy7d: number | null;
}

export function deckStats(deck: Deck, pool: Question[], now: Date): DeckStats {
  let seen = 0, due = 0, mastered = 0, lapses = 0;
  for (const q of pool) {
    const c = deck.cards[q.id];
    if (!c) continue;
    seen++;
    lapses += c.lapses;
    if (new Date(c.due).getTime() <= now.getTime()) due++;
    if (c.state === State.Review && c.stability >= 21) mastered++;
  }
  const since = now.getTime() - 7 * 864e5;
  const recent = deck.log.filter((e) => new Date(e.t).getTime() >= since);
  const accuracy7d = recent.length ? recent.filter((e) => e.ok).length / recent.length : null;
  return { seen, due, mastered, lapses, accuracy7d };
}

/** Time until the card is due again, for the « à revoir dans … » line. */
export function nextDueLabel(deck: Deck, id: string, now: Date): string {
  const c = deck.cards[id];
  if (!c) return '';
  const min = Math.round((new Date(c.due).getTime() - now.getTime()) / 60000);
  if (min < 60) return `${Math.max(1, min)} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} h`;
  return `${Math.round(h / 24)} j`;
}

// ── Concours blanc adaptatif ───────────────────────────────────────────────
// A simple staircase (not a calibrated IRT test): start at level 2, a right answer moves one level
// up, a wrong one moves one level down. Items have not been calibrated on learners yet, so the
// screen gives the score and the level reached, never a predicted rank.

export interface ConcoursState {
  asked: string[];
  correct: number;
  level: 1 | 2 | 3;
}

export function nextConcoursItem(pool: Question[], st: ConcoursState, rand: () => number): Question | null {
  const left = pool.filter((q) => !st.asked.includes(q.id));
  if (left.length === 0) return null;
  for (const d of [0, 1, -1, 2, -2]) {
    const lvl = st.level + d;
    const at = left.filter((q) => q.level === lvl);
    if (at.length) return at[Math.floor(rand() * at.length)];
  }
  return left[Math.floor(rand() * left.length)];
}

export function stepConcours(st: ConcoursState, id: string, ok: boolean): ConcoursState {
  const level = Math.min(3, Math.max(1, st.level + (ok ? 1 : -1))) as 1 | 2 | 3;
  return { asked: [...st.asked, id], correct: st.correct + (ok ? 1 : 0), level };
}

/** Shuffle options for display while keeping track of the right one. */
export function shuffledOptions(q: Question, rand: () => number): { text: string; correct: boolean }[] {
  const opts = q.options.map((text, i) => ({ text, correct: i === q.answer }));
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}
