/** Calculation exercises of the conduct-of-anaesthesia course. */
import { fmt } from '../helpers';
import type { Exercise } from '../types';

/** Apfel simplified score: 0 to 4 factors → about 10, 20, 40, 60, 80 % (claim dr-ponv-apfel-risk). */
const RISK = [10, 20, 40, 60, 80];
const FACTORS = ['de sexe féminin', 'avec un antécédent de NVPO ou de mal des transports', 'non fumeur', 'qui recevra des opioïdes en postopératoire'] as const;

export const DEROULEMENT_EXERCISES: Record<string, Exercise> = {
  drApfel: {
    id: 'drApfel', title: 'Risque de NVPO (score d’Apfel)', claimIds: ['dr-ponv-apfel-risk'],
    draw: (r) => {
      const flags = FACTORS.map(() => r() < 0.5);
      if (!flags.some(Boolean)) flags[Math.floor(r() * 4)] = true;
      const n = flags.filter(Boolean).length;
      const present = FACTORS.filter((_, i) => flags[i]);
      return {
        question: `Adulte ${present.join(', ')}. Score d’Apfel simplifié : de 0 à 4 facteurs, le risque est d’environ 10, 20, 40, 60 et 80 %. Quel est son risque approximatif de NVPO, en % ?`,
        answer: RISK[n], unit: '%', tolerance: 5,
        formula: 'Compter les facteurs (sexe féminin, antécédent de NVPO ou de mal des transports, non-fumeur, opioïdes postopératoires), puis lire le risque',
        solution: `${n} facteur${n > 1 ? 's' : ''} : risque d’environ ${fmt(RISK[n])} %. Avec au moins un facteur, une prophylaxie multimodale est proposée.`,
      };
    },
  },
};
