/**
 * Course progress, kept on the device. A lesson is mastered when every part it has is done:
 * final test (at least 80 % and no vital question missed), calculations (three right answers, the
 * last two without the formula) and the practice lab. Pure functions, tested by `npm run sanity`.
 */
import type { Lesson } from './machine';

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

export function loadProgress(raw: string | null): CourseProgress {
  if (!raw) return emptyProgress();
  try {
    const p = JSON.parse(raw) as CourseProgress;
    return p && p.v === 1 && typeof p.lessons === 'object' && p.lessons !== null ? p : emptyProgress();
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
