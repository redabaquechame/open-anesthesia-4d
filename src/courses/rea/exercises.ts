/**
 * Calculation exercises of the « Réanimation » course. They are arithmetic on the formulas and thresholds of
 * the cited texts (SRLF/SFMU 2019, AMAREN 2018, SSC 2026, global ARDS definition 2024, ARDSNet, ERBP 2014,
 * CNR/SMAAR 2024, SRLF-SFMU 2020, Eddleston 2008, CAPM scorpion poster 2013, Allata 2023); the numbers are
 * drawn at random and are never a prescription.
 */
import { fmt, int, pick } from '../helpers';
import type { Exercise } from '../types';

export const REA_EXERCISES: Record<string, Exercise> = {
  reaAnionGap: {
    id: 'reaAnionGap', title: 'Trou anionique corrigé par l’albumine', claimIds: ['rea-acid-ag'],
    draw: (r) => {
      const na = int(r, 132, 146);
      const cl = int(r, 95, 108);
      const hco3 = int(r, 8, 20);
      const alb = int(r, 15, 40);
      const ag = na - (cl + hco3);
      const cag = ag + (40 - alb) * 0.25;
      return {
        question: `Na⁺ ${na} mmol/L, Cl⁻ ${cl} mmol/L, HCO₃⁻ ${hco3} mmol/L, albuminémie ${alb} g/L. Trou anionique corrigé par l’albumine (formule SRLF/SFMU 2019), en mmol/L ?`,
        answer: cag, unit: 'mmol/L', tolerance: 0.5,
        formula: 'TA = Na⁺ − (Cl⁻ + HCO₃⁻) ; TA corrigé = TA + (40 − albuminémie en g/L) × 0,25',
        solution: `TA = ${na} − (${cl} + ${hco3}) = ${ag} ; TA corrigé = ${ag} + (40 − ${alb}) × 0,25 = ${fmt(cag, 2)} mmol/L. ${cag > 12 ? 'Au-dessus de 12 : acidose à trou anionique élevé (seuil retenu par la plupart des auteurs).' : 'Pas au-dessus de 12 : trou anionique non élevé.'}`,
      };
    },
  },
  reaWinter: {
    id: 'reaWinter', title: 'PaCO₂ attendue dans une acidose métabolique', claimIds: ['rea-acid-abg-winter'],
    draw: (r) => {
      const hco3 = int(r, 6, 20);
      const exp = 1.5 * hco3 + 8;
      return {
        question: `Acidose métabolique, HCO₃⁻ ${hco3} mmol/L. PaCO₂ attendue (valeur centrale, SRLF/SFMU 2019), en mmHg ?`,
        answer: exp, unit: 'mmHg', tolerance: 0.5,
        formula: 'PaCO₂ attendue = 1,5 × [HCO₃⁻] + 8 (± 2 mmHg)',
        solution: `1,5 × ${hco3} + 8 = ${fmt(exp, 1)} mmHg (fourchette ${fmt(exp - 2, 1)} à ${fmt(exp + 2, 1)}). Une PaCO₂ mesurée plus haute signe une acidose mixte.`,
      };
    },
  },
  reaFluid30: {
    id: 'reaFluid30', title: 'Volume initial de cristalloïde (SSC 2026)', claimIds: ['rea-ssc26-fluids-30'],
    draw: (r) => {
      const w = int(r, 45, 100, 5);
      const ml = 30 * w;
      return {
        question: `Choc septique, adulte de ${w} kg, IMC inférieur à 30 kg/m². Volume minimal de cristalloïde des 3 premières heures selon la SSC 2026, en mL ?`,
        answer: ml, unit: 'mL', tolerance: 10,
        formula: 'Volume = 30 mL/kg × poids réel',
        solution: `30 × ${w} = ${ml} mL, à adapter au patient et réévalué souvent. La HAS 2025 préfère une stratégie individualisée à ce volume fixe.`,
      };
    },
  },
  reaNoradDose: {
    id: 'reaNoradDose', title: 'Débit de noradrénaline en µg/kg/min', claimIds: ['rea-ssc-hydrocortisone'],
    draw: (r) => {
      const mg = pick(r, [4, 8, 16]);
      const w = int(r, 50, 100, 5);
      const mlh = int(r, 2, 20);
      const dose = (mg * 1000 / 50) * mlh / 60 / w;
      return {
        question: `Seringue fictive de ${mg} mg de noradrénaline dans 50 mL, débit ${mlh} mL/h, patient de ${w} kg. Dose en µg/kg/min ?`,
        answer: dose, unit: 'µg/kg/min', tolerance: 0.01,
        formula: 'Dose = (mg × 1000 ÷ 50) × débit (mL/h) ÷ 60 ÷ poids',
        solution: `${mg} × 1000 ÷ 50 = ${fmt(mg * 20)} µg/mL ; × ${mlh} ÷ 60 = ${fmt((mg * 20 * mlh) / 60, 1)} µg/min ; ÷ ${w} = ${fmt(dose, 2)} µg/kg/min. ${dose >= 0.25 ? 'Au moins 0,25 : seuil où la SSC 2021 suggère l’hydrocortisone si le besoin persiste depuis au moins 4 h.' : 'Sous 0,25 µg/kg/min, seuil de l’hydrocortisone dans la SSC 2021.'}`,
      };
    },
  },
  reaPbwVt: {
    id: 'reaPbwVt', title: 'Volume courant à 6 mL/kg de poids prédit', claimIds: ['rea-ardsnet-pbw', 'rea-srlf-vt-pplat'],
    draw: (r) => {
      const male = r() < 0.5;
      const h = int(r, 155, 195);
      const pbw = (male ? 50 : 45.5) + 0.91 * (h - 152.4);
      const vt = 6 * pbw;
      return {
        question: `${male ? 'Homme' : 'Femme'} de ${h} cm en SDRA. Volume courant à 6 mL/kg de poids prédit (formule ARDSNet convertie en cm), en mL ?`,
        answer: vt, unit: 'mL', tolerance: 5,
        formula: `Poids prédit = ${male ? '50' : '45,5'} + 0,91 × (taille en cm − 152,4) ; Vt = 6 × poids prédit`,
        solution: `${male ? '50' : '45,5'} + 0,91 × (${h} − 152,4) = ${fmt(pbw, 1)} kg ; 6 × ${fmt(pbw, 1)} = ${fmt(vt)} mL. Le poids réel n’entre pas dans le calcul.`,
      };
    },
  },
  reaPfRatio: {
    id: 'reaPfRatio', title: 'Rapport PaO₂/FiO₂', claimIds: ['rea-ards-global-severity'],
    draw: (r) => {
      const pao2 = int(r, 50, 130);
      const fio2 = int(r, 30, 100, 5) / 100;
      const pf = pao2 / fio2;
      const grade = pf <= 100 ? 'sévère' : pf <= 200 ? 'modéré' : pf <= 300 ? 'léger' : 'hors critère d’oxygénation du SDRA';
      return {
        question: `Patient intubé : PaO₂ ${pao2} mmHg sous FiO₂ ${fmt(fio2, 2)}. Rapport PaO₂/FiO₂, en mmHg ?`,
        answer: pf, unit: 'mmHg', tolerance: 2,
        formula: 'PaO₂/FiO₂ (FiO₂ en fraction)',
        solution: `${pao2} ÷ ${fmt(fio2, 2)} = ${fmt(pf)} mmHg : ${grade} selon la définition mondiale 2024 (si les autres critères sont réunis).`,
      };
    },
  },
  reaSfEstimated: {
    id: 'reaSfEstimated', title: 'SpO₂/FiO₂ avec une FiO₂ estimée', claimIds: ['rea-ards-global-fio2'],
    draw: (r) => {
      const flow = int(r, 1, 6);
      const spo2 = int(r, 85, 97);
      const fio2 = 0.21 + 0.03 * flow;
      const sf = spo2 / fio2;
      return {
        question: `Patient sous lunettes, O₂ ${flow} L/min, SpO₂ ${spo2} %. Avec la FiO₂ estimée de la définition mondiale 2024, quel rapport SpO₂/FiO₂ ?`,
        answer: sf, unit: '', tolerance: 3,
        formula: 'FiO₂ estimée = 0,21 + 0,03 × débit (L/min) ; rapport = SpO₂ ÷ FiO₂',
        solution: `FiO₂ = 0,21 + 0,03 × ${flow} = ${fmt(fio2, 2)} ; ${spo2} ÷ ${fmt(fio2, 2)} = ${fmt(sf)}. ${sf <= 315 ? 'Au plus 315 : critère d’oxygénation du SDRA en milieu à ressources limitées.' : 'Au-dessus de 315.'}`,
      };
    },
  },
  reaNaCorr: {
    id: 'reaNaCorr', title: 'Natrémie corrigée par la glycémie (AMAREN)', claimIds: ['rea-ma-amaren-formulas'],
    draw: (r) => {
      const na = int(r, 125, 140);
      const g = int(r, 20, 80, 5) / 10;
      const corr = na + 1.6 * (g - 1);
      return {
        question: `Na⁺ mesurée ${na} mmol/L, glycémie ${fmt(g, 1)} g/L. Natrémie corrigée selon le protocole AMAREN, en mmol/L ?`,
        answer: corr, unit: 'mmol/L', tolerance: 0.5,
        formula: 'Na⁺ corrigée = Na⁺ mesurée + 1,6 × (glycémie en g/L − 1)',
        solution: `${na} + 1,6 × (${fmt(g, 1)} − 1) = ${fmt(corr, 1)} mmol/L.`,
      };
    },
  },
  reaOsm: {
    id: 'reaOsm', title: 'Osmolarité calculée (AMAREN)', claimIds: ['rea-ma-amaren-formulas'],
    draw: (r) => {
      const na = int(r, 130, 160);
      const k = int(r, 30, 60, 1) / 10;
      const mgdl = int(r, 180, 900, 18);
      const osm = 2 * (na + k) + mgdl / 18;
      return {
        question: `Na⁺ ${na} mmol/L, K⁺ ${fmt(k, 1)} mmol/L, glycémie ${mgdl} mg/dL. Osmolarité selon la formule du protocole AMAREN, en mosm/L ?`,
        answer: osm, unit: 'mosm/L', tolerance: 1,
        formula: 'Osmolarité = 2 × (Na + K) + glycémie (mg/dL) ÷ 18',
        solution: `2 × (${na} + ${fmt(k, 1)}) + ${mgdl} ÷ 18 = ${fmt(2 * (na + k), 1)} + ${fmt(mgdl / 18)} = ${fmt(osm, 1)} mosm/L. ${osm > 350 ? 'Au-dessus de 350 : critère de gravité.' : osm > 320 ? 'Au-dessus de 320 : hyperosmolarité.' : 'Pas au-dessus de 320.'}`,
      };
    },
  },
  reaInsulinRate: {
    id: 'reaInsulinRate', title: 'Débit d’insuline IV (AMAREN)', claimIds: ['rea-ma-amaren-insulin'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const g = pick(r, [2.2, 2.5, 2.8, 3.5, 4, 4.5, 5]);
      const rate = g > 3 ? 0.1 * w : g;
      return {
        question: `Acidocétose, ${w} kg, kaliémie 4,5 mmol/L, glycémie capillaire ${fmt(g, 1)} g/L. Débit d’insuline IV selon le protocole AMAREN, en UI/h ?`,
        answer: rate, unit: 'UI/h', tolerance: 0.1,
        formula: 'Glycémie > 3 g/L : 0,1 UI/kg/h ; glycémie < 3 g/L : débit (UI/h) = glycémie en g/L',
        solution: g > 3 ? `Glycémie > 3 g/L : 0,1 × ${w} = ${fmt(rate, 1)} UI/h.` : `Glycémie < 3 g/L : débit = ${fmt(g, 1)} UI/h.`,
      };
    },
  },
  reaNaTarget: {
    id: 'reaNaTarget', title: 'Natrémie maximale à 48 h (hyponatrémie)', claimIds: ['rea-eje-hypona-treatment'],
    draw: (r) => {
      const na0 = int(r, 100, 112);
      const max48 = na0 + 10 + 8;
      return {
        question: `Hyponatrémie chronique à ${na0} mmol/L avec symptômes sévères. Selon la recommandation européenne 2014, natrémie à ne pas dépasser à la 48ᵉ heure, en mmol/L ?`,
        answer: max48, unit: 'mmol/L', tolerance: 0.5,
        formula: 'Limite = natrémie initiale + 10 (premières 24 h) + 8 (24 h suivantes)',
        solution: `${na0} + 10 = ${na0 + 10} à 24 h ; + 8 = ${max48} mmol/L à 48 h.`,
      };
    },
  },
  reaProtein: {
    id: 'reaProtein', title: 'Apport protéique à la phase aiguë', claimIds: ['rea-ma-nutri-targets'],
    draw: (r) => {
      const w = int(r, 45, 100, 5);
      const g = 0.8 * w;
      return {
        question: `Patient de réanimation de ${w} kg en phase aiguë. Apport protéique selon les recommandations marocaines 2024 (CNR/SMAAR), en g/j ?`,
        answer: g, unit: 'g/j', tolerance: 1,
        formula: 'Protéines = 0,8 g/kg/j × poids',
        solution: `0,8 × ${w} = ${fmt(g)} g/j ; puis 0,9 à 1,5 g/kg/j après stabilisation (${fmt(0.9 * w)} à ${fmt(1.5 * w)} g/j).`,
      };
    },
  },
  reaKcal: {
    id: 'reaKcal', title: 'Objectif calorique sans calorimétrie', claimIds: ['rea-ma-nutri-targets'],
    draw: (r) => {
      const w = int(r, 45, 100, 5);
      const acute = r() < 0.5;
      const kcal = (acute ? 15 : 25) * w;
      return {
        question: acute
          ? `Patient de ${w} kg en phase aiguë, sans calorimétrie indirecte. Borne haute de l’objectif calorique (CNR/SMAAR 2024), en kcal/j ?`
          : `Patient de ${w} kg stabilisé, sans calorimétrie indirecte. Borne basse de l’objectif calorique (CNR/SMAAR 2024), en kcal/j ?`,
        answer: kcal, unit: 'kcal/j', tolerance: 10,
        formula: acute ? 'Phase aiguë : 10 à 15 kcal/kg/j' : 'Après stabilisation : 25 à 30 kcal/kg/j',
        solution: `${acute ? 15 : 25} × ${w} = ${kcal} kcal/j.`,
      };
    },
  },
  reaNac: {
    id: 'reaNac', title: 'N-acétylcystéine : schéma de Prescott', claimIds: ['rea-tox-paracetamol'],
    draw: (r) => {
      const w = int(r, 40, 100, 5);
      const total = 300 * w;
      return {
        question: `Intoxication au paracétamol au-dessus de la ligne du nomogramme, adulte de ${w} kg. Dose totale de N-acétylcystéine du schéma de Prescott (SRLF-SFMU 2020), en mg ?`,
        answer: total, unit: 'mg', tolerance: 10,
        formula: '150 mg/kg en 1 h + 50 mg/kg en 4 h + 100 mg/kg en 16 h = 300 mg/kg en 21 h',
        solution: `150 × ${w} = ${150 * w} mg en 1 h, puis 50 × ${w} = ${50 * w} mg en 4 h, puis 100 × ${w} = ${100 * w} mg en 16 h : ${total} mg (${fmt(total / 1000, 1)} g) en 21 h.`,
      };
    },
  },
  reaAtropine: {
    id: 'reaAtropine', title: 'Atropine en doublant les doses (organophosphorés)', claimIds: ['rea-op-atropine'],
    draw: (r) => {
      const d0 = pick(r, [1, 2, 3]);
      const n = int(r, 2, 4);
      const doses = Array.from({ length: n + 1 }, (_, i) => d0 * 2 ** i);
      const total = doses.reduce((a, b) => a + b, 0);
      return {
        question: `Intoxication aux organophosphorés. Premier bolus d’atropine ${d0} mg, puis ${n} doublements à 5 min d’intervalle avant d’atteindre FC > 80/min, PAS > 80 mmHg et poumons libres (Eddleston 2008). Dose totale de stabilisation, en mg ?`,
        answer: total, unit: 'mg', tolerance: 0.1,
        formula: 'Total = d₀ + 2d₀ + 4d₀ + … ; perfusion ensuite : 10 à 20 % du total par heure',
        solution: `${doses.join(' + ')} = ${total} mg. Perfusion d’entretien : ${fmt(total * 0.1, 1)} à ${fmt(total * 0.2, 1)} mg/h, à ajuster sur les signes de sous- ou de surdosage.`,
      };
    },
  },
  reaScorpDobu: {
    id: 'reaScorpDobu', title: 'Dobutamine dans la piqûre de scorpion de classe III', claimIds: ['rea-ma-scorpion-icu'],
    draw: (r) => {
      const w = int(r, 8, 40, 2);
      const mlh = (7 * w * 60) / 1000;
      return {
        question: `Enfant de ${w} kg, piqûre de scorpion de classe III. Dobutamine à 7 µg/kg/min (CAPM), préparée à 1 mg/mL (250 mg dans 250 mL, dilution de l’affiche). Débit en mL/h ?`,
        answer: mlh, unit: 'mL/h', tolerance: 0.1,
        formula: 'mL/h = dose (µg/kg/min) × poids × 60 ÷ concentration (µg/mL)',
        solution: `7 × ${w} = ${7 * w} µg/min, × 60 = ${7 * w * 60} µg/h, ÷ 1 000 µg/mL = ${fmt(mlh, 2)} mL/h. Paliers de 2 µg/kg/min toutes les 15 min jusqu’à 20 µg/kg/min (${fmt((20 * w * 60) / 1000, 1)} mL/h) selon la TA, la FC et la diurèse.`,
      };
    },
  },
  reaEthanolLoad: {
    id: 'reaEthanolLoad', title: 'Éthanol antidote du méthanol (Maroc)', claimIds: ['rea-ma-methanol'],
    draw: (r) => {
      const w = int(r, 50, 100, 5);
      const g = 0.6 * w;
      return {
        question: `Intoxication au méthanol, adulte de ${w} kg, pas de fomépizole au Maroc. Dose de charge d’éthanol du protocole de Fès (Allata 2023), en g ?`,
        answer: g, unit: 'g', tolerance: 0.5,
        formula: 'Charge = 0,6 g/kg ; entretien = 100 mg/kg/h',
        solution: `0,6 × ${w} = ${fmt(g, 1)} g d’éthanol, puis 0,1 × ${w} = ${fmt(0.1 * w, 1)} g/h, avec hémodialyse et acide folique.`,
      };
    },
  },
};
