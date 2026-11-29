/** Calculation exercise of the airway course: counting the Langeron predictors of difficult mask ventilation. */
import type { Exercise } from '../types';

const FACTORS = ['âgé de plus de 55 ans', 'd’IMC supérieur à 26 kg/m²', 'barbu', 'édenté', 'ronfleur (antécédent de ronflement)'] as const;

export const AIRWAY_EXERCISES: Record<string, Exercise> = {
  awLangeron: {
    id: 'awLangeron', title: 'Facteurs de ventilation au masque difficile', claimIds: ['aw-langeron-dmv-predictors'],
    draw: (r) => {
      const flags = FACTORS.map(() => r() < 0.45);
      if (!flags.some(Boolean)) flags[Math.floor(r() * FACTORS.length)] = true;
      const n = flags.filter(Boolean).length;
      const present = FACTORS.filter((_, i) => flags[i]);
      return {
        question: `Patient ${present.join(', ')}. Facteurs indépendants de Langeron : âge supérieur à 55 ans, IMC supérieur à 26, barbe, édentation, antécédent de ronflement. Combien de facteurs présente-t-il ?`,
        answer: n, unit: 'facteur(s)', tolerance: 0.4,
        formula: 'Compter les facteurs présents parmi les cinq ; deux ou plus indiquent une forte probabilité',
        solution: `${n} facteur${n > 1 ? 's' : ''}. ${n >= 2 ? 'Deux facteurs ou plus : forte probabilité de ventilation au masque difficile (sensibilité 0,72, spécificité 0,73).' : 'Moins de deux facteurs : la probabilité est plus faible, mais un test négatif n’exclut pas la difficulté.'}`,
      };
    },
  },
};
