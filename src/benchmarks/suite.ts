/**
 * Public benchmark suite: what our models reproduce, and what they do not, compared with references
 * that were opened (papers read on PubMed / PMC, and an open-source validation folder).
 *
 * Rules
 *  - A miss is published like a pass. Never tune a tolerance or a setting to turn a miss into a pass.
 *  - Reference numbers come from the cited source; settings that the source does not give are listed
 *    in `assumptions`.
 *  - Agreement with another model is not validation on patients: `kind` says which it is.
 *  - Pure TypeScript. `npm run benchmark` writes results.json (shown in the app) and docs/benchmarks.
 */
import { CircuitLungKernel, PHYSICS_DT, type MachineAndPatientParams } from '../physics/circuitLungKernel';
import { VolatileKineticsKernel, type VolatileParams } from '../physics/volatileKineticsKernel';
import { computePropofolPk, SYNTHETIC_AVATARS, ThreeCompartmentEngine } from '../physics/aivocEegKernel';
import { VOLATILE_AGENTS, type VolatileAgentId } from '../standards/clinicalStandards';
import { evaluateDlt, type DltInputs } from '../modules/m8-bronchoscopy-dlt/dltModel';
import type { AirwayMap, Lobe } from '../modules/m8-bronchoscopy-dlt/airwayGeometry';
import airwayMap from '../../public/models/anatomy/airway-map.json';
import { freshNmj, giveRocuroniumDose, giveSugammadexDose, readNmj, stepNmj, NMJ_STEP_SEC, type NmjSim } from '../modules/m5-nmj-tof/nmjDynamics';

export type ReferenceKind = 'humain' | 'autre modèle' | 'analytique';

export interface Point {
  label: string;
  expected: number;
  /** null when the simulator never reaches the event. */
  got: number | null;
  unit: string;
  /** Accepted range for `got`. */
  low: number;
  high: number;
  pass: boolean;
}

export interface Benchmark {
  id: string;
  module: string;
  title: string;
  kind: ReferenceKind;
  source: { label: string; url: string };
  settings: string;
  tolerance: string;
  assumptions: string[];
  points: Point[];
}

const round = (v: number) => Number(v.toPrecision(3));

function point(label: string, expected: number, got: number | null, unit: string, low: number, high: number): Point {
  const g = got === null || !Number.isFinite(got) ? null : round(got);
  return { label, expected, got: g, unit, low: round(low), high: round(high), pass: g !== null && g >= low - 1e-9 && g <= high + 1e-9 };
}
const rel = (label: string, expected: number, got: number | null, unit: string, frac: number) =>
  point(label, expected, got, unit, expected * (1 - frac), expected * (1 + frac));

// ── M3 volatiles ───────────────────────────────────────────────────────────
const vBase: VolatileParams = {
  agent: 'sevoflurane', misfillVaporizerAs: null, weightKg: 70, fgfLpm: 10, vaporizerDialPct: 0, n2oPct: 0,
  cardiacOutputScale: 1, ventilationScale: 1, rightToLeftShuntFrac: 0, o2ConcentratorMode: false, gwpStandard: 'IPCC_AR6',
};
/** Ventilation 4 L/min and cardiac output 5 L/min at 70 kg (the kernel's baseline is 4.2 and 3.9). */
const GASMAN_PHYSIOLOGY = { ventilationScale: 4 / 4.2, cardiacOutputScale: 5 / 3.9 };
const DT_MIN = 1 / 60;
/** A non-rebreathing (« open ») circuit: fresh gas flow far above ventilation, so FI equals what is delivered. */
const OPEN_CIRCUIT_FGF = 200;

function vrg(c: { heart: number; brain: number; kidney: number; liver: number }): number {
  // Volume-weighted vessel-rich group (kernel volumes at 70 kg).
  return (0.35 * c.heart + 1.45 * c.brain + 0.31 * c.kidney + 1.8 * c.liver) / (0.35 + 1.45 + 0.31 + 1.8);
}

