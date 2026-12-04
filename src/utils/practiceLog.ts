/**
 * Local practice log: what the learner did last and their best crisis results.
 * Stays in localStorage on the device (no account, nothing sent). Read by the home page so a
 * returning learner sees where to pick up and which crisis to redo.
 */
import type { AppModuleId } from '../standards/programmeTypes';

const KEY = 'oa.practice.v1';
const OPEN_CRISIS_KEY = 'oa.openCrisis';

export interface CrisisResult {
  /** Scenario title (French), stored so the home page needs no crisis data. */
  title: string;
  /** Key steps done / key steps in the scenario, best run. */
  keyDone: number;
  keyTotal: number;
  /** Order agreement 0–1 on the best run. */
  order: number;
  runs: number;
  lastAt: string;
}

export interface PracticeLog {
  lastModule?: AppModuleId;
  lastAt?: string;
  crises: Record<string, CrisisResult>;
}

export function readPractice(): PracticeLog {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { crises: {} };
    const p: unknown = JSON.parse(raw);
    if (!p || typeof p !== 'object' || Array.isArray(p)) return { crises: {} };
    const o = p as Partial<PracticeLog>;
    // Keep only well-formed crisis results: a damaged entry must not blank the home page.
    const crises: Record<string, CrisisResult> = {};
    if (o.crises && typeof o.crises === 'object' && !Array.isArray(o.crises)) {
      for (const [id, c] of Object.entries(o.crises)) {
        if (
          c &&
          typeof c === 'object' &&
          !Array.isArray(c) &&
          typeof c.title === 'string' &&
          [c.keyDone, c.keyTotal, c.order, c.runs].every((n) => typeof n === 'number' && Number.isFinite(n)) &&
          c.keyTotal > 0
        ) {
          crises[id] = c;
        }
      }
    }
    return {
      lastModule: typeof o.lastModule === 'string' ? o.lastModule : undefined,
      lastAt: typeof o.lastAt === 'string' ? o.lastAt : undefined,
      crises,
    };
  } catch {
    return { crises: {} };
  }
}

function write(p: PracticeLog) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* private mode or full storage: the log is optional */
  }
}

export function recordModule(id: AppModuleId) {
  const p = readPractice();
  write({ ...p, lastModule: id, lastAt: new Date().toISOString() });
}

/** Keeps the best run: more key steps first, then the better order. */
export function recordCrisis(id: string, title: string, keyDone: number, keyTotal: number, order: number) {
  const p = readPractice();
  const prev = p.crises[id];
  const better = !prev || keyDone > prev.keyDone || (keyDone === prev.keyDone && order > prev.order);
  const now = new Date().toISOString();
  p.crises[id] = better
    ? { title, keyDone, keyTotal, order, runs: (prev?.runs ?? 0) + 1, lastAt: now }
    : { ...prev, runs: prev.runs + 1, lastAt: now };
  write(p);
}

/** Home page → crisis room: which scenario to open first (read once). */
export function requestCrisis(id: string) {
  try {
    sessionStorage.setItem(OPEN_CRISIS_KEY, id);
  } catch {
    /* ignore */
  }
}

/** Read the requested scenario without consuming it (safe in a state initialiser, which may run twice). */
export function peekRequestedCrisis(): string | null {
  try {
    return sessionStorage.getItem(OPEN_CRISIS_KEY);
  } catch {
    return null;
  }
}

/** Forget the request once the crisis room has opened on it. */
export function clearRequestedCrisis() {
  try {
    sessionStorage.removeItem(OPEN_CRISIS_KEY);
  } catch {
    /* ignore */
  }
}
