/**
 * M5 neuromuscular block: rocuronium and sugammadex. Pure TypeScript, run on the shared SimClock.
 *
 * Sourced parts
 *  - Pharmacokinetics of rocuronium, sugammadex and their complex (two compartments each), 1:1 binding
 *    in the central compartments, and the train-of-four (TOF) ratio from an effect compartment with
 *    sugammadex-dependent elimination: Kleijn et al., Br J Clin Pharmacol 2011, Table 4 (claim
 *    m5-pkpd-kleijn). Checked by `npm run benchmark` against the paper's own simulated reversal times.
 *  - First-twitch (T1) response at the adductor pollicis: ke0, Ce50 and Hill coefficient of Vega et al.,
 *    Acta Anaesthesiol Scand 2016 (claim m5-t1-vega).
 *
 * Simulator model (not published as a whole, not validated)
 *  - The equations are the standard mass-balance form of the structure the paper describes.
 *  - The complex shares sugammadex pharmacokinetics; the binding flux uses the sugammadex central volume.
 *  - Vega's T1 response is driven by Kleijn's plasma concentration; its Ce50 is read as rocuronium
 *    bromide. The sugammadex effect-site term is also applied to it.
 *  - TOF count, post-tetanic count, the eyebrow muscle and receptor occupancy are illustrative.
 */
export interface NmjPatient {
  weightKg: number;
  ageYears: number;
  /** Creatinine clearance, mL/min. */
  crclMlMin: number;
  sevoflurane: boolean;
}

/** The paper's simulated adult: 40 years, 75 kg, creatinine clearance 100 mL/min, no sevoflurane. */
export const REFERENCE_ADULT: NmjPatient = { weightKg: 75, ageYears: 40, crclMlMin: 100, sevoflurane: false };

export interface NmjSim {
  tSec: number;
  patient: NmjPatient;
  /** Amounts, µmol: rocuronium, sugammadex and complex, central (1) and peripheral (2). */
  r1: number;
  r2: number;
  s1: number;
  s2: number;
  x1: number;
  x2: number;
  /** Effect-compartment concentrations, µmol/L: TOF ratio, thumb T1, eyebrow T1, eyebrow TOF. */
  ceTof: number;
  ceThumb: number;
  ceBrow: number;
  ceBrowTof: number;
  ptcCooldown: number;
  banner: string;
}

/** Simulated seconds per M5 physics step. */
export const NMJ_STEP_SEC = 0.1;

/** Molecular weights (g/mol) used to turn mg into µmol (claim m5-molar). */
export const MW_ROCURONIUM_BROMIDE = 609.7;
export const MW_SUGAMMADEX_SODIUM = 2178.01;
/** 100 mg of sugammadex correspond to 108.8 mg of the sodium salt. */
export const SUGAMMADEX_SALT_FACTOR = 1.088;

const KD = 0.0559; // µmol/L
const K2 = 0.034; // /min
const K1 = K2 / KD; // L/µmol/min (≈ 0.61)

export function kleijnParams(p: NmjPatient) {
  const bw = p.weightKg;
  const ren = Math.pow((2 * p.crclMlMin) / (p.crclMlMin + 119), 1.29);
  const allo = Math.pow(bw / 70, 0.75);
  return {
    rocCl: 0.269 * (1 - 0.00678 * (p.ageYears - 43)) * allo,
    rocV1: 4.73 * (bw / 70) * Math.exp(-0.00143 * (p.crclMlMin - 119)),
    rocQ: 0.279 * allo,
    rocV2: 6.76 * (bw / 70) * Math.exp(0.00613 * (p.ageYears - 43)),
    sugCl: 0.093 * (1 + 0.00378 * (bw - 74.5)) * ren,
    sugV1: 4.42 * (bw / 70) * (1 - 0.00354 * (bw - 74.5)),
    sugQ: 0.206 * allo,
    sugV2: 6.35 * (bw / 70) * Math.exp(-0.00305 * (p.crclMlMin - 119)),
    ke0: 0.134 * Math.pow(bw / 70, -0.25) * (p.sevoflurane ? 1 - 0.567 : 1),
    ec50: 1.62 * (p.sevoflurane ? 1 - 0.395 : 1), // µmol/L
    hill: 7.52,
    e0: 1.04,
    ks: Math.exp(-3.43) * Math.pow(bw / 70, -0.25), // L/µmol/min
  };
}