function yasuda(): Benchmark[] {
  const run = (agent: VolatileAgentId, fi: number) => {
    const k = new VolatileKineticsKernel();
    const p: VolatileParams = { ...vBase, agent, n2oPct: 65, vaporizerDialPct: fi, fgfLpm: OPEN_CIRCUIT_FGF };
    let s = k.step(p, DT_MIN);
    for (let i = 1; i < 30 * 60; i++) s = k.step(p, DT_MIN);
    const faFi = s.faPct / s.fiPct;
    const fa0 = s.faPct;
    const off = { ...p, vaporizerDialPct: 0 };
    for (let i = 0; i < 5 * 60; i++) s = k.step(off, DT_MIN);
    return { faFi, elim: s.faPct / fa0 };
  };
  const sevo = run('sevoflurane', 1.0);
  const iso1 = run('isoflurane', 0.6);
  const des = run('desflurane', 2.0);
  const iso2 = run('isoflurane', 0.4);
  const halo = run('halothane', 0.2);
  const two = (label: string, mean: number, sd: number, got: number) => point(label, mean, got, '', mean - 2 * sd, mean + 2 * sd);
  const common = {
    module: 'M3',
    kind: 'humain' as const,
    tolerance: 'moyenne ± 2 écarts-types publiés',
    assumptions: ['concentration inspirée constante sans réinhalation, reproduite par un débit de gaz frais très élevé (200 L/min)', 'N₂O 65 % maintenu pendant l’élimination', 'ventilation et débit cardiaque par défaut du simulateur (les valeurs individuelles ne figurent pas au résumé)'],
  };
  return [
    {
      ...common,
      id: 'm3-yasuda-sevo',
      title: 'Montée et élimination alvéolaires, sévoflurane et isoflurane (7 volontaires)',
      source: { label: 'Yasuda et al., Anesth Analg 1991;72:316-24 (résumé)', url: 'https://doi.org/10.1213/00000539-199103000-00007' },
      settings: 'FI 1,0 % sévoflurane et 0,6 % isoflurane pendant 30 min, puis arrêt',
      points: [
        two('FA/FI sévoflurane à 30 min', 0.85, 0.018, sevo.faFi),
        two('FA/FI isoflurane à 30 min', 0.733, 0.027, iso1.faFi),
        two('FA/FA0 sévoflurane, 5 min après l’arrêt', 0.157, 0.02, sevo.elim),
        two('FA/FA0 isoflurane, 5 min après l’arrêt', 0.223, 0.024, iso1.elim),
      ],
    },
    {
      ...common,
      id: 'm3-yasuda-des',
      title: 'Montée et élimination alvéolaires, desflurane, isoflurane et halothane (8 volontaires)',
      source: { label: 'Yasuda et al., Anesthesiology 1991;74:489-98 (résumé)', url: 'https://doi.org/10.1097/00000542-199103000-00017' },
      settings: 'FI 2,0 % desflurane, 0,4 % isoflurane, 0,2 % halothane pendant 30 min, puis arrêt',
      assumptions: [...common.assumptions, 'le métabolisme hépatique de l’halothane n’est pas modélisé'],
      points: [
        two('FA/FI desflurane à 30 min', 0.9, 0.01, des.faFi),
        two('FA/FI isoflurane à 30 min', 0.73, 0.03, iso2.faFi),
        two('FA/FI halothane à 30 min', 0.58, 0.04, halo.faFi),
        two('FA/FA0 desflurane à 5 min', 0.14, 0.02, des.elim),
        two('FA/FA0 isoflurane à 5 min', 0.22, 0.02, iso2.elim),
        two('FA/FA0 halothane à 5 min', 0.25, 0.02, halo.elim),
      ],
    },
  ];
}

