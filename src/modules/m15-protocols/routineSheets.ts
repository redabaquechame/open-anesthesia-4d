/**
 * Routine protocols (« protocoles de service »): one sheet per everyday situation.
 * No clinical text is written here: every line is either a sourced claim (its French text is shown)
 * or a key point of an official resource, found by the start of its text. Moroccan lines come first.
 * scripts/sanity checks that every line resolves to exactly one sourced text.
 */
import type { AppModuleId } from '../../standards/programmeTypes';
import type { SheetLine } from '../../standards/sheetLine';

export { resolveLine, type SheetLine, type ResolvedLine } from '../../standards/sheetLine';

export interface RoutineSheet {
  id: string;
  title: string;
  /** When the sheet is used, in a few words. */
  when: string;
  sections: { title: string; lines: SheetLine[] }[];
  /** Plain remark comparing two sourced lines; holds no number that is not in the lines. */
  compare?: string;
  /** Where to practise it in the platform. */
  practice?: { module: AppModuleId; label: string; /** Crisis scenario to open when module is M9. */ crisis?: string };
}

export const ROUTINE_GROUPS: { title: string; ids: string[] }[] = [
  { title: 'Avant l’intervention', ids: ['checklist', 'jeune', 'antibioprophylaxie'] },
  { title: 'Pendant l’intervention', ids: ['bradycardie', 'tachycardie', 'sedation'] },
  { title: 'Après l’intervention', ids: ['douleur-postop', 'nvpo', 'respiratoire-postop', 'transport'] },
  { title: 'Sang et anticoagulants', ids: ['pbm', 'transfusion-massive', 'anticoagulants'] },
  { title: 'Obstétrique', ids: ['preeclampsie', 'intubation-obstetrique'] },
];

const FES = 'ma-fes-aides-cognitives';

