/** Calculation exercises of the intravenous course. They are arithmetic: the doses are never recommendations. */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

export const IV_EXERCISES: Record<string, Exercise> = {
  ivLoading: {
    id: 'ivLoading', title: 'Dose de charge', claimIds: ['iv-pk-loading-maintenance-formulas'],
    draw: (r) => {
      const v = int(r, 40, 200, 5) / 10;
      const c = int(r, 10, 60, 5) / 10;
      const mg = c * v;
      return {
        question: `Médicament fictif : volume central ${fmt(v, 1)} L. Cible plasmatique ${fmt(c, 1)} µg/mL (= mg/L). Dose de charge par la formule simplifiée, en mg ?`,
        answer: mg, unit: 'mg', tolerance: 0.5,
        formula: 'Dose de charge = concentration cible × volume central',
        solution: `${fmt(c, 1)} × ${fmt(v, 1)} = ${fmt(mg, 1)} mg. C’est un calcul simplifié (un seul compartiment), pas une posologie.`,
      };
    },
  },
  ivTopUp: {
    id: 'ivTopUp', title: 'Bolus complémentaire', claimIds: ['iv-pk-loading-maintenance-formulas'],
    draw: (r) => {
      const v = int(r, 40, 200, 5) / 10;
      const cur = int(r, 10, 40, 5) / 10;
      const next = cur + int(r, 5, 20, 5) / 10;
      const mg = (next - cur) * v;
      return {
        question: `Volume central ${fmt(v, 1)} L. La concentration estimée passe de ${fmt(cur, 1)} à ${fmt(next, 1)} µg/mL. Bolus complémentaire par la formule simplifiée, en mg ?`,
        answer: mg, unit: 'mg', tolerance: 0.5,
        formula: 'Bolus = (nouvelle concentration − concentration actuelle) × volume central',
        solution: `(${fmt(next, 1)} − ${fmt(cur, 1)}) × ${fmt(v, 1)} = ${fmt(mg, 1)} mg.`,
      };
    },
  },
  ivMaintenance: {
    id: 'ivMaintenance', title: 'Débit d’entretien à l’équilibre', claimIds: ['iv-pk-loading-maintenance-formulas'],
    draw: (r) => {
      const cl = int(r, 8, 30, 1) / 10;
      const c = int(r, 10, 60, 5) / 10;
      const rate = c * cl;
      return {
        question: `Médicament fictif : clairance ${fmt(cl, 1)} L/min, concentration cible ${fmt(c, 1)} µg/mL (= mg/L). Débit d’entretien à l’équilibre, en mg/min ?`,
        answer: rate, unit: 'mg/min', tolerance: 0.1,
        formula: 'Débit d’entretien = concentration × clairance',
        solution: `${fmt(c, 1)} × ${fmt(cl, 1)} = ${fmt(rate, 2)} mg/min.`,
      };
    },
  },
  ivPropofolVolume: {
    id: 'ivPropofolVolume', title: 'Volume de propofol à 10 mg/mL', claimIds: ['iv-propofol-induction-adult-fr'],
    draw: (r) => {
      const w = int(r, 45, 110, 5);
      const dose = pick(r, [1, 1.5, 2, 2.5]);
      const ml = (dose * w) / 10;
      return {
        question: `Propofol à 10 mg/mL. Patient de ${w} kg, dose retenue ${fmt(dose, 1)} mg/kg. Volume correspondant à la dose totale, en mL ?`,
        answer: ml, unit: 'mL', tolerance: 0.2,
        formula: 'Volume (mL) = dose (mg/kg) × poids (kg) ÷ concentration (mg/mL)',
        solution: `${fmt(dose, 1)} × ${w} = ${fmt(dose * w)} mg ; ${fmt(dose * w)} ÷ 10 = ${fmt(ml, 1)} mL. L’injection se fait par paliers jusqu’à la narcose : on n’injecte pas forcément tout.`,
      };
    },
  },
  ivNaloxone: {
    id: 'ivNaloxone', title: 'Naloxone diluée', claimIds: ['iv-naloxone-anaesthesia-fr'],
    draw: (r) => {
      const w = int(r, 45, 100, 5);
      const dose = pick(r, [1, 1.5, 2]);
      const ml = (dose * w) / 40;
      return {
        question: `Une ampoule de naloxone de 0,4 mg est diluée dans 10 mL au total (0,04 mg/mL). Patient de ${w} kg, dose de ${fmt(dose, 1)} µg/kg. Volume à injecter, en mL ?`,
        answer: ml, unit: 'mL', tolerance: 0.1,
        formula: 'Volume (mL) = dose (µg) ÷ concentration (µg/mL), avec 0,04 mg/mL = 40 µg/mL',
        solution: `${fmt(dose, 1)} × ${w} = ${fmt(dose * w)} µg ; ${fmt(dose * w)} ÷ 40 = ${fmt(ml, 2)} mL. On réévalue ensuite, car l’effet dure environ 30 minutes.`,
      };
    },
  },
  ivRemiRate: {
    id: 'ivRemiRate', title: 'Débit de pompe d’une perfusion', claimIds: ['iv-remifentanil-adult-dose'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const dose = pick(r, [0.05, 0.1, 0.15, 0.2, 0.25]);
      const conc = pick(r, [20, 25, 50]);
      const mlh = (dose * w * 60) / conc;
      return {
        question: `Perfusion d’un opioïde préparé à ${conc} µg/mL, chez un patient de ${w} kg, au débit de ${fmt(dose, 2)} µg/kg/min (exemple de calcul). Débit de la pompe, en mL/h ?`,
        answer: mlh, unit: 'mL/h', tolerance: 0.2,
        formula: 'mL/h = dose (µg/kg/min) × poids (kg) × 60 ÷ concentration (µg/mL)',
        solution: `${fmt(dose, 2)} × ${w} = ${fmt(dose * w, 2)} µg/min ; × 60 = ${fmt(dose * w * 60)} µg/h ; ÷ ${conc} = ${fmt(mlh, 1)} mL/h. Doses et dilutions réelles : suivez la notice et le protocole du service.`,
      };
    },
  },
};
