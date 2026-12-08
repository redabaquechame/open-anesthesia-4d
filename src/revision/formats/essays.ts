/**
 * Résidanat essay mode (concours FMPC Casablanca).
 *
 * The plan headings are copied from the FMPC guide (June 2021, p. 16-17, « Questions d’urgence et de CAT »),
 * and the subject titles from its admission list (p. 32-36), with their number in that list.
 * The model outline under each heading is built only from claims marked `sourced`. Where the
 * application has nothing sourced for a heading, it says so instead of filling the gap.
 */
export interface EssayPoint {
  text: string;
  claimIds: string[];
}

export interface EssaySection {
  /** Heading of the official plan, verbatim. */
  heading: string;
  points: EssayPoint[];
}

export interface EssaySubject {
  id: string;
  /** Title as printed in the FMPC list. */
  title: string;
  /** « Urgences médicales n° 72 » etc. */
  listRef: string;
  sections: EssaySection[];
}

/** FMPC guide 2021, p. 17: plan type « Questions d’urgence et de CAT ». */
export const FMPC_PLAN_URGENCE = [
  'I. Introduction',
  'II. Diagnostic positif',
  'III. Diagnostics différentiels',
  'IV. Diagnostic de gravité (éléments de gravité ; mesures thérapeutiques d’urgence)',
  'V. Diagnostic étiologique (démarche à visée étiologique ; principales étiologies)',
  'VI. Prise en charge thérapeutique',
  'VII. Conclusion',
] as const;

/** FMPC guide 2021, p. 14: points essentiels de rédaction (résumés). */
export const FMPC_WRITING_RULES = [
  'Ne traiter que les paragraphes demandés par l’intitulé.',
  'Écrire d’abord au brouillon le plan et les mots clés à ne pas oublier.',
  'Titres soulignés, chapitres numérotés, phrases courtes, pas d’abréviation peu commune.',
  'Introduction, corps, conclusion ; annoncer le plan juste après l’introduction.',
  'Un schéma, un tableau ou un algorithme quand c’est possible.',
];

/** 2 h for the four questions drawn (FMPC guide 2021, p. 10-11): 30 min each on average, the application's arithmetic. */
export const ESSAY_EXAM_MINUTES = 120;
export const ESSAY_EXAM_QUESTIONS = 4;
export const ESSAY_MINUTES_EACH = ESSAY_EXAM_MINUTES / ESSAY_EXAM_QUESTIONS;

const [INTRO, DIAG, DIFF, GRAV, ETIO, PEC] = FMPC_PLAN_URGENCE;

