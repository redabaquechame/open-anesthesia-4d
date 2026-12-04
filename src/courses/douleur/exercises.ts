/**
 * Calculation exercises of the pain course. Every rate or dose comes from a sourced claim:
 * Fès morphine sheet (dl-ma-fes-morphine-titration), paracetamol IV label (dl-fr-label-paracetamol-dose),
 * 2015 titration sheet (dl-fr-titration-terrain), RFE SFAR 2016 (ketamine, lidocaine, oxycodone, local
 * anaesthetic maxima) and the ANSM labels already in drugs.ts (ketamine dilution, Xylocaïne 20 mg/ml).
 */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

export const DOULEUR_EXERCISES: Record<string, Exercise> = {
  dlMorphineTitration: {
    id: 'dlMorphineTitration', title: 'Titration de morphine (fiche de Fès)', claimIds: ['dl-ma-fes-morphine-titration'],
    draw: (r) => {
      const k = int(r, 1, 5);
      const t = 7 * k;
      const n = k + 1;
      const dose = 2 * n;
      return {
        question: `SSPI, CHU Hassan II de Fès : morphine à 1 mg/ml, 2 mg toutes les 7 min en IV lente, premier bolus à t = 0. À t = ${t} min, le bolus prévu vient d’être injecté et l’EVA reste à 5. Dose cumulée reçue, en mg ?`,
        answer: dose, unit: 'mg', tolerance: 0.5,
        formula: 'Nombre de bolus = t / 7 + 1 (bolus à t = 0 compris) ; dose cumulée = 2 mg × nombre de bolus',
        solution: `${t} / 7 + 1 = ${n} bolus ; 2 × ${n} = ${dose} mg. ${dose > 10 ? 'Dose cumulée > 10 mg et EVA > 3 : la fiche demande une réévaluation par le réanimateur.' : 'Continuer en surveillant EVA, FR et sédation à chaque bolus ; au-delà de 10 mg avec EVA > 3, réévaluation par le réanimateur.'}`,
      };
    },
  },
  dlParacetamolMax: {
    id: 'dlParacetamolMax', title: 'Paracétamol IV : dose maximale par jour chez l’enfant', claimIds: ['dl-fr-label-paracetamol-dose'],
    draw: (r) => {
      const w = int(r, 11, 50);
      const cap = w <= 33 ? 2000 : 3000;
      const dose = Math.min(60 * w, cap);
      return {
        question: `Enfant de ${w} kg, paracétamol IV 10 mg/mL. Selon le RCP, dose maximale sur 24 heures, en mg ?`,
        answer: dose, unit: 'mg/24 h', tolerance: 1,
        formula: 'RCP : de 10 à 50 kg, 60 mg/kg/j, sans dépasser 2 g (≤ 33 kg) ou 3 g (33 à 50 kg)',
        solution: `60 × ${w} = ${60 * w} mg, plafond ${fmt(cap / 1000)} g : ${dose} mg par 24 heures, soit 15 mg/kg par prise, au moins 4 heures entre deux prises.`,
      };
    },
  },
  dlParacetamolChildVolume: {
    id: 'dlParacetamolChildVolume', title: 'Paracétamol IV : volume par prise', claimIds: ['dl-fr-label-paracetamol-dose'],
    draw: (r) => {
      const small = r() < 0.5;
      const w = small ? int(r, 4, 10) : int(r, 11, 33);
      const perKg = small ? 0.75 : 1.5;
      const ml = perKg * w;
      return {
        question: `Enfant de ${w} kg, paracétamol IV à 10 mg/mL. Volume à perfuser par prise, selon le RCP, en mL ?`,
        answer: Math.round(ml * 100) / 100, unit: 'mL', tolerance: 0.1,
        formula: 'RCP : ≤ 10 kg, 7,5 mg/kg = 0,75 mL/kg ; de 10 à 33 kg, 15 mg/kg = 1,5 mL/kg',
        solution: `${small ? '≤ 10 kg : 0,75' : '10 à 33 kg : 1,5'} mL/kg × ${w} kg = ${fmt(ml, 2)} mL (${fmt(ml * 10, 1)} mg), en 15 minutes. Écrire mL et mg : le RCP met en garde contre la confusion entre les deux.`,
      };
    },
  },
  dlMorphineChild: {
    id: 'dlMorphineChild', title: 'Titration de morphine chez l’enfant', claimIds: ['dl-fr-titration-terrain'],
    draw: (r) => {
      const w = int(r, 10, 40);
      const perKg = pick(r, [0.1, 0.15]);
      const mg = w * perKg;
      return {
        question: `Enfant de ${w} kg en SSPI. Fiche de titration (2015) : dose de charge de ${fmt(perKg, 2)} mg/kg en 10 min. Dose de charge, en mg ?`,
        answer: Math.round(mg * 100) / 100, unit: 'mg', tolerance: 0.05,
        formula: 'Dose de charge = 0,1 à 0,15 mg/kg × poids ; bolus suivants ≈ 0,02 mg/kg (20 % de la dose initiale)',
        solution: `${fmt(perKg, 2)} × ${w} = ${fmt(mg, 2)} mg en 10 min, puis réévaluation toutes les 5 à 10 min et bolus d’environ ${fmt(0.02 * w, 2)} mg (0,02 mg/kg).`,
      };
    },
  },
  dlKetamineRate: {
    id: 'dlKetamineRate', title: 'Kétamine peropératoire : débit de la seringue', claimIds: ['dl-fr-rfe-ketamine-indic', 'rx-ketamine-dilution-1'],
    draw: (r) => {
      const w = int(r, 50, 110, 5);
      const rate = pick(r, [0.125, 0.25]);
      const mlh = w * rate;
      return {
        question: `Adulte de ${w} kg, kétamine en entretien à ${fmt(rate, 3)} mg/kg/h (RFE SFAR 2016), solution à 0,1 % (1 mg/mL). Débit, en mL/h ?`,
        answer: Math.round(mlh * 100) / 100, unit: 'mL/h', tolerance: 0.5,
        formula: 'Débit (mg/h) = dose (mg/kg/h) × poids ; à 1 mg/mL, mL/h = mg/h',
        solution: `${fmt(rate, 3)} × ${w} = ${fmt(mlh, 2)} mg/h, soit ${fmt(mlh, 2)} mL/h à 1 mg/mL. Arrêt 30 min avant la fin de la chirurgie.`,
      };
    },
  },
  dlLidocaineBolus: {
    id: 'dlLidocaineBolus', title: 'Lidocaïne IV : bolus en mL', claimIds: ['dl-fr-rfe-lidocaine', 'rx-lidocaine-presentation-1'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const perKg = pick(r, [1, 1.5, 2]);
      const mg = w * perKg;
      const ml = mg / 20;
      return {
        question: `Adulte de ${w} kg, colectomie sans péridurale. Bolus de lidocaïne de ${fmt(perKg, 1)} mg/kg (RFE SFAR 2016 : 1 à 2 mg/kg) avec la Xylocaïne 20 mg/ml sans conservateur. Volume, en mL ?`,
        answer: Math.round(ml * 100) / 100, unit: 'mL', tolerance: 0.2,
        formula: 'Dose (mg) = mg/kg × poids ; volume = dose / 20 mg/ml',
        solution: `${fmt(perKg, 1)} × ${w} = ${fmt(mg)} mg ; ${fmt(mg)} / 20 = ${fmt(ml, 2)} mL. Puis 1 à 2 mg/kg/h.`,
      };
    },
  },
  dlOxycodone: {
    id: 'dlOxycodone', title: 'Morphine orale → oxycodone orale', claimIds: ['dl-fr-rfe-oral-opioid'],
    draw: (r) => {
      const morph = pick(r, [20, 30, 40, 60, 80, 120]);
      const oxy = morph / 2;
      return {
        question: `Patient soulagé par ${morph} mg de morphine orale par jour. Relais par oxycodone orale selon la RFE SFAR 2016 : dose quotidienne, en mg ?`,
        answer: oxy, unit: 'mg/j', tolerance: 0.5,
        formula: 'Oxycodone orale = morphine orale / 2 (5 mg d’oxycodone = 10 mg de morphine) ; ratio 1/1 en IV',
        solution: `${morph} / 2 = ${fmt(oxy)} mg d’oxycodone orale par jour.`,
      };
    },
  },
  dlRopiMax: {
    id: 'dlRopiMax', title: 'Ropivacaïne : volume maximal de première injection', claimIds: ['dl-fr-rfe-la-max', 'dl-ma-ortho-alr-lower'],
    draw: (r) => {
      const w = int(r, 50, 80, 5);
      const max = 3 * w;
      const ml = max / 7.5;
      return {
        question: `Adulte jeune ASA 1 de ${w} kg, ropivacaïne 0,75 % (7,5 mg/mL) pour un bloc. Dose maximale de première injection selon la RFE SFAR 2016 (3 mg/kg) : volume maximal, en mL ?`,
        answer: Math.round(ml * 10) / 10, unit: 'mL', tolerance: 0.5,
        formula: 'Dose maximale = 3 mg/kg × poids ; volume = dose / 7,5 mg/mL (0,75 % = 7,5 mg/mL)',
        solution: `3 × ${w} = ${max} mg ; ${max} / 7,5 = ${fmt(ml, 1)} mL. C’est un plafond : additionner infiltration et cathéter, et rester en deçà.`,
      };
    },
  },
};
