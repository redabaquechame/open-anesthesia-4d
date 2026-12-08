/**
 * "What is this module for and how do I use it" — one guide per module, shown at the top of each
 * module and on the home page. Procedural and conceptual only: no clinical numbers here (numbers
 * live in the modules, each with its claim in claimRegistry.ts).
 */
import type { AppModuleId } from './programmeTypes';

type Txt = { fr: string; en: string };

export interface ModuleGuide {
  id: AppModuleId;
  /** Short, plain title used in the navigation. */
  title: Txt;
  /** Which room of the app it belongs to (navigation and home page). */
  group: RoomId;
  /** One sentence: what the module is for. */
  purpose: Txt;
  /** Learning objectives. */
  learn: Txt[];
  /** How to use the screen, in order. */
  steps: Txt[];
  /** The few things to watch for (the teaching points). */
  watch: Txt[];
  /** Suggested use by a teacher. */
  teach?: Txt;
  /**
   * Simulators only: the goal of the screen and the first thing to do, shown above the instrument
   * (UI audit 2026-12-08: the simulators opened with no objective and 30 to 75 controls).
   */
  start?: { goal: Txt; first: Txt };
}

export type RoomId = 'or' | 'procedures' | 'crisis' | 'tools' | 'learn';

/** The five rooms of the app, in navigation order. Plain names: no module codes in the interface. */
export const GROUPS: { id: RoomId; title: Txt; tagline: Txt }[] = [
  {
    id: 'or',
    title: { fr: 'Le bloc', en: 'The operating room' },
    tagline: {
      fr: 'L’appareil d’anesthésie ouvert, la ventilation, les halogénés, l’AIVOC et les curares, calculés en direct.',
      en: 'The anaesthesia machine opened up, ventilation, volatile agents, TCI and neuromuscular block, computed live.',
    },
  },
  {
    id: 'procedures',
    title: { fr: 'Gestes et échographie', en: 'Procedures and ultrasound' },
    tagline: {
      fr: 'Bloc échoguidé, péridurale, fibroscopie et sonde double lumière sur des modèles 3D issus d’une anatomie humaine numérisée.',
      en: 'Ultrasound-guided block, epidural, bronchoscopy and double-lumen tube on 3D models from digitised human anatomy.',
    },
  },
  {
    id: 'crisis',
    title: { fr: 'Urgences du bloc', en: 'OR emergencies' },
    tagline: {
      fr: 'Crises en temps réel avec moniteur, gestes dans l’ordre, doses au poids et débriefing sourcé.',
      en: 'Real-time crises with a monitor, ordered actions, weight-based doses and a sourced debrief.',
    },
  },
  {
    id: 'tools',
    title: { fr: 'Consultation et outils', en: 'Pre-op and tools' },
    tagline: {
      fr: 'Scores de risque validés, règles de jeûne et cas de consultation corrigés.',
      en: 'Validated risk scores, fasting rules and corrected pre-op cases.',
    },
  },
  {
    id: 'learn',
    title: { fr: 'Programmes et bibliothèque', en: 'Programmes and library' },
    tagline: {
      fr: 'Les programmes de formation (Maroc, France, Québec, Canada, Europe) tels que nous les avons lus, étape par étape, et les textes de référence. Vérifiez la version en vigueur auprès de votre institut.',
      en: 'Training programmes (Morocco, France, Québec, Canada, Europe) as we read them, stage by stage, and the reference texts. Check the current version with your institute.',
    },
  },
];

