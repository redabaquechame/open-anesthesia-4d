/**
 * Calculation exercises of the « Soins infirmiers en réanimation » course. They are arithmetic on the dilutions
 * and rules of the cited texts (Marrakech ICU protocol book 2018, SRLF sheets 4 and 8, AARC 2022); the numbers are
 * drawn at random and are never a prescription. The unit conversion uses 1 mmHg = 1,333 mbar (physical definition).
 */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

const MBAR_PER_MMHG = 1.333;

export const SOINS_REA_EXERCISES: Record<string, Exercise> = {
  srVacuum: {
    id: 'srVacuum', title: 'Dépression d’aspiration : millibars et mmHg', claimIds: ['sr-asp-srlf', 'sr-asp-aarc'],
    draw: (r) => {
      const toMmHg = r() < 0.5;
      if (toMmHg) {
        const mbar = int(r, 80, 300, 10);
        const mmhg = mbar / MBAR_PER_MMHG;
        return {
          question: `Le vacuomètre mural affiche une dépression de ${mbar} mbar. Combien cela fait-il en mmHg ?`,
          answer: mmhg, unit: 'mmHg', tolerance: 1,
          formula: 'mmHg = mbar ÷ 1,333',
          solution: `${mbar} ÷ 1,333 = ${fmt(mmhg, 0)} mmHg. ${mbar <= 200 ? 'Dans la plage de 80 à 200 mbar de la fiche SRLF n°4' : 'Au-dessus des 200 mbar de la fiche SRLF n°4'} ; ${mmhg < 200 ? 'sous' : 'au-delà de'} la limite adulte de l’AARC 2022 (−200 mmHg).`,
        };
      }
      const mmhg = pick(r, [100, 120, 150, 200, 250, 300, 400]);
      const mbar = mmhg * MBAR_PER_MMHG;
      return {
        question: `Un protocole donne une dépression de ${mmhg} mmHg. Combien cela fait-il en millibars, l’unité de la fiche SRLF n°4 ?`,
        answer: mbar, unit: 'mbar', tolerance: 1.5,
        formula: 'mbar = mmHg × 1,333',
        solution: `${mmhg} × 1,333 = ${fmt(mbar, 0)} mbar. ${mbar <= 200 ? 'Dans la plage de 80 à 200 mbar de la SRLF.' : 'Au-delà des 200 mbar de la SRLF.'} ${mmhg > 200 ? 'Au-delà aussi de la limite adulte de l’AARC 2022 (−200 mmHg) : c’est le cas du « maximum 400 mmHg » de la thèse de Fès.' : 'Sous la limite adulte de l’AARC 2022 (−200 mmHg).'}`,
      };
    },
  },
  srNoreRate: {
    id: 'srNoreRate', title: 'Noradrénaline : du mg/h au mL/h', claimIds: ['sr-pse-ma-dilution'],
    draw: (r) => {
      const dose = int(r, 1, 8) * 0.5;
      const rate = dose / 0.5;
      return {
        question: `Seringue de noradrénaline préparée selon le livret de Marrakech : 16 mg dans 32 mL de SG 5 %. Prescription : ${fmt(dose, 1)} mg/h. Débit du pousse-seringue, en mL/h ?`,
        answer: rate, unit: 'mL/h', tolerance: 0.05,
        formula: 'Concentration = 16 mg ÷ 32 mL = 0,5 mg/mL ; débit (mL/h) = dose (mg/h) ÷ 0,5',
        solution: `16 ÷ 32 = 0,5 mg/mL ; ${fmt(dose, 1)} ÷ 0,5 = ${fmt(rate, 0)} mL/h. Le livret débute à 0,5 mg/h (1 mL/h) et augmente par paliers de 0,5 mg (1 mL/h).`,
      };
    },
  },
  srNoreDose: {
    id: 'srNoreDose', title: 'Noradrénaline : du mL/h au µg/kg/min', claimIds: ['sr-pse-ma-dilution'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const rate = int(r, 1, 6);
      const ugkgmin = (rate * 500) / 60 / w;
      return {
        question: `Patient de ${w} kg, noradrénaline à 0,5 mg/mL (16 mg dans 32 mL) qui passe à ${rate} mL/h. Dose en µg/kg/min ?`,
        answer: ugkgmin, unit: 'µg/kg/min', tolerance: 0.005,
        formula: 'µg/kg/min = débit (mL/h) × 500 µg/mL ÷ 60 ÷ poids (kg)',
        solution: `${rate} mL/h × 500 µg/mL = ${rate * 500} µg/h ; ÷ 60 = ${fmt((rate * 500) / 60, 1)} µg/min ; ÷ ${w} kg = ${fmt(ugkgmin, 2)} µg/kg/min.`,
      };
    },
  },
  srDobuVolume: {
    id: 'srDobuVolume', title: 'Dobutamine : la règle « poids × 3 »', claimIds: ['sr-pse-ma-dilution'],
    draw: (r) => {
      const w = int(r, 40, 100, 5);
      const mg = w * 3;
      const ml = (mg * 20) / 250;
      return {
        question: `Règle du livret de Marrakech : poids × 3 mg de dobutamine complétés à 50 mL. Patient de ${w} kg, flacon de 250 mg/20 mL. Combien de mL de dobutamine prélevez-vous ?`,
        answer: ml, unit: 'mL', tolerance: 0.1,
        formula: 'mg = poids × 3 ; mL de dobutamine = mg ÷ 12,5 (250 mg/20 mL)',
        solution: `${w} × 3 = ${mg} mg ; 250 mg/20 mL = 12,5 mg/mL ; ${mg} ÷ 12,5 = ${fmt(ml, 1)} mL, complétés à 50 mL de sérum physiologique. Avec cette seringue, le débit en mL/h égale la dose en µg/kg/min (exemple du livret : 60 kg, 14 mL, 8 µg/kg/min = 8 mL/h).`,
      };
    },
  },
  srRelayTime: {
    id: 'srRelayTime', title: 'Quand préparer le relais ?', claimIds: ['sr-pse-relay-srlf'],
    draw: (r) => {
      const rate = int(r, 2, 8);
      const left = rate * int(r, 5, 16) / 4 + rate;
      const hours = left / rate;
      const minutes = (hours - 1) * 60;
      return {
        question: `Il reste ${fmt(left, 1)} mL dans la seringue de noradrénaline, qui passe à ${rate} mL/h. Selon la fiche SRLF n°8, dans combien de minutes au plus tard le relais doit-il être prêt ?`,
        answer: minutes, unit: 'min', tolerance: 1,
        formula: 'Durée restante = volume ÷ débit ; anticiper le changement au moins 1 h avant la fin',
        solution: `${fmt(left, 1)} ÷ ${rate} = ${fmt(hours, 2)} h avant la fin de la seringue ; moins 1 h d’anticipation = ${fmt(minutes, 0)} min.`,
      };
    },
  },
};
