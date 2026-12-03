/**
 * Calculation exercises of the crises course. They apply the cited sources' limits to a weight: they are
 * arithmetic, never a prescription.
 */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

export const CRISES_EXERCISES: Record<string, Exercise> = {
  crLipid: {
    id: 'crLipid', title: 'Émulsion lipidique à 20 %', claimIds: ['cr-last-qrh-3-10-lipid-regimen'],
    draw: (r) => {
      const w = int(r, 40, 70, 5);
      if (r() < 0.5) {
        const v = 1.5 * w;
        return {
          question: `Toxicité des anesthésiques locaux, patient de ${w} kg. Fiche QRH 3-10 : bolus initial d’émulsion lipidique à 20 % de 1,5 mL/kg. Volume du bolus, en mL ?`,
          answer: v, unit: 'mL', tolerance: 1,
          formula: 'Bolus (mL) = 1,5 mL/kg × poids (kg), injecté en 2 à 3 minutes',
          solution: `1,5 × ${w} = ${fmt(v, 1)} mL (environ 100 mL pour 70 kg). Le bolus se répète à 5 et 10 min si la stabilité n’est pas rétablie.`,
        };
      }
      const v = 12 * w;
      return {
        question: `Patient de ${w} kg. Fiche QRH 3-10 : dose cumulée maximale d’émulsion lipidique de 12 mL/kg. Volume maximal cumulé, en mL ?`,
        answer: v, unit: 'mL', tolerance: 5,
        formula: 'Dose cumulée maximale (mL) = 12 mL/kg × poids (kg)',
        solution: `12 × ${w} = ${fmt(v)} mL (840 mL pour 70 kg).`,
      };
    },
  },
  crLidocaine: {
    id: 'crLidocaine', title: 'Dose maximale de lidocaïne', claimIds: ['cr-la-label-lidocaine-limits'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const adr = r() < 0.5;
      const perKg = adr ? 7 : 4.5;
      const cap = adr ? 500 : 300;
      const v = Math.min(perKg * w, cap);
      return {
        question: `Notice américaine de la lidocaïne, adulte sain de ${w} kg, ${adr ? 'avec' : 'sans'} épinéphrine : dose individuelle maximale de ${fmt(perKg, adr ? 0 : 1)} mg/kg et, en général, pas plus de ${cap} mg. Dose maximale à retenir, en mg ?`,
        answer: v, unit: 'mg', tolerance: 5,
        formula: `Dose maximale = ${fmt(perKg, adr ? 0 : 1)} mg/kg × poids, plafonnée à ${cap} mg`,
        solution: `${fmt(perKg, adr ? 0 : 1)} × ${w} = ${fmt(perKg * w)} mg ; le plafond de ${cap} mg ${perKg * w > cap ? 'est plus bas : on retient ' + cap : 'n’est pas atteint'} → ${fmt(v)} mg. À 1 % (10 mg/mL), cela fait ${fmt(v / 10, 1)} mL. Ce sont les valeurs de la notice américaine : les notices française et marocaine fixent des limites par technique, et c’est la notice du produit utilisé qui s’applique.`,
      };
    },
  },
  crDantrolene: {
    id: 'crDantrolene', title: 'Dose initiale de dantrolène (EMHG 2024)', claimIds: ['cr-mh-emhg2024-dantrolene-dose'],
    draw: (r) => {
      const w = pick(r, [50, 60, 70, 80, 90, 100, 120, 140, 150]);
      const per = pick(r, [2, 2.5]);
      const v = Math.min(per * w, 300);
      return {
        question: `EMHG 2024 : dantrolène de ${fmt(per, 1)} mg/kg IV sur le poids réel, au plus 300 mg par dose. Patient de ${w} kg. Dose initiale selon ce schéma, en mg ?`,
        answer: v, unit: 'mg', tolerance: 5,
        formula: 'Dose = dose par kg × poids réel, plafonnée à 300 mg par dose',
        solution: `${fmt(per, 1)} × ${w} = ${fmt(per * w)} mg${per * w > 300 ? ' ; le plafond de 300 mg par dose s’applique' : ''} → ${fmt(v)} mg. D’autres sources donnent d’autres schémas : suivez celui de votre établissement.`,
      };
    },
  },
};