export const ESSAY_SUBJECTS: EssaySubject[] = [
  {
    id: 'ess-choc-septique',
    title: 'L’état de choc septique : définition, diagnostic positif et traitement',
    listRef: 'Urgences médicales n° 72',
    sections: [
      { heading: INTRO, points: [
        { text: 'Sepsis (Sepsis-3, 2016) : dysfonction d’organe menaçant la vie, causée par une réponse dérégulée de l’hôte à une infection ; dysfonction = variation aiguë du SOFA ≥ 2.', claimIds: ['rea-sepsis3-def'] },
        { text: 'Choc (ESICM 2014) : défaillance circulatoire aiguë avec utilisation cellulaire inadéquate de l’oxygène, dysoxie et lactate élevé ; quatre mécanismes : hypovolémique, cardiogénique, obstructif (bas débit) et distributif (hyperkinétique).', claimIds: ['rea-esicm-shock-def'] },
      ] },
      { heading: DIAG, points: [
        { text: 'Hypotension, tachycardie, signes d’hypoperfusion (peau, diurèse, état mental) ; l’hypotension n’est pas exigée (ESICM 2025). TRC pour suivre la perfusion cutanée.', claimIds: ['rea-esicm-shock-diagnosis'] },
        { text: 'qSOFA (FR ≥ 22, conscience altérée, PAS ≤ 100) : repère le patient à risque, n’est pas une définition ; sans lactate, hypotension + hypoperfusion suffisent comme diagnostic de travail.', claimIds: ['rea-sepsis3-qsofa'] },
      ] },
      { heading: DIFF, points: [
        { text: 'Les autres mécanismes de choc : hypovolémique, cardiogénique, obstructif ; l’échocardiographie est suggérée comme premier examen pour typer le choc.', claimIds: ['rea-esicm-shock-def', 'rea-esicm-shock-diagnosis'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Lactate dosé devant tout sepsis possible ; lactates répétés pour guider la réanimation.', claimIds: ['rea-ssc26-screening', 'rea-ssc26-perfusion'] },
        { text: 'Mesures immédiates : hémocultures, antimicrobiens dans l’heure, au moins 30 mL/kg de cristalloïdes dans les 3 h en réévaluant.', claimIds: ['rea-ssc26-cultures-atb', 'rea-ssc26-fluids-30'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Rechercher et éradiquer la source ; exemple de la péritonite : chirurgie le plus vite possible, pas d’imagerie si elle retarde le geste chez le patient grave.', claimIds: ['pa-sfar-iia-principles'] },
      ] },
      { heading: PEC, points: [
        { text: 'Noradrénaline en première ligne ; vasopressine si les doses montent ; PAM initiale 65 mmHg (60-65 à partir de 65 ans).', claimIds: ['rea-ssc26-vasopressors', 'rea-ssc26-map'] },
        { text: 'Hydrocortisone 200 mg/j si noradrénaline ≥ 0,25 µg/kg/min au moins 4 h après le début (SSC 2021).', claimIds: ['rea-ssc-hydrocortisone'] },
        { text: 'Remplissage individualisé après le bolus initial, guidé par des indices dynamiques ; transfusion restrictive (70 g/L).', claimIds: ['rea-ssc26-perfusion', 'rea-ssc-transfusion'] },
      ] },
    ],
  },
  {
    id: 'ess-choc-anaphylactique',
    title: 'L’état de choc anaphylactique : définition, diagnostic positif et traitement',
    listRef: 'Urgences médicales n° 70',
    sections: [
      { heading: DIAG, points: [
        { text: 'ERC 2025 : la reconnaître devant une atteinte des voies aériennes, de la respiration ou de la circulation, avec ou sans signes cutanéo-muqueux.', claimIds: ['cr-erc2025-anaphylaxis-im-adrenaline'] },
        { text: 'Au bloc, chez le patient ventilé, la chute de l’EtCO₂ est un signe précoce ; grader selon Ring et Messmer modifiée (SFAR).', claimIds: ['m9-fr-anaph'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Mesures immédiates : arrêter le produit suspect, appel à l’aide, arrêt de la chirurgie, oxygène pur, voie de bon calibre, Trendelenburg.', claimIds: ['cr-fr-ac-anaphylaxis-2022'] },
      ] },
      { heading: PEC, points: [
        { text: 'Hors bloc (WAO 2020) : adrénaline IM dans le vaste externe, 0,01 mg/kg, maximum 0,5 mg, répétée toutes les 5 à 15 min.', claimIds: ['cr-wao2020-anaphylaxis-adrenaline-im'] },
        { text: 'Au bloc (SFAR 2022) : adrénaline IV titrée, grade II 20 puis 50 µg, grade III 100 à 200 µg toutes les 1 à 2 min, grade IV 1 mg ; cristalloïdes 500 à 1 000 mL ; hydrocortisone 200 mg ; surveillance au moins 6 h.', claimIds: ['cr-fr-ac-anaphylaxis-2022'] },
        { text: 'Écart entre sources : le QRH britannique donne 50 µg IV au grade III ; citer la source suivie.', claimIds: ['cr-qrh-3-1-periop-anaphylaxis-adrenaline'] },
        { text: 'Tryptase idéalement dans les 2 h, au plus tard à 4 h ; consultation d’allergologie et mention au dossier.', claimIds: ['cr-anaphylaxis-tryptase-sampling-rcuk', 'cr-anaphylaxis-referral-allergy-qrh'] },
      ] },
    ],
  },
  {
    id: 'ess-arret-cardiaque',
    title: 'L’arrêt cardiaque : diagnostic positif et traitement',
    listRef: 'Urgences médicales n° 75',
    sections: [
      { heading: DIAG, points: [
        { text: 'Au bloc : absence de pouls, effondrement de la capnie ou PAS brutalement < 50 mmHg résistante aux traitements (SFAR).', claimIds: ['cr-fr-ac-acr-confirm'] },
      ] },
      { heading: PEC, points: [
        { text: 'Compressions 100-120/min, 5-6 cm, 30:2 sans voie aérienne avancée, pauses < 5 s.', claimIds: ['m9-arrest-cpr'] },
        { text: 'Rythme choquable : choc, 2 min de massage, réévaluation ; adrénaline 1 mg et amiodarone 300 mg après le 3e choc, amiodarone 150 mg après le 5e ; asystolie : adrénaline 1 mg toutes les 3 à 5 min.', claimIds: ['cr-fr-ac-acr-drugs', 'm9-arrest-timing'] },
        { text: 'Enfant (guide marocain 2018) : 15:2, voie intra-osseuse, adrénaline 10 µg/kg.', claimIds: ['te-ped-acr-ma'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Causes réversibles : hypoxie, hypovolémie, troubles électrolytiques, hypothermie ; tamponnade, pneumothorax compressif, thrombose, toxiques.', claimIds: ['m9-arrest-cpr'] },
        { text: 'Au bloc : hémorragie, anaphylaxie, embolie, toxicité des anesthésiques locaux, erreur médicamenteuse (SFAR).', claimIds: ['cr-fr-ac-acr-drugs'] },
      ] },
    ],
  },
  {
    id: 'ess-hyponatremie',
    title: 'CAT devant une hyponatrémie : définition, diagnostic positif, diagnostic de gravité, étiologies, traitement',
    listRef: 'Urgences médicales n° 40',
    sections: [
      { heading: INTRO, points: [
        { text: 'Natrémie < 135 mmol/L ; légère 130-135, modérée 125-129, profonde < 125 ; aiguë si < 48 h, chronique au-delà ou durée inconnue.', claimIds: ['rea-eje-hypona-def'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Symptômes sévères : vomissements, détresse cardiorespiratoire, somnolence profonde, convulsions, coma (Glasgow ≤ 8).', claimIds: ['rea-eje-hypona-def'] },
      ] },
      { heading: PEC, points: [
        { text: 'Symptômes sévères : 150 mL de NaCl 3 % en 20 min, contrôle à 20 min, deux répétitions, objectif + 5 mmol/L ; puis ≤ 10 mmol/L les 24 premières heures et 8 mmol/L par 24 h.', claimIds: ['rea-eje-hypona-treatment'] },
        { text: 'Symptômes modérément sévères : une seule perfusion de 150 mL à 3 %, objectif + 5 mmol/L par 24 h.', claimIds: ['rea-eje-hypona-treatment'] },
      ] },
    ],
  },
  {
    id: 'ess-preeclampsie',
    title: 'CAT devant une pré-éclampsie sévère',
    listRef: 'Urgences médicales n° 64',
    sections: [
      { heading: INTRO, points: [
        { text: 'Deuxième cause de mortalité maternelle au Maroc après l’hémorragie du post-partum (document national 2014).', claimIds: ['m11-ma-preeclampsie'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Forme sévère : PAS ≥ 160 et/ou PAD ≥ 110 mmHg.', claimIds: ['m11-ma-preeclampsie', 'm9-ecl-bp'] },
      ] },
      { heading: PEC, points: [
        { text: 'Maroc 2014 : décubitus latéral gauche, nicardipine 1-6 mg/h ou nifédipine 10 mg, sulfate de magnésium 4,5 g en 20-30 min, bétaméthasone si < 34-36 SA, transfert.', claimIds: ['m9-fr-ma-eclampsie'] },
        { text: 'OMS 2017 : sulfate de magnésium, médicament de choix ; surveiller FR, réflexes rotuliens, diurèse ; antidote : gluconate de calcium.', claimIds: ['m9-ecl-mg', 'm9-ecl-tox'] },
        { text: 'Éclampsie : naissance dans les 12 h suivant le début des convulsions ; bilan entrées-sorties strict.', claimIds: ['m9-ecl-steps'] },
      ] },
    ],
  },
];
