/**
 * The two Moroccan training paths the courses are mapped against.
 *
 * IAR: the official ISPITS syllabus (CNPN) was not found online. The module names below come from a
 * private licence with the same title (Mundiapolis), so the list is indicative and the screen says so
 * (reports/Morocco anaesthesia training programmes.md).
 * Residents: the 20 SMAAR / MBACC milestones of 2023 (src/standards/programmes/ma.ts).
 * Every mapping from a course to a module or milestone is the application's proposal.
 */
export type Semester = 'S1–S2' | 'S3' | 'S4' | 'S5' | 'S6';

export const ISPITS_MODULES = [
  { id: 's12-anatomie', semester: 'S1–S2', title: 'Anatomie-physiologie' },
  { id: 's12-pharmacologie', semester: 'S1–S2', title: 'Pharmacologie générale' },
  { id: 's12-soins-base', semester: 'S1–S2', title: 'Soins infirmiers de base' },
  { id: 's3-deroulement', semester: 'S3', title: 'Déroulement de l’anesthésie et anesthésie selon le terrain' },
  { id: 's3-pharmacologie', semester: 'S3', title: 'Pharmacologie anesthésique' },
  { id: 's3-techniques', semester: 'S3', title: 'Techniques anesthésiques en chirurgie générale et ambulatoire' },
  { id: 's4-materiel', semester: 'S4', title: 'Matériel et appareillage d’anesthésie et réanimation' },
  { id: 's4-reanimation', semester: 'S4', title: 'Réanimation et soins intensifs' },
  { id: 's5-specialisee', semester: 'S5', title: 'Techniques anesthésiques en chirurgie spécialisée' },
  { id: 's5-secourisme', semester: 'S5', title: 'Secourisme et gestion des catastrophes' },
  { id: 's5-hygiene', semester: 'S5', title: 'Hygiène' },
  { id: 's6-qualite', semester: 'S6', title: 'Qualité et management des soins' },
  { id: 's6-pfe', semester: 'S6', title: 'Projet de fin d’études et mémoire' },
] as const satisfies readonly { id: string; semester: Semester; title: string }[];

export type IspitsId = (typeof ISPITS_MODULES)[number]['id'];

export const ISPITS_SOURCE_NOTE =
  'Liste indicative des modules, reprise d’une licence privée de même intitulé : le programme officiel des ISPITS n’a pas été trouvé en ligne.';
