/**
 * Types shared by every course of the curriculum.
 *
 * Every text block cites claims with status « sourced » (checked by `npm run sanity`). A block marked
 * `derived` is arithmetic or physics reasoning on those claims, and is shown as such.
 */
import type { Rng } from '../lesson/roomOfErrors';
import type { AppModuleId } from '../standards/programmeTypes';
import type { IspitsId } from './curriculum';
import type { LabId } from './labIds';

export interface Block {
  text: string;
  claimIds: string[];
  derived?: boolean;
}

export type Depth = 'essentiel' | 'clinique' | 'preuves';
export const DEPTH_LABEL: Record<Depth, string> = {
  essentiel: 'Essentiel',
  clinique: 'Clinique',
  preuves: 'Mathématiques et preuves',
};

export interface Lesson {
  /** Unique across all courses: progress is stored under it. */
  id: string;
  title: string;
  objectives: string[];
  /** SMAAR milestones, proposed by the application. */
  jalons: number[];
  /** Asked before the lesson, without correction, and again in the final test. */
  pretest: string[];
  levels: Record<Depth, Block[]>;
  worked: { title: string; steps: string[]; claimIds: string[] };
  exercises: string[];
  lab?: LabId;
  /** A task to do in a simulator room. */
  task?: { module: AppModuleId; text: string; /** An item inside the room (e.g. « box » in the room of errors). */ item?: string };
  /** Final test: question ids of the revision bank. */
  mastery: string[];
  reflect: string[];
}

export type Track = 'IAR' | 'MAR';
export const TRACK_LABEL: Record<Track, string> = {
  IAR: 'Étudiant(e) en anesthésie-réanimation',
  MAR: 'Résident(e) en anesthésie-réanimation',
};

export interface Course {
  id: string;
  title: string;
  summary: string;
  tracks: Track[];
  /** ISPITS modules (indicative list) that the course addresses, wholly or in part. */
  ispits: IspitsId[];
  lessons: Lesson[];
}

export interface Drawn {
  question: string;
  answer: number;
  unit: string;
  /** Accepted absolute error. */
  tolerance: number;
  formula: string;
  solution: string;
}

export interface Exercise {
  id: string;
  title: string;
  claimIds: string[];
  draw: (r: Rng) => Drawn;
}
