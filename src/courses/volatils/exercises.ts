/** Calculation exercises of the inhaled-agents course. Formulas are the ones cited in each lesson. */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

/** MAC at 40 years, Mapleson 1996 meta-analysis (claim vol-mac40-meta-analysis), %. */
const MAC40 = [
  { name: 'isoflurane', mac: 1.17, tol: 0.03 },
  { name: 'sévoflurane', mac: 1.8, tol: 0.03 },
  { name: 'desflurane', mac: 6.6, tol: 0.15 },
] as const;
const N2O_MAC40 = 104;
const AGE_B = -0.00269;
const ageFactor = (age: number) => Math.pow(10, AGE_B * (age - 40));

/** FA/FI at 30 min: Yasuda (sevoflurane, isoflurane) and the desflurane label (halothane, N2O, desflurane). */
const FAFI = [
  { name: 'sévoflurane', r: 0.85, lo: 1, hi: 6 },
  { name: 'isoflurane', r: 0.73, lo: 0.5, hi: 3 },
  { name: 'desflurane', r: 0.91, lo: 3, hi: 12 },
  { name: 'halothane', r: 0.58, lo: 0.3, hi: 2 },
] as const;

/** Label MAC (US/EU labels, claim m3-mac), % in oxygen, near 40–45 years. */
const LABEL_MAC = [
  { name: 'sévoflurane', mac: 2.1 },
  { name: 'isoflurane', mac: 1.15 },
  { name: 'desflurane', mac: 6.0 },
] as const;

