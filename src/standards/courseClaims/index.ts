/**
 * Claims behind the curriculum, one file per course. They follow the same rule as the core registry
 * (claimRegistry.ts): `sourced` only after the source was opened. They live apart so that the first
 * screen does not download them; allClaims.ts joins the two.
 */
import type { CourseClaim, CourseClaimSet } from './types';
import { VOLATILS_CLAIMS } from './volatils';
import { IV_CLAIMS } from './iv';
import { DEROULEMENT_CLAIMS } from './deroulement';
import { AIRWAY_CLAIMS } from './airway';
import { CRISES_CLAIMS } from './crises';
import { DRUG_CLAIMS } from './drugs';
import { LA_DOSING_CLAIMS } from './laDosing';
import { MA_STUDY_CLAIMS } from './maStudies';
import { REA_CLAIMS } from './rea';
import { SOINS_REA_CLAIMS } from './soinsRea';
import { LIQUIDES_CLAIMS } from './liquides';
import { TERRAIN_CLAIMS } from './terrain';
import { DOULEUR_CLAIMS } from './douleur';
import { PATHOLOGIES_CLAIMS } from './pathologies';
import { QUALITE_CLAIMS } from './qualite';

export type { CourseClaim, CourseClaimSet };

export const COURSE_CLAIM_SETS: CourseClaimSet[] = [
  { course: 'volatils', title: 'Les halogénés et le protoxyde d’azote', claims: VOLATILS_CLAIMS },
  { course: 'iv', title: 'L’anesthésie intraveineuse', claims: IV_CLAIMS },
  { course: 'deroulement', title: 'Conduire une anesthésie générale', claims: DEROULEMENT_CLAIMS },
  { course: 'airway', title: 'Les voies aériennes de l’adulte', claims: AIRWAY_CLAIMS },
  { course: 'crises', title: 'Les crises au bloc opératoire', claims: CRISES_CLAIMS },
  { course: 'medicaments', title: 'Fiches médicaments (RCP)', claims: DRUG_CLAIMS },
  { course: 'medicaments-al', title: 'Dose maximale d’anesthésiques locaux (poids et terrain)', claims: LA_DOSING_CLAIMS },
  { course: 'etudes-maroc', title: 'Études marocaines utilisées dans l’enseignement', claims: MA_STUDY_CLAIMS },
  { course: 'rea', title: 'Réanimation : gaz du sang, choc, sepsis, SDRA, intoxications', claims: REA_CLAIMS },
  { course: 'soins-rea', title: 'Soins infirmiers en réanimation : box, voies aériennes, drains, pousse-seringues', claims: SOINS_REA_CLAIMS },
  { course: 'liquides', title: 'Liquides, électrolytes et équilibre acide-base : solutés, remplissage et électrolytes', claims: LIQUIDES_CLAIMS },
  { course: 'terrain', title: 'Anesthésie selon le terrain et chez l’enfant', claims: TERRAIN_CLAIMS },
  { course: 'douleur', title: 'Évaluer et traiter la douleur', claims: DOULEUR_CLAIMS },
  { course: 'pathologies', title: 'Pathologies médicales, infectieuses et chirurgicales', claims: PATHOLOGIES_CLAIMS },
  { course: 'qualite', title: 'Qualité, sécurité et situations d’exception', claims: QUALITE_CLAIMS },
];

export const COURSE_CLAIMS: CourseClaim[] = COURSE_CLAIM_SETS.flatMap((s) => s.claims);