/** Gas Man C++ engine outputs (semi-closed circuit), from the stanpumpR validation folder. [minute, alveolar %, vessel-rich %] */
const GASMAN_S1: [number, number, number][] = [[5, 1.17907, 0.782796], [10, 1.41759, 1.26181], [30, 1.58868, 1.58071]];
const GASMAN_S3: [number, number, number][] = [[60, 2.38612, 2.37724], [150, 1.21556, 1.21392], [155, 0.384931, 0.651393], [160, 0.237224, 0.336739], [180, 0.139597, 0.143587]];

function gasMan(): Benchmark {
  const run = (segments: { until: number; dial: number; fgf: number }[], at: number[]) => {
    const k = new VolatileKineticsKernel();
    const out = new Map<number, { fa: number; vrg: number }>();
    let step = 0;
    for (const seg of segments) {
      while (step < seg.until * 60) {
        const s = k.step({ ...vBase, ...GASMAN_PHYSIOLOGY, vaporizerDialPct: seg.dial, fgfLpm: seg.fgf }, DT_MIN);
        step++;
        if (step % 60 === 0 && at.includes(step / 60)) out.set(step / 60, { fa: s.faPct, vrg: vrg(s.compartments) });
      }
    }
    return out;
  };
  const s1 = run([{ until: 30, dial: 2, fgf: 8 }], GASMAN_S1.map((r) => r[0]));
  const s3 = run(
    [{ until: 30, dial: 2, fgf: 6 }, { until: 60, dial: 3, fgf: 6 }, { until: 150, dial: 1.5, fgf: 2 }, { until: 180, dial: 0, fgf: 10 }],
    GASMAN_S3.map((r) => r[0]),
  );
  const rows = (name: string, ref: [number, number, number][], got: Map<number, { fa: number; vrg: number }>) =>
    ref.flatMap(([min, fa, v]) => [
      rel(`${name}, ${min} min, alvéolaire`, fa, got.get(min)?.fa ?? null, '%', 0.1),
      rel(`${name}, ${min} min, organes très perfusés`, v, got.get(min)?.vrg ?? null, '%', 0.1),
    ]);
  return {
    id: 'm3-gasman-engine',
    module: 'M3',
    title: 'Sévoflurane comparé au moteur Gas Man (circuit semi-fermé)',
    kind: 'autre modèle',
    source: { label: 'stanpumpR, inst/validation (licence MIT), commit 59d5b45 — sorties du moteur Gas Man', url: 'https://github.com/StevenLShafer/stanpumpR/tree/59d5b45ea7037723e6e46fbc2de10f182ddddac0/inst/validation' },
    settings: '70 kg, VA 4 L/min, DC 5 L/min. Scénario 1 : 2 %, 8 L/min. Scénario 3 : 2 % puis 3 %, 1,5 % à 2 L/min, arrêt à 150 min à 10 L/min',
    tolerance: '± 10 % de la valeur de référence',
    assumptions: ['le circuit du simulateur fait 1,5 L et celui de Gas Man 8 L : des écarts précoces sont attendus', 'volumes et répartition des débits du simulateur, différents de Gas Man'],
    points: [...rows('S1', GASMAN_S1, s1), ...rows('S3', GASMAN_S3, s3)],
  };
}

/** Weber 2021, Tables 2–4, 70 kg, 1 h at 1 MAC alveolar: seconds to 67 % and 90 % fall in the vessel-rich group. */
const WEBER: { agent: VolatileAgentId; mac: number; overpressure: number; t67: number; t90: number }[] = [
  { agent: 'sevoflurane', mac: 2.1, overpressure: 3.8, t67: 342, t90: 762 },
  { agent: 'desflurane', mac: 6.0, overpressure: 9.2, t67: 252, t90: 528 },
  { agent: 'isoflurane', mac: 1.1, overpressure: 2.9, t67: 420, t90: 1158 },
];

