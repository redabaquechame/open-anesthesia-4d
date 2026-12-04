/**
 * Practice lab « Lire un gaz du sang devant des bicarbonates bas ».
 *
 * The reading rules are those of the SRLF/SFMU 2019 metabolic acidosis guideline (claims rea-acid-abg-winter and
 * rea-acid-ag): expected PaCO₂ = 1,5 × HCO₃⁻ + 8 ± 2 mmHg; mixed acidaemia when pH < 7,38, HCO₃⁻ < 20 mmol/L and the
 * measured PaCO₂ is above the expected one; respiratory alkalaemia when pH > 7,42 and PaCO₂ < 38 mmHg; anion gap
 * corrected for albumin = Na⁺ − (Cl⁻ + HCO₃⁻) + (40 − albumin g/L) × 0,25, pathological above 12 mmol/L.
 * The pH shown is computed from HCO₃⁻ and PaCO₂ with the Henderson–Hasselbalch equation: a simulator model, said on screen.
 * Pure TypeScript (tested by `npm run sanity`).
 */
import type { Rng } from '../../lesson/roomOfErrors';

export type Disorder = 'metabolic' | 'mixed' | 'resp-alkalosis';
export const DISORDER_LABEL: Record<Disorder, string> = {
  metabolic: 'Acidose métabolique, compensation respiratoire adaptée',
  mixed: 'Acidose mixte (métabolique et respiratoire)',
  'resp-alkalosis': 'Alcalose respiratoire (bicarbonates bas par compensation)',
};
export const LAB_CLAIMS = ['rea-acid-abg-winter', 'rea-acid-ag'];

export interface GasCase {
  intended: Disorder;
  ph: number;
  paco2: number;
  hco3: number;
  na: number;
  cl: number;
  albumin: number;
}

export const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;
/** Henderson–Hasselbalch, pK 6,1 and CO₂ solubility 0,03 mmol/L/mmHg (simulator model). */
export const phOf = (hco3: number, paco2: number) => round(6.1 + Math.log10(hco3 / (0.03 * paco2)), 2);
export const expectedPaco2 = (hco3: number) => 1.5 * hco3 + 8;
export const anionGap = (c: Pick<GasCase, 'na' | 'cl' | 'hco3'>) => c.na - (c.cl + c.hco3);
export const correctedGap = (c: Pick<GasCase, 'na' | 'cl' | 'hco3' | 'albumin'>) => round(anionGap(c) + (40 - c.albumin) * 0.25, 1);
export const gapHigh = (c: GasCase) => correctedGap(c) > 12;

/** The guideline's reading, applied to the numbers on screen. Null when the case fits none of the three readings. */
export function classify(c: GasCase): Disorder | null {
  if (c.ph > 7.42 && c.paco2 < 38) return 'resp-alkalosis';
  const exp = expectedPaco2(c.hco3);
  if (c.ph < 7.38 && c.hco3 < 20 && c.paco2 > exp + 2) return 'mixed';
  if (c.ph < 7.38 && Math.abs(c.paco2 - exp) <= 2) return 'metabolic';
  return null;
}

const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));

export function gasCase(r: Rng): GasCase {
  const kinds: Disorder[] = ['metabolic', 'mixed', 'resp-alkalosis'];
  const intended = kinds[Math.floor(r() * kinds.length)];
  for (let tries = 0; tries < 200; tries++) {
    let hco3: number, paco2: number;
    if (intended === 'resp-alkalosis') {
      paco2 = int(r, 20, 30);
      hco3 = int(r, 15, 21);
    } else {
      hco3 = int(r, 6, 18);
      const exp = expectedPaco2(hco3);
      paco2 = intended === 'metabolic' ? Math.round(exp + int(r, -1, 1)) : Math.round(exp + int(r, 5, 14));
    }
    const ph = phOf(hco3, paco2);
    // Albumin from very low to normal; the corrected gap is either clearly normal or clearly high.
    const albumin = int(r, 18, 44);
    const target = r() < 0.5 ? int(r, 6, 10) : int(r, 16, 28);
    const na = int(r, 132, 146);
    const cl = Math.round(na - hco3 - (target - (40 - albumin) * 0.25));
    const c: GasCase = { intended, ph, paco2, hco3, na, cl, albumin };
    const cg = correctedGap(c);
    if (classify(c) === intended && (cg <= 11 || cg >= 14) && cl >= 85 && cl <= 125 && ph >= 6.85 && ph <= 7.65) return c;
  }
  // Fallback that always reads as a compensated metabolic acidosis with a high gap.
  return { intended: 'metabolic', ph: phOf(12, 26), paco2: 26, hco3: 12, na: 140, cl: 104, albumin: 40 };
}

export function explain(c: GasCase): string {
  const exp = expectedPaco2(c.hco3);
  const ag = anionGap(c);
  const steps = [
    `PaCO₂ attendue = 1,5 × ${c.hco3} + 8 = ${String(round(exp, 1)).replace('.', ',')} ± 2 mmHg ; PaCO₂ mesurée ${c.paco2} mmHg.`,
    c.intended === 'resp-alkalosis'
      ? `pH ${String(c.ph).replace('.', ',')} > 7,42 avec PaCO₂ < 38 mmHg : alcalémie respiratoire ; les bicarbonates sont bas par compensation.`
      : c.intended === 'mixed'
        ? `pH < 7,38, HCO₃⁻ < 20 mmol/L et PaCO₂ au-dessus de l’attendue : acidose mixte, la ventilation ne compense pas (épuisement, sédation, hypoventilation).`
        : `PaCO₂ dans l’intervalle attendu : acidose métabolique avec une compensation respiratoire adaptée.`,
    `TA = ${c.na} − (${c.cl} + ${c.hco3}) = ${ag} mmol/L ; corrigé par l’albumine (${c.albumin} g/L) : ${ag} + (40 − ${c.albumin}) × 0,25 = ${String(correctedGap(c)).replace('.', ',')} mmol/L, ${gapHigh(c) ? 'élevé (> 12)' : 'normal (≤ 12)'}.`,
  ];
  if (gapHigh(c) && ag <= 12) steps.push('Piège : le TA brut paraît normal, c’est l’hypoalbuminémie qui le masque.');
  return steps.join(' ');
}