export const VOLATILS_EXERCISES: Record<string, Exercise> = {
  volMacAge: {
    id: 'volMacAge', title: 'CAM corrigée de l’âge', claimIds: ['vol-mac-age-formula', 'vol-mac40-meta-analysis'],
    draw: (r) => {
      const a = pick(r, MAC40);
      let age = int(r, 20, 90, 5);
      if (age === 40) age = 70;
      const v = a.mac * ageFactor(age);
      return {
        question: `Avec les valeurs de la méta-analyse (CAM à 40 ans : ${fmt(a.mac, 2)} % pour le ${a.name}), quelle est la CAM du ${a.name} à ${age} ans, en % ?`,
        answer: v, unit: '%', tolerance: a.tol,
        formula: 'CAM(âge) = CAM à 40 ans × 10^(−0,00269 × (âge − 40))',
        solution: `10^(−0,00269 × ${age - 40}) = ${fmt(ageFactor(age), 3)} ; ${fmt(a.mac, 2)} × ${fmt(ageFactor(age), 3)} = ${fmt(v, 2)} %.`,
      };
    },
  },
  volMacSum: {
    id: 'volMacSum', title: 'CAM totale avec le protoxyde d’azote', claimIds: ['vol-mac-additive', 'vol-mac40-meta-analysis'],
    draw: (r) => {
      const a = pick(r, MAC40);
      const share = int(r, 3, 8) / 10;
      const conc = Math.round(a.mac * share * 10) / 10 || 0.1;
      const n2o = pick(r, [30, 40, 50, 60, 65, 70]);
      const v = conc / a.mac + n2o / N2O_MAC40;
      return {
        question: `Adulte de 40 ans, ${a.name} télé-expiré à ${fmt(conc, 1)} % et protoxyde d’azote à ${n2o} %. Utilisez la CAM à 40 ans de la méta-analyse (${a.name} ${fmt(a.mac, 2)} %, protoxyde 104 %). CAM totale ?`,
        answer: v, unit: 'CAM', tolerance: 0.04,
        formula: 'CAM totale = concentration de l’agent ÷ sa CAM + concentration du N₂O ÷ sa CAM',
        solution: `${fmt(conc, 1)} ÷ ${fmt(a.mac, 2)} = ${fmt(conc / a.mac, 2)} ; ${n2o} ÷ 104 = ${fmt(n2o / N2O_MAC40, 2)} ; total ${fmt(v, 2)} CAM.`,
      };
    },
  },
  volFaFi: {
    id: 'volFaFi', title: 'Concentration alvéolaire après 30 minutes', claimIds: ['m3-fafi-yasuda', 'vol-uptake-fafi-measured'],
    draw: (r) => {
      const a = pick(r, FAFI);
      const fi = int(r, Math.round(a.lo * 10), Math.round(a.hi * 10), 1) / 10;
      const v = fi * a.r;
      return {
        question: `Concentration inspirée constante de ${a.name} : ${fmt(fi, 1)} % pendant 30 minutes. Avec FA/FI = ${fmt(a.r, 2)} à 30 minutes, quelle est la concentration alvéolaire, en % ?`,
        answer: v, unit: '%', tolerance: 0.05,
        formula: 'FA = FI × (FA/FI)',
        solution: `${fmt(fi, 1)} × ${fmt(a.r, 2)} = ${fmt(v, 2)} %.`,
      };
    },
  },
  volFaMac: {
    id: 'volFaMac', title: 'De la concentration à la CAM', claimIds: ['m3-mac'],
    draw: (r) => {
      const a = pick(r, LABEL_MAC);
      const share = int(r, 4, 16) / 10;
      const conc = Math.round(a.mac * share * 10) / 10 || 0.1;
      const v = conc / a.mac;
      return {
        question: `Adulte d’une quarantaine d’années. ${a.name[0].toUpperCase()}${a.name.slice(1)} télé-expiré à ${fmt(conc, 1)} %. Avec la CAM de la notice (${fmt(a.mac, a.mac === 1.15 ? 2 : 1)} % dans l’oxygène), combien de CAM ?`,
        answer: v, unit: 'CAM', tolerance: 0.03,
        formula: 'Nombre de CAM = concentration télé-expirée ÷ CAM',
        solution: `${fmt(conc, 1)} ÷ ${fmt(a.mac, a.mac === 1.15 ? 2 : 1)} = ${fmt(v, 2)} CAM.`,
      };
    },
  },
  volWakeConc: {
    id: 'volWakeConc', title: 'Concentration de réveil (CAM-éveil)', claimIds: ['vol-mac-awake-sevo-iso', 'vol-mac-sevoflurane-by-age', 'vol-mac-isoflurane-by-age'],
    draw: (r) => {
      const sevo = r() < 0.5;
      const row = sevo
        ? pick(r, [{ age: 25, mac: 2.6 }, { age: 40, mac: 2.1 }, { age: 60, mac: 1.7 }, { age: 80, mac: 1.4 }])
        : pick(r, [{ age: 25, mac: 1.28 }, { age: 40, mac: 1.15 }, { age: 70, mac: 1.05 }]);
      const frac = sevo ? 0.34 : 0.31;
      const v = frac * row.mac;
      const name = sevo ? 'sévoflurane' : 'isoflurane';
      return {
        question: `${sevo ? 'Sévoflurane' : 'Isoflurane'}, patient de ${row.age} ans, CAM de la notice ${fmt(row.mac, sevo ? 1 : 2)} %. La CAM-éveil vaut ${fmt(frac, 2)} CAM. Concentration correspondante, en % ?`,
        answer: v, unit: '%', tolerance: 0.03,
        formula: 'Concentration de CAM-éveil = fraction de CAM-éveil × CAM du patient',
        solution: `${fmt(frac, 2)} × ${fmt(row.mac, sevo ? 1 : 2)} = ${fmt(v, 2)} % de ${name}. Ce n’est pas une garantie contre la conscience chez un patient curarisé.`,
      };
    },
  },
  volMacHours: {
    id: 'volMacHours', title: 'Durée selon la limite de la notice américaine', claimIds: ['vol-compound-a-us-flow-limit'],
    draw: (r) => {
      const mac = int(r, 6, 15) / 10;
      const flow = pick(r, [1, 1.2, 1.5, 1.8]);
      const minutes = (2 / mac) * 60;
      return {
        question: `Notice américaine du sévoflurane : au plus 2 CAM-heures pour un débit de gaz frais de 1 à moins de 2 L/min. Débit ${fmt(flow, 1)} L/min, concentration maintenue à ${fmt(mac, 1)} CAM. Durée maximale selon cette notice, en minutes ?`,
        answer: minutes, unit: 'min', tolerance: 2,
        formula: 'Durée = 2 CAM-heures ÷ nombre de CAM maintenu',
        solution: `2 ÷ ${fmt(mac, 1)} = ${fmt(2 / mac, 2)} heures, soit ${fmt(minutes)} minutes. D’autres sources (ASA 2023, notice française actuelle) ne retiennent pas cette limite : suivez la notice du produit utilisé.`,
      };
    },
  },
  volN2oShare: {
    id: 'volN2oShare', title: 'Fraction de protoxyde dans le gaz frais', claimIds: ['vol-n2o-dose-limits'],
    draw: (r) => {
      const o2 = int(r, 10, 40, 2) / 10;
      // Never a hypoxic mixture: at most 1,5 L/min of N₂O per L/min of O₂ (at least 40 % O₂).
      const n2o = Math.min(int(r, 10, 60, 5) / 10, Math.floor(o2 * 1.5 * 2) / 2);
      const v = (100 * n2o) / (o2 + n2o);
      return {
        question: `Débitmètres : oxygène ${fmt(o2, 1)} L/min et protoxyde d’azote ${fmt(n2o, 1)} L/min. Fraction de protoxyde d’azote du gaz frais, en % ?`,
        answer: v, unit: '%', tolerance: 1,
        formula: 'Fraction de N₂O = débit de N₂O ÷ (débit de N₂O + débit d’O₂)',
        solution: `${fmt(n2o, 1)} ÷ ${fmt(o2 + n2o, 1)} = ${fmt(v)} %. La fourchette d’administration est de 50 à 70 % ; l’oxygène du mélange ne doit pas descendre sous 21 %.`,
      };
    },
  },
  volConso: {
    id: 'volConso', title: 'Liquide consommé', claimIds: ['vol-consumption-formula', 'vol-consumption-vapour-yield'],
    draw: (r) => {
      const a = pick(r, [{ name: 'sévoflurane', y: 184, c: [1, 4] }, { name: 'isoflurane', y: 195, c: [0.5, 2.5] }, { name: 'desflurane', y: 210, c: [3, 8] }] as const);
      const flow = pick(r, [0.5, 1, 2, 3, 4, 6]);
      const conc = int(r, a.c[0] * 10, a.c[1] * 10, 5) / 10;
      const t = pick(r, [30, 60, 90, 120, 180]);
      const v = (flow * 1000 * conc * t) / (100 * a.y);
      return {
        question: `${a.name[0].toUpperCase()}${a.name.slice(1)} (${a.y} mL de vapeur par mL de liquide), gaz frais ${fmt(flow, 1)} L/min, concentration réglée ${fmt(conc, 1)} %, pendant ${t} minutes. Liquide consommé, en mL ?`,
        answer: v, unit: 'mL', tolerance: Math.max(0.5, v * 0.03),
        formula: 'Liquide (mL) = débit (mL/min) × concentration (%) × durée (min) ÷ [100 × vapeur par mL de liquide]',
        solution: `${fmt(flow * 1000)} × ${fmt(conc, 1)} × ${t} ÷ (100 × ${a.y}) = ${fmt(v, 1)} mL.`,
      };
    },
  },
  volCo2e: {
    id: 'volCo2e', title: 'Empreinte de l’agent (rejeté en totalité)', claimIds: ['vol-consumption-formula', 'vol-consumption-vapour-yield', 'm3-liquid-data', 'm3-gwp-ar6'],
    draw: (r) => {
      const a = pick(r, [
        { name: 'sévoflurane', y: 184, d: 1.52, g: 195, c: [1, 4] },
        { name: 'isoflurane', y: 195, d: 1.5, g: 539, c: [0.5, 2.5] },
        { name: 'desflurane', y: 210, d: 1.465, g: 2590, c: [3, 8] },
      ] as const);
      const flow = pick(r, [0.5, 1, 2, 4]);
      const conc = int(r, a.c[0] * 10, a.c[1] * 10, 5) / 10;
      const t = pick(r, [30, 60, 120]);
      const ml = (flow * 1000 * conc * t) / (100 * a.y);
      const v = (ml * a.d * a.g) / 1000;
      return {
        question: `${a.name[0].toUpperCase()}${a.name.slice(1)} : ${fmt(flow, 1)} L/min, ${fmt(conc, 1)} %, ${t} minutes (${a.y} mL de vapeur par mL ; densité ${fmt(a.d, a.d === 1.465 ? 3 : 2)} g/mL ; potentiel de réchauffement à 100 ans ${fmt(a.g)}). Empreinte, en kg CO₂ équivalent ?`,
        answer: v, unit: 'kg CO₂e', tolerance: Math.max(0.05, v * 0.03),
        formula: 'kg CO₂e = liquide (mL) × densité (g/mL) ÷ 1 000 × potentiel de réchauffement',
        solution: `Liquide : ${fmt(ml, 1)} mL ; masse ${fmt(ml * a.d, 1)} g ; ${fmt(ml * a.d / 1000, 4)} kg × ${fmt(a.g)} = ${fmt(v, 1)} kg CO₂e.`,
      };
    },
  },
};
