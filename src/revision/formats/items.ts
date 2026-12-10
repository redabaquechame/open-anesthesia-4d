/**
 * Exam-format items. Each rests only on claims already marked `sourced` (see ./types.ts).
 * When two sources differ, the stem names the source it follows and the explanation gives the other.
 */
import type { FormatItem, ProgressiveCase } from './types';

export const FORMAT_ITEMS: FormatItem[] = [
  // ── QRM (CNG 2024-25: 1 / 0,5 / 0,2 / 0) ────────────────────────────────
  {
    kind: 'qrm', id: 'qrm-curare-residual', topic: 'curares', level: 2, vital: true,
    claimIds: ['m11-fr-sfar-curare-2018', 'm11-esaic-nmb-2023', 'dr-aoa-quantitative-nmb'],
    stem: 'Curarisation résiduelle (SFAR 2018, ESAIC 2023). Quelles propositions sont exactes ?',
    props: [
      { text: 'Le monitorage quantitatif se fait à l’adducteur du pouce', mark: 'vrai' },
      { text: 'On extube avec un rapport TOF d’au moins 0,9', mark: 'indispensable' },
      { text: 'La néostigmine peut être donnée dès qu’une seule réponse au TOF réapparaît', mark: 'faux' },
      { text: 'Le sugammadex antagonise aussi un bloc profond par aminostéroïde', mark: 'vrai' },
      { text: 'Le monitorage s’arrête après la dernière réinjection de curare', mark: 'faux' },
    ],
    why: 'Monitorage quantitatif à l’adducteur du pouce, depuis avant la curarisation jusqu’à un rapport TOF > 0,9 confirmé avant le réveil et l’extubation. Néostigmine : à partir de 4 réponses au TOF (SFAR 2018) ou d’un rapport TOF > 0,2 (ESAIC 2023). Sugammadex pour les blocs profonds, modérés et superficiels par aminostéroïde (ESAIC, 1A).',
  },
  {
    kind: 'qrm', id: 'qrm-sugammadex-dose', topic: 'curares', level: 2,
    claimIds: ['m5-sugammadex-doses', 'm5-sugammadex-renal'],
    stem: 'Sugammadex chez l’adulte, d’après le RCP. Quelles propositions sont exactes ?',
    props: [
      { text: '2 mg/kg à la réapparition de T2', mark: 'vrai' },
      { text: '4 mg/kg si la récupération atteint au moins 1 à 2 réponses au PTC', mark: 'vrai' },
      { text: '16 mg/kg pour une réversion immédiate après 1,2 mg/kg de rocuronium', mark: 'vrai' },
      { text: 'Chez l’obèse, la dose se calcule sur le poids idéal', mark: 'faux' },
      { text: 'Il est recommandé chez le dialysé', mark: 'faux' },
    ],
    why: 'RCP : 2 mg/kg à T2, 4 mg/kg à 1–2 PTC, 16 mg/kg en réversion immédiate (étudiée 3 min après rocuronium 1,2 mg/kg). Obèse : poids réel. Non recommandé en insuffisance rénale sévère (clairance < 30 mL/min), dialyse comprise.',
  },
  {
    kind: 'qrm', id: 'qrm-sux-ci', topic: 'curares', level: 2, vital: true,
    claimIds: ['pa-rcp-sux-potassium'],
    stem: 'Suxaméthonium (RCP Célocurine). Quelles situations sont des contre-indications ?',
    props: [
      { text: 'Hyperkaliémie', mark: 'indispensable' },
      { text: 'Brûlures étendues', mark: 'vrai' },
      { text: 'Paraplégie en phase subaiguë', mark: 'vrai' },
      { text: 'Immobilisation prolongée', mark: 'vrai' },
      { text: 'Adulte sans antécédent opéré en urgence', mark: 'faux' },
    ],
    why: 'Contre-indiqué en cas d’hyperkaliémie ou de maladie exposant à une fuite potassique majeure : brûlures étendues, traumatismes musculaires graves, paraplégie ou hémiplégie en phase subaiguë, dénervation, tétanos, immobilisation prolongée, polyneuropathie de réanimation.',
  },
  {
    kind: 'qrm', id: 'qrm-pph-stage1', topic: 'obstetrique', level: 2, vital: true,
    claimIds: ['m11-ma-smaar-hpp', 'm9-pph-second'],
    stem: 'Hémorragie du post-partum après voie basse, stade 1 (check-list SMAAR 2023). Quelles actions sont justes ?',
    props: [
      { text: 'Ocytocine 40 UI sur 30 min', mark: 'vrai' },
      { text: 'Sans réponse à 15 min : méthylergométrine 0,2 mg IM', mark: 'vrai' },
      { text: 'Acide tranexamique 1 g', mark: 'vrai' },
      { text: 'Deux voies veineuses de 14 à 16 G', mark: 'vrai' },
      { text: 'Carboprost en IV directe', mark: 'inacceptable' },
    ],
    why: 'SMAAR, stade 1 (500 à 1 000 mL) : ocytocine 40 UI sur 30 min ; sans réponse à 15 min, méthylergométrine 0,2 mg IM, misoprostol, acide tranexamique 1 g, calcium 1 g ; deux voies 14–16 G. Le carboprost se donne en IM ou en intramyométrial, jamais en IV.',
  },
  {
    kind: 'qrm', id: 'qrm-mg-check', topic: 'obstetrique', level: 1, vital: true,
    claimIds: ['m9-ecl-tox'],
    stem: 'Avant chaque dose de sulfate de magnésium (OMS 2017), que vérifiez-vous ?',
    props: [
      { text: 'Fréquence respiratoire d’au moins 16/min', mark: 'vrai' },
      { text: 'Réflexes rotuliens présents', mark: 'vrai' },
      { text: 'Diurèse d’au moins 30 mL/h sur 4 h', mark: 'vrai' },
      { text: 'Glycémie capillaire normale', mark: 'faux' },
      { text: 'Température inférieure à 38 °C', mark: 'faux' },
    ],
    why: 'OMS 2017 : FR ≥ 16/min, réflexes rotuliens présents, diurèse ≥ 30 mL/h sur 4 h ; sinon suspendre ou retarder la dose. Arrêt respiratoire : ventiler et gluconate de calcium 1 g (10 mL à 10 %) IV lent en 3 min.',
  },
  {
    kind: 'qrm', id: 'qrm-sepsis-first-hour', topic: 'rea', level: 2, vital: true,
    claimIds: ['rea-ssc26-cultures-atb', 'rea-ssc26-fluids-30', 'rea-ssc26-vasopressors', 'rea-ssc26-screening'],
    stem: 'Choc septique probable aux urgences (SSC 2026). Quelles propositions sont exactes ?',
    props: [
      { text: 'Hémocultures dès que possible, idéalement avant les antimicrobiens', mark: 'vrai' },
      { text: 'Antimicrobiens idéalement dans l’heure suivant la reconnaissance', mark: 'indispensable' },
      { text: 'Au moins 30 mL/kg de cristalloïdes dans les 3 premières heures, en réévaluant', mark: 'vrai' },
      { text: 'Dopamine en première ligne', mark: 'faux' },
      { text: 'Le qSOFA suffit comme seul outil de dépistage', mark: 'faux' },
    ],
    why: 'SSC 2026 : hémocultures avant les antimicrobiens (forte) ; antimicrobiens immédiatement, idéalement dans l’heure, pour un choc septique possible, probable ou certain ; au moins 30 mL/kg de cristalloïdes dans les 3 h (conditionnelle) ; noradrénaline en première ligne (forte) ; dépister par NEWS, NEWS2, MEWS ou SIRS plutôt que par le qSOFA seul (forte).',
  },
  {
    kind: 'qrm', id: 'qrm-last', topic: 'crises', level: 2, vital: true,
    claimIds: ['cr-last-qrh-3-10-lipid-regimen', 'cr-last-qrh-3-10-arrest-and-seizures'],
    stem: 'Toxicité systémique des anesthésiques locaux (QRH 3-10, 2023). Quelles propositions sont exactes ?',
    props: [
      { text: 'Arrêter l’injection et appeler à l’aide', mark: 'indispensable' },
      { text: 'Émulsion lipidique à 20 % : bolus de 1,5 mL/kg en 2 à 3 min', mark: 'vrai' },
      { text: 'En arrêt circulatoire, adrénaline à dose réduite (≤ 1 µg/kg)', mark: 'vrai' },
      { text: 'La vasopressine est recommandée en cas d’arrêt', mark: 'faux' },
      { text: 'Le propofol remplace l’émulsion lipidique', mark: 'inacceptable' },
    ],
    why: 'QRH 3-10 : arrêter l’injection, appeler à l’aide et le kit lipidique, O₂ 100 % ; émulsion 20 % : 1,5 mL/kg en 2-3 min puis 15 mL/kg/h, dose cumulée maximale 12 mL/kg. Arrêt : RCP avec émulsion, adrénaline ≤ 1 µg/kg, éviter la vasopressine. Le propofol n’est pas un substitut acceptable. La SFAR (2024) propose un bolus de 3 mL/kg.',
  },
  {
    kind: 'qrm', id: 'qrm-anaph-qrh', topic: 'crises', level: 2, vital: true,
    claimIds: ['cr-qrh-3-1-periop-anaphylaxis-adrenaline', 'cr-qrh-3-1-periop-anaphylaxis-steps', 'cr-fr-ac-anaphylaxis-2022'],
    stem: 'Anaphylaxie peropératoire de l’adulte (QRH 3-1, 2022). Quelles propositions sont exactes ?',
    props: [
      { text: 'Adrénaline 50 µg IV', mark: 'vrai' },
      { text: 'Adrénaline 0,5 mg IM si la voie IV est impossible', mark: 'vrai' },
      { text: 'Retirer curares, chlorhexidine, bleu patenté, antibiotiques, colloïdes suspects', mark: 'vrai' },
      { text: 'Arrêter l’halogéné et passer au propofol', mark: 'faux' },
      { text: 'Oxygène à 100 %', mark: 'vrai' },
    ],
    why: 'QRH 3-1 : adrénaline adulte 50 µg IV, ou 0,5 mg IM si pas de voie IV ; retirer les agents suspects et entretenir l’anesthésie par un halogéné ; O₂ 100 %. L’aide cognitive SFAR (2022) donne d’autres doses : 100 à 200 µg au grade III.',
  },
  {
    kind: 'qrm', id: 'qrm-ards', topic: 'rea', level: 2,
    claimIds: ['rea-ards-global-severity', 'rea-srlf-vt-pplat', 'rea-srlf-nmba-prone'],
    stem: 'SDRA de l’adulte intubé (définition mondiale 2024, SRLF 2019). Quelles propositions sont exactes ?',
    props: [
      { text: 'Sévère si PaO₂/FiO₂ ≤ 100 mmHg', mark: 'vrai' },
      { text: 'Le rapport SpO₂/FiO₂ ne sert que si la SpO₂ est ≤ 97 %', mark: 'vrai' },
      { text: 'Volume courant d’environ 6 mL/kg de poids prédit', mark: 'vrai' },
      { text: 'Décubitus ventral si PaO₂/FiO₂ < 150 mmHg, séances d’au moins 16 h', mark: 'vrai' },
      { text: 'Volume courant calculé sur le poids réel', mark: 'faux' },
    ],
    why: 'Définition mondiale 2024 : léger 200 < P/F ≤ 300, modéré 100 < P/F ≤ 200, sévère P/F ≤ 100 ; SpO₂/FiO₂ seulement si SpO₂ ≤ 97 %. SRLF 2019 : Vt ≈ 6 mL/kg de poids prédit (grade 1+) ; décubitus ventral si P/F < 150 mmHg, séances ≥ 16 h (grade 1+).',
  },
  {
    kind: 'qrm', id: 'qrm-transfusion-icu', topic: 'rea', level: 2,
    claimIds: ['rea-esicm-transfusion', 'rea-has-cgr-thresholds', 'rea-esicm-platelets-plasma', 'rea-has-cgr-urgency'],
    stem: 'Transfusion chez l’adulte de réanimation qui ne saigne pas (HAS 2014, ESICM 2020). Quelles propositions sont exactes ?',
    props: [
      { text: 'Seuil de 7 g/dL en réanimation générale', mark: 'vrai' },
      { text: 'Seuil de 10 g/dL en cas d’insuffisance coronarienne aiguë (HAS)', mark: 'vrai' },
      { text: 'Plaquettes systématiques avant une voie centrale à 70 × 10⁹/L', mark: 'faux' },
      { text: 'Plasma systématique avant une ponction si le TP est bas', mark: 'faux' },
      { text: 'Urgence vitale immédiate sans groupe connu : CGR de groupe O', mark: 'vrai' },
    ],
    why: 'HAS 2014 : 7 g/dL, 10 g/dL si insuffisance coronarienne aiguë ; en urgence vitale immédiate, sans groupe ABO, CGR O. ESICM 2020 : 7 g/dL en réanimation générale (forte) ; pas de plaquettes avant voie centrale entre 50 et 100 × 10⁹/L, pas de plasma prophylactique avant un geste (suggestions conditionnelles).',
  },
  {
    kind: 'qrm', id: 'qrm-hyponatraemia', topic: 'rea', level: 2, vital: true,
    claimIds: ['rea-eje-hypona-def', 'rea-eje-hypona-treatment'],
    stem: 'Hyponatrémie avec symptômes sévères (recommandation européenne 2014). Quelles propositions sont exactes ?',
    props: [
      { text: '150 mL de NaCl hypertonique à 3 % IV en 20 min', mark: 'vrai' },
      { text: 'Objectif : + 5 mmol/L', mark: 'vrai' },
      { text: 'Pas plus de 10 mmol/L de remontée les premières 24 h', mark: 'vrai' },
      { text: 'Hyponatrémie « profonde » sous 125 mmol/L', mark: 'vrai' },
      { text: 'Aiguë si installée depuis plus de 48 h', mark: 'faux' },
    ],
    why: 'Profonde < 125 mmol/L ; aiguë si moins de 48 h, chronique au-delà ou si la durée est inconnue. Symptômes sévères : 150 mL de NaCl 3 % en 20 min, contrôle à 20 min, répéter deux fois, objectif + 5 mmol/L ; puis ≤ 10 mmol/L les premières 24 h et 8 mmol/L par 24 h ensuite.',
  },
  {
    kind: 'qrm', id: 'qrm-arrest-shockable', topic: 'crises', level: 1, vital: true,
    claimIds: ['m9-arrest-cpr', 'm9-arrest-timing', 'm9-arrest-als'],
    stem: 'Arrêt cardiaque en rythme choquable chez l’adulte. Quelles propositions sont exactes ?',
    props: [
      { text: 'Compressions à 100–120/min, 5 à 6 cm', mark: 'vrai' },
      { text: 'Adrénaline 1 mg IV après le 3e choc, puis toutes les 3 à 5 min', mark: 'vrai' },
      { text: 'Amiodarone 300 mg après le 3e choc', mark: 'vrai' },
      { text: 'Pauses de moins de 5 s pour le choc et l’intubation', mark: 'vrai' },
      { text: 'Vérifier le rythme juste après chaque choc, avant de reprendre le massage', mark: 'faux' },
    ],
    why: 'Après chaque choc, reprendre aussitôt 2 min de compressions avant la vérification suivante. Adrénaline 1 mg après le 3e choc puis toutes les 3 à 5 min ; amiodarone 300 mg après 3 chocs, 150 mg après 5. Pauses < 5 s.',
  },

  // ── QROC (5 mots au plus) ────────────────────────────────────────────────
  {
    kind: 'qroc', id: 'qroc-mg-antidote', topic: 'obstetrique', level: 1, vital: true, claimIds: ['m9-ecl-tox'],
    stem: 'Arrêt respiratoire sous sulfate de magnésium : quel antidote, en plus de la ventilation ?',
    accept: ['gluconate de calcium', 'calcium gluconate', 'gluconate calcique'], partial: ['calcium'],
    why: 'OMS 2017 : assister la ventilation et donner du gluconate de calcium 1 g (10 mL à 10 %) IV lent en 3 min.',
  },
  {
    kind: 'qroc', id: 'qroc-tof-extubation', topic: 'curares', level: 1, vital: true, claimIds: ['m11-fr-sfar-curare-2018', 'm5-tof-09'],
    stem: 'Rapport TOF minimal à l’adducteur du pouce avant l’extubation ?',
    accept: ['0.9', '90 %', '90%', '90'],
    why: 'SFAR 2018 : rapport TOF ≥ 0,9 avant l’extubation, mesuré par un monitorage quantitatif à l’adducteur du pouce.',
  },
  {
    kind: 'qroc', id: 'qroc-sugammadex-ptc', topic: 'curares', level: 2, claimIds: ['m5-sugammadex-doses'],
    stem: 'Dose de sugammadex chez l’adulte si la récupération atteint 1 à 2 réponses au PTC ?', unit: 'mg/kg',
    accept: ['4', '4 mg/kg'],
    why: 'RCP : 4 mg/kg à 1–2 PTC ; 2 mg/kg à la réapparition de T2 ; 16 mg/kg en réversion immédiate.',
  },
  {
    kind: 'qroc', id: 'qroc-lipid-bolus', topic: 'crises', level: 2, vital: true, claimIds: ['cr-last-qrh-3-10-lipid-regimen', 'm11-fr-sfar-last'],
    stem: 'Toxicité des anesthésiques locaux : bolus d’émulsion lipidique à 20 % selon le QRH 3-10 ?', unit: 'mL/kg',
    accept: ['1.5', '1.5 mL/kg'],
    why: 'QRH 3-10 (2023) : 1,5 mL/kg en 2 à 3 min (environ 100 mL pour 70 kg), puis 15 mL/kg/h. La SFAR (2024) écrit 3 mL/kg : la réponse suit la source nommée dans la question.',
  },
  {
    kind: 'qroc', id: 'qroc-hypertonic-volume', topic: 'rea', level: 2, claimIds: ['rea-eje-hypona-treatment'],
    stem: 'Hyponatrémie à symptômes sévères : volume de NaCl à 3 % par bolus (recommandation européenne 2014) ?', unit: 'mL',
    accept: ['150', '150 mL'],
    why: '150 mL en 20 min, natrémie contrôlée à 20 min, deux répétitions au plus, objectif + 5 mmol/L.',
  },
  {
    kind: 'qroc', id: 'qroc-txa-window', topic: 'obstetrique', level: 2, claimIds: ['m9-pph-txa'],
    stem: 'Hémorragie du post-partum : délai maximal après la naissance pour débuter l’acide tranexamique (OMS) ?', unit: 'h',
    accept: ['3', '3 h', '3 heures'],
    why: '1 g IV dans les 3 h suivant la naissance (OMS 2017, ESAIC 2023) ; l’OMS ne soutient pas l’acide tranexamique au-delà de 3 h.',
  },
  {
    kind: 'qroc', id: 'qroc-septic-map', topic: 'rea', level: 1, claimIds: ['rea-ssc26-map'],
    stem: 'Choc septique de l’adulte de 50 ans : PAM initiale cible selon la SSC 2026 ?', unit: 'mmHg',
    accept: ['65', '65 mmHg'],
    why: 'SSC 2026 : 65 mmHg plutôt que plus haut (forte). À partir de 65 ans, fourchette initiale de 60 à 65 mmHg (conditionnelle).',
  },
  {
    kind: 'qroc', id: 'qroc-ards-vt', topic: 'rea', level: 1, claimIds: ['rea-srlf-vt-pplat'],
    stem: 'SDRA : volume courant de première intention (SRLF 2019), en mL/kg de poids prédit ?', unit: 'mL/kg',
    accept: ['6', '6 mL/kg'],
    why: 'SRLF 2019 : Vt d’environ 6 mL/kg de poids prédit, même dans le SDRA léger (grade 1+).',
  },
  {
    kind: 'qroc', id: 'qroc-cpr-rate', topic: 'crises', level: 1, vital: true, claimIds: ['m9-arrest-cpr'],
    stem: 'Fréquence des compressions thoraciques chez l’adulte ?', unit: '/min',
    accept: ['100-120', '100-120 /min', '100-120/min'],
    why: 'Compressions de 100 à 120/min, 5 à 6 cm, relâchement complet, 30:2 sans voie aérienne avancée.',
  },
  {
    kind: 'qroc', id: 'qroc-sux-dose', topic: 'curares', level: 1, claimIds: ['pa-rcp-sux-dose-prolonged'],
    stem: 'Dose d’intubation du suxaméthonium chez l’adulte (RCP) ?', unit: 'mg/kg',
    accept: ['1', '1 mg/kg'],
    why: 'RCP : 1 mg/kg IV permet l’intubation 30 à 60 s après l’injection.',
  },

  // ── Vrai / faux multiple (EDAIC partie I) ────────────────────────────────
  {
    kind: 'mtf', id: 'mtf-sugammadex', topic: 'curares', level: 2,
    claimIds: ['m5-sugammadex-mechanism', 'm5-sugammadex-doses', 'm5-sugammadex-renal'],
    stem: 'Le sugammadex :',
    statements: [
      { text: 'forme un complexe 1:1 avec le rocuronium dans le plasma', true: true },
      { text: 'agit en inhibant l’acétylcholinestérase', true: false },
      { text: 'se lie aussi au vécuronium', true: true },
      { text: 'se dose sur le poids idéal chez l’obèse', true: false },
      { text: 'n’est pas recommandé si la clairance de la créatinine est < 30 mL/min', true: true },
    ],
    why: 'Complexe 1:1 avec le rocuronium (ou le vécuronium) : la baisse du rocuronium libre plasmatique le fait sortir de la jonction. Poids réel chez l’obèse. Non recommandé en insuffisance rénale sévère, dialyse comprise.',
  },
  {
    kind: 'mtf', id: 'mtf-shock', topic: 'rea', level: 2,
    claimIds: ['rea-esicm-shock-def', 'rea-esicm-shock-diagnosis', 'rea-esicm-shock-fluids'],
    stem: 'Le choc (ESICM 2014 et 2025) :',
    statements: [
      { text: 'exige une hypotension pour être défini', true: false },
      { text: 's’accompagne d’une dysoxie cellulaire et d’une élévation du lactate', true: true },
      { text: 'a un mécanisme obstructif parmi ses quatre mécanismes', true: true },
      { text: 'se type d’abord par échocardiographie, selon l’ESICM 2025', true: true },
      { text: 'se teste par une épreuve de remplissage de 1 500 mL en 30 min', true: false },
    ],
    why: 'ESICM 2025 : l’hypotension est fréquente mais pas exigée ; échocardiographie suggérée comme premier examen d’imagerie ; épreuve de remplissage = 200 à 500 mL en 5 à 10 min. ESICM 2014 : dysoxie et lactate élevé ; hypovolémique, cardiogénique, obstructif, distributif.',
  },
  {
    kind: 'mtf', id: 'mtf-sepsis3', topic: 'rea', level: 1,
    claimIds: ['rea-sepsis3-def', 'rea-sepsis3-qsofa'],
    stem: 'Selon Sepsis-3 (2016) :',
    statements: [
      { text: 'le sepsis est une dysfonction d’organe menaçant la vie, due à une réponse dérégulée de l’hôte à une infection', true: true },
      { text: 'la dysfonction d’organe correspond à une variation aiguë du SOFA d’au moins 2 points', true: true },
      { text: 'le qSOFA est la définition du sepsis', true: false },
      { text: 'un qSOFA négatif permet de différer le bilan', true: false },
      { text: 'le qSOFA compte une fréquence respiratoire ≥ 22/min', true: true },
    ],
    why: 'Sepsis-3 : dysfonction d’organe = variation aiguë du SOFA ≥ 2. Le qSOFA (FR ≥ 22/min, conscience altérée, PAS ≤ 100 mmHg) repère l’infecté à risque ; ce n’est pas une définition et un qSOFA négatif ne retarde ni le bilan ni le traitement.',
  },
  {
    kind: 'mtf', id: 'mtf-anaph', topic: 'crises', level: 2, vital: true,
    claimIds: ['cr-qrh-3-1-periop-anaphylaxis-adrenaline', 'cr-qrh-3-1-periop-anaphylaxis-steps', 'm9-anaph-adrenaline'],
    stem: 'Anaphylaxie peropératoire (QRH 3-1, 2022) :',
    statements: [
      { text: 'la dose IV d’adrénaline de l’enfant est de 1 µg/kg', true: true },
      { text: 'la dose intra-osseuse est la même que la dose IV', true: true },
      { text: 'l’anesthésie s’entretient par un agent halogéné', true: true },
      { text: 'le sugammadex a un rôle immédiat dans le traitement', true: false },
      { text: 'la prométhazine IV est conseillée', true: false },
    ],
    why: 'QRH 3-1 : enfant 1,0 µg/kg IV, dose IO identique, entretien par halogéné après retrait des agents suspects. Le sugammadex n’a pas de rôle immédiat ; éviter la prométhazine IV.',
  },
  {
    kind: 'mtf', id: 'mtf-arrest-or', topic: 'crises', level: 2, vital: true,
    claimIds: ['cr-fr-ac-acr-confirm', 'cr-fr-ac-acr-drugs'],
    stem: 'Arrêt cardiaque au bloc en rythme choquable (aides cognitives SFAR) :',
    statements: [
      { text: 'il peut être confirmé par l’effondrement de la capnie', true: true },
      { text: 'une PAS brutalement inférieure à 50 mmHg et résistante aux traitements le fait suspecter', true: true },
      { text: 'le choc électrique externe est de 200 J dès que possible', true: true },
      { text: 'l’adrénaline 1 mg se donne avant le premier choc', true: false },
      { text: 'le rythme est réévalué toutes les 2 min', true: true },
    ],
    why: 'SFAR : confirmer par l’absence de pouls, l’effondrement de la capnie ou une PAS brutalement < 50 mmHg résistante ; choc de 200 J dès que possible, rythme réévalué toutes les 2 min ; adrénaline 1 mg et amiodarone 300 mg après le 3e choc.',
  },
  {
    kind: 'mtf', id: 'mtf-magnesium', topic: 'obstetrique', level: 2, vital: true,
    claimIds: ['m9-ecl-mg'],
    stem: 'Sulfate de magnésium dans l’éclampsie (OMS 2017) :',
    statements: [
      { text: 'c’est le médicament de choix des convulsions', true: true },
      { text: 'la dose de charge IV du schéma IM est de 4 g en 5 min', true: true },
      { text: 'une récidive après 15 min se traite par 2 g IV en 5 min', true: true },
      { text: 'il s’arrête dès la naissance', true: false },
      { text: 'l’entretien IV est de 1 g/h', true: true },
    ],
    why: 'OMS 2017 : schéma IM 4 g IV en 5 min puis 10 g IM ; schéma IV 4 g puis 1 g/h ; récidive : 2 g IV en 5 min ; poursuivre 24 h après la naissance ou la dernière convulsion.',
  },

  // ── Remise en ordre (barème de l’application) ───────────────────────────
  {
    kind: 'ordre', id: 'ordre-arrest-or', topic: 'crises', level: 1, vital: true,
    claimIds: ['cr-fr-ac-acr-confirm', 'cr-fr-ac-acr-drugs', 'm9-arrest-timing'],
    stem: 'Arrêt cardiaque au bloc en rythme choquable : remettez les étapes dans l’ordre.',
    steps: [
      'Confirmer l’arrêt (pouls, capnie, PAS)',
      'Appeler à l’aide, débuter les compressions',
      'Choc électrique externe de 200 J',
      'Reprendre 2 min de compressions sans vérifier',
      'Réévaluer le rythme',
    ],
    why: 'SFAR : confirmer, appeler, masser, choquer dès que possible ; après chaque choc, 2 min de compressions avant la vérification suivante ; adrénaline et amiodarone après le 3e choc.',
  },
  {
    kind: 'ordre', id: 'ordre-hyponatraemia', topic: 'rea', level: 2,
    claimIds: ['rea-eje-hypona-treatment'],
    stem: 'Hyponatrémie avec symptômes sévères : remettez les étapes dans l’ordre.',
    steps: [
      '150 mL de NaCl 3 % IV en 20 min',
      'Contrôler la natrémie à 20 min',
      'Répéter 150 mL (deux fois au plus) jusqu’à + 5 mmol/L',
      'Dès l’amélioration, arrêter l’hypertonique',
      'Limiter la remontée à 10 mmol/L sur 24 h',
    ],
    why: 'Recommandation européenne 2014 : bolus, contrôle, répétition jusqu’à + 5 mmol/L, arrêt dès l’amélioration, puis limite de 10 mmol/L les 24 premières heures et 8 mmol/L par 24 h ensuite.',
  },
  {
    kind: 'ordre', id: 'ordre-pph-smaar', topic: 'obstetrique', level: 2, vital: true,
    claimIds: ['m11-ma-smaar-hpp'],
    stem: 'Hémorragie du post-partum (check-list SMAAR 2023) : remettez les étapes dans l’ordre.',
    steps: [
      'Stade 0 : ocytocine 10 UI et massage utérin',
      'Stade 1 : ocytocine 40 UI sur 30 min',
      'Sans réponse à 15 min : méthylergométrine 0,2 mg IM',
      'Stade 3 : PFC et CGR 1:1, fibrinogène 3 g',
    ],
    why: 'SMAAR 2023 : stade 0, ocytocine 10 UI et massage ; stade 1 (500–1 000 mL), ocytocine 40 UI sur 30 min puis méthylergométrine à 15 min sans réponse ; stade 3 (> 2 000 mL), PFC/CGR 1:1, fibrinogène 3 g, calcium 1 g pour 4 culots.',
  },
  {
    kind: 'ordre', id: 'ordre-mtp-trauma', topic: 'rea', level: 2,
    claimIds: ['m11-ma-smaar-transfusion-massive'],
    stem: 'Protocole de transfusion massive du traumatisé (SMAAR 2023) : remettez les étapes dans l’ordre.',
    steps: [
      'Déclenchement : score TASH > 18',
      'T30 : 4 CGR O négatif',
      'T60 : 4 CGR, 4 PFC, fibrinogène, calcium, acide tranexamique',
      'T90 : 4 CGR, 4 PFC, 4 concentrés plaquettaires',
    ],
    why: 'SMAAR 2023 : déclenchement si TASH > 18 ; T30, T60, T90 ; cibles PAS 80 mmHg (120 si traumatisme crânien grave), Hb 7–9 g/dL, plaquettes > 100 000, fibrinogène > 2 g/L.',
  },
  // ── Liquides, partie C : acide-base, IRA, syndrome de résorption ────────────────────────────
  {
    kind: 'qrm', id: 'qrm-lq-alk-ucl', topic: 'liquides', level: 2,
    claimIds: ['lq-rev-alk-causes', 'lq-rev-alk-tx'],
    stem: 'Femme de 34 ans, vomissements depuis 4 jours : pH 7,51, HCO₃⁻ 36 mmol/L, K⁺ 2,8 mmol/L, chlore urinaire 8 mmol/L. Parmi ces propositions, lesquelles sont exactes (revue de 2021) ?',
    props: [
      { text: 'Il s’agit d’une alcalose chlore-sensible', mark: 'vrai' },
      { text: 'Le traitement repose sur le NaCl 0,9 % et le chlorure de potassium', mark: 'indispensable' },
      { text: 'Il faut doser et corriger le magnésium', mark: 'vrai' },
      { text: 'Le chlore urinaire bas évoque un hyperaldostéronisme primaire', mark: 'faux' },
      { text: 'Une perfusion de bicarbonate de sodium est indiquée', mark: 'inacceptable' },
    ],
    why: 'Chlore urinaire < 20 mmol/L : contraction volémique, alcalose chlore-sensible (vomissements). Traitement : sérum salé isotonique et KCl, magnésium. L’hyperaldostéronisme donne un chlore urinaire ≥ 20. Le bicarbonate aggrave l’alcalose.',
  },
  {
    kind: 'qrm', id: 'qrm-lq-ira-ttt', topic: 'liquides', level: 2,
    claimIds: ['lq-sfar15-haemo', 'lq-sfar15-drugs', 'lq-sfar15-nephrotox'],
    stem: 'Homme de 68 ans, hypertendu, IRA stade 2 en réanimation, sans surcharge. Quelles mesures sont conformes à la SFAR/SRLF 2015 ?',
    props: [
      { text: 'Viser une PAM supérieure à 70 mmHg', mark: 'vrai' },
      { text: 'Utiliser la noradrénaline en première ligne si un vasopresseur est nécessaire', mark: 'vrai' },
      { text: 'Arrêter les AINS et les IEC', mark: 'vrai' },
      { text: 'Furosémide en continu pour relancer la diurèse', mark: 'faux' },
      { text: 'Hydroxyéthylamidon pour le remplissage', mark: 'inacceptable' },
    ],
    why: 'SFAR/SRLF 2015 : PAM ≥ 60–70, > 70 chez l’hypertendu ; noradrénaline en première ligne ; pas d’AINS, IEC ni ARA II chez le patient à risque ; pas de diurétique pour traiter l’IRA ; pas d’HEA.',
  },
  {
    kind: 'qroc', id: 'qroc-lq-anurie', topic: 'liquides', level: 1,
    claimIds: ['lq-uro-anurie'],
    stem: 'Seuil de diurèse sur 24 h qui définit l’anurie (cours du Collège français des urologues) ?',
    unit: 'en mL/24 h', accept: ['100', '100 mL', '< 100', '<100', '100 ml/24h', 'moins de 100'],
    why: 'Anurie : diurèse < 100 mL/24 h ; oligo-anurie : 100 à 500 mL/24 h. Éliminer d’abord un globe vésical.',
  },
  {
    kind: 'qroc', id: 'qroc-lq-hysteroglycine', topic: 'liquides', level: 1, vital: true,
    claimIds: ['lq-bsge16-limits'],
    stem: 'Hystéroscopie au glycocolle chez une femme jeune en bonne santé : déficit auquel la BSGE/ESGE 2016 impose l’arrêt ?',
    unit: 'en mL', accept: ['1000', '1 000', '1000 mL', '1 000 mL', '1 L', '1 litre'], partial: ['750'],
    why: 'BSGE/ESGE 2016 : 1 000 mL d’hypotonique (750 mL chez la femme âgée ou fragile) ; 2 500 mL d’isotonique (1 500 mL).',
  },
  {
    kind: 'mtf', id: 'mtf-lq-resorption', topic: 'liquides', level: 2,
    claimIds: ['lq-bsge16-media', 'lq-bsge16-tx', 'lq-rev-turp'],
    stem: 'Syndrome de résorption : vrai ou faux ?',
    statements: [
      { text: 'Le sérum physiologique utilisé en bipolaire ne donne pas d’hyponatrémie', true: true },
      { text: 'Le glycocolle peut être utilisé avec le bistouri bipolaire', true: false },
      { text: 'Sous rachianesthésie, des troubles visuels peuvent être le premier signe', true: true },
      { text: 'Une natrémie à 117 mmol/L avec convulsions se traite par restriction hydrique seule', true: false },
      { text: 'La BSGE/ESGE vise une remontée de 6 mmol/L en 24 h, jusqu’à 130', true: true },
    ],
    why: 'BSGE/ESGE 2016 : sérum physiologique avec le bipolaire, glycocolle seulement en monopolaire ; symptômes ou Na < 120 : NaCl 3 % 100 mL en 10 min jusqu’à trois fois, + 6 mmol/L en 24 h jusqu’à 130. Revue de 2016 : troubles visuels chez le patient éveillé.',
  },
  {
    kind: 'mtf', id: 'mtf-lq-acidebase', topic: 'liquides', level: 2,
    claimIds: ['lq-srlf19-def', 'rea-acid-bicarb', 'lq-rev-alk-def', 'lq-rev-resp'],
    stem: 'Équilibre acide-base : vrai ou faux ?',
    statements: [
      { text: 'SRLF/SFMU 2019 : acidose métabolique si HCO₃⁻ < 20 mmol/L', true: true },
      { text: 'Le bicarbonate est recommandé dans l’acidocétose dès que le pH est < 7,20', true: false },
      { text: 'Dans l’alcalose métabolique, la PaCO₂ attendue est 40 + 0,6 × (HCO₃⁻ − 24)', true: true },
      { text: 'Dans l’acidose respiratoire aiguë, les HCO₃⁻ montent de 0,4 × la hausse de PaCO₂', true: false },
      { text: 'Des bicarbonates élevés peuvent compenser une acidose respiratoire chronique', true: true },
    ],
    why: 'SRLF/SFMU 2019 : HCO₃⁻ < 20 ; pas de bicarbonate dans l’acidocétose (R3.8). Revues : alcalose 0,6 ; acidose respiratoire aiguë 0,1, chronique 0,4.',
  },
  {
    kind: 'ordre', id: 'ordre-lq-anurie', topic: 'liquides', level: 1,
    claimIds: ['lq-uro-anurie', 'lq-srlf15-eer'],
    stem: 'Anurie postopératoire : remettez la démarche dans l’ordre.',
    steps: [
      'Éliminer un globe vésical (sonder s’il y en a un)',
      'Kaliémie et gaz du sang : chercher une urgence vitale',
      'Échographie rénovésicale à la recherche d’un obstacle',
      'Dériver au-dessus de l’obstacle s’il y en a un',
    ],
    why: 'Cours du Collège français des urologues : le globe vésical est le diagnostic différentiel ; échographie en premier réflexe ; dérivation au-dessus de l’obstacle. Épuration sans délai si hyperkaliémie, acidose ou OAP menaçants (SRLF/SFAR 2015).',
  },
];