function weber(): Benchmark {
  const points: Point[] = [];
  for (const r of WEBER) {
    const k = new VolatileKineticsKernel();
    const p: VolatileParams = { ...vBase, ...GASMAN_PHYSIOLOGY, agent: r.agent, fgfLpm: 8 };
    let s = k.step(p, DT_MIN);
    let reached = false;
    for (let i = 1; i < 3600; i++) {
      reached ||= s.faPct >= r.mac;
      const dial = reached ? Math.min(r.overpressure, Math.max(0, r.mac + 10 * (r.mac - s.faPct))) : r.overpressure;
      s = k.step({ ...p, vaporizerDialPct: dial }, DT_MIN);
    }
    const start = vrg(s.compartments);
    let t67: number | null = null;
    let t90: number | null = null;
    for (let t = 1; t <= 6 * 3600 && t90 === null; t++) {
      s = k.step({ ...p, fgfLpm: OPEN_CIRCUIT_FGF, vaporizerDialPct: 0 }, DT_MIN);
      const v = vrg(s.compartments);
      if (t67 === null && v <= 0.33 * start) t67 = t;
      if (v <= 0.1 * start) t90 = t;
    }
    const name = VOLATILE_AGENTS[r.agent].name;
    points.push(rel(`${name} : baisse de 67 %`, r.t67 / 60, t67 === null ? null : t67 / 60, 'min', 0.1));
    points.push(rel(`${name} : baisse de 90 %`, r.t90 / 60, t90 === null ? null : t90 / 60, 'min', 0.1));
  }
  return {
    id: 'm3-weber-decrement',
    module: 'M3',
    title: 'Temps de décroissance après 1 h à 1 CAM (Gas Man 4.2)',
    kind: 'autre modèle',
    source: { label: 'Weber et al., J Clin Monit Comput 2021;35:343-54, tableaux 3 et 4 (texte intégral, CC BY 4.0)', url: 'https://doi.org/10.1007/s10877-020-00477-z' },
    settings: '70 kg, VA 4 L/min, DC 5 L/min ; 1 CAM alvéolaire pendant 1 h puis circuit ouvert (sans réinhalation), évaporateur fermé',
    tolerance: '± 10 % de la valeur de référence',
    assumptions: ['gaz frais 8 L/min pendant l’entretien (non précisé dans l’article)', 'durée de 1 h comptée à partir de l’ouverture de l’évaporateur', 'le maintien à 1 CAM est assuré par un réglage proportionnel de l’évaporateur', 'circuit ouvert reproduit par un débit de gaz frais de 200 L/min', 'Cause de l’écart, surtout pour l’isoflurane (vérifiée le 3 décembre 2026) : le compartiment « tissus peu perfusés » du simulateur (12 L, 9 % du débit cardiaque, coefficient 1,2 pour tous les agents), qui n’a pas de source et n’existe pas dans Gas Man (cerveau et organes 76 %, muscle 18 %, graisse 6 % du débit, Weber 2021 tableau 2). Sans lui, les baisses de 90 % passent à 12,8 min (sévoflurane), 9,0 min (desflurane) et 22 min (isoflurane). Mais l’élimination 5 min après l’arrêt devient alors trop rapide par rapport aux volontaires de Yasuda (sévoflurane et desflurane hors tolérance). Les données humaines passent avant un autre modèle : le compartiment est gardé tant que la question n’est pas tranchée par une source.'],
    points,
  };
}

