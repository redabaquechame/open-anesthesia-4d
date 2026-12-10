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
      { heading: DIAG, points: [
        { text: 'Ce sont les symptômes qui décident, pas le chiffre ; des symptômes sévères sont peu probables au-dessus de 130 mmol/L (Society for Endocrinology 2016). Hyperglycémie : calculer la natrémie corrigée, Na⁺ + 1,6 × (glycémie en g/L − 1) (protocole AMAREN).', claimIds: ['lq-sfe-hypona', 'rea-ma-amaren-formulas'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Symptômes sévères : vomissements, détresse cardiorespiratoire, somnolence profonde, convulsions, coma (Glasgow ≤ 8).', claimIds: ['rea-eje-hypona-def'] },
        { text: 'Mesure d’urgence : salé hypertonique quelle que soit la cause, sous la responsabilité d’un senior, pour gagner 5 mmol/L dans la première heure.', claimIds: ['lq-sfe-hypona'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Démarche : l’osmolalité et le sodium urinaires sont au centre du diagnostic étiologique (Society for Endocrinology 2016).', claimIds: ['lq-sfe-hypona'] },
      ] },
      { heading: PEC, points: [
        { text: 'Symptômes sévères : 150 mL de NaCl 3 % en 20 min, contrôle à 20 min, deux répétitions, objectif + 5 mmol/L ; puis ≤ 10 mmol/L les 24 premières heures et 8 mmol/L par 24 h.', claimIds: ['rea-eje-hypona-treatment'] },
        { text: 'Symptômes modérément sévères : une seule perfusion de 150 mL à 3 %, objectif + 5 mmol/L par 24 h.', claimIds: ['rea-eje-hypona-treatment'] },
        { text: 'Au Maroc, pas de salé à 3 % prêt à l’emploi : le préparer à partir des ampoules de NaCl 10 % (1 g = 17 mEq par ampoule), selon le protocole écrit du service.', claimIds: ['lq-ma-ammps-solutes', 'lq-ma-ampoules'] },
        { text: 'Limite dépassée (10 mmol/L en 24 h ou 18 mmol/L en 48 h) : arrêter l’hypertonique (Society for Endocrinology 2016).', claimIds: ['lq-sfe-hypona'] },
      ] },
    ],
  },
  {
    id: 'ess-hypernatremie',
    title: 'CAT devant une hypernatrémie : définition, diagnostic positif, diagnostic de gravité, étiologies, traitement',
    listRef: 'Urgences médicales n° 41',
    sections: [
      { heading: INTRO, points: [
        { text: 'Natrémie > 145 mmol/L : un déficit en eau. Aucune recommandation n’existe (France, Europe, Maroc) ; ce plan suit une revue en accès libre (2023), signalée comme telle.', claimIds: ['lq-rev-hyperna'] },
      ] },
      { heading: DIAG, points: [
        { text: 'Légère 146-150, modérée 151-155, sévère > 155 mmol/L ; aiguë si installée en moins de 48 h, chronique au-delà ou de durée inconnue.', claimIds: ['lq-rev-hyperna'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Choc ou hypotension : NaCl 0,9 % ou cristalloïde balancé d’abord, quelle que soit la natrémie.', claimIds: ['lq-rev-hyperna'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Perte d’eau rénale (diurèse osmotique, diabète insipide) ou extrarénale (fièvre, brûlures, diarrhée) ; apport de sodium hypertonique (salé hypertonique, bicarbonate de sodium).', claimIds: ['lq-rev-hyperna'] },
        { text: 'Terrain : ceux qui ne peuvent pas boire quand ils ont soif (patient intubé, troubles de conscience, nourrisson, sujet âgé).', claimIds: ['lq-rev-hyperna'] },
      ] },
      { heading: PEC, points: [
        { text: 'Après le remplissage éventuel : apporter de l’eau (glucosé 5 % ou soluté hypotonique) et traiter la cause.', claimIds: ['lq-rev-hyperna'] },
        { text: 'Vitesse : chronique ou d’ancienneté inconnue, moins de 0,5 mmol/L/h (12 mmol/L par jour), limite tirée de l’enfant ; aiguë par surcharge sodée, 1 à 2 mmol/L/h. Chez l’adulte de réanimation, une correction trop lente (< 6 mmol/L par jour) est associée à plus de décès.', claimIds: ['lq-rev-hyperna'] },
      ] },
    ],
  },
  {
    id: 'ess-anurie',
    title: 'CAT devant une anurie : définition, diagnostic positif, diagnostic différentiel, diagnostic de gravité, étiologies, traitement',
    listRef: 'Urgences médicales n° 36',
    sections: [
      { heading: INTRO, points: [
        { text: 'Anurie : diurèse < 100 mL/24 h ; oligo-anurie 100 à 500 mL/24 h (cours du Collège français des urologues). KDIGO et SFAR/SRLF 2015 parlent d’« anurie ≥ 12 h », critère du stade 3.', claimIds: ['lq-uro-anurie', 'lq-sfar15-def'] },
      ] },
      { heading: DIAG, points: [
        { text: 'IRA selon KDIGO : créatinine + 26,5 µmol/L en 48 h, ou ≥ 1,5 fois la base en 7 jours, ou diurèse < 0,5 mL/kg/h pendant 6 h ; stade fixé par le pire critère. Pas de formule de DFG en réanimation ni en postopératoire.', claimIds: ['lq-sfar15-def', 'lq-kdigo-def'] },
      ] },
      { heading: DIFF, points: [
        { text: 'Le globe vésical (obstacle sous-vésical) : l’éliminer en urgence avant de parler d’anurie.', claimIds: ['lq-uro-anurie'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Éléments de gravité : hyperkaliémie, acidose métabolique, œdème pulmonaire, hyperhydratation avec hyponatrémie ; mesure d’urgence : épuration extrarénale sans délai si la situation menace la vie (SRLF/SFAR 2015, KDIGO).', claimIds: ['lq-uro-anurie', 'lq-srlf15-eer', 'lq-kdigo-drugs'] },
        { text: 'Crush syndrome (SMMU/SMAAR 2023) : épuration si K⁺ ≥ 6,5 mmol/L ou troubles du rythme.', claimIds: ['lq-ma-smmu-crush-aki'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Démarche : échographie rénovésicale en premier pour chercher un obstacle (une échographie normale ne l’exclut pas) ; chercher la cause chaque fois que possible (KDIGO).', claimIds: ['lq-uro-anurie', 'lq-kdigo-def'] },
        { text: 'Principales causes à rechercher en réanimation : hypoperfusion (PAM basse), néphrotoxiques (AINS, IEC, ARA II, aminosides, produit de contraste), rhabdomyolyse du crush syndrome.', claimIds: ['lq-sfar15-haemo', 'lq-sfar15-nephrotox', 'lq-ma-smmu-crush-aki'] },
      ] },
      { heading: PEC, points: [
        { text: 'Obstacle chez l’anurique : dérivation au-dessus de l’obstacle.', claimIds: ['lq-uro-anurie'] },
        { text: 'PAM d’au moins 60 à 70 mmHg (> 70 chez l’hypertendu), noradrénaline en première ligne, cristalloïdes, pas d’HEA, éviter la surcharge (SFAR/SRLF 2015).', claimIds: ['lq-sfar15-haemo'] },
        { text: 'Ni diurétique (sauf surcharge), ni dopamine, ni mannitol, ni bicarbonate pour traiter l’IRA.', claimIds: ['lq-sfar15-drugs', 'lq-kdigo-drugs'] },
        { text: 'Épuration : continue ou intermittente selon l’équipe ; continue 20 à 25 mL/kg/h d’effluent ; contrôle de la fonction rénale à 6 mois.', claimIds: ['lq-srlf15-eer', 'lq-sfar15-drugs'] },
      ] },
    ],
  },
  {
    id: 'ess-acidose-metabolique',
    title: 'CAT devant une acidose métabolique : définition, diagnostic positif, diagnostic de gravité, étiologies, traitement',
    listRef: 'Urgences médicales n° 38',
    sections: [
      { heading: INTRO, points: [
        { text: 'Bicarbonates plasmatiques < 20 mmol/L ; avec un pH abaissé, acidémie, dite sévère pour pH ≤ 7,20 (SRLF/SFMU 2019).', claimIds: ['lq-srlf19-def'] },
      ] },
      { heading: DIAG, points: [
        { text: 'Gaz du sang artériel devant des bicarbonates bas : confirmer, éliminer une alcalose respiratoire ; PaCO₂ attendue = 1,5 × HCO₃⁻ + 8 ± 2 ; au-dessus, acidose mixte.', claimIds: ['rea-acid-abg-winter'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Le pH seul ne suffit pas ; toute hyperlactatémie est un marqueur de gravité, à suivre dans les premières heures.', claimIds: ['rea-acid-lactate-severity'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Trou anionique corrigé par l’albumine : TA + (40 − albumine) × 0,25, pathologique > 12 ; élevé = acide accumulé (lactate, corps cétoniques, toxiques) ; normal = acidose hyperchlorémique, par exemple après sérum salé.', claimIds: ['rea-acid-ag', 'rea-acid-ag-anions'] },
        { text: 'Lactates : type A (choc, anémie sévère, ischémie, CO, convulsions), type B (insuffisance hépatique, metformine, propofol…). Acidocétose : cétonémie > 3 mmol/L avec hyperglycémie. Metformine : lactate > 5, pH < 7,35.', claimIds: ['rea-acid-lactate-severity', 'lq-srlf19-toxics'] },
      ] },
      { heading: PEC, points: [
        { text: 'Traiter la cause. Bicarbonate probablement si pH ≤ 7,20 avec IRA modérée à sévère ; pas dans l’acidocétose ; perte digestive ou rénale de bases mal tolérée ; salicylés.', claimIds: ['rea-acid-bicarb', 'lq-srlf19-bicarb-more'] },
        { text: 'Patient ventilé : fréquence jusqu’à 35/min, Vt ≤ 8 mL/kg, cible pH ≥ 7,15. Épuration si choc et/ou IRA avec pH ≤ 7,15 malgré le traitement, et dans certaines intoxications (metformine, méthanol, éthylène glycol, salicylés).', claimIds: ['rea-acid-ventilation-rrt', 'lq-srlf19-toxics'] },
        { text: 'Acidocétose : insuline IV sans bolus, 0,1 UI/kg/h sans dépasser 10 UI/h ; au Maroc, pas d’insuline si K⁺ < 3,5 mmol/L (AMAREN).', claimIds: ['rea-acid-dka', 'rea-ma-amaren-insulin'] },
      ] },
    ],
  },
  {
    id: 'ess-alcalose-metabolique',
    title: 'CAT devant une alcalose métabolique : définition, diagnostic positif, diagnostic de gravité, étiologies, traitement',
    listRef: 'Urgences médicales n° 39',
    sections: [
      { heading: INTRO, points: [
        { text: 'pH > 7,45 par hausse primitive des bicarbonates (HCO₃⁻ artériels > 28 mmol/L). Aucune recommandation n’existe : plan fondé sur une revue en accès libre (2021), signalée comme telle.', claimIds: ['lq-rev-alk-def'] },
      ] },
      { heading: DIAG, points: [
        { text: 'Gaz du sang indispensable : des bicarbonates hauts peuvent compenser une acidose respiratoire. PaCO₂ attendue = 40 + 0,6 × (HCO₃⁻ − 24), rarement > 55 mmHg ; un pH presque normal évoque un trouble mixte.', claimIds: ['lq-rev-alk-def', 'lq-rev-resp'] },
      ] },
      { heading: GRAV, points: [
        { text: 'Toléré jusqu’à 40 mmol/L ; au-delà de 45 : tétanie, convulsions, troubles du rythme, confusion, hypoventilation ; mortalité croissante avec le pH dans une série chirurgicale. Hypokaliémie associée à corriger.', claimIds: ['lq-rev-alk-def'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Chlore urinaire < 20 mmol/L (chlore-sensible) : vomissements, aspiration gastrique, post-hypercapnie, diurétiques à distance ; ≥ 20 (chlore-résistante) : hyperaldostéronisme primaire, Cushing, réglisse.', claimIds: ['lq-rev-alk-causes'] },
        { text: 'Charge alcaline : bicarbonate, citrate des transfusions massives, lactate, acétate.', claimIds: ['lq-rev-alk-causes', 'lq-rev-alk-def'] },
      ] },
      { heading: PEC, points: [
        { text: 'Chlore-sensible : NaCl 0,9 % et KCl, magnésium, arrêt des diurétiques si possible ; IPP si pertes gastriques persistantes. Chlore-résistante : potassium et traitement de la cause.', claimIds: ['lq-rev-alk-tx'] },
        { text: 'Formes sévères : épuration continue ; acétazolamide (très kaliurétique) réservé aux cliniciens expérimentés ; HCl dilué rarement, par voie centrale, arrêté vers pH 7,50.', claimIds: ['lq-rev-alk-tx'] },
      ] },
    ],
  },
  {
    id: 'ess-hyperkaliemie',
    title: 'CAT devant une hyperkaliémie : définition, diagnostic positif, diagnostic de gravité, étiologies, traitement',
    listRef: 'Urgences médicales n° 37',
    sections: [
      { heading: INTRO, points: [
        { text: 'Légère 5,5-5,9, modérée 6,0-6,4, sévère ≥ 6,5 mmol/L (UK Kidney Association) ; aucune recommandation française ou marocaine de l’adulte n’existe.', claimIds: ['rea-ukka-severity-calcium'] },
      ] },
      { heading: GRAV, points: [
        { text: 'ECG continu au moins dès 6,5 mmol/L ou devant des signes ECG ; signes ECG = calcium IV d’abord, qui protège le cœur sans baisser la kaliémie.', claimIds: ['rea-ukka-severity-calcium'] },
        { text: 'Au Maroc, pas de chlorure de calcium injectable (AMMPS) : gluconate de calcium 10 %, 30 mL en 10 min (6,8 mmol, équivalent des 10 mL de chlorure).', claimIds: ['lq-ma-ammps-electrolytes', 'rea-ukka-severity-calcium', 'lq-rcuk25-k'] },
      ] },
      { heading: ETIO, points: [
        { text: 'Crush syndrome : la kaliémie monte vite, souvent dès l’arrivée ; éviter la succinylcholine pour l’intubation (SMMU/SMAAR 2023).', claimIds: ['lq-ma-smmu-crush-k'] },
        { text: 'Acidocétose : kaliémie dosée avant l’insuline ; K⁺ > 5,5, attendre 1 h et refaire l’ionogramme (AMAREN).', claimIds: ['lq-ma-amaren-k'] },
      ] },
      { heading: PEC, points: [
        { text: 'Faire rentrer le potassium : insuline rapide 10 unités avec 25 g de glucose IV ; glucosé 10 % à 50 mL/h pendant 5 h si la glycémie initiale est < 7 mmol/L ; salbutamol nébulisé 10-20 mg en complément, jamais seul.', claimIds: ['rea-ukka-shift', 'lq-rcuk25-k'] },
        { text: 'Éliminer le potassium : dialyse si l’hyperkaliémie sévère résiste ; crush : épuration extrarénale si K⁺ ≥ 6,5 ou troubles du rythme.', claimIds: ['lq-rcuk25-k', 'lq-ma-smmu-crush-k'] },
        { text: 'Kaliémie à 1, 2, 4, 6 et 24 h ; glycémie régulière jusqu’à 6 h.', claimIds: ['rea-ukka-shift'] },
        { text: 'Enfant (guide marocain 2018) : K⁺ > 7 avec signes ECG, gluconate de calcium 10 % 1 mL/kg en 5 min, bicarbonate 1-2 mEq/kg, glucosé 30 % 1 mL/kg avec insuline 0,1 UI/kg ; Kayexalate 1 g/kg.', claimIds: ['lq-ma-ped-hyperk'] },
        { text: 'Écart entre sources : bicarbonate proposé chez l’enfant (Maroc), sans effet en urgence dans le crush (SMMU/SMAAR), pas en routine (UK Kidney Association).', claimIds: ['lq-ma-ped-hyperk', 'lq-ma-smmu-crush-k', 'rea-ukka-shift'] },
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