export const PROGRESSIVE_CASES: ProgressiveCase[] = [
  {
    kind: 'dp', id: 'dp-septic-peritonitis', topic: 'rea', level: 2,
    title: 'Péritonite et choc septique',
    intro: 'Homme de 58 ans, 80 kg, douleur abdominale depuis 2 jours. Ventre de bois, PA 78/40 mmHg, FR 26/min, confus, marbrures. Pneumopéritoine probable.',
    steps: [
      {
        q: {
          kind: 'qrm', id: 'dp-sp-1', topic: 'rea', level: 2, vital: true,
          claimIds: ['rea-ssc26-cultures-atb', 'rea-ssc26-fluids-30', 'pa-sfar-iia-principles'],
          stem: 'Dans la première heure, que faites-vous ?',
          props: [
            { text: 'Hémocultures, idéalement avant les antimicrobiens', mark: 'vrai' },
            { text: 'Antimicrobiens dans l’heure', mark: 'indispensable' },
            { text: 'Cristalloïdes : au moins 30 mL/kg dans les 3 h, en réévaluant', mark: 'vrai' },
            { text: 'Attendre les prélèvements peropératoires avant tout antibiotique', mark: 'inacceptable' },
            { text: 'Prévenir le chirurgien : la source doit être éradiquée en urgence', mark: 'vrai' },
          ],
          why: 'SSC 2026 : hémocultures puis antimicrobiens dans l’heure ; ≥ 30 mL/kg de cristalloïdes dans les 3 h (conditionnelle). SFAR/SRLF/SPILF 2015 : éradication urgente de la source ; on ne retarde jamais les anti-infectieux pour les prélèvements péritonéaux.',
        },
      },
      {
        reveal: 'Après 2 000 mL de cristalloïdes, PAM 58 mmHg, lactate toujours élevé.',
        q: {
          kind: 'qru', id: 'dp-sp-2', topic: 'rea', level: 1, claimIds: ['rea-ssc26-vasopressors'],
          stem: 'Vasopresseur de première ligne ?',
          options: ['Noradrénaline', 'Dopamine', 'Adrénaline', 'Vasopressine seule'], answer: 0,
          why: 'SSC 2026 : noradrénaline en première ligne plutôt que dopamine, adrénaline ou sélépressine (forte), et plutôt que vasopressine ou angiotensine II.',
        },
      },
      {
        q: {
          kind: 'qroc', id: 'dp-sp-3', topic: 'rea', level: 1, claimIds: ['rea-ssc26-map'],
          stem: 'PAM initiale cible pour ce patient de 58 ans ?', unit: 'mmHg', accept: ['65', '65 mmHg'],
          why: 'SSC 2026 : 65 mmHg (forte) ; la fourchette 60–65 mmHg concerne les patients d’au moins 65 ans.',
        },
      },
      {
        reveal: 'Quatre heures plus tard, il reçoit 0,3 µg/kg/min de noradrénaline.',
        q: {
          kind: 'qru', id: 'dp-sp-4', topic: 'rea', level: 2, claimIds: ['rea-ssc-hydrocortisone'],
          stem: 'Corticothérapie selon la SSC 2021 ?',
          options: ['Hydrocortisone IV 200 mg/j', 'Dexaméthasone 20 mg IV en bolus', 'Méthylprednisolone 1 g IV', 'Aucun corticoïde dans le choc septique'], answer: 0,
          why: 'SSC 2021 : hydrocortisone IV 200 mg/j (50 mg toutes les 6 h ou en continu) pour une noradrénaline ≥ 0,25 µg/kg/min au moins 4 h après le début. SSC 2026 garde une suggestion conditionnelle.',
        },
      },
      {
        q: {
          kind: 'qru', id: 'dp-sp-5', topic: 'patho-chir', level: 2, claimIds: ['pa-sfar-iia-antibiotics'],
          stem: 'Péritonite communautaire grave : antibiothérapie probabiliste (SFAR/SRLF/SPILF 2015) ?',
          options: ['Pipéracilline-tazobactam ± gentamicine', 'Clindamycine seule', 'Céfoxitine seule', 'Amoxicilline seule'], answer: 0,
          why: 'Patient grave : pipéracilline-tazobactam ± gentamicine (R20) ; ni clindamycine ni céfoxitine en probabiliste (R13).',
        },
      },
    ],
  },
  {
    kind: 'dp', id: 'dp-pph', topic: 'obstetrique', level: 2,
    title: 'Hémorragie du post-partum',
    intro: 'Femme de 28 ans, accouchement par voie basse il y a 20 min. Saignement estimé à 800 mL, utérus mou.',
    steps: [
      {
        q: {
          kind: 'qru', id: 'dp-pph-1', topic: 'obstetrique', level: 1, claimIds: ['m11-ma-smaar-hpp'],
          stem: 'Stade de la check-list SMAAR ?',
          options: ['Stade 1 (500 à 1 000 mL)', 'Stade 0', 'Stade 2', 'Stade 3 (plus de 2 000 mL)'], answer: 0,
          why: 'SMAAR 2023 : stade 1 = 500 à 1 000 mL.',
        },
      },
      {
        q: {
          kind: 'qrm', id: 'dp-pph-2', topic: 'obstetrique', level: 2, vital: true, claimIds: ['m11-ma-smaar-hpp', 'm9-pph-steps', 'm9-pph-second'],
          stem: 'Que faites-vous maintenant ?',
          props: [
            { text: 'Noter l’heure et appeler obstétricien, sage-femme, anesthésie', mark: 'vrai' },
            { text: 'Vider la vessie', mark: 'vrai' },
            { text: 'Ocytocine 40 UI sur 30 min', mark: 'vrai' },
            { text: 'Deux voies veineuses de 14 à 16 G', mark: 'vrai' },
            { text: 'Carboprost IV direct', mark: 'inacceptable' },
          ],
          why: 'SMAAR, stade 1 : noter l’heure, appeler l’équipe, deux voies 14–16 G, ocytocine 40 UI sur 30 min ; vider la vessie fait partie des premiers gestes. Carboprost : IM ou intramyométrial seulement.',
        },
      },
      {
        reveal: '15 min plus tard, l’utérus reste mou. PA 168/112 mmHg : elle a une pré-éclampsie connue.',
        q: {
          kind: 'qru', id: 'dp-pph-3', topic: 'obstetrique', level: 2, vital: true, claimIds: ['m9-pph-second'],
          stem: 'Quel utérotonique est contre-indiqué ici ?',
          options: ['Méthylergométrine', 'Ocytocine', 'Misoprostol', 'Aucun : tous sont possibles'], answer: 0,
          why: 'Pas d’ergométrine en cas d’hypertension essentielle ou gravidique, ni avec les inhibiteurs de protéase du VIH.',
        },
      },
      {
        q: {
          kind: 'qroc', id: 'dp-pph-4', topic: 'obstetrique', level: 1, claimIds: ['m9-pph-txa'],
          stem: 'Acide tranexamique : dose IV ?', unit: 'g', accept: ['1', '1 g'],
          why: '1 g IV dans les 3 h suivant la naissance ; second gramme si le saignement continue après 30 min (OMS).',
        },
      },
      {
        reveal: 'Le saignement dépasse 2 000 mL.',
        q: {
          kind: 'qru', id: 'dp-pph-5', topic: 'obstetrique', level: 2, claimIds: ['m11-ma-smaar-hpp'],
          stem: 'Rapport PFC/CGR au stade 3 du protocole SMAAR ?',
          options: ['1:1', '1:4', 'Plasma seul', 'Pas de plasma'], answer: 0,
          why: 'SMAAR, stade 3 : PFC/CGR 1:1, fibrinogène 3 g, calcium 1 g pour 4 culots ; cibles Hb > 8 g/dL, fibrinogène > 2 g/L.',
        },
      },
    ],
  },
  {
    kind: 'dp', id: 'dp-last', topic: 'crises', level: 2,
    title: 'Toxicité des anesthésiques locaux',
    intro: 'Femme de 60 kg, bloc périphérique échoguidé en cours. Pendant l’injection, elle convulse.',
    steps: [
      {
        q: {
          kind: 'qru', id: 'dp-last-1', topic: 'crises', level: 1, vital: true, claimIds: ['cr-last-qrh-3-10-lipid-regimen'],
          stem: 'Premier geste ?',
          options: ['Arrêter l’injection et appeler à l’aide', 'Terminer l’injection, puis surveiller', 'Injecter 1 mg d’adrénaline', 'Attendre la fin de la crise avant d’agir'], answer: 0,
          why: 'QRH 3-10 : arrêter l’injection, appeler à l’aide et le kit lipidique, O₂ 100 % avec ventilation adéquate.',
        },
      },
      {
        q: {
          kind: 'qru', id: 'dp-last-2', topic: 'crises', level: 2, claimIds: ['cr-last-qrh-3-10-arrest-and-seizures', 'm9-last-steps'],
          stem: 'Traitement des convulsions ?',
          options: ['Benzodiazépine en petites doses titrées', 'Propofol à dose d’induction', 'Suxaméthonium seul', 'Phénytoïne en bolus rapide'], answer: 0,
          why: 'Benzodiazépine en première intention, en petites doses titrées ; thiopental ou propofol possibles mais inotropes négatifs (si seul le propofol est disponible, petites doses, par exemple 20 mg).',
        },
      },
      {
        q: {
          kind: 'qroc', id: 'dp-last-3', topic: 'crises', level: 2, vital: true, claimIds: ['cr-last-qrh-3-10-lipid-regimen'],
          stem: 'Volume du bolus d’émulsion lipidique à 20 % pour ses 60 kg (QRH 3-10) ?', unit: 'mL', accept: ['90', '90 mL'],
          why: 'QRH 3-10 : 1,5 mL/kg, soit 90 mL pour 60 kg, en 2 à 3 min, puis 15 mL/kg/h.',
        },
      },
      {
        reveal: 'Le moniteur montre une tachycardie ventriculaire sans pouls.',
        q: {
          kind: 'qru', id: 'dp-last-4', topic: 'crises', level: 2, vital: true, claimIds: ['cr-last-qrh-3-10-arrest-and-seizures'],
          stem: 'Dose d’adrénaline pendant la réanimation (QRH 3-10) ?',
          options: ['1 µg/kg au plus', '1 mg toutes les 3 à 5 min', '5 mg en bolus unique', 'Pas d’adrénaline, vasopressine à la place'], answer: 0,
          why: 'QRH 3-10 : RCP standard avec émulsion lipidique, adrénaline ≤ 1 µg/kg au lieu de 1 mg, éviter la vasopressine.',
        },
      },
      {
        q: {
          kind: 'qru', id: 'dp-last-5', topic: 'crises', level: 2, claimIds: ['cr-last-qrh-3-10-arrest-and-seizures'],
          stem: 'Après 20 min de réanimation sans reprise :',
          options: ['Poursuivre : la récupération peut prendre plus d’une heure', 'Arrêter : au-delà de 20 min, c’est sans espoir', 'Arrêter l’émulsion lipidique', 'Passer à la vasopressine'], answer: 0,
          why: 'QRH 3-10 : récupération parfois > 1 heure ; envisager la circulation extracorporelle.',
        },
      },
    ],
  },
  {
    kind: 'dp', id: 'dp-lq-turp', topic: 'liquides', level: 2,
    title: 'Résection de prostate sous rachianesthésie',
    intro: 'Homme de 74 ans, 70 kg, hypertendu. Résection transurétrale d’une prostate de 75 g, résecteur monopolaire, irrigation au glycocolle 1,5 %, sous rachianesthésie.',
    steps: [
      {
        q: {
          kind: 'qru', id: 'dp-lq-turp-1', topic: 'liquides', level: 2, claimIds: ['lq-rev-turp', 'lq-ma-turp-case'],
          stem: 'Quel facteur de risque de syndrome de résorption présente-t-il déjà ?',
          options: ['Une prostate de plus de 50 g', 'La rachianesthésie', 'L’hypertension artérielle', 'L’âge sous 80 ans'], answer: 0,
          why: 'Revue de 2016 : risque surtout pour une prostate > 50 g et une intervention de plus d’une heure ; la rachianesthésie aide au contraire à repérer les signes tôt.',
        },
      },
      {
        reveal: 'À la 65ᵉ minute, il devient agité, nauséeux et dit voir des éclairs. PA 175/95 mmHg, FC 52/min.',
        q: {
          kind: 'qru', id: 'dp-lq-turp-2', topic: 'liquides', level: 2, vital: true, claimIds: ['lq-rev-turp'],
          stem: 'Quelle est la première conduite ?',
          options: ['Prévenir le chirurgien, arrêter la résection, natrémie en urgence', 'Sédater au midazolam pour finir la résection', 'Remonter la poche d’irrigation pour aller plus vite', 'Atropine seule et poursuivre'], answer: 0,
          why: 'Revue de 2016 : syndrome de résorption ; dans les formes sévères, arrêter la chirurgie. Les troubles visuels, l’hypertension puis la bradycardie sont typiques.',
        },
      },
      {
        reveal: 'Natrémie 116 mmol/L (138 avant). Il convulse brièvement.',
        q: {
          kind: 'qroc', id: 'dp-lq-turp-3', topic: 'liquides', level: 2, vital: true, claimIds: ['lq-bsge16-tx'],
          stem: 'Volume d’un bolus de NaCl 3 % selon le schéma BSGE/ESGE (en mL) ?', unit: 'mL', accept: ['100', '100 mL'],
          why: 'BSGE/ESGE 2016 : 100 mL de NaCl 3 % en 10 min, jusqu’à trois fois ; la revue de 2016 propose 1,2 à 2,4 mL/kg/h, soit 84 à 168 mL/h pour 70 kg.',
        },
      },
      {
        reveal: 'Les convulsions cèdent. Natrémie 121 mmol/L deux heures plus tard.',
        q: {
          kind: 'qru', id: 'dp-lq-turp-4', topic: 'liquides', level: 3, claimIds: ['lq-rev-turp', 'lq-bsge16-tx'],
          stem: 'Quelle limite de correction respecter sur 24 h (revue de 2016) ?',
          options: ['Pas plus de 12 mmol/L', 'Pas plus de 25 mmol/L', 'Revenir à 138 dans les 6 h', 'Aucune limite après une convulsion'], answer: 0,
          why: 'Revue de 2016 : jamais plus de 12 mmol/L en 24 h ; la BSGE/ESGE vise + 6 mmol/L en 24 h jusqu’à 130.',
        },
      },
      {
        q: {
          kind: 'qru', id: 'dp-lq-turp-5', topic: 'liquides', level: 2, claimIds: ['lq-rev-turp', 'lq-ma-turp-case'],
          stem: 'Pour sa prochaine résection, quelle prévention ?',
          options: ['Résecteur bipolaire avec sérum salé, durée courte, poche basse', 'Anesthésie générale pour éviter l’agitation', 'Glycocolle avec poche à 150 cm', 'Furosémide systématique avant l’incision'], answer: 0,
          why: 'Revue de 2016 et cas de Fès : bipolaire avec sérum physiologique, poche basse (100 cm au plus ; > 60 cm cité comme facteur de risque), intervention de moins d’une heure.',
        },
      },
    ],
  },
];