// ── M4 propofol ────────────────────────────────────────────────────────────
function schnider(): Benchmark {
  const av = SYNTHETIC_AVATARS[0];
  const pk = computePropofolPk('schnider', av);
  const e = new ThreeCompartmentEngine();
  e.bolus(2 * av.weightKg);
  let best = 0;
  let at = 0;
  const dt = 1 / 600; // 0.1 s, in minutes
  for (let i = 1; i <= 6000; i++) {
    const { ce } = e.stepRate(pk, 0, dt);
    if (ce > best) {
      best = ce;
      at = i * dt;
    }
  }
  const ref = computePropofolPk('eleveld', av);
  return {
    id: 'm4-schnider-peak',
    module: 'M4',
    title: 'Propofol : délai du pic au site d’effet (Schnider) et paramètres d’Eleveld',
    kind: 'humain',
    source: { label: 'Schnider et al., Anesthesiology 1999;90:1502-16 (résumé) ; Eleveld et al., Br J Anaesth 2018;120:942-59', url: 'https://doi.org/10.1097/00000542-199906000-00003' },
    settings: 'Bolus de 2 mg/kg, homme de 35 ans, 70 kg, 170 cm',
    tolerance: 'pic : 1,7 ± 0,1 min (prédiction publiée) ; Eleveld : ± 1 %',
    assumptions: ['bolus instantané dans le compartiment central'],
    points: [
      point('Schnider : délai du pic après bolus', 1.7, at, 'min', 1.6, 1.8),
      rel('Eleveld, individu de référence : V1', 6.28, ref.v1, 'L', 0.01),
      rel('Eleveld, individu de référence : ke0', 0.146, ref.ke0, '/min', 0.01),
    ],
  };
}

// ── M5 neuromuscular ───────────────────────────────────────────────────────
function untilNmj(s: NmjSim, cond: (s: NmjSim) => boolean, maxSec = 6 * 3600): number | null {
  while (s.tSec < maxSec) {
    stepNmj(s, NMJ_STEP_SEC);
    if (cond(s)) return s.tSec;
  }
  return null;
}

/** Independent of the model's sources: clinical timings measured in other studies. */
function nmj(): Benchmark {
  const t1 = (s: NmjSim) => readNmj(s).thumb.t1;
  const spont = freshNmj('');
  giveRocuroniumDose(spont, 0.6);
  const blocked = untilNmj(spont, (s) => t1(s) <= 0.05, 600);
  const d25 = blocked === null ? null : untilNmj(spont, (s) => t1(s) >= 0.25);
  const d75 = d25 === null ? null : untilNmj(spont, (s) => t1(s) >= 0.75);
  const d90 = d75 === null ? null : untilNmj(spont, (s) => readNmj(s).thumb.ratio >= 0.9);
  const rev = freshNmj('');
  giveRocuroniumDose(rev, 0.6);
  const t2 = untilNmj(rev, (s) => s.tSec > 300 && readNmj(s).thumb.count >= 2);
  let reversal: number | null = null;
  if (t2 !== null) {
    giveSugammadexDose(rev, 2);
    const done = untilNmj(rev, (s) => readNmj(s).thumb.ratio >= 0.9);
    reversal = done === null ? null : (done - t2) / 60;
  }
  const min = (v: number | null) => (v === null ? null : v / 60);
  return {
    id: 'm5-rocuronium',
    module: 'M5',
    title: 'Rocuronium 0,6 mg/kg : durée, récupération et sugammadex 2 mg/kg',
    kind: 'humain',
    source: { label: 'Ishigaki et al., Anesth Analg 2016;122:706-11 ; Blobner et al., Eur J Anaesthesiol 2010;27:874-81 (résumés)', url: 'https://doi.org/10.1213/ANE.0000000000001094' },
    settings: 'Adulte de 75 kg, monitorage à l’adducteur du pouce ; sugammadex à la réapparition de la 2ᵉ réponse',
    tolerance: 'entre les 5ᵉ et 95ᵉ percentiles publiés ; sugammadex : 1,5 ± 0,5 min',
    assumptions: ['durées comptées à partir de l’injection ; récupération mesurée sur la première réponse du TOF', 'la réapparition de la 2ᵉ réponse suit une règle illustrative (T1 à 10 %)'],
    points: [
      point('Durée clinique (retour de T1 à 25 %)', 31, min(d25), 'min', 19, 48),
      point('Indice de récupération (T1 25 → 75 %)', 10, d25 !== null && d75 !== null ? (d75 - d25) / 60 : null, 'min', 7, 19),
      point('Récupération totale (TOF 0,9)', 50, min(d90), 'min', 35, 93),
      point('Sugammadex 2 mg/kg à la 2ᵉ réponse → TOF 0,9', 1.5, reversal, 'min', 1.0, 2.0),
    ],
  };
}

