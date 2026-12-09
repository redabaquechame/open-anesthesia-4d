/** The curriculum: every course, in the order a learner would meet them. */
import type { Course, Lesson, Track } from './types';
import { EXERCISES } from './exercises';
import { ISPITS_MODULES, type IspitsId } from './curriculum';
import { MACHINE_COURSE } from './machine/course';
import { VOLATILS_COURSE } from './volatils/course';
import { IV_COURSE } from './iv/course';
import { DEROULEMENT_COURSE } from './deroulement/course';
import { AIRWAY_COURSE } from './airway/course';
import { CRISES_COURSE } from './crises/course';
import { REA_COURSE } from './rea/course';
import { SOINS_REA_COURSE } from './soins-rea/course';
import { LIQUIDES_COURSE } from './liquides/course';
import { TERRAIN_COURSE } from './terrain/course';
import { DOULEUR_COURSE } from './douleur/course';
import { PATHOLOGIES_COURSE } from './pathologies/course';
import { QUALITE_COURSE } from './qualite/course';

export const COURSES: Course[] = [MACHINE_COURSE, VOLATILS_COURSE, IV_COURSE, DEROULEMENT_COURSE, AIRWAY_COURSE, CRISES_COURSE, REA_COURSE, SOINS_REA_COURSE, LIQUIDES_COURSE, TERRAIN_COURSE, DOULEUR_COURSE, PATHOLOGIES_COURSE, QUALITE_COURSE];

export const LESSONS: Lesson[] = COURSES.flatMap((c) => c.lessons);
export const courseById = (id: string) => COURSES.find((c) => c.id === id);
export const courseOfLesson = (lessonId: string) => COURSES.find((c) => c.lessons.some((l) => l.id === lessonId));
export const coursesForTrack = (track: Track) => COURSES.filter((c) => c.tracks.includes(track));
export const coursesForModule = (id: IspitsId) => COURSES.filter((c) => c.ispits.includes(id));
export const coursesForJalon = (n: number) => COURSES.filter((c) => c.lessons.some((l) => l.jalons.includes(n)));
export const uncoveredModules = () => ISPITS_MODULES.filter((m) => coursesForModule(m.id).length === 0);

/** Every claim a course relies on, through its texts, examples and calculations. */
export function courseClaimIds(courses: Course[] = COURSES): string[] {
  const ids = courses.flatMap((c) =>
    c.lessons.flatMap((l) => [
      ...Object.values(l.levels).flat().flatMap((b) => b.claimIds),
      ...l.worked.claimIds,
      ...l.exercises.flatMap((e) => EXERCISES[e]?.claimIds ?? []),
    ]),
  );
  return [...new Set(ids)];
}
