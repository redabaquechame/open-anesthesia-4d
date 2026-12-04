/** Calculation exercises of the terrain course. Arithmetic on the sourced formulas: the protocol of the service decides the dose. */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

/** Holliday-Segar « 4-2-1 » hourly rule (claim te-ped-holliday-ma). */
const holliday = (kg: number) => (kg <= 10 ? 4 * kg : kg <= 20 ? 40 + 2 * (kg - 10) : 60 + (kg - 20));

export const TERRAIN_EXERCISES: Record<string, Exercise> = {
  teTubeId: {
    id: 'teTubeId', title: 'Diamètre de la sonde d’intubation de l’enfant', claimIds: ['te-ped-tube-ma'],
    draw: (r) => {
      const age = int(r, 2, 10);
      const cuffed = r() < 0.5;
      const id = age / 4 + (cuffed ? 3.5 : 4);
      return {
        question: `Enfant de ${age} ans. Diamètre interne d’une sonde ${cuffed ? 'à ballonnet' : 'sans ballonnet'} par la formule du Guide marocain des urgences pédiatriques 2018, en mm ?`,
        answer: id, unit: 'mm', tolerance: 0.05,
        formula: cuffed ? 'Avec ballonnet : (âge en années / 4) + 3,5' : 'Sans ballonnet : (âge en années / 4) + 4',
        solution: `${age} / 4 + ${cuffed ? '3,5' : '4'} = ${fmt(id, 2)} mm. On prend la taille disponible la plus proche et on prépare la taille au-dessus et en dessous ; repère oral (âge / 2) + 12 = ${fmt(age / 2 + 12, 0)} cm.`,
      };
    },
  },
  teHolliday: {
    id: 'teHolliday', title: 'Besoins d’entretien de l’enfant (règle des 4-2-1)', claimIds: ['te-ped-holliday-ma'],
    draw: (r) => {
      const kg = int(r, 3, 60);
      const mlh = holliday(kg);
      const detail = kg <= 10 ? `4 × ${kg}` : kg <= 20 ? `40 + 2 × (${kg} − 10)` : `60 + 1 × (${kg} − 20)`;
      return {
        question: `Enfant de ${kg} kg. Besoins d’entretien horaires par la règle des 4-2-1 (Guide marocain 2018), en mL/h ?`,
        answer: mlh, unit: 'mL/h', tolerance: 0.5,
        formula: '0-10 kg : 4 mL/kg/h ; 10-20 kg : 40 mL + 2 mL/kg/h au-delà de 10 ; > 20 kg : 60 mL + 1 mL/kg/h au-delà de 20',
        solution: `${detail} = ${fmt(mlh)} mL/h. Au bloc, le soluté dépend de l’âge (RPP SFAR/ADARPEF 2023 : glucosé 1 % balancé chez le nourrisson et le jeune enfant).`,
      };
    },
  },
  teAdrenalineVol: {
    id: 'teAdrenalineVol', title: 'Adrénaline de l’arrêt cardiaque de l’enfant', claimIds: ['te-ped-acr-ma'],
    draw: (r) => {
      const kg = int(r, 3, 40);
      const ml = kg * 0.1;
      return {
        question: `Arrêt cardiaque, enfant de ${kg} kg. Ampoule d’adrénaline de 1 mg diluée avec 9 mL de sérum physiologique (10 mL au total). Volume à injecter pour 10 µg/kg (Guide marocain 2018), en mL ?`,
        answer: ml, unit: 'mL', tolerance: 0.05,
        formula: '1 mg dans 10 mL = 100 µg/mL ; volume = 10 µg/kg × poids / 100 = 0,1 mL/kg × poids',
        solution: `${kg} × 10 = ${fmt(kg * 10)} µg, soit ${fmt(ml, 1)} mL de la solution à 100 µg/mL, toutes les 3 à 5 minutes.`,
      };
    },
  },
  teObIbw: {
    id: 'teObIbw', title: 'Poids idéal et volume courant de l’obèse', claimIds: ['te-ob-weights', 'te-ob-vt'],
    draw: (r) => {
      const man = r() < 0.5;
      const h = int(r, 150, 195);
      const kg = int(r, 100, 190);
      const ibw = h - (man ? 100 : 105);
      return {
        question: `${man ? 'Homme' : 'Femme'} de ${h} cm et ${kg} kg. Poids idéal selon l’Association of Anaesthetists 2015, en kg ?`,
        answer: ibw, unit: 'kg', tolerance: 0.5,
        formula: `Poids idéal = taille (cm) − ${man ? '100 (homme)' : '105 (femme)'}`,
        solution: `${h} − ${man ? 100 : 105} = ${fmt(ibw)} kg. Volume courant initial 5 à 7 mL/kg de ce poids : ${fmt(5 * ibw)} à ${fmt(7 * ibw)} mL, pas ${fmt(5 * kg)} à ${fmt(7 * kg)} mL sur le poids réel.`,
      };
    },
  },
  teHba1c: {
    id: 'teHba1c', title: 'De l’HbA1c à la glycémie moyenne', claimIds: ['te-dia-hba1c-formula', 'te-dia-hba1c'],
    draw: (r) => {
      const a = int(r, 50, 120) / 10;
      const g = (28.7 * a - 46.7) / 100;
      return {
        question: `HbA1c ${fmt(a, 1)} %. Glycémie moyenne des 3 derniers mois par la formule de la SFAR/SFD 2018, en g/L ?`,
        answer: g, unit: 'g/L', tolerance: 0.02,
        formula: 'Glycémie moyenne (g/L) = [(28,7 × HbA1c %) − 46,7] / 100',
        solution: `(28,7 × ${fmt(a, 1)} − 46,7) / 100 = ${fmt(g, 2)} g/L.${a > 9 ? ' HbA1c > 9 % : la SFAR/SFD propose de reporter une chirurgie non urgente.' : ''}`,
      };
    },
  },
  teCesRate: {
    id: 'teCesRate', title: 'Débit de vasoconstricteur pour la césarienne', claimIds: ['te-ces-doses'],
    draw: (r) => {
      const phenyl = r() < 0.5;
      const c = phenyl ? pick(r, [25, 50, 100] as const) : pick(r, [4, 5, 10, 20] as const);
      const perMin = phenyl ? 50 : 5;
      const mlh = (perMin * 60) / c;
      const drug = phenyl ? 'phényléphrine' : 'noradrénaline (tartrate)';
      return {
        question: `Seringue de ${drug} à ${c} µg/mL. Débit de départ de la RFE SFAR 2024 : ${perMin} µg/min. Vitesse du pousse-seringue, en mL/h ?`,
        answer: mlh, unit: 'mL/h', tolerance: 0.1,
        formula: 'mL/h = (µg/min × 60) / concentration (µg/mL)',
        solution: `${perMin} × 60 = ${fmt(perMin * 60)} µg/h ; ${fmt(perMin * 60)} / ${c} = ${fmt(mlh, 1)} mL/h.${phenyl ? '' : ' Concentration et débit en tartrate (1 mg de base = 2 mg de tartrate).'}`,
      };
    },
  },
};
