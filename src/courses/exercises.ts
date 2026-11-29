/**
 * Calculation exercises with new numbers every time. The answer is computed from the same formula
 * as the worked solution. Each formula rests on the cited claims, or is arithmetic on them.
 */
import type { Rng } from '../lesson/roomOfErrors';

export interface Drawn {
  question: string;
  answer: number;
  unit: string;
  /** Accepted absolute error. */
  tolerance: number;
  formula: string;
  solution: string;
}

export interface Exercise {
  id: string;
  title: string;
  claimIds: string[];
  draw: (r: Rng) => Drawn;
}

const int = (r: Rng, lo: number, hi: number, step = 1) => lo + step * Math.floor(r() * (Math.floor((hi - lo) / step) + 1));
export const fmt = (v: number, d = 0) => v.toFixed(d).replace('.', ',');

export const EXERCISES: Record<string, Exercise> = {
  reserve: {
    id: 'reserve', title: 'Réserve d’oxygène', claimIds: ['m1-sfar-reserve'],
    draw: (r) => {
      const c = [2, 3, 5, 10][int(r, 0, 3)];
      const p = int(r, 20, 200, 5);
      const v = c * p;
      return { question: `Bouteille d’O₂ gravée ${c} L, manomètre à ${p} bar. Combien de litres restent-ils ?`, answer: v, unit: 'L', tolerance: 1, formula: 'Réserve (L) = contenance gravée (L) × pression (bar)', solution: `${c} × ${p} = ${v} L.${v <= 150 ? ' À 150 L ou moins : remplacez-la.' : ''}` };
    },
  },
  autonomy: {
    id: 'autonomy', title: 'Autonomie de la réserve', claimIds: ['m1-sfar-reserve'],
    draw: (r) => {
      const c = [3, 5, 10][int(r, 0, 2)];
      const p = int(r, 40, 180, 10);
      const flow = [2, 4, 5, 8, 10, 15][int(r, 0, 5)];
      const v = (c * p) / flow;
      return { question: `Réseau coupé. Bouteille de ${c} L à ${p} bar, consommation totale ${flow} L/min. Autonomie en minutes ?`, answer: v, unit: 'min', tolerance: 1, formula: 'Autonomie (min) = contenance × pression ÷ débit consommé', solution: `${c} × ${p} = ${c * p} L ; ${c * p} ÷ ${flow} = ${fmt(v)} min.` };
    },
  },
  freshO2: {
    id: 'freshO2', title: 'Fraction d’O₂ du gaz frais', claimIds: ['m1-alarm-mix'],
    draw: (r) => {
      const o2 = int(r, 2, 40, 2) / 10;
      const air = int(r, 2, 40, 2) / 10;
      const f = (100 * (o2 + 0.21 * air)) / (o2 + air);
      return { question: `Débitmètres : O₂ ${fmt(o2, 1)} L/min et air ${fmt(air, 1)} L/min. Fraction d’O₂ du gaz frais, en % ?`, answer: f, unit: '%', tolerance: 1, formula: 'FO₂ = (débit O₂ + 0,21 × débit air) ÷ débit total', solution: `(${fmt(o2, 1)} + 0,21 × ${fmt(air, 1)}) ÷ ${fmt(o2 + air, 1)} = ${fmt(f)} %.` };
    },
  },
  circuitO2: {
    id: 'circuitO2', title: 'O₂ dans un circuit à bas débit', claimIds: ['m2-low-flow-fio2'],
    draw: (r) => {
      const total = int(r, 8, 15) / 10;
      const frac = int(r, 60, 90, 10) / 100;
      const vo2 = [0.2, 0.25, 0.3][int(r, 0, 2)];
      const f = (100 * (total * frac - vo2)) / (total - vo2);
      return { question: `Modèle simplifié à l’équilibre : gaz frais ${fmt(total, 1)} L/min à ${fmt(100 * frac)} % d’O₂, le patient consomme ${fmt(1000 * vo2)} mL/min d’O₂. Fraction d’O₂ du circuit, en % ?`, answer: f, unit: '%', tolerance: 1.5, formula: 'F = (débit × fraction d’O₂ − VO₂) ÷ (débit − VO₂) ; circuit supposé bien mélangé', solution: `(${fmt(total, 1)} × ${fmt(frac, 2)} − ${fmt(vo2, 2)}) ÷ (${fmt(total, 1)} − ${fmt(vo2, 2)}) = ${fmt(f)} %, soit moins que le gaz frais.` };
    },
  },
  bellowsVt: {
    id: 'bellowsVt', title: 'Volume délivré par un soufflet', claimIds: ['m1-bellows-fgf'],
    draw: (r) => {
      const vt = int(r, 350, 600, 50);
      const rr = [10, 12, 15][int(r, 0, 2)];
      const fgf = int(r, 1, 8);
      const ti = 60 / rr / 3;
      const v = vt + (fgf * 1000 * ti) / 60;
      return { question: `Soufflet sans découplage : Vt réglé ${vt} mL, fréquence ${rr}/min, rapport I:E 1:2, gaz frais ${fgf} L/min. Volume délivré au patient (sans fuite), en mL ?`, answer: v, unit: 'mL', tolerance: 5, formula: 'Volume délivré = Vt réglé + débit de gaz frais × temps inspiratoire', solution: `Ti = 60 ÷ ${rr} ÷ 3 = ${fmt(ti, 2)} s ; gaz frais pendant Ti = ${fmt((fgf * 1000 * ti) / 60)} mL ; total ${fmt(v)} mL.` };
    },
  },
  paw: {
    id: 'paw', title: 'Pression des voies aériennes', claimIds: ['m1-eom'],
    draw: (r) => {
      const peep = int(r, 0, 10);
      const vt = int(r, 300, 600, 50);
      const c = [25, 40, 50, 60][int(r, 0, 3)];
      const res = [5, 10, 20][int(r, 0, 2)];
      const q = [0.3, 0.4, 0.5, 0.6][int(r, 0, 3)];
      const v = peep + vt / c + res * q;
      return { question: `Fin d’insufflation : PEP ${peep} cmH₂O, volume ${vt} mL, compliance ${c} mL/cmH₂O, résistance ${res} cmH₂O/L/s, débit ${fmt(q, 1)} L/s. Pression de crête, en cmH₂O ?`, answer: v, unit: 'cmH₂O', tolerance: 0.5, formula: 'Paw = PEP + V ÷ C + R × débit', solution: `${peep} + ${vt} ÷ ${c} + ${res} × ${fmt(q, 1)} = ${fmt(v, 1)} cmH₂O.` };
    },
  },
  compliance: {
    id: 'compliance', title: 'Compliance à partir du plateau', claimIds: ['m1-eom'],
    draw: (r) => {
      const peep = int(r, 3, 10);
      const vt = int(r, 350, 600, 50);
      const dp = int(r, 8, 20);
      const v = vt / dp;
      return { question: `Pause télé-inspiratoire (débit nul) : Vt ${vt} mL, PEP ${peep}, pression de plateau ${peep + dp} cmH₂O. Compliance, en mL/cmH₂O ?`, answer: v, unit: 'mL/cmH₂O', tolerance: 1, formula: 'Débit nul : Pplat = PEP + V ÷ C, donc C = V ÷ (Pplat − PEP)', solution: `${vt} ÷ (${peep + dp} − ${peep}) = ${fmt(v)} mL/cmH₂O.` };
    },
  },
  resistance: {
    id: 'resistance', title: 'Résistance à partir de la crête et du plateau', claimIds: ['m1-eom'],
    draw: (r) => {
      const plat = int(r, 14, 22);
      const q = [0.4, 0.5, 0.6, 0.8][int(r, 0, 3)];
      const res = int(r, 5, 30);
      const peak = plat + res * q;
      return { question: `Débit constant ${fmt(q, 1)} L/s : pression de crête ${fmt(peak, 1)} cmH₂O, plateau ${plat} cmH₂O. Résistance, en cmH₂O/L/s ?`, answer: res, unit: 'cmH₂O/L/s', tolerance: 0.5, formula: 'R = (Pcrête − Pplat) ÷ débit', solution: `(${fmt(peak, 1)} − ${plat}) ÷ ${fmt(q, 1)} = ${res} cmH₂O/L/s.` };
    },
  },
  alveolar: {
    id: 'alveolar', title: 'Ventilation alvéolaire', claimIds: ['m1-dead-space', 'm8-alveolar-ventilation'],
    draw: (r) => {
      const vt = int(r, 300, 600, 25);
      const rr = int(r, 8, 20);
      const v = ((vt - 150) * rr) / 1000;
      return { question: `Vt ${vt} mL, fréquence ${rr}/min, espace mort 150 mL. Ventilation alvéolaire, en L/min ?`, answer: v, unit: 'L/min', tolerance: 0.1, formula: 'VA = (Vt − espace mort) × fréquence', solution: `(${vt} − 150) × ${rr} = ${fmt(v * 1000)} mL/min = ${fmt(v, 1)} L/min.` };
    },
  },
  paco2: {
    id: 'paco2', title: 'PaCO₂ à l’équilibre', claimIds: ['m8-alveolar-ventilation'],
    draw: (r) => {
      const vco2 = int(r, 160, 280, 10);
      const va = int(r, 30, 70) / 10;
      const v = (0.863 * vco2) / va;
      return { question: `Production de CO₂ ${vco2} mL/min, ventilation alvéolaire ${fmt(va, 1)} L/min. PaCO₂ à l’équilibre, en mmHg ?`, answer: v, unit: 'mmHg', tolerance: 1, formula: 'PaCO₂ = 0,863 × VCO₂ (mL/min) ÷ VA (L/min)', solution: `0,863 × ${vco2} ÷ ${fmt(va, 1)} = ${fmt(v)} mmHg.` };
    },
  },
};

/** Accepts « 3,6 », « 3.6 » and surrounding spaces; null when it is not a number. */
export function parseAnswer(text: string): number | null {
  const t = text.trim().replace(/\s/g, '').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return Number(t);
}
export const isRight = (d: Drawn, v: number) => Math.abs(v - d.answer) <= d.tolerance + 1e-9;