/** The same paper that gives the pharmacokinetics: checks that our equations reproduce its simulations. */
function kleijnReversal(): Benchmark {
  const scenario = (roc: number, sug: number, when: (s: NmjSim) => boolean) => {
    const s = freshNmj('');
    giveRocuroniumDose(s, roc);
    const at = untilNmj(s, when);
    if (at === null) return null;
    giveSugammadexDose(s, sug);
    const done = untilNmj(s, (x) => readNmj(x).thumb.ratio >= 0.9);
    return done === null ? null : (done - at) / 60;
  };
  const within = (label: string, expected: number, got: number | null) => rel(label, expected, got, 'min', 0.3);
  return {
    id: 'm5-kleijn-reversal',
    module: 'M5',
    title: 'Sugammadex : temps jusqu’au TOF 0,9 simulés par l’article source',
    kind: 'autre modèle',
    source: { label: 'Kleijn et al., Br J Clin Pharmacol 2011;72:415-33, tableau 6 (texte intégral, PMC3175511)', url: 'https://doi.org/10.1111/j.1365-2125.2011.04000.x' },
    settings: 'Adulte de 40 ans, 75 kg, clairance 100 mL/min, sans sévoflurane',
    tolerance: '± 30 % de la médiane publiée',
    assumptions: ['équations reconstituées à partir de la structure décrite (elles figurent en images dans l’article)', 'dose de rocuronium du scénario modéré non précisée : 0,6 mg/kg'],
    points: [
      within('16 mg/kg, 3 min après rocuronium 1,2 mg/kg', 0.8, scenario(1.2, 16, (s) => s.tSec >= 180)),
      within('4 mg/kg, 15 min après rocuronium 0,6 mg/kg', 1.5, scenario(0.6, 4, (s) => s.tSec >= 900)),
      within('2 mg/kg à la réapparition de la 2ᵉ réponse', 1.4, scenario(0.6, 2, (s) => s.tSec > 300 && readNmj(s).thumb.count >= 2)),
    ],
  };
}

// ── M8 one-lung ventilation ───────────────────────────────────────────────
function oneLung(): Benchmark {
  const total = Object.values(airwayMap.lobeHullVolume).reduce((a, b) => a + b, 0);
  const share = Object.fromEntries(Object.entries(airwayMap.lobeHullVolume).map(([k, v]) => [k, v / total])) as Record<Lobe, number>;
  // Left lung operated and uppermost (the right lung was ventilated in most patients), left DLT.
  const base: DltInputs = {
    anatomy: 'male', heightCm: 170, size: 37, depthCm: 29.5, side: 'left', lateral: true, migrationMm: 6.3, upSide: 'left',
    bronchialCuffMl: 1.5, clamp: 'none', vtMl: 530, rr: 12, peep: 5, fio2: 0.5, hpv: 0.5,
  };
  const two = evaluateDlt(base, airwayMap as unknown as AirwayMap, share).gas;
  const one = evaluateDlt({ ...base, clamp: 'bronchial', vtMl: 400, fio2: 1 }, airwayMap as unknown as AirwayMap, share).gas;
  const sd = (label: string, mean: number, dev: number, got: number) => point(label, mean, got, 'mmHg', mean - dev, mean + dev);
  return {
    id: 'm8-olv-oxygen',
    module: 'M8',
    title: 'Oxygénation en ventilation unipulmonaire (essai randomisé, bras propofol)',
    kind: 'humain',
    source: { label: 'Cho et al., BMC Anesthesiol 2017;17:9, tableau 2 et résultats (texte intégral)', url: 'https://doi.org/10.1186/s12871-017-0302-x' },
    settings: 'Décubitus latéral, PEP 5. Deux poumons : 8 mL/kg (≈ 530 mL), FiO2 0,5. Un poumon : 6 mL/kg (≈ 400 mL), FiO2 1,0',
    tolerance: 'moyenne ± 1 écart-type publié',
    assumptions: ['homme de 170 cm ; poumon gauche opéré, en haut', 'fréquence 12/min (ajustée dans l’essai pour la PaCO2)', 'vasoconstriction hypoxique à 50 % (curseur par défaut)', 'débit cardiaque et VO2 du patient simulé, non ceux de l’essai'],
    points: [
      sd('PaO2, deux poumons', 231, 60, two.pao2),
      sd('PaO2 à 30 min d’un seul poumon', 202, 82, one.pao2),
    ],
  };
}

