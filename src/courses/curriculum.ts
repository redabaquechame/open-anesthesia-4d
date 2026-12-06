/**
 * The two Moroccan training paths the courses are mapped against.
 *
 * IAR: the teaching modules of the ISPITS Agadir nurse-anaesthetist programme (2017 renewal file, copy
 * hosted by a third party; whether it is the current national programme is not verified). Placements
 * (stages) are left out: they are practice, not a course. Titles are paraphrased from the file
 * (audit/2026-11-30-morocco/agadir-2017.csv), except IAR24 and IAR27, which carry the full titles of their
 * module sheets (checked 2026-12-06).
 * Residents: the 20 SMAAR / MBACC milestones of 2023 (src/standards/programmes/ma.ts).
 * Every mapping from a course or question to a module or milestone is the application's proposal.
 */
export type Semester = 'S1–S2' | 'S3' | 'S4' | 'S5' | 'S6';

export const ISPITS_MODULES = [
  { id: 'si-tc1', semester: 'S1–S2', title: 'Bases anatomiques et physiologiques' },
  { id: 'si-tc2', semester: 'S1–S2', title: 'Microbiologie, parasitologie et examens de laboratoire' },
  { id: 'si-tc3', semester: 'S1–S2', title: 'Principes généraux de pharmacologie' },
  { id: 'si-tc4', semester: 'S1–S2', title: 'Langue, communication et informatique' },
  { id: 'si-tc5', semester: 'S1–S2', title: 'Psychologie et sociologie pour les soins' },
  { id: 'si-tc6', semester: 'S1–S2', title: 'Droit et déontologie des professions' },
  { id: 'si-tc7', semester: 'S1–S2', title: 'Sémiologie et vocabulaire médical' },
  { id: 'si-tc8', semester: 'S1–S2', title: 'Premiers soins infirmiers' },
  { id: 'si-tc9', semester: 'S1–S2', title: 'Approfondissement des soins infirmiers' },
  { id: 'si-tc10', semester: 'S1–S2', title: 'Démarche et planification infirmières' },
  { id: 'si-tc11', semester: 'S1–S2', title: 'Système de santé et économie des soins' },
  { id: 'si-tc12', semester: 'S1–S2', title: 'Nutrition et régimes' },
  { id: 'si-tc13', semester: 'S1–S2', title: 'Introduction à l’épidémiologie et aux statistiques' },
  { id: 'iar15', semester: 'S3', title: 'Déroulement de l’anesthésie et secteur ambulatoire' },
  { id: 'iar16', semester: 'S3', title: 'Pathologies médicales et infectieuses' },
  { id: 'iar17', semester: 'S3', title: 'Pathologies chirurgicales' },
  { id: 'iar18', semester: 'S3', title: 'Pharmacologie appliquée à l’anesthésie' },
  { id: 'iar21', semester: 'S4', title: 'Appareil et matériel d’anesthésie et de réanimation' },
  { id: 'iar22', semester: 'S4', title: 'Adaptation au terrain du patient' },
  { id: 'iar23', semester: 'S4', title: 'Adaptation à la chirurgie' },
  { id: 'iar24', semester: 'S4', title: 'Réanimation médicale et soins intensifs' },
  { id: 'iar27', semester: 'S5', title: 'Réanimation chirurgicale et soins intensifs' },
  { id: 'iar28', semester: 'S5', title: 'Évaluation et prise en charge de la douleur' },
  { id: 'iar29', semester: 'S5', title: 'Épidémiologie appliquée' },
  { id: 'iar30', semester: 'S5', title: 'Méthodes de recherche et biostatistique' },
  { id: 'iar33', semester: 'S6', title: 'Qualité et organisation du travail' },
  { id: 'iar34', semester: 'S6', title: 'Secourisme et catastrophes' },
  { id: 'iar37', semester: 'S6', title: 'Projet de fin d’études : construction' },
  { id: 'iar38', semester: 'S6', title: 'Projet de fin d’études : réalisation et restitution' },
] as const satisfies readonly { id: string; semester: Semester; title: string }[];

export type IspitsId = (typeof ISPITS_MODULES)[number]['id'];

export const ISPITS_SOURCE_NOTE =
  'Modules d’enseignement du programme IAR de l’ISPITS d’Agadir (dossier de 2017, copie hébergée par un tiers ; version actuelle non vérifiée). Les stages ne sont pas listés.';

export const ispitsModule = (id: IspitsId) => ISPITS_MODULES.find((m) => m.id === id)!;
