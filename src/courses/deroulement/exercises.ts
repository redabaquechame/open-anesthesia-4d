/** Calculation exercises of the conduct-of-anaesthesia course. */
import { fmt } from '../helpers';
import type { Exercise } from '../types';

/** Apfel simplified score: 0 to 4 factors → about 10, 20, 40, 60, 80 % (claim dr-ponv-apfel-risk). */
const RISK = [10, 20, 40, 60, 80];
const YES = ['femme', 'avec un antécédent de NVPO ou de mal des transports', 'non fumeur', 'avec des opioïdes prévus en postopératoire'] as const;
const NO = ['homme', 'sans antécédent de NVPO ni de mal des transports', 'fumeur', 'sans opioïde prévu en postopératoire'] as const;

export const DEROULEMENT_EXERCISES: Record<string, Exercise> = {
  drApfel: {
    id: 'drApfel', title: 'Risque de NVPO (score d’Apfel)', claimIds: ['dr-ponv-apfel-risk'],
    draw: (r) => {
      const flags = YES.map(() => r() < 0.5);
      const n = flags.filter(Boolean).length;
      const described = flags.map((f, i) => (f ? YES[i] : NO[i]));
      return {
        question: `Adulte : ${described.join(' ; ')}. Score d’Apfel simplifié : de 0 à 4 facteurs, le risque est d’environ 10, 20, 40, 60 et 80 %. Quel est son risque approximatif de NVPO, en % ?`,
        answer: RISK[n], unit: '%', tolerance: 5,
        formula: 'Compter les facteurs (sexe féminin, antécédent de NVPO ou de mal des transports, non-fumeur, opioïdes postopératoires), puis lire le risque',
        solution: `${n} facteur${n > 1 ? 's' : ''} : risque d’environ ${fmt(RISK[n])} %. Avec au moins un facteur, une prophylaxie multimodale est proposée (consensus 2020).`,
      };
    },
  },
};