export const MODULE_GUIDES: ModuleGuide[] = [
  {
    id: 'M16',
    group: 'learn',
    title: { fr: 'Médicaments', en: 'Drugs' },
    purpose: {
      fr: 'Retrouver, pour chaque médicament du bloc, ce qui est disponible au Maroc puis le RCP : présentation, posologie, délai, dilution, dose maximale et contre-indications, avec la couleur de l’étiquette de seringue.',
      en: 'Find, for each theatre drug, what is available in Morocco then the product label: presentation, dose, onset, dilution, maximum dose and contraindications, with the syringe-label colour.',
    },
    learn: [
      { fr: 'Connaître les doses et contre-indications des médicaments de l’anesthésie', en: 'Know the doses and contraindications of anaesthesia drugs' },
      { fr: 'Savoir ce qui est commercialisé au Maroc (liste AMMPS)', en: 'Know what is marketed in Morocco (AMMPS list)' },
      { fr: 'Calculer la dose cumulée de plusieurs anesthésiques locaux', en: 'Compute the cumulative dose of several local anaesthetics' },
    ],
    steps: [
      { fr: 'Cherchez un médicament ou un mot, puis ouvrez la fiche.', en: 'Search for a drug or a word, then open the card.' },
      { fr: 'Lisez d’abord « Au Maroc », puis les rubriques du RCP ; « Texte du RCP » montre la phrase exacte.', en: 'Read “Au Maroc” first, then the label sections; “Texte du RCP” shows the exact sentence.' },
      { fr: 'Ouvrez le calculateur pour additionner lidocaïne, bupivacaïne et ropivacaïne.', en: 'Open the calculator to add up lidocaine, bupivacaine and ropivacaine.' },
    ],
    watch: [
      { fr: 'Le RCP du produit utilisé dans votre service prime.', en: 'The label of the product used in your unit comes first.' },
      { fr: 'Les repères de la ropivacaïne sont des doses bien tolérées, pas des maximums.', en: 'Ropivacaine figures are well-tolerated doses, not maximums.' },
    ],
  },
  {
    id: 'M15',
    group: 'learn',
    title: { fr: 'Protocoles', en: 'Protocols' },
    purpose: {
      fr: 'Retrouver, pour chaque situation, la conduite à tenir écrite : texte marocain d’abord, puis la recommandation française, avec un exercice pour s’entraîner.',
      en: 'Find, for each situation, the written course of action: Moroccan text first, then the French guideline, with a drill to practise.',
    },
    learn: [
      { fr: 'Connaître la conduite à tenir étape par étape, avec les doses', en: 'Know the course of action step by step, with doses' },
      { fr: 'Savoir ce qui diffère au Maroc (médicaments disponibles, fiches locales)', en: 'Know what differs in Morocco (available drugs, local sheets)' },
      { fr: 'Comparer avec le protocole de son propre service', en: 'Compare with your own unit’s protocol' },
    ],
    steps: [
      { fr: 'Cherchez une situation ou un signe, puis ouvrez la fiche.', en: 'Search for a situation or a sign, then open the sheet.' },
      { fr: 'Lisez les notes marocaines, les étapes et les pièges.', en: 'Read the Moroccan notes, the stages and the pitfalls.' },
      { fr: 'Cliquez « S’entraîner » pour jouer le scénario, puis notez le protocole de votre service.', en: 'Click “Practise” to play the scenario, then note your unit’s protocol.' },
      { fr: 'Les protocoles courants (check-list, jeûne, antibioprophylaxie, NVPO, transport…) suivent l’ordre de l’intervention : avant, pendant, après.', en: 'Routine protocols (checklist, fasting, antibiotic prophylaxis, PONV, transport…) follow the order of the procedure: before, during, after.' },
    ],
    watch: [
      { fr: 'Les gestes d’une même étape se font ensemble.', en: 'Steps of the same stage are done together.' },
      { fr: 'Le protocole de votre établissement prime toujours.', en: 'Your hospital’s protocol always comes first.' },
    ],
  },
  {
    id: 'M14',
    group: 'learn',
    title: { fr: 'Cours d’anesthésie-réanimation', en: 'Anesthesia and intensive care courses' },
    purpose: {
      fr: 'Apprendre pas à pas, de l’essentiel aux preuves, selon votre parcours : prédire, comprendre, calculer, manipuler les modèles du simulateur et prouver qu’on sait.',
      en: 'Learn step by step, from essentials to proofs, along your training path: predict, understand, compute, handle the simulator models and prove mastery.',
    },
    learn: [
      { fr: 'Parcours étudiant(e) en anesthésie-réanimation (modules ISPITS) ou résident(e) (jalons SMAAR)', en: 'Anaesthesia student path (ISPITS modules) or resident path (SMAAR milestones)' },
      { fr: 'Des leçons sourcées à trois niveaux de profondeur', en: 'Sourced lessons at three depths' },
      { fr: 'Calculs, ateliers et épreuve de maîtrise', en: 'Calculations, labs and a mastery test' },
    ],
    steps: [
      { fr: 'Choisissez votre parcours, un cours puis une leçon, et répondez aux questions de départ.', en: 'Choose your path, a course and a lesson, and answer the opening questions.' },
      { fr: 'Lisez au niveau voulu : essentiel, clinique, mathématiques et preuves.', en: 'Read at your level: essential, clinical, maths and evidence.' },
      { fr: 'Faites les calculs puis l’atelier, enfin l’épreuve.', en: 'Do the calculations, the lab, then the test.' },
    ],
    watch: [
      { fr: 'La leçon n’est « maîtrisée » que si l’épreuve, les calculs et l’atelier sont validés.', en: 'A lesson is mastered only when test, calculations and lab are all passed.' },
      { fr: 'Les questions de l’épreuve rejoignent la révision espacée.', en: 'Test questions join spaced repetition.' },
    ],
    teach: { fr: 'Projetez un atelier « trouver la panne » et faites voter la salle avant de répondre.', en: 'Project a find-the-fault lab and let the class vote before answering.' },
  },
  {
    id: 'M13',
    group: 'or',
    title: { fr: 'Chambre des erreurs : vérifier la machine et le box', en: 'Room of errors: machine and ICU bed-space checks' },
    purpose: {
      fr: 'S’entraîner à trouver les anomalies qui peuvent tuer : avant l’induction sur la machine d’anesthésie (réserve d’O2, aspiration, évacuation des gaz, déconnexion), ou à l’installation d’un patient de réanimation (BAVU, alarmes, chariot d’urgence, trachéotomie, drain, seringue de noradrénaline).',
      en: 'Practise finding the faults that can kill: before induction on the anaesthesia machine (O2 reserve, suction, scavenging, disconnection), or when an ICU patient is installed (bag-valve device, alarms, emergency trolley, tracheostomy, chest drain, norepinephrine syringe).',
    },
    learn: [
      { fr: 'L’ordre d’une vérification complète en six postes', en: 'The order of a full checkout in six stations' },
      { fr: 'Les critères chiffrés (réserve, bypass, fuite, analyseur)', en: 'The numeric criteria (reserve, flush, leak, analyser)' },
      { fr: 'Les anomalies vitales qui interdisent d’induire', en: 'The vital faults that forbid induction' },
    ],
    steps: [
      { fr: 'Choisissez la salle (machine ou box de réanimation) et le mode : guidé, autonome ou examen.', en: 'Choose the room (machine or ICU bed space) and the mode: guided, solo or exam.' },
      { fr: 'Parcourez les six postes et décidez pour chaque contrôle : conforme ou non conforme.', en: 'Walk the six stations and decide for each check: pass or fail.' },
      { fr: 'Terminez et lisez le débriefing : anomalies trouvées, manquées et fausses alertes.', en: 'Finish and read the debrief: faults found, missed and false alarms.' },
    ],
    watch: [
      { fr: 'Une seule anomalie vitale manquée suffit à échouer.', en: 'One missed vital fault is enough to fail.' },
      { fr: 'Calculez la réserve d’O2 : capacité gravée × pression.', en: 'Calculate the O2 reserve: engraved capacity × pressure.' },
    ],
    teach: { fr: 'Partagez le numéro de salle : tout le groupe vérifie la même machine, puis débriefez ensemble.', en: 'Share the room number: the whole group checks the same machine, then debrief together.' },
  },
  {
    id: 'M12',
    group: 'learn',
    title: { fr: 'Centre de révision et concours blanc', en: 'Revision centre and mock exam' },
    purpose: {
      fr: 'Réviser chaque jour les notions qui sauvent des vies, avec des questions fondées sur des sources ouvertes et une révision espacée qui vous les repose au bon moment.',
      en: 'Revise every day the knowledge that saves lives, with questions grounded in open sources and spaced repetition that asks them again at the right time.',
    },
    learn: [
      { fr: 'Les chiffres et conduites à tenir du bloc (machine, halogénés, curares, crises, obstétrique, consultation)', en: 'The numbers and actions of the theatre (machine, volatiles, relaxants, crises, obstetrics, pre-op clinic)' },
      { fr: 'Les pièges vitaux, qui reviennent plus vite quand on se trompe', en: 'Vital traps, which come back sooner when missed' },
      { fr: 'Le rythme d’un concours : 90 secondes par question', en: 'Exam pace: 90 seconds per question' },
    ],
    steps: [
      { fr: 'Choisissez votre public : étudiant(e) en anesthésie-réanimation, résident(e) ou concours.', en: 'Choose your audience: anaesthesia student, resident or exam.' },
      { fr: 'Faites la révision du jour : les questions à revoir, puis 10 nouvelles au plus.', en: 'Do today’s review: due questions, then at most 10 new ones.' },
      { fr: 'Après une bonne réponse, dites si c’était difficile, bien ou facile : la date de la prochaine révision en dépend.', en: 'After a right answer, say whether it was hard, good or easy: the next review date depends on it.' },
      { fr: 'Avant le concours, lancez un concours blanc de 20 questions et lisez la correction.', en: 'Before the exam, run a 20-question mock exam and read the corrections.' },
    ],
    watch: [
      { fr: 'Chaque question cite sa source. Le badge « Non relue » reste tant que deux anesthésistes nommés ne l’ont pas relue.', en: 'Each question cites its source. The « Non relue » badge stays until two named anaesthetists have reviewed it.' },
      { fr: 'Le concours blanc n’est pas étalonné : il donne un score, pas un rang.', en: 'The mock exam is not calibrated: it gives a score, not a rank.' },
      { fr: 'Votre progression reste sur cet appareil ; effacer les données du navigateur l’efface.', en: 'Progress stays on this device; clearing browser data erases it.' },
    ],
    teach: { fr: 'Projetez un concours blanc en salle et discutez chaque correction avec le groupe.', en: 'Project a mock exam in class and discuss each correction with the group.' },
  },
  {
    id: 'M11',
    group: 'learn',
    title: { fr: 'Référence Maroc et programmes', en: 'Morocco reference and programmes' },
    purpose: {
      fr: 'Retrouver les fiches marocaines, les repères de formation et les textes de référence (Maroc, France, Canada/Québec, Europe).',
      en: 'Find Moroccan worksheets, training frameworks and reference texts (Morocco, France, Canada/Quebec, Europe).',
    },
    learn: [
      { fr: 'Ce que votre programme attend à chaque étape (jalons, phases, compétences)', en: 'What your programme expects at each stage (milestones, phases, competencies)' },
      { fr: 'Quels simulateurs travaillent chaque compétence', en: 'Which simulators train each competency' },
      { fr: 'Où trouver le texte officiel et les recommandations nationales', en: 'Where to find the official text and the national guidelines' },
    ],
    steps: [
      { fr: 'Ouvrez une fiche dans Référence Maroc ou choisissez un parcours dans Programmes.', en: 'Open a worksheet in Morocco reference or choose a training pathway in Programmes.' },
      { fr: 'Ouvrez votre étape (année, jalon ou phase).', en: 'Open your stage (year, milestone or phase).' },
      { fr: 'Cochez les compétences que vous avez travaillées. La progression reste sur cet appareil.', en: 'Mark the competencies you have practised. Progress stays on this device.' },
      { fr: 'Dans la bibliothèque, filtrez par pays ou par domaine pour lire les textes de référence.', en: 'In the library, filter by country or domain to read the reference texts.' },
    ],
    watch: [
      { fr: 'Chaque ressource indique comment elle a été lue (texte intégral, résumé) et sa licence.', en: 'Each resource says how it was read (full text, abstract) and its licence.' },
      { fr: 'Les textes nationaux priment : le simulateur ne remplace pas votre maquette officielle.', en: 'National texts prevail: the simulator does not replace your official programme.' },
    ],
    teach: { fr: 'Projetez l’étape d’un groupe de résidents et répartissez les compétences à travailler.', en: 'Project a stage for a group of residents and assign the competencies to work on.' },
  },
  {
    id: 'M10',
    start: {
      goal: { fr: 'Calculer les scores de risque préopératoire à partir d’un dossier.', en: 'Work out pre-operative risk scores from a patient file.' },
      first: { fr: 'Lisez le cas clinique à gauche, puis cochez la classe ASA.', en: 'Read the clinical case on the left, then tick the ASA class.' },
    },
    group: 'tools',
    title: { fr: 'Consultation pré-anesthésique', en: 'Pre-operative assessment' },
    purpose: {
      fr: 'S’entraîner à la consultation : scores de risque validés, règles de jeûne et cas cliniques corrigés.',
      en: 'Practise the pre-operative visit: validated risk scores, fasting rules and corrected clinical cases.',
    },
    learn: [
      { fr: 'Coter ASA, RCRI, STOP-Bang, Apfel et ARISCAT, et savoir ce que chaque score prédit', en: 'Score ASA, RCRI, STOP-Bang, Apfel and ARISCAT, and know what each predicts' },
      { fr: 'Calculer l’heure d’induction possible selon le dernier repas ou la dernière boisson', en: 'Work out the earliest induction time from the last food or drink' },
      { fr: 'Rédiger une synthèse de risque sur un cas réel', en: 'Write a risk summary for a realistic case' },
    ],
    steps: [
      { fr: 'Ouvrez un cas clinique et lisez-le.', en: 'Open a clinical case and read it.' },
      { fr: 'Remplissez chaque score à partir du dossier, sans regarder la correction.', en: 'Fill in each score from the file, without looking at the answer.' },
      { fr: 'Cliquez « Vérifier mes réponses » : chaque écart est expliqué avec sa source.', en: 'Click “Check my answers”: each difference is explained with its source.' },
      { fr: 'Utilisez l’onglet Jeûne pour les horaires.', en: 'Use the Fasting tab for timings.' },
    ],
    watch: [
      { fr: 'Les limites de chaque score sont affichées : un score oriente, il ne décide pas.', en: 'Each score’s limits are shown: a score guides, it does not decide.' },
    ],
  },
  {
    id: 'M1_M2',
    start: {
      goal: { fr: 'Comprendre comment un réglage ou une panne de l’appareil change les courbes du patient.', en: 'Understand how a machine setting or fault changes the patient’s curves.' },
      first: { fr: 'Dans « Pannes », déclenchez « Déconnexion du circuit patient » et regardez le soufflet, la pression et le capnogramme.', en: 'In “Faults”, trigger “Circuit disconnect” and watch the bellows, the pressure and the capnogram.' },
    },
    group: 'or',
    title: { fr: 'Appareil d’anesthésie et ventilation', en: 'Anaesthesia machine and ventilation' },
    purpose: {
      fr: 'Faire fonctionner un appareil d’anesthésie simulé : régler les débits, l’évaporateur et le ventilateur, vérifier l’appareil, et lire l’effet des réglages et des pannes sur les courbes du patient.',
      en: 'Run a simulated anaesthesia machine: set flows, vaporizer and ventilator, check the machine, and read how settings and faults change the patient’s curves.',
    },
    learn: [
      { fr: 'Suivre le gaz frais, le circuit filtre et l’évacuation', en: 'Follow fresh gas, the circle system and scavenging' },
      { fr: 'Comparer les six types de ventilateur (soufflets, piston, turbine, réflecteur, draw-over)', en: 'Compare the six ventilator drives (bellows, piston, turbine, reflector, draw-over)' },
      { fr: 'Relier une panne à sa signature sur la pression, le débit et le capnogramme', en: 'Link a fault to its signature on pressure, flow and the capnogram' },
      { fr: 'Faire la vérification de l’appareil (check-list SFAR, ASA 2008)', en: 'Perform the machine checkout (SFAR, ASA 2008 checklists)' },
    ],
    steps: [
      { fr: 'Choisissez un ventilateur dans le panneau 1 et regardez son soufflet (ou son piston), les deux valves et le ballon sur le schéma.', en: 'Pick a ventilator in panel 1 and watch its bellows (or piston), the two valves and the bag on the schematic.' },
      { fr: 'Réglez débits, évaporateur, PEP, résistance et compliance dans le panneau 2.', en: 'Set flows, vaporizer, PEEP, resistance and compliance in panel 2.' },
      { fr: 'Déclenchez une panne dans le panneau 3 et cherchez ses signes sur l’écran du ventilateur et le moniteur.', en: 'Trigger a fault in panel 3 and look for its signs on the ventilator screen and the monitor.' },
      { fr: 'Mode « ECOS à l’aveugle » : une panne cachée, son nom masqué ; faites le diagnostic avant de révéler.', en: '“Blind OSCE” mode: a hidden fault, its name masked; make the diagnosis before revealing.' },
    ],
    watch: [
      { fr: 'À la déconnexion, le soufflet ascendant s’affaisse ; le soufflet descendant continue de bouger.', en: 'On disconnection the ascending bellows collapses; the descending bellows keeps moving.' },
      { fr: 'Les couleurs des gaz changent selon le pays : lisez toujours l’étiquette.', en: 'Gas colours differ by country: always read the label.' },
    ],
    teach: { fr: 'Mode projecteur et ECOS à l’aveugle pour un enseignement au tableau ; le QR partage le réglage exact avec la salle.', en: 'Projector mode and blind OSCE for chalk talks; the QR code shares the exact setup with the room.' },
  },
  {
    id: 'M3',
    start: {
      goal: { fr: 'Voir pourquoi la concentration dans le cerveau suit l’évaporateur avec retard, et ce que change le débit de gaz frais.', en: 'See why the brain concentration lags behind the vaporizer, and what fresh gas flow changes.' },
      first: { fr: 'Gardez l’évaporateur fixe, baissez le débit de gaz frais et comparez la vitesse à laquelle FI et FA montent.', en: 'Keep the vaporizer fixed, lower the fresh gas flow and compare how fast FI and FA rise.' },
    },
    group: 'or',
    title: { fr: 'Halogénés et bas débit', en: 'Volatile agents and low flow' },
    purpose: {
      fr: 'Comprendre la cinétique des halogénés (FD, FI, FA, cerveau), l’intérêt du bas débit et l’empreinte carbone de chaque agent.',
      en: 'Understand volatile kinetics (FD, FI, FA, brain), the value of low flow and each agent’s carbon footprint.',
    },
    learn: [
      { fr: 'Pourquoi la solubilité sang/gaz fixe la vitesse d’induction et de réveil', en: 'Why blood/gas solubility sets the speed of induction and emergence' },
      { fr: 'L’effet du débit de gaz frais, du débit cardiaque, de la ventilation et du shunt', en: 'The effect of fresh gas flow, cardiac output, ventilation and shunt' },
      { fr: 'Consommation de liquide et équivalent CO₂ selon le débit et l’agent', en: 'Liquid use and CO₂ equivalent by flow and agent' },
    ],
    steps: [
      { fr: 'Choisissez l’agent, puis le débit de gaz frais et le réglage de l’évaporateur.', en: 'Choose the agent, then fresh gas flow and vaporizer setting.' },
      { fr: 'Observez les courbes FD, FI, FA et cerveau se rapprocher.', en: 'Watch the FD, FI, FA and brain curves converge.' },
      { fr: 'Lancez un scénario (bas débit, desflurane, induction pédiatrique, erreur de remplissage, réveil lent).', en: 'Run a scenario (low flow, desflurane, paediatric induction, misfill, slow emergence).' },
    ],
    watch: [
      { fr: 'Certaines données (coefficients tissulaires, PRG) sont encore marquées « à vérifier ».', en: 'Some data (tissue partitions, GWP) are still marked “to verify”.' },
    ],
  },
  {
    id: 'M4',
    start: {
      goal: { fr: 'Relier la concentration de propofol et de rémifentanil à la profondeur d’anesthésie lue sur l’EEG.', en: 'Link propofol and remifentanil concentrations to the depth of anaesthesia seen on the EEG.' },
      first: { fr: 'Montez la cible de propofol et regardez l’EEG ralentir pendant que la concentration au site d’effet rejoint la cible.', en: 'Raise the propofol target and watch the EEG slow while the effect-site concentration reaches the target.' },
    },
    group: 'or',
    title: { fr: 'AIVOC et profondeur d’anesthésie', en: 'TCI and depth of anaesthesia' },
    purpose: {
      fr: 'Piloter une AIVOC propofol/rémifentanil et comparer les modèles pharmacocinétiques, avec l’EEG frontal et sa matrice spectrale.',
      en: 'Run propofol/remifentanil TCI and compare pharmacokinetic models, with the frontal EEG and its spectrogram.',
    },
    learn: [
      { fr: 'Différence entre cible plasmatique et cible au site effet', en: 'Difference between plasma and effect-site targeting' },
      { fr: 'Pourquoi Marsh, Schnider et Eleveld ne donnent pas les mêmes doses', en: 'Why Marsh, Schnider and Eleveld give different doses' },
      { fr: 'Reconnaître sur l’EEG une anesthésie trop légère ou trop profonde', en: 'Recognise too light or too deep anaesthesia on the EEG' },
    ],
    steps: [
      { fr: 'Renseignez le patient (âge, poids, taille, sexe).', en: 'Enter the patient (age, weight, height, sex).' },
      { fr: 'Choisissez le modèle principal et un second modèle à comparer.', en: 'Choose the main model and a “ghost” model to compare.' },
      { fr: 'Fixez les cibles et observez débit de perfusion, Cp, Ce et l’EEG.', en: 'Set the targets and watch the infusion rate, Cp, Ce and the EEG.' },
    ],
    watch: [
      { fr: 'Les équations des modèles sont en cours de vérification sur les articles originaux.', en: 'Model equations are being checked against the original papers.' },
    ],
  },
  {
    id: 'M5',
    start: {
      goal: { fr: 'Savoir lire un train de quatre et décider si la décurarisation est possible.', en: 'Read a train-of-four and decide whether reversal is possible.' },
      first: { fr: 'Injectez le rocuronium, puis stimulez en train de quatre et comptez les réponses.', en: 'Give rocuronium, then stimulate with a train-of-four and count the responses.' },
    },
    group: 'or',
    title: { fr: 'Curares et monitorage (TOF)', en: 'Neuromuscular block and TOF' },
    purpose: {
      fr: 'Comprendre le monitorage de la curarisation : train-de-quatre, compte post-tétanique, site de mesure et décurarisation.',
      en: 'Understand neuromuscular monitoring: train-of-four, post-tetanic count, monitoring site and reversal.',
    },
    learn: [
      { fr: 'Pourquoi le sourcilier et l’adducteur du pouce ne disent pas la même chose', en: 'Why the corrugator and adductor pollicis disagree' },
      { fr: 'Quand extuber : critère du rapport TOF', en: 'When to extubate: the TOF ratio criterion' },
      { fr: 'Mode d’action du sugammadex et de la néostigmine', en: 'How sugammadex and neostigmine work' },
    ],
    steps: [
      { fr: 'Injectez le curare, puis stimulez (TOF, PTC) aux deux sites.', en: 'Give the blocker, then stimulate (TOF, PTC) at both sites.' },
      { fr: 'Décurarisez et vérifiez le rapport TOF avant de conclure.', en: 'Reverse and check the TOF ratio before concluding.' },
    ],
    watch: [
      { fr: 'Deux PTC doivent être espacés (au moins 2 min selon le standard de recherche GCRP 2023) : la stimulation tétanique fausse la mesure suivante.', en: 'Two PTCs must be spaced (at least 2 min in the GCRP 2023 research standard): tetanic stimulation distorts the next reading.' },
    ],
  },
  {
    id: 'M8',
    start: {
      goal: { fr: 'Placer une sonde double lumière et vérifier sa position au fibroscope.', en: 'Place a double-lumen tube and check its position with the bronchoscope.' },
      first: { fr: 'Réglez la profondeur, gonflez le ballonnet bronchique et regardez la carène dans la vue du fibroscope.', en: 'Set the depth, inflate the bronchial cuff and look at the carina in the bronchoscope view.' },
    },
    group: 'procedures',
    title: { fr: 'Fibroscopie et sonde double lumière', en: 'Bronchoscopy and double-lumen tube' },
    purpose: {
      fr: 'Placer et vérifier une sonde double lumière gauche sur un arbre bronchique réel, avec la vue du fibroscope.',
      en: 'Place and check a left double-lumen tube in a real bronchial tree, with the bronchoscope view.',
    },
    learn: [
      { fr: 'Choisir la taille et la profondeur de la sonde', en: 'Choose tube size and depth' },
      { fr: 'Reconnaître la carène et les orifices lobaires au fibroscope', en: 'Recognise the carina and lobar orifices with the scope' },
      { fr: 'Effet d’une sonde trop haute, trop basse ou à droite sur l’isolation pulmonaire', en: 'Effect of a tube too high, too deep or right-sided on lung isolation' },
    ],
    steps: [
      { fr: 'Panneau 1 : taille du patient, taille de sonde, profondeur, gonflage du ballonnet.', en: 'Panel 1: patient height, tube size, depth, cuff inflation.' },
      { fr: 'Panneau 2 : position du patient.', en: 'Panel 2: patient position.' },
      { fr: 'Fibroscope : touches W/S pour avancer, A/D pour tourner, Q/E pour béqueter.', en: 'Bronchoscope: W/S to advance, A/D to rotate, Q/E to flex.' },
    ],
    watch: [
      { fr: 'Les lobes changent de couleur selon leur ventilation.', en: 'Lobes change colour with their ventilation.' },
      { fr: 'Anatomie : BodyParts3D (DBCLS).', en: 'Anatomy: BodyParts3D (DBCLS).' },
    ],
  },
  {
    id: 'M6',
    start: {
      goal: { fr: 'Repérer le plexus brachial à l’échographie et guider l’aiguille sans toucher l’artère ni la plèvre.', en: 'Find the brachial plexus on ultrasound and guide the needle without touching the artery or the pleura.' },
      first: { fr: 'Bougez la sonde jusqu’à voir l’artère subclavière, puis faites progresser l’aiguille dans le plan.', en: 'Move the probe until you see the subclavian artery, then advance the needle in plane.' },
    },
    group: 'procedures',
    title: { fr: 'Échographie (ALR) et hémodynamique', en: 'Ultrasound blocks and haemodynamics' },
    purpose: {
      fr: 'Relier la sonde d’échographie à l’image en coupe (image illustrative, pas une acquisition réelle), et comprendre les boucles pression-volume et les vasopresseurs selon le choc.',
      en: 'Link the ultrasound probe to the cross-sectional image (an illustration, not a real acquisition), and understand pressure-volume loops and vasopressors by type of shock.',
    },
    learn: [
      { fr: 'Repères du bloc supraclaviculaire et trajet de l’aiguille dans le plan', en: 'Supraclavicular block landmarks and in-plane needle path' },
      { fr: 'Distinguer artère et veine à l’écho', en: 'Tell artery from vein on ultrasound' },
      { fr: 'Lire une boucle pression-volume selon la valvulopathie', en: 'Read a pressure-volume loop by valve disease' },
    ],
    steps: [
      { fr: 'Déplacez et inclinez la sonde : l’image 2D suit la coupe 3D.', en: 'Move and tilt the probe: the 2D image follows the 3D slice.' },
      { fr: 'Avancez l’aiguille dans le plan en suivant la séquence en 5 étapes.', en: 'Advance the needle in plane following the 5-step sequence.' },
      { fr: 'Dans l’onglet cœur, changez précharge, postcharge et contractilité.', en: 'In the heart tab, change preload, afterload and contractility.' },
    ],
    watch: [{ fr: 'Anatomie : BodyParts3D (DBCLS).', en: 'Anatomy: BodyParts3D (DBCLS).' }],
  },
  {
    id: 'M7',
    start: {
      goal: { fr: 'Suivre l’aiguille de Tuohy couche par couche jusqu’à l’espace péridural.', en: 'Follow the Tuohy needle layer by layer to the epidural space.' },
      first: { fr: 'Gardez L3-L4, faites progresser l’aiguille et lisez les couches traversées sous l’image.', en: 'Keep L3-L4, advance the needle and read the layers crossed below the image.' },
    },
    group: 'procedures',
    title: { fr: 'Péridurale et rachis', en: 'Epidural and spine' },
    purpose: {
      fr: 'Réaliser une péridurale lombaire ou thoracique sur un rachis issu d’une anatomie numérisée : niveau, abord médian ou paramédian et angles. La perte de résistance est affichée, pas ressentie au toucher.',
      en: 'Perform a lumbar or thoracic epidural on a spine from digitised anatomy: level, midline or paramedian approach and angles. Loss of resistance is shown, not felt.',
    },
    learn: [
      { fr: 'Pourquoi l’angle céphalique diffère entre lombaire et thoracique', en: 'Why the cephalad angle differs between lumbar and thoracic levels' },
      { fr: 'Les couches traversées jusqu’à l’espace péridural', en: 'The layers crossed to reach the epidural space' },
      { fr: 'Reconnaître et corriger un contact osseux', en: 'Recognise and correct bone contact' },
    ],
    steps: [
      { fr: 'Panneau 1 : niveau, abord, flexion du rachis, tissus mous.', en: 'Panel 1: level, approach, spine flexion, soft tissue.' },
      { fr: 'Panneau 2 : point de ponction, angles, puis faites progresser l’aiguille de Tuohy.', en: 'Panel 2: puncture point, angles, then advance the Tuohy needle.' },
      { fr: 'Regardez la seringue (perte de résistance) et l’amplificateur de brillance.', en: 'Watch the syringe (loss of resistance) and the C-arm view.' },
    ],
    watch: [
      { fr: 'Les valeurs de résistance de la seringue sont relatives (illustratives).', en: 'Syringe resistance values are relative (illustrative).' },
      { fr: 'Anatomie : BodyParts3D (DBCLS).', en: 'Anatomy: BodyParts3D (DBCLS).' },
    ],
  },
  {
    id: 'M9',
    start: {
      goal: { fr: 'Faire les bons gestes, dans le bon ordre, pendant une crise du bloc.', en: 'Do the right actions, in the right order, during an operating-room crisis.' },
      first: { fr: 'Choisissez une crise, lisez le cas, puis appuyez sur « Démarrer ».', en: 'Choose a crisis, read the case, then press “Start”.' },
    },
    group: 'crisis',
    title: { fr: 'Gestion de crise', en: 'Crisis management' },
    purpose: {
      fr: 'S’entraîner aux crises du bloc en temps réel, avec moniteur, gestes dans l’ordre, doses au poids et débriefing sourcé.',
      en: 'Train for theatre crises in real time, with a monitor, ordered actions, weight-based doses and a sourced debrief.',
    },
    learn: [
      { fr: 'Reconnaître la crise sur le moniteur', en: 'Recognise the crisis on the monitor' },
      { fr: 'Dérouler l’algorithme de la recommandation dans le bon ordre', en: 'Run the guideline algorithm in the right order' },
      { fr: 'Calculer les doses au poids et éviter les pièges', en: 'Work out weight-based doses and avoid the traps' },
      { fr: 'Connaître les différences locales (Maroc, France, Canada)', en: 'Know local differences (Morocco, France, Canada)' },
    ],
    steps: [
      { fr: 'Choisissez une crise (ou « Cas à l’aveugle » pour la découvrir sur le moniteur).', en: 'Choose a crisis (or “Blind case” to find it from the monitor).' },
      { fr: 'Cliquez « Démarrer », puis choisissez les gestes dans l’ordre où vous les feriez. Certains sont des pièges.', en: 'Click “Start”, then pick the actions in the order you would do them. Some are traps.' },
      { fr: 'Ajustez le poids si besoin : les doses se recalculent.', en: 'Adjust the weight if needed: doses recalculate.' },
      { fr: 'Cliquez « Terminer et débriefer » : gestes faits, ordre, oublis et source de chaque étape.', en: 'Click “End and debrief”: actions done, order, omissions and the source of each step.' },
    ],
    watch: [
      { fr: 'L’évolution des constantes est un modèle pédagogique ; les gestes et doses viennent des recommandations citées.', en: 'Vital-sign changes are a teaching model; actions and doses come from the cited guidelines.' },
      { fr: 'Suivez toujours le protocole de votre établissement.', en: 'Always follow your institution’s protocol.' },
    ],
    teach: { fr: 'Lancez un cas à l’aveugle projeté, laissez l’équipe décider, puis débriefez avec la séquence de référence.', en: 'Run a projected blind case, let the team decide, then debrief against the guideline sequence.' },
  },
];

export const guideFor = (id: string) => MODULE_GUIDES.find((g) => g.id === id);
