/**
 * Chambre des erreurs: a pre-use machine checkout with hidden faults.
 *
 * Pure TypeScript (tested by `npm run sanity`, scripts/sanity/room.ts).
 *  - 18 possible faults in 6 stations. A scenario number always gives the same room, so a teacher
 *    can share it.
 *  - Ventilation readings come from the M1 circuit kernel. The other findings are written
 *    observations; their numbers are drawn on the right side of the cited criterion.
 *  - Criteria cite the claim registry (SFAR checkout values, ASA 2008 checkout, ISO 5360).
 *    The checklist wording is the application's own and has not been reviewed by clinicians.
 *  - Pass rule (Simulator rule, not a validated pass mark): no vital fault missed, and at least
 *    80 % of the decisions right.
 */
import { CircuitLungKernel, PHYSICS_DT, type FaultFlags, type MachineAndPatientParams } from '../physics/circuitLungKernel';

export type StationId = 'patient' | 'energie' | 'oxygene' | 'agents' | 'circuit' | 'ventilation';

export const STATIONS: { id: StationId; title: string }[] = [
  { id: 'patient', title: 'Secours du patient' },
  { id: 'energie', title: 'Électricité et gaz' },
  { id: 'oxygene', title: 'Oxygène et alarmes' },
  { id: 'agents', title: 'Évaporateurs et absorbeur' },
  { id: 'circuit', title: 'Circuit et évacuation' },
  { id: 'ventilation', title: 'Ventilation et traçabilité' },
];

export interface Observation {
  text: string;
  /** Measured value for checks with a numeric criterion (used by the tests). */
  value?: number;
}

export interface Check {
  id: string;
  /** A station of the room the check belongs to (StationId here, BoxStationId in boxRea.ts). */
  station: string;
  title: string;
  /** What the learner does. */
  action: string;
  /** What makes it acceptable. Shown first in guided mode, after the decision otherwise. */
  criterion: string;
  claimIds: string[];
  vital: boolean;
  /** Why missing it matters. */
  consequence: string;
  normal: (r: Rng) => Observation;
  faulty: (r: Rng) => Observation;
}

export type Rng = () => number;

