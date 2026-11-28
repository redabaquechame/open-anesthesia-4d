/**
 * Course 1 — the anaesthesia machine and ventilation (6 lessons, in French).
 *
 * Every text block cites claims with status « sourced » (checked by `npm run sanity`). A block marked
 * `derived` is arithmetic or physics reasoning on those claims, and is shown as such.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { AppModuleId } from '../standards/programmeTypes';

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

export type LabId = 'ventilation' | 'low-flow' | 'find-fault';

export interface Lesson {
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
  task?: { module: AppModuleId; text: string };
  /** Final test: question ids of the revision bank. */
  mastery: string[];
  reflect: string[];
}

export interface Course {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
}

export const MACHINE_COURSE: Course = {
  id: 'machine',
  title: 'L’appareil d’anesthésie et la ventilation',
  summary: 'De la bouteille d’oxygène au capnogramme : comprendre la machine, calculer, manipuler et prouver qu’on sait.',
  lessons: [
    {
      id: 'gaz',
      title: 'Les gaz et la réserve d’oxygène',
      objectives: [
        'Calculer le contenu et l’autonomie d’une bouteille d’oxygène',
        'Savoir quand remplacer la réserve et vérifier le by-pass',
        'Ne jamais identifier un gaz par la seule couleur',
      ],
      jalons: [3, 9],
      pretest: ['q-reserve-calc', 'q-reserve-threshold', 'q-iso32'],
      levels: {
        essentiel: [
          { text: 'Contenu d’une bouteille de réserve (litres) = contenance gravée (L) × pression (bar). On la remplace dès qu’il reste 150 L ou moins.', claimIds: ['m1-sfar-reserve'] },
          { text: 'Le by-pass d’O₂ envoie un haut débit d’oxygène pur sans passer par les évaporateurs ; la SFAR demande au moins 30 L/min.', claimIds: ['m1-flush-flow'] },
          { text: 'Les couleurs des bouteilles changent selon les pays. ISO 32 : O₂ blanc, N₂O bleu, air blanc et noir. États-Unis : O₂ vert, air jaune, N₂O bleu. Lisez l’étiquette.', claimIds: ['m1-gas-colours'] },
        ],
        clinique: [
          { text: 'Après avoir lu la pression, refermez la bouteille de réserve et vérifiez que la pression se maintient.', claimIds: ['m1-sfar-reserve'] },
          { text: 'La check-list ASA 2008 demande au moins 50 psig (environ 3,45 bar) sur les réseaux muraux.', claimIds: ['m1-asa-2008'] },
          { text: 'L’oxygène d’un concentrateur n’est pas pur : environ 95 % d’O₂ et 4,5 % d’argon, selon le modèle.', claimIds: ['m1-concentrator-argon'] },
        ],
        preuves: [
          { text: 'À température constante, un gaz supposé parfait suit la loi de Boyle-Mariotte : une bouteille de contenance C à la pression P libère environ C × P litres à la pression ambiante. C’est une approximation.', claimIds: ['m1-sfar-reserve'], derived: true },
          { text: 'Autonomie (min) ≈ contenu (L) ÷ débit réellement consommé (L/min). Tout ce qui puise dans la réserve compte dans ce débit.', claimIds: ['m1-sfar-reserve'], derived: true },
          { text: 'Limites des sources : la recommandation SFAR date de 1994 ; la norme actuelle de l’appareil (ISO 80601-2-13) n’a pas été consultée.', claimIds: ['m1-flush-flow', 'm1-sfar-reserve'] },
        ],
      },
      worked: {
        title: 'Le réseau tombe : combien de temps ?',
        steps: [
          'Bouteille gravée 5 L, manomètre à 120 bar.',
          'Contenu : 5 × 120 = 600 L.',
          'Consommation totale supposée : 6 L/min.',
          'Autonomie : 600 ÷ 6 = 100 min.',
          'Seuil de remplacement à 150 L : atteint après (600 − 150) ÷ 6 = 75 min.',
        ],
        claimIds: ['m1-sfar-reserve'],
      },
      exercises: ['reserve', 'autonomy'],
      task: { module: 'M13', text: 'Dans la chambre des erreurs, faites le poste « Électricité et gaz » et calculez la réserve avant de répondre.' },
      mastery: ['q-reserve-calc', 'q-reserve-threshold', 'q-flush', 'q-flush-sfar', 'q-iso32', 'q-us-o2', 'q-asa-psig'],
      reflect: ['Où se trouve la bouteille de réserve dans votre salle, et qui la vérifie ?', 'Quelle consommation compteriez-vous sur votre appareil ?'],
    },
    {
      id: 'gaz-frais',
      title: 'Gaz frais, réinhalation et bas débit',
      objectives: ['Prévoir la FiO₂ à bas débit', 'Reconnaître la réinhalation', 'Comparer les circuits de Mapleson'],
      jalons: [3, 4],
      pretest: ['q-lowflow-fio2', 'q-capno-baseline', 'q-mapleson-spont'],
      levels: {
        essentiel: [
          { text: 'À bas débit de gaz frais, la FiO₂ inspirée devient plus basse que la fraction d’O₂ du gaz frais, parce que le patient continue de consommer de l’oxygène.', claimIds: ['m2-low-flow-fio2'] },
          { text: 'Une ligne de base du capnogramme qui ne revient pas à zéro signe une réinhalation de CO₂.', claimIds: ['m2-capno-shapes'] },
        ],
        clinique: [
          { text: 'À bas débit, fiez-vous à la FiO₂ mesurée et non au réglage des débitmètres.', claimIds: ['m2-low-flow-fio2'], derived: true },
          { text: 'Avec de l’oxygène de concentrateur en circuit filtre à bas débit, l’argon s’accumule.', claimIds: ['m1-concentrator-argon'] },
          { text: 'Mapleson, en ventilation spontanée : A > D/E/F > C > B. En ventilation contrôlée : D/E/F > B > C > A.', claimIds: ['m1-mapleson'] },
          { text: 'En anesthésie à bas débit, la SFAR tolère chez l’adulte une fuite du système jusqu’à 100–200 mL/min à 30 cmH₂O.', claimIds: ['m1-leak-test'] },
        ],
        preuves: [
          { text: 'Circuit supposé bien mélangé, à l’équilibre : F = (débit × FO₂ du gaz frais − VO₂) ÷ (débit − VO₂). Quand le débit se rapproche de la consommation, F s’effondre.', claimIds: ['m2-low-flow-fio2'], derived: true },
          { text: 'Ce modèle ignore l’azote libéré par le patient, l’argon et le temps nécessaire pour atteindre l’équilibre : le simulateur de la machine suit chaque gaz dans le temps.', claimIds: ['m2-low-flow-fio2'], derived: true },
        ],
      },
      worked: {
        title: 'Un litre par minute à 50 % d’oxygène',
        steps: ['Gaz frais : 1,0 L/min à 50 % d’O₂, soit 0,50 L/min d’O₂.', 'Consommation : 0,25 L/min.', 'F = (0,50 − 0,25) ÷ (1,00 − 0,25) = 0,25 ÷ 0,75.', 'FiO₂ du circuit ≈ 33 %, loin des 50 % réglés.'],
        claimIds: ['m2-low-flow-fio2'],
      },
      exercises: ['freshO2', 'circuitO2'],
      lab: 'low-flow',
      mastery: ['q-lowflow-fio2', 'q-capno-baseline', 'q-argon-lowflow', 'q-concentrator', 'q-mapleson-spont', 'q-mapleson-ctrl'],
      reflect: ['Quelle FiO₂ minimale demandez-vous à votre alarme à bas débit, et pourquoi ?', 'Que changez-vous en premier si la FiO₂ baisse ?'],
    },
    {
      id: 'ventilateurs',
      title: 'Soufflets, pistons et déconnexion',
      objectives: ['Lire le comportement d’un soufflet', 'Prévoir l’effet du gaz frais sur le volume délivré', 'Diagnostiquer une panne à partir des mesures'],
      jalons: [3, 9],
      pretest: ['q-asc-disconnect', 'q-bellows-fgf', 'q-piston-nprv'],
      levels: {
        essentiel: [
          { text: 'À la déconnexion, un soufflet ascendant (debout) s’affaisse ; un soufflet descendant (suspendu) continue de se remplir et la masque.', claimIds: ['m1-ascending-disconnect'] },
          { text: 'Avec un ventilateur à soufflet, le gaz frais s’ajoute au volume délivré ; un piston avec découplage du gaz frais n’a pas cet effet.', claimIds: ['m1-bellows-fgf'] },
        ],
        clinique: [
          { text: 'Le mouvement d’un soufflet descendant ne suffit pas à exclure une déconnexion.', claimIds: ['m1-ascending-disconnect'], derived: true },
          { text: 'Piston avec trop peu de gaz frais : vers −8 cmH₂O une valve laisse entrer de l’air. Le volume est gardé mais le mélange est dilué ; un soufflet debout, lui, ne se remplit plus et le volume chute.', claimIds: ['m1-piston-nprv'] },
        ],
        preuves: [
          { text: 'Volume ajouté par le gaz frais ≈ débit × temps inspiratoire. À 12/min et I:E 1:2, Ti ≈ 1,67 s : 6 L/min ajoutent environ 167 mL.', claimIds: ['m1-bellows-fgf'], derived: true },
          { text: 'Le simulateur applique exactement ce bilan ; un appareil réel peut compenser le gaz frais ou la compliance du circuit.', claimIds: ['m1-bellows-fgf'], derived: true },
        ],
      },
      worked: {
        title: 'Pourquoi le patient reçoit plus que le réglage',
        steps: ['Vt réglé 500 mL, fréquence 12/min, I:E 1:2, gaz frais 6 L/min.', 'Cycle de 5 s, dont Ti = 5 ÷ 3 = 1,67 s.', '6 L/min = 100 mL/s ; pendant Ti : 167 mL.', 'Volume délivré ≈ 500 + 167 = 667 mL.'],
        claimIds: ['m1-bellows-fgf'],
      },
      exercises: ['bellowsVt'],
      lab: 'find-fault',
      task: { module: 'M1_M2', text: 'Sur la machine 3D, provoquez une déconnexion avec un soufflet ascendant puis descendant, et comparez ce que vous voyez et les alarmes.' },
      mastery: ['q-asc-disconnect', 'q-desc-hide', 'q-bellows-fgf', 'q-piston-nprv', 'q-concentrator'],
      reflect: ['Quel type de ventilateur utilisez-vous en stage ?', 'Quelle mesure regardez-vous en premier quand la pression chute ?'],
    },
    {
      id: 'mecanique',
      title: 'Pressions, résistance et compliance',
      objectives: ['Décomposer la pression des voies aériennes', 'Distinguer un problème de résistance d’un problème de compliance', 'Calculer R et C au lit du patient'],
      jalons: [3, 4],
      pretest: ['q-eom', 'q-eom-peak', 'q-capno-slope'],
      levels: {
        essentiel: [
          { text: 'Équation du mouvement : pression des voies aériennes = PEP + volume ÷ compliance + résistance × débit.', claimIds: ['m1-eom'] },
        ],
        clinique: [
          { text: 'À débit nul (plateau), le terme résistif disparaît. Crête qui monte avec plateau stable : résistance. Crête et plateau qui montent ensemble : compliance (ou volume et PEP).', claimIds: ['m1-eom'], derived: true },
          { text: 'Une montée inclinée du capnogramme signe une expiration freinée, comme dans le bronchospasme.', claimIds: ['m2-capno-shapes'] },
        ],
        preuves: [
          { text: 'C = V ÷ (Pplat − PEP) et R = (Pcrête − Pplat) ÷ débit, pour un débit inspiratoire constant.', claimIds: ['m1-eom'], derived: true },
          { text: 'Le banc d’essai public retrouve ainsi les R et C programmées à partir des courbes du simulateur. C’est une cohérence interne, pas une validation sur patient.', claimIds: ['m1-eom'], derived: true },
        ],
      },
      worked: {
        title: 'La pression monte : où est le problème ?',
        steps: ['Avant : crête 18, plateau 15, PEP 5, Vt 500 mL, débit 0,5 L/s.', 'C = 500 ÷ 10 = 50 mL/cmH₂O ; R = 3 ÷ 0,5 = 6.', 'Après : crête 30, plateau 15.', 'C inchangée ; R = 15 ÷ 0,5 = 30 : cherchez une obstruction (sonde, bronches).'],
        claimIds: ['m1-eom'],
      },
      exercises: ['paw', 'compliance', 'resistance'],
      task: { module: 'M1_M2', text: 'Sur la machine, montez la résistance puis baissez la compliance, et regardez la courbe de pression colorée.' },
      mastery: ['q-eom', 'q-eom-peak', 'q-eom-plateau', 'q-eom-compliance', 'q-capno-slope'],
      reflect: ['Votre appareil permet-il une pause télé-inspiratoire ?', 'Que vérifiez-vous d’abord quand la pression de crête grimpe ?'],
    },
    {
      id: 'co2',
      title: 'CO₂ : capnographie et ventilation alvéolaire',
      objectives: ['Calculer la ventilation alvéolaire', 'Prévoir la PaCO₂ quand la ventilation change', 'Régler un ventilateur pour une EtCO₂ normale'],
      jalons: [4, 9],
      pretest: ['q-etco2', 'q-va-paco2', 'q-deadspace'],
      levels: {
        essentiel: [
          { text: 'EtCO₂ normale chez l’adulte : environ 35 à 45 mmHg.', claimIds: ['m2-etco2-normal'] },
          { text: 'Environ 150 mL de chaque cycle restent dans l’espace mort et n’échangent pas.', claimIds: ['m1-dead-space'] },
          { text: 'Capnogramme : ligne de base élevée = réinhalation ; montée inclinée = obstruction expiratoire ; encoche = effort spontané.', claimIds: ['m2-capno-shapes'] },
        ],
        clinique: [
          { text: 'Seule la ventilation alvéolaire élimine le CO₂ : (Vt − espace mort) × fréquence. À ventilation-minute égale, des petits volumes rapides ventilent moins les alvéoles.', claimIds: ['m8-alveolar-ventilation', 'm1-dead-space'], derived: true },
        ],
        preuves: [
          { text: 'À l’équilibre : PaCO₂ = 0,863 × VCO₂ (mL/min) ÷ VA (L/min). La PCO₂ alvéolaire est prise comme substitut de la PaCO₂.', claimIds: ['m8-alveolar-ventilation'] },
          { text: 'L’équilibre met plusieurs minutes à s’établir, et l’écart entre EtCO₂ et PaCO₂ augmente avec l’espace mort : le simulateur le simplifie.', claimIds: ['m8-alveolar-ventilation'], derived: true },
        ],
      },
      worked: {
        title: 'Diviser la fréquence par deux',
        steps: ['Vt 500 mL, espace mort 150 mL, fréquence 12/min : VA = 350 × 12 = 4,2 L/min.', 'VCO₂ 200 mL/min : PaCO₂ = 0,863 × 200 ÷ 4,2 ≈ 41 mmHg.', 'Fréquence 6/min : VA = 2,1 L/min.', 'PaCO₂ ≈ 82 mmHg à l’équilibre : elle double.'],
        claimIds: ['m8-alveolar-ventilation', 'm1-dead-space'],
      },
      exercises: ['alveolar', 'paco2'],
      lab: 'ventilation',
      mastery: ['q-etco2', 'q-deadspace', 'q-va', 'q-va-paco2', 'q-capno-baseline', 'q-capno-slope', 'q-capno-cleft'],
      reflect: ['Chez quel patient une EtCO₂ « normale » peut-elle vous tromper ?', 'Que vérifiez-vous avant d’augmenter la fréquence ?'],
    },
    {
      id: 'verification',
      title: 'Vérifier avant d’induire',
      objectives: ['Réaliser une vérification complète', 'Connaître les critères chiffrés', 'Refuser d’induire quand une anomalie vitale persiste'],
      jalons: [3, 9],
      pretest: ['q-alarm-test', 'q-leak-test', 'q-iso5360'],
      levels: {
        essentiel: [
          { text: 'Analyseur d’O₂ : 21 ± 2 % à l’air, plus de 90 % en O₂ pur ; l’alarme de FiO₂ basse doit sonner au test.', claimIds: ['m1-alarm-mix'] },
          { text: 'Fuite du système d’alimentation en gaz frais : au plus 50 mL/min à 30 cmH₂O.', claimIds: ['m1-leak-test'] },
          { text: 'La check-list ASA 2008 comporte 15 points quotidiens, dont une partie à refaire avant chaque patient.', claimIds: ['m1-asa-2008'] },
        ],
        clinique: [
          { text: 'Test d’alarme : seuil à 40 %, O₂ 2 L/min et N₂O 4 L/min, soit environ 33 % d’O₂.', claimIds: ['m1-alarm-mix'] },
          { text: 'Couleurs ISO 5360 : sévoflurane jaune, isoflurane violet, desflurane bleu, halothane rouge, enflurane orange. Comparez le flacon à l’évaporateur.', claimIds: ['m3-iso5360-colours'] },
        ],
        preuves: [
          { text: 'Les pressions de vapeur saturante diffèrent (à 20 °C : sévoflurane 157, isoflurane 238, desflurane 669 mmHg) : un évaporateur rempli avec le mauvais agent ne délivre pas la concentration réglée.', claimIds: ['m3-svp'], derived: true },
          { text: 'Limites des sources : SFAR 1994 et article de présentation de la check-list ASA 2008 ; la fiche de votre établissement et les recommandations en vigueur priment.', claimIds: ['m1-asa-2008', 'm1-leak-test'] },
        ],
      },
      worked: {
        title: 'Pourquoi 33 % au test d’alarme',
        steps: ['O₂ 2 L/min et N₂O 4 L/min : débit total 6 L/min.', 'Fraction d’O₂ : 2 ÷ 6 = 0,33.', '33 % est sous le seuil réglé à 40 % : l’alarme doit sonner.', 'Si elle reste muette, n’induisez pas : cherchez le seuil, le son, la cellule.'],
        claimIds: ['m1-alarm-mix'],
      },
      exercises: [],
      task: { module: 'M13', text: 'Réussissez une salle de la chambre des erreurs en mode examen.' },
      mastery: ['q-alarm-test', 'q-leak-test', 'q-o2-analyser', 'q-reserve-threshold', 'q-iso5360', 'q-iso5360-iso', 'q-asa-psig'],
      reflect: ['Quel point sautez-vous quand le programme est en retard ?', 'Qui prévenez-vous si une anomalie vitale persiste ?'],
    },
  ],
};

export const COURSES: Course[] = [MACHINE_COURSE];
