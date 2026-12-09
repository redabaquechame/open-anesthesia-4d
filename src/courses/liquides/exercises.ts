/**
 * Calculation exercises of the « Liquides, électrolytes et équilibre acide-base » course, part A. They are arithmetic
 * on the figures of the cited texts (Moroccan newborn guide 2016, SFAR 2024 adult and paediatric, ERAS 2018,
 * ESICM 2025, NICE NG29, WHO plans published by MSF); the numbers are drawn at random and are never a prescription.
 */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

/** Moroccan newborn guide 2016: one 10 mL ampoule of 10 % NaCl = 17 mEq, of 10 % KCl = 13 mEq. */
const NA_PER_ML = 1.7;
const K_PER_ML = 1.3;

export const LIQUIDES_EXERCISES: Record<string, Exercise> = {
  lqNaAmpoule: {
    id: 'lqNaAmpoule', title: 'Sodium : des mmol aux mL de NaCl 10 %', claimIds: ['lq-ma-ampoules'],
    draw: (r) => {
      const toMl = r() < 0.6;
      if (toMl) {
        const mmol = int(r, 5, 60);
        const ml = mmol / NA_PER_ML;
        return {
          question: `Il faut ajouter ${mmol} mmol de sodium dans une perfusion. Combien de mL de NaCl 10 % (ampoule de 10 mL = 17 mEq) ?`,
          answer: ml, unit: 'mL', tolerance: 0.2,
          formula: 'mL = mmol ÷ 1,7 (17 mEq pour 10 mL ; 1 mEq = 1 mmol pour le sodium)',
          solution: `${mmol} ÷ 1,7 = ${fmt(ml, 1)} mL, soit ${fmt(ml / 10, 1)} ampoule(s) de 10 mL. Vérifier que l’ampoule est bien à 10 %.`,
        };
      }
      const amp = pick(r, [0.5, 1, 1.5, 2, 3, 4]);
      const mmol = amp * 17;
      return {
        question: `On a ajouté ${fmt(amp, 1)} ampoule(s) de NaCl 10 % de 10 mL dans une poche. Combien de mmol de sodium cela apporte-t-il ?`,
        answer: mmol, unit: 'mmol', tolerance: 0.5,
        formula: 'mmol = ampoules × 17',
        solution: `${fmt(amp, 1)} × 17 = ${fmt(mmol, 1)} mmol de sodium (et autant de chlore).`,
      };
    },
  },
  lqKAmpoule: {
    id: 'lqKAmpoule', title: 'Potassium : des mmol aux mL de KCl 10 %', claimIds: ['lq-ma-ampoules'],
    draw: (r) => {
      const mmol = int(r, 2, 40);
      const ml = mmol / K_PER_ML;
      return {
        question: `Prescription : ${mmol} mmol de potassium à ajouter dans la perfusion. Combien de mL de KCl 10 % (ampoule de 10 mL = 13 mEq) ?`,
        answer: ml, unit: 'mL', tolerance: 0.2,
        formula: 'mL = mmol ÷ 1,3 (13 mEq pour 10 mL ; 1 mEq = 1 mmol pour le potassium)',
        solution: `${mmol} ÷ 1,3 = ${fmt(ml, 1)} mL de KCl 10 %. Avec une ampoule à 20 % (5 mL), le volume serait divisé par deux : lire l’étiquette avant de prélever.`,
      };
    },
  },
  lqHrRr: {
    id: 'lqHrRr', title: 'VPP interprétable ? Le rapport FC/FR', claimIds: ['lq-sfar24-bolus'],
    draw: (r) => {
      const rr = int(r, 10, 22);
      const hr = 3.6 * rr;
      return {
        question: `Patient ventilé au bloc, fréquence respiratoire ${rr}/min. Au-dessus de quelle fréquence cardiaque la variation de pression pulsée devient-elle interprétable (critère SFAR 2024 FC/FR > 3,6) ?`,
        answer: hr, unit: 'battements/min', tolerance: 0.5,
        formula: 'FC minimale = 3,6 × FR',
        solution: `3,6 × ${rr} = ${fmt(hr, 1)} battements/min. Il faut aussi un rythme régulier et un volume courant de 8 mL/kg de poids idéal.`,
      };
    },
  },
  lqErasRate: {
    id: 'lqErasRate', title: 'Cristalloïdes peropératoires selon l’ERAS', claimIds: ['lq-eras18-fluids'],
    draw: (r) => {
      const kg = int(r, 50, 100, 5);
      const rate = pick(r, [1, 2, 3, 4]);
      const h = pick(r, [2, 3, 4, 5]);
      const ml = kg * rate * h;
      return {
        question: `Colectomie de ${h} heures chez un patient de ${kg} kg, cristalloïdes à ${rate} mL/kg/h (fourchette ERAS 1 à 4). Volume total, en mL ?`,
        answer: ml, unit: 'mL', tolerance: 5,
        formula: 'Volume = poids × débit (mL/kg/h) × durée (h)',
        solution: `${kg} × ${rate} × ${h} = ${ml} mL, sans compter les bolus guidés par le VES chez le patient à haut risque.`,
      };
    },
  },
  lqThirtyMlKg: {
    id: 'lqThirtyMlKg', title: 'Le plafond de 30 mL/kg', claimIds: ['lq-esicm25-sepsis', 'lq-ma-smmu-trauma'],
    draw: (r) => {
      const kg = int(r, 45, 110, 5);
      const ml = 30 * kg;
      return {
        question: `Adulte de ${kg} kg en choc septique, phase initiale. Quel volume représente le plafond « jusqu’à 30 mL/kg » de l’ESICM 2025, en mL ?`,
        answer: ml, unit: 'mL', tolerance: 5,
        formula: 'Volume = 30 × poids',
        solution: `30 × ${kg} = ${ml} mL. C’est un maximum, à donner en réévaluant ; la HAS 2025 demande d’individualiser plutôt que de donner 30 mL/kg à tous ; chez le traumatisé, le texte marocain SMMU/SMAAR fixe aussi 30 mL/kg au maximum.`,
      };
    },
  },
  lqHollidaySegar: {
    id: 'lqHollidaySegar', title: 'Entretien de l’enfant : Holliday-Segar', claimIds: ['lq-nice-maintenance'],
    draw: (r) => {
      const kg = int(r, 3, 45);
      const perDay = kg <= 10 ? 100 * kg : kg <= 20 ? 1000 + 50 * (kg - 10) : 1500 + 20 * (kg - 20);
      const perHour = r() < 0.5;
      const steps = kg <= 10 ? `${kg} × 100` : kg <= 20 ? `10 × 100 + ${kg - 10} × 50` : `10 × 100 + 10 × 50 + ${kg - 20} × 20`;
      return perHour
        ? {
          question: `Enfant de ${kg} kg à jeun, perfusion d’entretien selon Holliday-Segar (NICE NG29). Débit horaire, en mL/h ?`,
          answer: perDay / 24, unit: 'mL/h', tolerance: 0.5,
          formula: '100 mL/kg/j (10 premiers kg) + 50 mL/kg/j (10 suivants) + 20 mL/kg/j au-delà, puis ÷ 24',
          solution: `${steps} = ${perDay} mL/j ; ÷ 24 = ${fmt(perDay / 24, 1)} mL/h. Soluté isotonique (131 à 154 mmol/L de sodium), ionogramme au moins toutes les 24 heures.`,
        }
        : {
          question: `Enfant de ${kg} kg, perfusion d’entretien selon Holliday-Segar (NICE NG29). Volume sur 24 heures, en mL ?`,
          answer: perDay, unit: 'mL', tolerance: 5,
          formula: '100 mL/kg/j (10 premiers kg) + 50 mL/kg/j (10 suivants) + 20 mL/kg/j au-delà',
          solution: `${steps} = ${perDay} mL/j.${perDay > 2000 ? ' La NICE rappelle qu’une fille dépasse rarement 2 000 mL/j et un garçon 2 500 mL/j.' : ''}`,
        };
    },
  },
  lqPlanC: {
    id: 'lqPlanC', title: 'Déshydratation sévère : plan C de l’OMS', claimIds: ['lq-who-plans'],
    draw: (r) => {
      const infant = r() < 0.5;
      const kg = infant ? int(r, 3, 9) : int(r, 9, 25);
      const first = r() < 0.5;
      const vol = (first ? 30 : 70) * kg;
      const hours = infant ? (first ? 1 : 5) : (first ? 0.5 : 2.5);
      const rate = vol / hours;
      const age = infant ? 'de 8 mois' : 'de 3 ans';
      const dur = hours === 0.5 ? '30 minutes' : hours === 2.5 ? '2 heures et demie' : hours === 1 ? '1 heure' : '5 heures';
      return {
        question: `Enfant ${age}, ${kg} kg, déshydratation sévère. Plan C de l’OMS, ${first ? 'première phase (30 mL/kg)' : 'deuxième phase (70 mL/kg)'} : débit de Ringer lactate, en mL/h ?`,
        answer: rate, unit: 'mL/h', tolerance: 1,
        formula: `Volume = ${first ? 30 : 70} × poids ; durée ${infant ? 'avant 12 mois : 1 h puis 5 h' : 'à partir de 12 mois : 30 min puis 2 h 30'} ; débit = volume ÷ durée`,
        solution: `${first ? 30 : 70} × ${kg} = ${vol} mL en ${dur} : ${vol} ÷ ${fmt(hours, 1)} = ${fmt(rate, 0)} mL/h. Surveiller la surcharge (FR +10/min, FC +20/min).`,
      };
    },
  },
  lqPedBolus: {
    id: 'lqPedBolus', title: 'Bolus de l’enfant au bloc (SFAR 2024)', claimIds: ['lq-sfar24p-fluids'],
    draw: (r) => {
      const kg = int(r, 3, 45);
      const ml = Math.min(10 * kg, 250);
      return {
        question: `Enfant de ${kg} kg au bloc, hypovolémie : volume d’un bolus de cristalloïde selon la SFAR 2024 (10 mL/kg, au plus 250 mL), en mL ?`,
        answer: ml, unit: 'mL', tolerance: 2,
        formula: 'Bolus = 10 × poids, plafonné à 250 mL, en moins de 10 minutes',
        solution: `10 × ${kg} = ${10 * kg} mL${10 * kg > 250 ? ', plafonné à 250 mL' : ''} : ${ml} mL en moins de 10 minutes, puis réévaluer.`,
      };
    },
  },
};