/** Vega 2016, adductor pollicis, first twitch: half-time 3.25 min, Ce50 1.24 mg/L, Hill 3.97. */
export const THUMB_T1 = { ke0: Math.LN2 / 3.25, ec50: (1.24 / MW_ROCURONIUM_BROMIDE) * 1000, hill: 3.97 };
/** Eyebrow (corrugator), Simulator model: faster and less sensitive, by the larynx/thumb ratios of Plaud 1995. */
export const BROW_FACTOR = { ke0: 4.4 / 2.7, ec50: 1424 / 823 };

export function freshNmj(banner: string, patient: NmjPatient = REFERENCE_ADULT): NmjSim {
  return { tSec: 0, patient: { ...patient }, r1: 0, r2: 0, s1: 0, s2: 0, x1: 0, x2: 0, ceTof: 0, ceThumb: 0, ceBrow: 0, ceBrowTof: 0, ptcCooldown: 0, banner };
}

/** Intravenous bolus into the central compartment. Doses are mg/kg of the marketed products. */
export function giveRocuroniumDose(s: NmjSim, doseMgKg: number): void {
  s.r1 += ((doseMgKg * s.patient.weightKg) / MW_ROCURONIUM_BROMIDE) * 1000;
}
export function giveSugammadexDose(s: NmjSim, doseMgKg: number): void {
  s.s1 += ((doseMgKg * s.patient.weightKg * SUGAMMADEX_SALT_FACTOR) / MW_SUGAMMADEX_SODIUM) * 1000;
}

/** Advance the state in place by `dtSim` simulated seconds. */
export function stepNmj(s: NmjSim, dtSim: number): void {
  s.tSec += dtSim;
  s.ptcCooldown = Math.max(0, s.ptcCooldown - dtSim);
  const k = kleijnParams(s.patient);
  // Fast binding after a large dose: integrate in short sub-steps (minutes).
  const sub = Math.max(1, Math.ceil(dtSim / 0.025));
  const h = dtSim / sub / 60;
  for (let i = 0; i < sub; i++) {
    const cr = s.r1 / k.rocV1;
    const cs = s.s1 / k.sugV1;
    const cx = s.x1 / k.sugV1;
    // Net complex formation, µmol/min; never more than what is there in this sub-step.
    let bind = (K1 * cr * cs - K2 * cx) * k.sugV1;
    bind = Math.min(bind, s.r1 / h, s.s1 / h);
    bind = Math.max(bind, -s.x1 / h);
    const r12 = (k.rocQ / k.rocV1) * s.r1 - (k.rocQ / k.rocV2) * s.r2;
    const s12 = (k.sugQ / k.sugV1) * s.s1 - (k.sugQ / k.sugV2) * s.s2;
    const x12 = (k.sugQ / k.sugV1) * s.x1 - (k.sugQ / k.sugV2) * s.x2;
    s.r1 = Math.max(0, s.r1 + h * (-(k.rocCl / k.rocV1) * s.r1 - r12 - bind));
    s.r2 = Math.max(0, s.r2 + h * r12);
    s.s1 = Math.max(0, s.s1 + h * (-(k.sugCl / k.sugV1) * s.s1 - s12 - bind));
    s.s2 = Math.max(0, s.s2 + h * s12);
    s.x1 = Math.max(0, s.x1 + h * (-(k.sugCl / k.sugV1) * s.x1 - x12 + bind));
    s.x2 = Math.max(0, s.x2 + h * x12);

    const crN = s.r1 / k.rocV1;
    const csN = s.s1 / k.sugV1;
    // dCe/dt = ke0·(Cr − Ce) − ks·Cs·Ce  (implicit in Ce, stable for any dose)
    const eff = (ce: number, ke0: number) => (ce + h * ke0 * crN) / (1 + h * (ke0 + k.ks * csN));
    s.ceTof = eff(s.ceTof, k.ke0);
    s.ceThumb = eff(s.ceThumb, THUMB_T1.ke0);
    s.ceBrow = eff(s.ceBrow, THUMB_T1.ke0 * BROW_FACTOR.ke0);
    s.ceBrowTof = eff(s.ceBrowTof, k.ke0 * BROW_FACTOR.ke0);
  }
}