/** Deterministic generator (mulberry32): the same scenario number gives the same room everywhere. */
export function rngFor(seed: number): Rng {
  let a = (seed >>> 0) + 0x6d2b79f5;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const one = <T>(r: Rng, xs: T[]) => xs[Math.floor(r() * xs.length)];
const fr1 = (v: number) => v.toFixed(1).replace('.', ',');

// ── Readings from the circuit kernel ───────────────────────────────────────
const TEST_LUNG: MachineAndPatientParams = {
  driveType: 'ascending_bellows', ventMode: 'VCV', o2Source: 'pipeline', fgfO2Lpm: 2, fgfAirLpm: 2, fgfN2OLpm: 0,
  vaporizerDialPct: 0, vtMl: 500, rrBpm: 12, ieExpiratoryPart: 2, peepSetCmH2O: 0, pcvPinspCmH2O: 15, aplCmH2O: 10,
  resistanceCmH2OPerLps: 5, complianceMlPerCmH2O: 50, bronchospasmHeterogeneity: 0, metabolicVO2MlMin: 0, metabolicVCO2MlMin: 0,
  faults: {
    stuckInspiratoryValve: false, stuckExpiratoryValve: false, exhaustedSodaLime: false, circuitDisconnect: false,
    bellowsLeak: false, samplingLineLeak: false, curareCleft: false, scavengingObstruction: false, wallO2Failure: false, o2FlushActive: false,
  },
};

export interface TestLungReading {
  vtMl: number;
  peakCmH2O: number;
  endExpCmH2O: number;
  alarms: string[];
}

const cache = new Map<string, TestLungReading>();

/** Ventilate a test lung for 60 s of simulated time with the given fault and read the machine. */
export function testLung(fault?: keyof FaultFlags): TestLungReading {
  const key = fault ?? 'none';
  const hit = cache.get(key);
  if (hit) return hit;
  const k = new CircuitLungKernel();
  const p = { ...TEST_LUNG, faults: { ...TEST_LUNG.faults, ...(fault ? { [fault]: true } : {}) } };
  let peak = 0;
  let endExp = 0;
  let wasInsp = false;
  let prev = 0;
  let s = k.step(p, PHYSICS_DT);
  const n = Math.round(60 / PHYSICS_DT);
  for (let i = 1; i < n; i++) {
    s = k.step(p, PHYSICS_DT);
    const late = i > n - Math.round(15 / PHYSICS_DT);
    if (late) {
      peak = Math.max(peak, s.pawCmH2O);
      if (s.isInspiration && !wasInsp) endExp = prev;
    }
    wasInsp = s.isInspiration;
    prev = s.pawCmH2O;
  }
  const out = { vtMl: s.deliveredVtMl, peakCmH2O: peak, endExpCmH2O: endExp, alarms: s.alarms };
  cache.set(key, out);
  return out;
}

const lungText = (r: TestLungReading) =>
  `Sur le poumon test (500 mL réglés) : volume délivré ${r.vtMl} mL, pression de crête ${fr1(r.peakCmH2O)} cmH₂O, ${r.alarms.length ? 'alarme de pression basse ou d’apnée' : 'aucune alarme'}.`;

export const CHECKS: Check[] = [
  // ── Secours du patient
  {
    id: 'bavu', station: 'patient', vital: true, claimIds: ['m1-asa-2008'],
    title: 'Insufflateur manuel de secours',
    action: 'Chercher l’insufflateur manuel (BAVU) et sa source d’O₂, presser le ballon sur la paume.',
    criterion: 'Présent, complet, étanche, avec une source d’O₂ indépendante.',
    consequence: 'En cas de panne de la machine, il est impossible de ventiler le patient.',
    normal: (r) => ({ text: one(r, ['Ballon, valve et masques présents ; le ballon résiste quand on obstrue la sortie. Bouteille d’O₂ à côté.', 'BAVU complet accroché à l’appareil, valve en place, il se remplit après compression.']) }),
    faulty: (r) => ({ text: one(r, ['Le ballon est là mais la valve patient manque dans le sachet.', 'Aucun insufflateur dans la salle : il a été emprunté par le bloc voisin.', 'Le ballon s’écrase sans résistance quand on obstrue la sortie.']) }),
  },
  {
    id: 'aspiration', station: 'patient', vital: true, claimIds: ['m1-asa-2008'],
    title: 'Aspiration',
    action: 'Ouvrir l’aspiration et pincer le tuyau.',
    criterion: 'Le vide s’établit franchement et le bocal est étanche.',
    consequence: 'Une régurgitation à l’induction ne peut pas être aspirée.',
    normal: (r) => ({ text: one(r, ['Tuyau pincé : le vide monte aussitôt, le bocal est fermé et propre.', 'Bonne dépression à la sonde, aucune fuite audible.']) }),
    faulty: (r) => ({ text: one(r, ['Le manomètre bouge à peine ; un sifflement vient du couvercle du bocal.', 'Aucune dépression : la prise de vide murale n’est pas enclenchée.', 'Le bocal est fêlé et le vide ne monte pas.']) }),
  },
  // ── Électricité et gaz
  {
    id: 'secteur', station: 'energie', vital: false, claimIds: ['m1-asa-2008'],
    title: 'Secteur et batterie',
    action: 'Vérifier le voyant secteur, puis débrancher brièvement pour tester la batterie.',
    criterion: 'Appareil sur secteur, batterie qui prend le relais.',
    consequence: 'Une coupure de courant arrête le ventilateur et les moniteurs.',
    normal: () => ({ text: 'Voyant secteur allumé ; débranché, l’appareil passe sur batterie et le signale.' }),
    faulty: (r) => ({ text: one(r, ['Le voyant secteur est éteint : l’appareil tourne sur batterie depuis hier.', 'Débranché, l’appareil s’éteint immédiatement.']) }),
  },
  {
    id: 'reseau-o2', station: 'energie', vital: false, claimIds: ['m1-asa-2008'],
    title: 'Pression du réseau d’O₂',
    action: 'Lire le manomètre d’O₂ mural.',
    criterion: 'Au moins 50 psig, soit environ 3,45 bar (ASA 2008).',
    consequence: 'Le débit d’O₂ et le ventilateur pneumatique deviennent insuffisants.',
    normal: (r) => { const v = int(r, 38, 48) / 10; return { value: v, text: `Manomètre du réseau d’O₂ : ${fr1(v)} bar.` }; },
    faulty: (r) => { const v = int(r, 8, 25) / 10; return { value: v, text: `Manomètre du réseau d’O₂ : ${fr1(v)} bar.` }; },
  },
  {
    id: 'reserve-o2', station: 'energie', vital: true, claimIds: ['m1-sfar-reserve'],
    title: 'Bouteille d’O₂ de secours',
    action: 'Ouvrir la bouteille, lire la pression, calculer le volume restant, refermer.',
    criterion: 'Volume = capacité gravée × pression. Remplacer à 150 L ou moins (SFAR).',
    consequence: 'Si le réseau tombe, la réserve s’épuise en quelques minutes.',
    normal: (r) => { const bar = int(r, 80, 190); return { value: 5 * bar, text: `Bouteille gravée 5 L ; le manomètre indique ${bar} bar.` }; },
    faulty: (r) => { const bar = int(r, 8, 30); return { value: 5 * bar, text: `Bouteille gravée 5 L ; le manomètre indique ${bar} bar.` }; },
  },
  // ── Oxygène et alarmes
  {
    id: 'analyseur', station: 'oxygene', vital: false, claimIds: ['m1-alarm-mix'],
    title: 'Analyseur d’O₂',
    action: 'Lire l’analyseur à l’air ambiant puis en O₂ pur.',
    criterion: '21 ± 2 % dans l’air et plus de 90 % en O₂ pur (SFAR).',
    consequence: 'Un mélange hypoxique peut passer inaperçu.',
    normal: (r) => { const air = int(r, 20, 22); return { value: air, text: `Air ambiant : ${air} %. O₂ pur : ${int(r, 95, 100)} %.` }; },
    faulty: (r) => { const air = int(r, 26, 35); return { value: air, text: `Air ambiant : ${air} %. O₂ pur : ${int(r, 95, 100)} %.` }; },
  },
  {
    id: 'alarme-fio2', station: 'oxygene', vital: true, claimIds: ['m1-alarm-mix'],
    title: 'Alarme de FiO₂ basse',
    action: 'Régler l’alarme à 40 %, donner O₂ 2 L/min et N₂O 4 L/min.',
    criterion: 'Avec environ 33 % d’O₂, l’alarme doit sonner (SFAR).',
    consequence: 'Un mélange hypoxique ne déclenche aucun signal.',
    normal: (r) => ({ value: 1, text: `L’affichage descend à ${int(r, 32, 35)} % et l’alarme sonne.` }),
    faulty: (r) => ({ value: 0, text: one(r, [`L’affichage descend à ${int(r, 32, 35)} % et rien ne sonne : le seuil est réglé sur 18 %.`, `L’affichage descend à ${int(r, 32, 35)} % ; l’alarme sonore est coupée.`]) }),
  },
  {
    id: 'bypass', station: 'oxygene', vital: false, claimIds: ['m1-flush-flow'],
    title: 'Bypass d’O₂',
    action: 'Actionner le bypass et mesurer le débit.',
    criterion: 'Au moins 30 L/min d’O₂ pur (SFAR), et la commande revient seule.',
    consequence: 'Impossible de remplir rapidement le ballon en cas de fuite ou de désaturation.',
    normal: (r) => { const v = int(r, 35, 70); return { value: v, text: `Débit mesuré au bypass : ${v} L/min ; le bouton revient seul.` }; },
    faulty: (r) => { const v = int(r, 5, 22); return { value: v, text: `Débit mesuré au bypass : ${v} L/min.` }; },
  },
  // ── Évaporateurs et absorbeur
  {
    id: 'agent', station: 'agents', vital: true, claimIds: ['m3-iso5360-colours'],
    title: 'Agent de l’évaporateur',
    action: 'Comparer le détrompeur et la couleur du flacon utilisé à ceux de l’évaporateur.',
    criterion: 'Même agent et même couleur : sévoflurane jaune, isoflurane violet (ISO 5360).',
    consequence: 'La concentration délivrée n’est plus celle réglée : surdosage ou réveil possibles.',
    normal: (r) => ({ text: one(r, ['Évaporateur de sévoflurane (jaune) ; le flacon de remplissage posé à côté est à bague jaune.', 'Évaporateur d’isoflurane (violet) ; flacon à bague violette.']) }),
    faulty: () => ({ text: 'Évaporateur de sévoflurane (jaune) ; un flacon vide à bague violette est posé à côté, utilisé pour le dernier remplissage.' }),
  },
  {
    id: 'bouchon', station: 'agents', vital: false, claimIds: ['m1-asa-2008'],
    title: 'Remplissage et fermeture',
    action: 'Contrôler le niveau, le bouchon de remplissage et la fixation.',
    criterion: 'Niveau suffisant, orifice fermé, évaporateur vertical et verrouillé.',
    consequence: 'Fuite de gaz frais et d’halogéné dans la salle, concentration insuffisante.',
    normal: (r) => ({ text: one(r, ['Niveau aux deux tiers, bouchon vissé, évaporateur verrouillé.', 'Niveau correct, orifice fermé, aucune odeur.']) }),
    faulty: (r) => ({ text: one(r, ['Odeur d’halogéné ; le bouchon de remplissage est resté desserré.', 'L’évaporateur penche : le verrou de fixation n’est pas engagé.', 'Le voyant de niveau est vide.']) }),
  },
  {
    id: 'chaux', station: 'agents', vital: false, claimIds: ['m1-asa-2008'],
    title: 'Absorbeur de CO₂',
    action: 'Regarder la couleur des granulés et la fermeture du canister.',
    criterion: 'Granulés non virés, canister bien fermé.',
    consequence: 'Réinhalation de CO₂ dès le début de l’intervention.',
    normal: () => ({ text: 'Granulés blancs sur toute la hauteur ; canister fermé.' }),
    faulty: (r) => ({ text: one(r, ['Les deux tiers des granulés sont violets.', 'Granulés entièrement virés, durs et poussiéreux.']) }),
  },
  // ── Circuit et évacuation
  {
    id: 'fuite', station: 'circuit', vital: false, claimIds: ['m1-leak-test'],
    title: 'Fuite du gaz frais',
    action: 'Test de fuite du système d’alimentation en gaz frais à 30 cmH₂O.',
    criterion: 'Au plus 50 mL/min à 30 cmH₂O (SFAR).',
    consequence: 'Une partie du gaz frais et de l’halogéné n’arrive jamais au patient.',
    normal: (r) => { const v = int(r, 5, 40); return { value: v, text: `Fuite mesurée à 30 cmH₂O : ${v} mL/min.` }; },
    faulty: (r) => { const v = int(r, 120, 600); return { value: v, text: `Fuite mesurée à 30 cmH₂O : ${v} mL/min.` }; },
  },
  {
    id: 'valve-insp', station: 'circuit', vital: true, claimIds: ['m1-asa-2008'],
    title: 'Valve inspiratoire',
    action: 'Test des deux ballons : observer le dôme inspiratoire.',
    criterion: 'La valve se soulève à l’inspiration et se ferme à l’expiration.',
    consequence: 'Le patient réinhale son CO₂.',
    normal: () => ({ text: 'Le disque inspiratoire se soulève puis retombe à chaque cycle.' }),
    faulty: (r) => ({ text: one(r, ['Le disque inspiratoire reste collé en position haute à l’expiration.', 'Le disque inspiratoire manque sous le dôme.']) }),
  },
  {
    id: 'valve-exp', station: 'circuit', vital: true, claimIds: ['m1-asa-2008'],
    title: 'Valve expiratoire',
    action: 'Test des deux ballons : observer le dôme expiratoire.',
    criterion: 'La valve se soulève à l’expiration et se ferme à l’inspiration.',
    consequence: 'Réinhalation, ou blocage de l’expiration et surpression.',
    normal: () => ({ text: 'Le disque expiratoire se soulève à l’expiration et se referme aussitôt.' }),
    faulty: (r) => ({ text: one(r, ['Le disque expiratoire, humide, reste collé ouvert.', 'Le disque expiratoire est posé de travers et ne ferme pas.']) }),
  },
  {
    id: 'evacuation', station: 'circuit', vital: true, claimIds: ['m1-asa-2008', 'm1-eom'],
    title: 'Évacuation des gaz (SEGA)',
    action: 'Ventiler le poumon test, PEP réglée à 0, et lire la pression en fin d’expiration.',
    criterion: 'La pression revient à la PEP réglée ; évacuation libre.',
    consequence: 'La pression monte dans le circuit : auto-PEP et barotraumatisme.',
    normal: () => { const r = testLung(); return { value: r.endExpCmH2O, text: `Pression en fin d’expiration : ${fr1(r.endExpCmH2O)} cmH₂O pour une PEP réglée à 0.` }; },
    faulty: () => { const r = testLung('scavengingObstruction'); return { value: r.endExpCmH2O, text: `Pression en fin d’expiration : ${fr1(r.endExpCmH2O)} cmH₂O pour une PEP réglée à 0.` }; },
  },
  // ── Ventilation et traçabilité
  {
    id: 'poumon-test', station: 'ventilation', vital: true, claimIds: ['m1-asa-2008', 'm1-ascending-disconnect'],
    title: 'Essai sur poumon test',
    action: 'Mettre le ventilateur en route sur le poumon test et lire le volume, la pression et les alarmes.',
    criterion: 'Le volume réglé est délivré, la courbe de pression monte, le soufflet remonte.',
    consequence: 'Patient non ventilé dès l’intubation.',
    normal: () => { const r = testLung(); return { value: r.vtMl, text: lungText(r) }; },
    faulty: () => { const r = testLung('circuitDisconnect'); return { value: r.vtMl, text: `${lungText(r)} Le soufflet s’affaisse.` }; },
  },
  {
    id: 'reglages', station: 'ventilation', vital: true, claimIds: ['m1-asa-2008', 'm1-dead-space'],
    title: 'Réglages pour ce patient',
    action: 'Comparer les réglages affichés au patient programmé : adulte de 70 kg.',
    criterion: 'Mode, volume, fréquence, PEP et limites confirmés pour ce patient.',
    consequence: 'Volume inadapté dès les premières minutes.',
    normal: (r) => { const v = int(r, 42, 52) * 10; return { value: v, text: `Volume contrôlé, Vt ${v} mL, fréquence ${int(r, 11, 14)}/min, PEP 5 cmH₂O.` }; },
    faulty: (r) => { const v = int(r, 12, 18) * 10; return { value: v, text: `Volume contrôlé, Vt ${v} mL, fréquence ${int(r, 22, 28)}/min, PEP 0 : réglages du dernier patient, un enfant.` }; },
  },
  {
    id: 'tracabilite', station: 'ventilation', vital: false, claimIds: ['m1-asa-2008'],
    title: 'Fiche de vérification',
    action: 'Contrôler que la vérification est consignée et signée.',
    criterion: 'Vérification datée du jour et signée.',
    consequence: 'Personne ne sait si la machine a été vérifiée.',
    normal: () => ({ text: 'Fiche du jour remplie et signée.' }),
    faulty: (r) => ({ text: one(r, ['La dernière fiche signée date d’il y a trois jours.', 'La fiche du jour est vierge.']) }),
  },
];

export interface Scenario {
  seed: number;
  /** Check ids that hide a fault. */
  faults: string[];
  observations: Record<string, Observation>;
}

/** Scenario `seed`: 3 to 5 faults, at least two of them vital. `checks` defaults to this machine room. */
export function buildScenario(seed: number, checks: Check[] = CHECKS): Scenario {
  const r = rngFor(seed);
  const shuffle = <T>(xs: T[]) => {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const n = int(r, 3, 5);
  const vital = shuffle(checks.filter((c) => c.vital)).slice(0, 2);
  const others = shuffle(checks.filter((c) => !vital.includes(c))).slice(0, n - vital.length);
  const faults = [...vital, ...others].map((c) => c.id);
  const observations: Record<string, Observation> = {};
  for (const c of checks) observations[c.id] = faults.includes(c.id) ? c.faulty(r) : c.normal(r);
  return { seed, faults, observations };
}

/** Learner decisions: true = « conforme », false = « non conforme ». */
export type Decisions = Record<string, boolean>;

export interface Result {
  correct: number;
  total: number;
  found: string[];
  missed: string[];
  missedVital: string[];
  falseAlarms: string[];
  unanswered: string[];
  passed: boolean;
}

export const PASS_SHARE = 0.8;

export function grade(s: Scenario, d: Decisions, checks: Check[] = CHECKS): Result {
  const found: string[] = [], missed: string[] = [], falseAlarms: string[] = [], unanswered: string[] = [];
  let correct = 0;
  for (const c of checks) {
    const faulty = s.faults.includes(c.id);
    const said = d[c.id];
    if (said === undefined) {
      unanswered.push(c.id);
      if (faulty) missed.push(c.id);
      continue;
    }
    if (said === !faulty) correct++;
    if (faulty) (said ? missed : found).push(c.id);
    else if (!said) falseAlarms.push(c.id);
  }
  const missedVital = missed.filter((id) => checks.find((c) => c.id === id)!.vital);
  const passed = unanswered.length === 0 && missedVital.length === 0 && correct / checks.length >= PASS_SHARE;
  return { correct, total: checks.length, found, missed, missedVital, falseAlarms, unanswered, passed };
}
