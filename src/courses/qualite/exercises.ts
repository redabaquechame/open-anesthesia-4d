/** Calculation exercises of the qualite course. Arithmetic on sourced numbers only (each exercise names its claim). */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

const DAYS = ['lundi', 'mardi', 'mercredi'] as const;

export const QUALITE_EXERCISES: Record<string, Exercise> = {
  qlHaynes: {
    id: 'qlHaynes', title: 'Check-list : décès associés à la baisse de mortalité (Haynes 2009)', claimIds: ['dr-who-checklist-outcomes-haynes'],
    draw: (r) => {
      const n = int(r, 1000, 12000, 500);
      const answer = (n * (1.5 - 0.8)) / 100;
      return {
        question: `Haynes 2009 : mortalité de 1,5 % avant et 0,8 % après l’introduction de la check-list. Pour ${n} patients opérés, combien de décès en moins correspondent à cette différence ?`,
        answer, unit: 'décès', tolerance: 0.5,
        formula: 'Décès en moins = patients × (1,5 − 0,8) / 100',
        solution: `${n} × 0,7 / 100 = ${fmt(answer, 1)} décès. Étude avant-après : c’est une association, pas la preuve que la check-list seule explique la baisse.`,
      };
    },
  },
  qlAmorExpected: {
    id: 'qlAmorExpected', title: 'Erreurs médicamenteuses attendues (incidence marocaine 1/575)', claimIds: ['ma-amor-incidence'],
    draw: (r) => {
      const n = int(r, 2000, 20000, 500);
      const answer = n / 575;
      return {
        question: `L’enquête des CHU marocains (Amor 2012) a trouvé environ 1 erreur médicamenteuse déclarée pour 575 anesthésies. Votre bloc réalise ${n} anesthésies par an. Combien d’erreurs déclarées attendre à la même incidence ?`,
        answer, unit: 'erreurs', tolerance: 0.3,
        formula: 'Erreurs attendues = anesthésies / 575',
        solution: `${n} / 575 = ${fmt(answer, 1)} erreurs par an. Ce sont des erreurs déclarées : le chiffre réel peut être plus élevé.`,
      };
    },
  },
  qlTpeHours: {
    id: 'qlTpeHours', title: 'AES : heures restantes avant la limite de 48 h du TPE', claimIds: ['ql-has-tpe-timing'],
    draw: (r) => {
      const start = int(r, 0, 23);
      const elapsed = int(r, 1, 44);
      const total = start + elapsed;
      const day = DAYS[Math.floor(total / 24)];
      const now = total % 24;
      const answer = 48 - elapsed;
      return {
        question: `Piqûre accidentelle le lundi à ${start} h. La personne exposée consulte le ${day} à ${now} h. Selon la HAS 2024, le TPE peut être débuté jusqu’à 48 h après l’exposition. Combien d’heures reste-t-il avant cette limite ?`,
        answer, unit: 'h', tolerance: 0.5,
        formula: 'Heures restantes = 48 − heures écoulées depuis l’exposition',
        solution: `${elapsed} h se sont écoulées : il reste 48 − ${elapsed} = ${answer} h. L’idéal est de débuter dans les 4 h ; au-delà de 48 h, aucune protection significative n’est montrée.`,
      };
    },
  },
  qlCompressions: {
    id: 'qlCompressions', title: 'Nombre de compressions thoraciques', claimIds: ['ql-erc25-bls-compressions'],
    draw: (r) => {
      const rate = pick(r, [100, 105, 110, 115, 120] as const);
      const min = int(r, 2, 10);
      const answer = rate * min;
      return {
        question: `Sauveteur non formé aux insufflations : compressions continues à ${rate} par minute (ERC 2025 : 100 à 120/min) pendant ${min} minutes, sans interruption. Combien de compressions a-t-il réalisées ?`,
        answer, unit: 'compressions', tolerance: 1,
        formula: 'Compressions = fréquence × durée',
        solution: `${rate} × ${min} = ${answer} compressions.`,
      };
    },
  },
  qlTxaRate: {
    id: 'qlTxaRate', title: 'Acide tranexamique : débit de la perfusion de 8 h', claimIds: ['ql-smmu-haemostasis'],
    draw: (r) => {
      const vol = pick(r, [40, 48, 50, 100] as const);
      const answer = vol / 8;
      return {
        question: `Traumatisé en catastrophe (SMMU/SMAAR 2023) : après le bolus, 1 g d’acide tranexamique sur 8 heures. Le gramme est dilué dans un volume total de ${vol} mL. Quel débit régler, en mL/h ?`,
        answer, unit: 'mL/h', tolerance: 0.2,
        formula: 'Débit = volume total / 8 h',
        solution: `${vol} / 8 = ${fmt(answer, 2)} mL/h, soit 125 mg/h.`,
      };
    },
  },
};