export interface MuscleResponse {
  /** First-twitch height, 0–1 of baseline. */
  t1: number;
  /** Number of visible responses to the train-of-four (illustrative mapping from T1). */
  count: number;
  /** T4/T1, only when four responses are present; 0 otherwise. */
  ratio: number;
  /** Heights of the four responses, 0–1. */
  twitches: number[];
}

const hillBlock = (c: number, ec50: number, g: number) => (c <= 0 ? 0 : 1 / (1 + Math.pow(ec50 / c, g)));

/** TOF count from T1 height (Simulator rule: the second response returns near 10 % of T1). */
export const COUNT_THRESHOLDS = [0.03, 0.1, 0.2, 0.25];

function muscle(t1: number, ratioModel: number): MuscleResponse {
  const count = COUNT_THRESHOLDS.filter((th) => t1 >= th).length;
  const r = count === 4 ? Math.min(1, ratioModel) : 0;
  const shape = count === 4 ? [1, 1 - (1 - r) / 3, 1 - (2 * (1 - r)) / 3, r] : [1, 0.6, 0.35, 0.2];
  const twitches = shape.map((f, i) => (i < count ? t1 * f : 0));
  return { t1, count, ratio: r, twitches };
}

export interface NmjReadout {
  thumb: MuscleResponse;
  brow: MuscleResponse;
  /** Post-tetanic count (illustrative), meaningful when the thumb TOF count is 0. */
  ptc: number;
  /** Free plasma concentrations, µmol/L. */
  rocPlasma: number;
  sugaPlasma: number;
  /** Share of receptors shown as occupied in the 3D view (illustrative). */
  occupancy: number;
}

export function readNmj(s: NmjSim): NmjReadout {
  const k = kleijnParams(s.patient);
  const ratio = (ce: number, ec50: number) => k.e0 * (1 - hillBlock(ce, ec50, k.hill));
  const t1 = (ce: number, ec50: number) => 1 - hillBlock(ce, ec50, THUMB_T1.hill);
  const thumb = muscle(t1(s.ceThumb, THUMB_T1.ec50), ratio(s.ceTof, k.ec50));
  const brow = muscle(t1(s.ceBrow, THUMB_T1.ec50 * BROW_FACTOR.ec50), ratio(s.ceBrowTof, k.ec50 * BROW_FACTOR.ec50));
  const depth = s.ceThumb / THUMB_T1.ec50;
  const ptc = thumb.count > 0 ? 15 : Math.max(0, Math.min(12, Math.round((12 * (4 - depth)) / 1.6)));
  return {
    thumb,
    brow,
    ptc,
    rocPlasma: s.r1 / k.rocV1,
    sugaPlasma: s.s1 / k.sugV1,
    occupancy: s.ceThumb <= 0 ? 0 : s.ceThumb / (s.ceThumb + 0.35 * THUMB_T1.ec50),
  };
}

/** Teaching drill: a 135 kg patient in deep block, a few minutes after rocuronium 1.2 mg/kg. */
export function deepBlockDrill(banner: string, weightKg: number): NmjSim {
  const s = freshNmj(banner, { ...REFERENCE_ADULT, weightKg });
  giveRocuroniumDose(s, 1.2);
  for (let i = 0; i < Math.round(240 / NMJ_STEP_SEC); i++) stepNmj(s, NMJ_STEP_SEC);
  return s;
}
