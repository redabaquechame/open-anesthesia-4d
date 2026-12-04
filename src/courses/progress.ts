/**
 * Course progress, kept on the device. A lesson is mastered when every part it has is done:
 * final test (at least 80 % and no vital question missed), calculations (three right answers, the
 * last two without the formula) and the practice lab. Pure functions, tested by `npm run sanity`.
 */
import type { Lesson } from './types';

export const COURSE_KEY = 'oa4d.courses.v1';
export const MASTERY_SHARE = 0.8;
export const EXERCISES_NEEDED = 3;
export const UNAIDED_NEEDED = 2;

export interface LessonProgress {
  /** Question id → right, answered before the lesson (first attempt only). */
  pretest?: Record<string, boolean>;
  /** Latest final test. */
  mastery?: { answers: Record<string, boolean>; at: string };
  /** First final test, kept to measure what the lesson changed. */
  firstMastery?: { answers: Record<string, boolean>; at: string };
  /** Current run of right calculation answers. */
  streak?: number;
  unaidedStreak?: number;
  exercisesDone?: boolean;
  labDone?: boolean;
}

export interface CourseProgress {
  v: 1;
  lessons: Record<string, LessonProgress>;
}

export const emptyProgress = (): CourseProgress => ({ v: 1, lessons: {} });

function isBoolRecord(x: unknown): x is Record<string, boolean> {
  return !!x && typeof x === 'object' && !Array.isArray(x) && Object.values(x).every((v) => typeof v === 'boolean');
}

function isMasteryEntry(x: unknown): x is { answers: Record<string, boolean>; at: string } {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return false;
  const m = x as { answers?: unknown; at?: unknown };
  return isBoolRecord(m.answers) && typeof m.at === 'string';
}

export function loadProgress(raw: string | null): CourseProgress {
  if (!raw) return emptyProgress();
  try {
    const p = JSON.parse(raw) as Partial<CourseProgress>;
    if (!p || typeof p !== 'object' || Array.isArray(p) || p.v !== 1 || !p.lessons || typeof p.lessons !== 'object' || Array.isArray(p.lessons)) {
      return emptyProgress();
    }
    const lessons: Record<string, LessonProgress> = {};
    for (const [id, entry] of Object.entries(p.lessons)) {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const lp = entry as LessonProgress;
      lessons[id] = {
        ...(isBoolRecord(lp.pretest) ? { pretest: lp.pretest } : {}),
        ...(isMasteryEntry(lp.mastery) ? { mastery: lp.mastery } : {}),
        ...(isMasteryEntry(lp.firstMastery) ? { firstMastery: lp.firstMastery } : {}),
        ...(typeof lp.streak === 'number' && Number.isFinite(lp.streak) && lp.streak >= 0 ? { streak: lp.streak } : {}),
        ...(typeof lp.unaidedStreak === 'number' && Number.isFinite(lp.unaidedStreak) && lp.unaidedStreak >= 0 ? { unaidedStreak: lp.unaidedStreak } : {}),
        ...(typeof lp.exercisesDone === 'boolean' ? { exercisesDone: lp.exercisesDone } : {}),
        ...(typeof lp.labDone === 'boolean' ? { labDone: lp.labDone } : {}),
      };
    }
    return { v: 1, lessons };
  } catch {
    return emptyProgress();
  }
}

export function recordExercise(p: LessonProgress, right: boolean, aided: boolean): LessonProgress {
  const streak = right ? (p.streak ?? 0) + 1 : 0;
  const unaidedStreak = right && !aided ? (p.unaidedStreak ?? 0) + 1 : 0;
  return { ...p, streak, unaidedStreak, exercisesDone: p.exercisesDone || (streak >= EXERCISES_NEEDED && unaidedStreak >= UNAIDED_NEEDED) };
}

export function testResult(ids: string[], answers: Record<string, boolean>, vital: (id: string) => boolean) {
  const right = ids.filter((id) => answers[id]).length;
  const missedVital = ids.filter((id) => !answers[id] && vital(id));
  const complete = ids.every((id) => id in answers);
  return { right, total: ids.length, missedVital, passed: complete && missedVital.length === 0 && right / ids.length >= MASTERY_SHARE };
}

export function lessonState(lesson: Lesson, p: LessonProgress | undefined, vital: (id: string) => boolean) {
  const test = !!p?.mastery && testResult(lesson.mastery, p.mastery.answers, vital).passed;
  const exercises = lesson.exercises.length === 0 || !!p?.exercisesDone;
  const lab = !lesson.lab || !!p?.labDone;
  const started = !!p && (!!p.pretest || !!p.mastery || p.streak !== undefined || !!p.labDone);
  return { test, exercises, lab, mastered: test && exercises && lab, started };
}

/** Same questions before and after: the only gain the app can honestly show. */
export function gain(lesson: Lesson, p: LessonProgress | undefined) {
  if (!p?.pretest || !p.firstMastery) return null;
  const ids = lesson.pretest.filter((id) => id in p.pretest! && id in p.firstMastery!.answers);
  if (!ids.length) return null;
  return { before: ids.filter((id) => p.pretest![id]).length, after: ids.filter((id) => p.firstMastery!.answers[id]).length, total: ids.length };
}