export const ROUTINE_SHEETS: RoutineSheet[] = [
  {
    id: 'checklist',
    title: 'Check-list « Sécurité du patient au bloc »',
    when: 'Chaque intervention, en trois temps, à voix haute et en équipe.',
    sections: [
      { title: 'Au Maroc', lines: [{ resource: FES, startsWith: 'Check-list du bloc A3' }] },
      { title: 'Les trois temps', lines: [{ claim: 'dr-who-checklist-three-pauses' }, { claim: 'dr-has-checklist-structure' }] },
      { title: 'Avant l’induction', lines: [{ claim: 'dr-who-checklist-before-induction' }, { claim: 'dr-who-checklist-airway-blood-loss' }] },
      { title: 'Avant l’incision', lines: [{ claim: 'dr-who-checklist-before-incision' }, { claim: 'dr-has-checklist-go-after' }] },
      { title: 'Avant la sortie de salle', lines: [{ claim: 'dr-who-checklist-before-leaving' }] },
      { title: 'L’adapter à son bloc', lines: [{ claim: 'dr-has-checklist-local-adaptation' }] },
    ],
    practice: { module: 'M13', label: 'Chambre des erreurs : vérifier la machine avant l’induction' },
  },
  {
    id: 'antibioprophylaxie',
    title: 'Antibioprophylaxie chirurgicale',
    when: 'Avant l’incision, selon le type de chirurgie.',
    sections: [
      {
        title: 'Au Maroc (CHU Hassan II de Fès, bloc A3)',
        lines: [
          { resource: FES, startsWith: 'Antibioprophylaxie (p. 36–39)' },
          { resource: FES, startsWith: 'Sans antibioprophylaxie' },
          { resource: FES, startsWith: 'Proctologie' },
          { resource: FES, startsWith: 'Allergie (p. 36–39)' },
          { resource: 'ma-ammps-liste-medicaments', startsWith: 'Céphalosporines injectables' },
        ],
      },
      { title: 'Quand l’injecter', lines: [{ claim: 'dr-sfar-abp-timing' }, { claim: 'dr-antibiotic-who-120min' }, { claim: 'dr-antibiotic-checklist-60min' }] },
      { title: 'Réinjection et durée', lines: [{ claim: 'dr-sfar-abp-redose-duration' }] },
    ],
    compare:
      'Les deux textes ne disent pas la même chose sur le moment : la fiche de Fès écrit « au plus tard 1 h avant l’incision », la SFAR/SPILF 2024 « au plus tôt 60 minutes avant et au plus tard avant l’incision ». Suivez le protocole écrit de votre bloc et sachez citer les deux à l’examen.',
  },
  {
    id: 'jeune',
    title: 'Jeûne préopératoire',
    when: 'Consultation et visite préanesthésiques, chirurgie programmée.',
    sections: [
      { title: 'Adulte', lines: [{ claim: 'm10-fasting-adult-2026' }, { claim: 'm10-fasting-adult' }] },
      { title: 'Enfant', lines: [{ claim: 'm10-fasting-child' }] },
      { title: 'Agonistes du GLP-1', lines: [{ claim: 'm10-glp1' }] },
    ],
    practice: { module: 'M10', label: 'Consultation pré-anesthésique : cas et règles de jeûne' },
  },
  {
    id: 'nvpo',
    title: 'Nausées et vomissements postopératoires (NVPO)',
    when: 'Prévention décidée en consultation, traitement en SSPI.',
    sections: [
      { title: 'Évaluer le risque', lines: [{ claim: 'dr-ponv-apfel-risk' }] },
      { title: 'Réduire le risque de base', lines: [{ claim: 'dr-ponv-baseline-risk' }] },
      { title: 'Prophylaxie', lines: [{ claim: 'dr-ponv-multimodal-prophylaxis' }, { claim: 'dr-ponv-adult-doses' }, { claim: 'dr-ponv-fifth-consensus-secondary' }] },
      { title: 'Traitement de secours', lines: [{ claim: 'dr-ponv-rescue' }] },
    ],
    practice: { module: 'M10', label: 'Consultation pré-anesthésique : score d’Apfel' },
  },
  {
    id: 'bradycardie',
    title: 'Bradycardie peropératoire',
    when: 'FC basse ou qui chute brutalement pendant l’anesthésie.',
    sections: [{ title: 'Au Maroc (CHU Hassan II de Fès)', lines: [{ resource: FES, startsWith: 'Bradycardie au bloc' }] }],
  },
  {
    id: 'tachycardie',
    title: 'Tachycardie peropératoire',
    when: 'FC élevée pendant l’anesthésie.',
    sections: [{ title: 'Au Maroc (CHU Hassan II de Fès)', lines: [{ resource: FES, startsWith: 'Tachycardie au bloc' }] }],
  },
  {
    id: 'sedation',
    title: 'Sédation hors bloc',
    when: 'Endoscopie, imagerie, gestes sous sédation en dehors du bloc.',
    sections: [
      { title: 'Au Maroc (SMAAR 2018)', lines: [{ resource: 'ma-smaar-sedation-2018', startsWith: 'Mêmes règles de sécurité' }, { resource: 'ma-smaar-sedation-2018', startsWith: 'Capnographie' }] },
      { title: 'Oxygénation', lines: [{ claim: 'aw-fr-hfno-sedation' }] },
      { title: 'Titrer le midazolam', lines: [{ claim: 'iv-midazolam-sedation-titration-us' }] },
    ],
  },
  {
    id: 'respiratoire-postop',
    title: 'Prévention des complications respiratoires postopératoires',
    when: 'Du choix de la ventilation jusqu’à l’extubation.',
    sections: [
      {
        title: 'Au Maroc (affiche SMAAR 2019)',
        lines: [
          { resource: 'ma-smaar-ppc-2019', startsWith: 'Score ARISCAT' },
          { resource: 'ma-smaar-ppc-2019', startsWith: 'Volume courant' },
          { resource: 'ma-smaar-ppc-2019', startsWith: 'Rapport TOF' },
        ],
      },
    ],
    practice: { module: 'M5', label: 'Curares et TOF : atteindre un TOF ≥ 0,9' },
  },
  {
    id: 'douleur-postop',
    title: 'Douleur postopératoire',
    when: 'De la consultation à l’ordonnance de sortie (référentiel marocain d’orthopédie).',
    sections: [
      {
        title: 'Au Maroc (SMAR–SMACOT 2018)',
        lines: [
          { resource: 'ma-smaar-dpo-ortho-2018', startsWith: 'Évaluer la douleur' },
          { resource: 'ma-smaar-dpo-ortho-2018', startsWith: 'Doses maximales' },
          { resource: 'ma-smaar-dpo-ortho-2018', startsWith: 'Au bloc, en plus de l’ALR' },
          { resource: 'ma-smaar-dpo-ortho-2018', startsWith: 'ALR selon la chirurgie' },
          { resource: 'ma-smaar-dpo-ortho-2018', startsWith: 'Ordonnance de sortie' },
        ],
      },
    ],
    practice: { module: 'M6', label: 'Échographie : s’entraîner aux blocs' },
  },
  {
    id: 'pbm',
    title: 'Épargne sanguine (Patient Blood Management)',
    when: 'Chirurgie hémorragique programmée : avant, pendant et après.',
    sections: [
      {
        title: 'Au Maroc (référentiel PBM SMAAR, orthopédie)',
        lines: [
          { resource: 'ma-smaar-pbm-ortho', startsWith: 'Anémie préopératoire' },
          { resource: 'ma-smaar-pbm-ortho', startsWith: 'Acide tranexamique' },
          { resource: 'ma-smaar-pbm-ortho', startsWith: 'Stratégie transfusionnelle' },
        ],
      },
    ],
  },
  {
    id: 'transfusion-massive',
    title: 'Transfusion massive (traumatisme grave)',
    when: 'Choc hémorragique du polytraumatisé.',
    sections: [
      {
        title: 'Au Maroc (protocole SMAAR)',
        lines: [
          { resource: 'ma-smaar-transfusion-massive', startsWith: 'Déclenchement' },
          { resource: 'ma-smaar-transfusion-massive', startsWith: 'T30' },
          { resource: 'ma-smaar-transfusion-massive', startsWith: 'Cibles' },
        ],
      },
      { title: 'Objectifs transfusionnels (QRH)', lines: [{ claim: 'cr-qrh-3-2-transfusion-goals' }] },
      { title: 'Aide cognitive SFAR (choc hémorragique au bloc)', lines: [{ claim: 'm9-fr-choc-hemo-ac' }] },
    ],
    compare:
      'Trois jeux de cibles pour les plaquettes et le fibrinogène. Le protocole SMAAR, écrit pour le traumatisé grave, vise les plus hautes : plaquettes > 100 000 et fibrinogène > 2 g/l. L’aide cognitive SFAR (choc hémorragique au bloc, celle de la salle de crise) vise plaquettes > 50 G/L, 100 si l’hémorragie n’est pas contrôlée, et fibrinogène ≥ 1,5–2 g/L. La fiche QRH 3-2, britannique et générale, se contente de > 75 x 10^9/L et > 1,0 g/L. Traumatisé grave au Maroc : retenez le SMAAR ; hémorragie au bloc : l’aide cognitive SFAR ; dans tous les cas, suivez le protocole de transfusion massive de votre établissement.',
    practice: { module: 'M9', label: 'Salle de crise : choc hémorragique', crisis: 'bleeding' },
  },
  {
    id: 'anticoagulants',
    title: 'Hémorragie et réversion sous anticoagulants',
    when: 'Saignement grave ou chirurgie urgente sous AVK, héparine ou AOD.',
    sections: [
      {
        title: 'Au Maroc (SMAAR 2019)',
        lines: [
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'Hémorragie majeure' },
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'Mesures générales' },
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'AVK et hémorragie grave' },
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'AVK, surdosage' },
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'Héparines' },
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'AOD :' },
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'Chirurgie urgente sous AOD' },
          { resource: 'ma-smaar-anticoag-2019', startsWith: 'Reprise de l’anticoagulant' },
        ],
      },
    ],
    // Audit 2026-12-04 (Antigravity): the SMAAR protamine line contradicts itself.
    compare:
      'Protamine : le texte SMAAR 2019 écrit « 50 mg au plus par dose », injectés « en 10 min », puis « sans dépasser 30 mg/h ». Ces deux phrases ne vont pas ensemble : 50 mg en 10 min dépasse déjà 30 mg en une heure. La fiche de Fès (carte Protamine de la salle des médicaments) demande une injection lente en 10 min environ et 80 % de la dose d’héparine. Ne retenez pas le chiffre de 30 mg/h sans l’avoir vérifié : lisez la notice de l’ampoule et suivez le protocole de votre service.',
  },
  {
    id: 'preeclampsie',
    title: 'Pré-éclampsie sévère',
    when: 'Hypertension de la grossesse avec signes de gravité.',
    sections: [
      {
        title: 'Au Maroc',
        lines: [
          { resource: 'ma-preeclampsie', startsWith: '2e cause de mortalité' },
          { resource: 'ma-preeclampsie', startsWith: 'Forme sévère' },
          { resource: 'ma-preeclampsie', startsWith: 'Sulfate de magnésium' },
        ],
      },
    ],
    practice: { module: 'M9', label: 'Salle de crise : éclampsie', crisis: 'eclampsia' },
  },
  {
    id: 'intubation-obstetrique',
    title: 'Intubation en obstétrique (césarienne sous AG)',
    when: 'Anesthésie générale de la femme enceinte.',
    sections: [
      {
        title: 'Au Maroc (SMAAR 2018)',
        lines: [
          { resource: 'ma-smaar-id-obst-2018', startsWith: 'Rocuronium' },
          { resource: 'ma-smaar-id-obst-2018', startsWith: 'Proclive' },
          { resource: 'ma-smaar-id-obst-2018', startsWith: 'Vidéolaryngoscope' },
          { resource: 'ma-smaar-id-obst-2018', startsWith: 'Impossible d’intuber' },
        ],
      },
    ],
    practice: { module: 'M9', label: 'Salle de crise : intubation impossible (CICO)', crisis: 'cico' },
  },
  {
    id: 'transport',
    title: 'Transport du patient anesthésié',
    when: 'Bloc → SSPI, réanimation ou imagerie.',
    sections: [{ title: 'Au Maroc (CHU Hassan II de Fès)', lines: [{ resource: FES, startsWith: 'Transport du patient anesthésié' }] }],
  },
];