// ── M1 lung mechanics ──────────────────────────────────────────────────────
function mechanics(): Benchmark {
  const base: MachineAndPatientParams = {
    driveType: 'piston_fgd', ventMode: 'VCV', o2Source: 'pipeline', fgfO2Lpm: 2, fgfAirLpm: 2, fgfN2OLpm: 0,
    vaporizerDialPct: 0, vtMl: 500, rrBpm: 12, ieExpiratoryPart: 2, peepSetCmH2O: 5, pcvPinspCmH2O: 15, aplCmH2O: 10,
    resistanceCmH2OPerLps: 5, complianceMlPerCmH2O: 60, bronchospasmHeterogeneity: 0, metabolicVO2MlMin: 250, metabolicVCO2MlMin: 200,
    faults: {
      stuckInspiratoryValve: false, stuckExpiratoryValve: false, exhaustedSodaLime: false, circuitDisconnect: false,
      bellowsLeak: false, samplingLineLeak: false, curareCleft: false, scavengingObstruction: false, wallO2Failure: false, o2FlushActive: false,
    },
  };
  const points: Point[] = [];
  for (const [r, c] of [[5, 60], [10, 40], [20, 30], [30, 80]] as const) {
    const p = { ...base, resistanceCmH2OPerLps: r, complianceMlPerCmH2O: c };
    const k = new CircuitLungKernel();
    for (let i = 0; i < 90 / PHYSICS_DT; i++) k.step(p, PHYSICS_DT);
    // Least-squares fit of Paw = a + V/C over the constant-flow inspiration of the next breaths.
    let n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0, sq = 0;
    for (let i = 0; i < 30 / PHYSICS_DT; i++) {
      const s = k.step(p, PHYSICS_DT);
      if (!s.isInspiration || s.flowLps < 0.05) continue;
      const v = s.lungVolumeMl;
      n++; sx += v; sy += s.pawCmH2O; sxx += v * v; sxy += v * s.pawCmH2O; sq += s.flowLps;
    }
    const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    // Volume is measured from the relaxed lung, so at zero volume only the resistive term R·flow remains.
    const intercept = (sy - slope * sx) / n;
    points.push(rel(`Compliance retrouvée (R ${r}, C ${c})`, c, n > 2 ? 1 / slope : null, 'mL/cmH₂O', 0.05));
    points.push(rel(`Résistance retrouvée (R ${r}, C ${c})`, r, n > 2 ? intercept / (sq / n) : null, 'cmH₂O/L/s', 0.1));
  }
  return {
    id: 'm1-mechanics',
    module: 'M1',
    title: 'Retrouver la résistance et la compliance à partir des courbes affichées',
    kind: 'analytique',
    source: { label: 'Équation du mouvement ; tolérances annoncées par le poumon d’essai ASL 5000', url: 'https://www.ingmarmed.com/product/asl-5000-breathing-simulator/' },
    settings: 'Volume contrôlé 500 mL, 12/min, PEP 5, ventilateur à piston, après 90 s',
    tolerance: 'compliance ± 5 %, résistance ± 10 %',
    assumptions: ['ajustement par moindres carrés sur l’inspiration à débit constant'],
    points,
  };
}

export function runBenchmarks(): Benchmark[] {
  return [...yasuda(), gasMan(), weber(), schnider(), nmj(), kleijnReversal(), oneLung(), mechanics()];
}
