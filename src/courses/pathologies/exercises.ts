/**
 * Calculation exercises of the « Pathologies » course. They are arithmetic on sourced numbers; the patients are
 * fictitious and the results are never a prescription.
 */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

export const PATHOLOGIES_EXERCISES: Record<string, Exercise> = {
  paParkland8h: {
    id: 'paParkland8h', title: 'Parkland : volume des 8 premières heures', claimIds: ['pa-cobis-parkland'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const s = int(r, 20, 60, 5);
      const v24 = 4 * w * s;
      const v8 = v24 / 2;
      return {
        question: `Brûlé adulte de ${w} kg, surface brûlée ${s} % (2e et 3e degrés). Formule de Parkland (4 mL/kg/% sur 24 h, la moitié dans les 8 premières heures depuis la brûlure). Volume des 8 premières heures, en mL ?`,
        answer: v8, unit: 'mL', tolerance: 10,
        formula: 'V24 = 4 × poids × % ; V(0–8 h) = V24 ÷ 2',
        solution: `4 × ${w} × ${s} = ${v24} mL sur 24 h ; la moitié, ${v8} mL, dans les 8 premières heures comptées depuis la brûlure (pas depuis l’arrivée). Le débit est ensuite ajusté sur la diurèse (COBIS ; SFAR 2019 R2.3).`,
      };
    },
  },
  paParklandRate: {
    id: 'paParklandRate', title: 'Parkland : débit horaire initial', claimIds: ['pa-cobis-parkland'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const s = int(r, 20, 60, 5);
      const v8 = (4 * w * s) / 2;
      const rate = v8 / 8;
      return {
        question: `Brûlé de ${w} kg, ${s} % de surface brûlée, pris en charge dès la brûlure. Formule de Parkland. Débit moyen pendant les 8 premières heures, en mL/h ?`,
        answer: rate, unit: 'mL/h', tolerance: 5,
        formula: 'Débit = (4 × poids × % ÷ 2) ÷ 8',
        solution: `4 × ${w} × ${s} ÷ 2 = ${v8} mL en 8 h ; ${v8} ÷ 8 = ${fmt(rate)} mL/h. Si la prise en charge commence tard, le volume restant des 8 premières heures se passe sur moins de temps.`,
      };
    },
  },
  paBurnFirstHour: {
    id: 'paBurnFirstHour', title: 'Brûlé grave : remplissage de la première heure', claimIds: ['pa-sfar-burn-fluids'],
    draw: (r) => {
      const w = int(r, 12, 100, 2);
      const v = 20 * w;
      return {
        question: `RPP SFAR 2019 : un brûlé grave reçoit 20 mL/kg de cristalloïde dans la première heure de prise en charge. Patient de ${w} kg. Volume, en mL ?`,
        answer: v, unit: 'mL', tolerance: 5,
        formula: 'V = 20 mL/kg × poids',
        solution: `20 × ${w} = ${v} mL de cristalloïde balancé (Ringer lactate en première intention), puis débit fixé par une formule poids × surface (SFAR 2019 R2.1.1, R2.2).`,
      };
    },
  },
  paBurnUrine: {
    id: 'paBurnUrine', title: 'Brûlé : diurèse horaire minimale visée', claimIds: ['pa-cobis-parkland'],
    draw: (r) => {
      const ibw = int(r, 50, 85, 1);
      const h = pick(r, [1, 2, 4]);
      const min = 0.5 * ibw * h;
      return {
        question: `Brûlé adulte, poids idéal ${ibw} kg. COBIS : diurèse visée 0,5 à 1 mL/kg de poids idéal par heure. Diurèse minimale attendue sur ${h} h, en mL ?`,
        answer: min, unit: 'mL', tolerance: 1,
        formula: 'Diurèse minimale = 0,5 × poids idéal × durée (h)',
        solution: `0,5 × ${ibw} × ${h} = ${fmt(min, 1)} mL. Hors de la fourchette 0,5 à 1 mL/kg/h, le débit de perfusion est ajusté (COBIS ; SFAR 2019 R2.3).`,
      };
    },
  },
  paTraumaCrystalloidMax: {
    id: 'paTraumaCrystalloidMax', title: 'Traumatisé grave : plafond de cristalloïdes', claimIds: ['pa-smaar-trauma-bp'],
    draw: (r) => {
      const w = int(r, 45, 110, 5);
      const v = 30 * w;
      return {
        question: `SMMU/SMAAR 2023 : cristalloïdes en première intention, 30 mL/kg au maximum, puis noradrénaline si l’hypotension persiste. Blessé de ${w} kg. Volume maximal de cristalloïdes, en mL ?`,
        answer: v, unit: 'mL', tolerance: 5,
        formula: 'V max = 30 mL/kg × poids',
        solution: `30 × ${w} = ${v} mL. Au-delà, on ne « court » pas après la pression avec du cristalloïde : noradrénaline précoce et produits sanguins.`,
      };
    },
  },
  paTxaRate: {
    id: 'paTxaRate', title: 'Acide tranexamique : débit de la seconde dose', claimIds: ['pa-rossaint-txa', 'pa-smaar-trauma-haemostasis'],
    draw: (r) => {
      const v = pick(r, [50, 100, 250, 500]);
      const rate = v / 8;
      return {
        question: `Acide tranexamique : 1 g en 10 min puis 1 g sur 8 h (Rossaint 2023 ; SMMU/SMAAR 2023). La seconde dose de 1 g est diluée dans un volume total de ${v} mL (volume choisi pour l’exercice). Débit du pousse-seringue ou de la pompe, en mL/h ?`,
        answer: rate, unit: 'mL/h', tolerance: 0.2,
        formula: 'Débit = volume total ÷ 8 h',
        solution: `${v} ÷ 8 = ${fmt(rate, 1)} mL/h, soit 125 mg/h. La dilution vient du protocole du service ; seule la dose (1 g sur 8 h) vient des recommandations.`,
      };
    },
  },
  paAmoxChild: {
    id: 'paAmoxChild', title: 'Endocardite : amoxicilline de l’enfant', claimIds: ['pa-esc-ie-regimen'],
    draw: (r) => {
      // Weights kept ≤ 40 kg: Table 6 of the published ESC 2023 PDF gives 50 mg/kg with no paediatric maximum (checked 2026-12-04).
      const w = int(r, 8, 40, 2);
      const mg = 50 * w;
      return {
        question: `ESC 2023 : amoxicilline 50 mg/kg per os chez l’enfant, dose unique 30 à 60 min avant le geste. Enfant à haut risque, ${w} kg, extraction dentaire. Dose, en mg ?`,
        answer: mg, unit: 'mg', tolerance: 1,
        formula: 'Dose = 50 × poids (mg)',
        solution: `50 × ${w} = ${mg} mg. Le tableau 6 de l’ESC 2023 ne donne pas de maximum chez l’enfant ; la dose de l’adulte est de 2 g.`,
      };
    },
  },
  paRocuRsi: {
    id: 'paRocuRsi', title: 'Rocuronium en séquence rapide : volume', claimIds: ['pa-rcp-rocuronium-organ'],
    draw: (r) => {
      const w = int(r, 45, 110, 5);
      const dose = pick(r, [1.0, 0.6]);
      const ml = (dose * w) / 10;
      const ctx = dose === 1.0 ? 'sans atteinte hépatique ni rénale' : 'insuffisant rénal, chez qui une action prolongée est attendue';
      return {
        question: `Rocuronium à 10 mg/mL. Séquence rapide chez un patient de ${w} kg, ${ctx}. RCP : ${fmt(dose, 1)} mg/kg. Volume à injecter, en mL ?`,
        answer: ml, unit: 'mL', tolerance: 0.1,
        formula: 'Volume (mL) = dose (mg/kg) × poids ÷ 10 mg/mL',
        solution: `${fmt(dose, 1)} × ${w} = ${fmt(dose * w)} mg ; ÷ 10 = ${fmt(ml, 1)} mL.${dose === 0.6 ? ' Avec 0,6 mg/kg, le RCP prévient que les conditions d’intubation peuvent ne pas être adéquates à 90 secondes.' : ' Le RCP annonce des conditions adéquates dans les 60 secondes chez la plupart des patients.'}`,
      };
    },
  },
  paSuxDose: {
    id: 'paSuxDose', title: 'Suxaméthonium : dose et volume', claimIds: ['pa-rcp-sux-dose-prolonged'],
    draw: (r) => {
      const w = int(r, 45, 110, 5);
      const ml = w / 50;
      return {
        question: `Célocurine à 50 mg/mL. RCP : 1 mg/kg IV permet l’intubation en 30 à 60 secondes chez l’adulte. Patient de ${w} kg, sans contre-indication. Volume pour 1 mg/kg, en mL ?`,
        answer: ml, unit: 'mL', tolerance: 0.05,
        formula: 'Volume (mL) = 1 mg/kg × poids ÷ 50 mg/mL',
        solution: `1 × ${w} = ${w} mg ; ${w} ÷ 50 = ${fmt(ml, 1)} mL. Vérifier d’abord l’absence d’hyperkaliémie et de fuite potassique (brûlure étendue, crush, dénervation).`,
      };
    },
  },
};
