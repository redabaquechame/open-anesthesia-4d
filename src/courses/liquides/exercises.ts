/**
 * Calculation exercises of the « Liquides, électrolytes et équilibre acide-base » course, parts A, B and C. They are
 * arithmetic on the figures of the cited texts (Moroccan newborn guide 2016 and paediatric emergencies guide 2018,
 * AMAREN 2018, AMMPS list, SFAR 2024 adult and paediatric, ERAS 2018, ESICM 2025, NICE NG29, WHO plans published by
 * MSF, European hyponatraemia guideline 2014, Society for Endocrinology 2016, a 2018 hypokalaemia review); the
 * numbers are drawn at random and are never a prescription.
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
  // ── Part B : électrolytes ─────────────────────────────────────────────
  lqNaLimit: {
    id: 'lqNaLimit', title: 'Hyponatrémie : le plafond de correction', claimIds: ['rea-eje-hypona-treatment', 'lq-sfe-hypona'],
    draw: (r) => {
      const na = int(r, 104, 127);
      const at48 = r() < 0.4;
      const max = na + (at48 ? 18 : 10);
      return {
        question: `Hyponatrémie chronique, natrémie de départ ${na} mmol/L. Quelle natrémie ne faut-il pas dépasser ${at48 ? 'à 48 heures' : 'à 24 heures'} ?`,
        answer: max, unit: 'mmol/L', tolerance: 0.5,
        formula: at48 ? 'Plafond à 48 h = départ + 18 (10 + 8 selon l’Europe 2014 ; 18 selon la Society for Endocrinology 2016)' : 'Plafond à 24 h = départ + 10',
        solution: `${na} + ${at48 ? 18 : 10} = ${max} mmol/L. Au-delà, arrêter l’hypertonique et demander un avis expérimenté.`,
      };
    },
  },
  lqNa3pct: {
    id: 'lqNa3pct', title: 'Salé à 3 % : combien de NaCl ?', claimIds: ['rea-eje-hypona-treatment', 'lq-ma-ampoules'],
    draw: (r) => {
      const vol = pick(r, [100, 150, 250, 300, 500]);
      const grams = vol * 0.03;
      return {
        question: `Combien d’ampoules de NaCl 10 % de 10 mL (1 g chacune) contiennent autant de NaCl que ${vol} mL de NaCl 3 % ?`,
        answer: grams, unit: 'ampoules', tolerance: 0.05,
        formula: 'g de NaCl = volume (mL) × 0,03 ; une ampoule de 10 mL de NaCl 10 % = 1 g',
        solution: `${vol} × 0,03 = ${fmt(grams, 1)} g de NaCl, soit ${fmt(grams, 1)} ampoule(s) (${fmt(grams * 10, 0)} mL de NaCl 10 %). Ce n’est pas une recette : suivre le protocole écrit du service pour la dilution.`,
      };
    },
  },
  lqNaCorrected: {
    id: 'lqNaCorrected', title: 'Natrémie corrigée de l’hyperglycémique (AMAREN)', claimIds: ['rea-ma-amaren-formulas'],
    draw: (r) => {
      const na = int(r, 122, 140);
      const gly = pick(r, [2, 3, 4, 5, 6, 7, 8, 10]);
      const corr = na + 1.6 * (gly - 1);
      return {
        question: `Acidocétose : natrémie mesurée ${na} mmol/L, glycémie ${gly} g/L. Natrémie corrigée selon le protocole AMAREN, en mmol/L ?`,
        answer: corr, unit: 'mmol/L', tolerance: 0.2,
        formula: 'Na⁺ corrigée = Na⁺ mesurée + 1,6 × (glycémie en g/L − 1)',
        solution: `${na} + 1,6 × (${gly} − 1) = ${fmt(corr, 1)} mmol/L${corr > 145 ? ' : une hypernatrémie vraie, cachée par l’hyperglycémie' : ''}.`,
      };
    },
  },
  lqKclInfusion: {
    id: 'lqKclInfusion', title: 'KCl IV : le débit de la poche', claimIds: ['lq-rev-hypok'],
    draw: (r) => {
      const mmol = pick(r, [20, 30, 40]);
      const rate = pick(r, [10, 20]);
      const mlh = 1000 * rate / mmol;
      return {
        question: `Hypokaliémie sévère : ${mmol} mmol de KCl dans 1 L de NaCl 0,9 %. Débit de la poche, en mL/h, pour apporter ${rate} mmol/h (revue : 10 en règle, 20 au maximum) ?`,
        answer: mlh, unit: 'mL/h', tolerance: 1,
        formula: 'mL/h = 1 000 × (mmol/h) ÷ mmol dans la poche',
        solution: `1 000 × ${rate} ÷ ${mmol} = ${fmt(mlh, 0)} mL/h ; la poche passe en ${fmt(mmol / rate, 1)} h. ECG continu et kaliémies répétées.`,
      };
    },
  },
  lqPedHyperK: {
    id: 'lqPedHyperK', title: 'Hyperkaliémie de l’enfant : calcium et bicarbonate', claimIds: ['lq-ma-ped-hyperk'],
    draw: (r) => {
      const kg = int(r, 3, 40);
      const bica = r() < 0.5;
      const ml = bica ? 6 * kg : kg;
      return {
        question: bica
          ? `Enfant de ${kg} kg, K⁺ 7,4 mmol/L avec signes ECG. Volume de bicarbonate à 1,4 % pour 1 mEq/kg (guide marocain : 1 mEq = 6 mL), en mL ?`
          : `Enfant de ${kg} kg, K⁺ 7,4 mmol/L avec signes ECG. Volume de gluconate de calcium 10 % à 1 mL/kg (guide marocain), en mL ?`,
        answer: ml, unit: 'mL', tolerance: 0.5,
        formula: bica ? 'mL = 6 × poids (1 mEq/kg ; 1 mEq = 6 mL de bicarbonate 1,4 %)' : 'mL = 1 × poids, IV en 5 minutes',
        solution: bica
          ? `6 × ${kg} = ${ml} mL de bicarbonate 1,4 %, IV en 5 à 10 minutes.`
          : `${kg} mL de gluconate de calcium 10 %, IV en 5 minutes, sous scope.`,
      };
    },
  },
  lqMgSO4: {
    id: 'lqMgSO4', title: 'Sulfate de magnésium : des grammes aux mL', claimIds: ['lq-ma-ammps-electrolytes', 'lq-sfe-hypoca'],
    draw: (r) => {
      const g = pick(r, [1, 1.5, 2, 3, 4, 6]);
      const ml = g / 0.15;
      return {
        question: `Prescription : ${fmt(g, 1)} g de sulfate de magnésium. Combien de mL de la solution marocaine à 0,15 g/mL (15 %) ?`,
        answer: ml, unit: 'mL', tolerance: 0.2,
        formula: 'mL = grammes ÷ 0,15',
        solution: `${fmt(g, 1)} ÷ 0,15 = ${fmt(ml, 1)} mL (ampoules de 10 mL). Avec une solution à 20 %, le volume serait de ${fmt(g / 0.2, 1)} mL : lire l’étiquette.`,
      };
    },
  },
  // ── Partie C : acide-base, rein, résorption ─────────────────────────────────────────────────────
  lqAlkComp: {
    id: 'lqAlkComp', title: 'Alcalose métabolique : PaCO₂ attendue', claimIds: ['lq-rev-alk-def'],
    draw: (r) => {
      const hco3 = int(r, 30, 44);
      const pa = 40 + 0.6 * (hco3 - 24);
      return {
        question: `Vomissements depuis 3 jours, pH 7,52, HCO₃⁻ ${hco3} mmol/L. PaCO₂ attendue si la compensation respiratoire est adaptée (revue de 2021), en mmHg ?`,
        answer: pa, unit: 'mmHg', tolerance: 2,
        formula: 'PaCO₂ attendue = 40 + 0,6 × (HCO₃⁻ − 24)',
        solution: `40 + 0,6 × (${hco3} − 24) = ${fmt(pa, 1)} mmHg. Une PaCO₂ nettement plus basse signe une alcalose respiratoire associée ; nettement plus haute, une acidose respiratoire associée. Elle dépasse rarement 55 mmHg.`,
      };
    },
  },
  lqRespComp: {
    id: 'lqRespComp', title: 'Trouble respiratoire : bicarbonates attendus', claimIds: ['lq-rev-resp'],
    draw: (r) => {
      const chronic = r() < 0.5;
      const paco2 = int(r, 50, 80, 2);
      const hco3 = 24 + (chronic ? 0.4 : 0.1) * (paco2 - 40);
      return {
        question: `${chronic ? 'BPCO connue, état stable' : 'Surdosage morphinique de survenue brutale'}, PaCO₂ ${paco2} mmHg. Bicarbonates attendus si la compensation est adaptée (acidose respiratoire ${chronic ? 'chronique' : 'aiguë'}), en mmol/L ?`,
        answer: hco3, unit: 'mmol/L', tolerance: 1,
        formula: chronic ? 'HCO₃⁻ = 24 + 0,4 × (PaCO₂ − 40)' : 'HCO₃⁻ = 24 + 0,1 × (PaCO₂ − 40)',
        solution: `24 + ${chronic ? '0,4' : '0,1'} × (${paco2} − 40) = ${fmt(hco3, 1)} mmol/L. ${chronic ? 'La compensation rénale prend des jours : elle n’existe pas encore dans une forme aiguë.' : 'Forme aiguë : le rein n’a pas eu le temps de compenser, les bicarbonates bougent peu.'}`,
      };
    },
  },
  lqUrineRate: {
    id: 'lqUrineRate', title: 'Diurèse en mL/kg/h et critère KDIGO', claimIds: ['lq-sfar15-def', 'lq-kdigo-def'],
    draw: (r) => {
      const kg = int(r, 50, 100, 5);
      const ml = int(r, 60, 260, 10);
      const rate = ml / kg / 6;
      return {
        question: `Patient de ${kg} kg en postopératoire : ${ml} mL d’urines en 6 heures. Diurèse en mL/kg/h ?`,
        answer: rate, unit: 'mL/kg/h', tolerance: 0.03,
        formula: 'mL/kg/h = volume ÷ poids ÷ heures',
        solution: `${ml} ÷ ${kg} ÷ 6 = ${fmt(rate, 2)} mL/kg/h. ${rate < 0.5 ? 'Moins de 0,5 mL/kg/h pendant 6 h : critère KDIGO d’IRA (stade 1 si cela dure 6 à 12 h).' : 'Au moins 0,5 mL/kg/h : pas de critère de diurèse sur ces 6 heures ; la créatinine reste à suivre.'}`,
      };
    },
  },
  lqCvvhDose: {
    id: 'lqCvvhDose', title: 'Épuration continue : débit d’effluent', claimIds: ['lq-srlf15-eer', 'lq-ma-smmu-crush-aki'],
    draw: (r) => {
      const kg = int(r, 50, 110, 5);
      const dose = pick(r, [20, 25, 30, 35]);
      const mlh = kg * dose;
      return {
        question: `Patient de ${kg} kg en hémofiltration continue, prescription ${dose} mL/kg/h d’effluent. Débit d’effluent en mL/h ?`,
        answer: mlh, unit: 'mL/h', tolerance: 10,
        formula: 'mL/h = poids × dose (mL/kg/h)',
        solution: `${kg} × ${dose} = ${mlh} mL/h. SRLF/SFAR 2015 : au moins 20 à 25 mL/kg/h, sans augmenter pour un sepsis seul ; SMMU/SMAAR 2023 (crush) : 20 à 35 mL/kg/h.`,
      };
    },
  },
  lqHysteroDeficit: {
    id: 'lqHysteroDeficit', title: 'Hystéroscopie : calculer le déficit', claimIds: ['lq-bsge16-limits', 'lq-cngof13-hysteroscopy'],
    draw: (r) => {
      const glycine = r() < 0.5;
      const inMl = int(r, 3000, 9000, 250);
      const deficit = glycine ? int(r, 300, 1300, 50) : int(r, 800, 2800, 100);
      const outMl = inMl - deficit;
      const limit = glycine ? 1000 : 2500;
      return {
        question: `Hystéroscopie opératoire au ${glycine ? 'glycocolle 1,5 % (monopolaire)' : 'sérum physiologique (bipolaire)'} chez une femme de 38 ans sans antécédent : ${inMl} mL entrés, ${outMl} mL recueillis. Déficit en mL ?`,
        answer: deficit, unit: 'mL', tolerance: 10,
        formula: 'Déficit = entrées − sorties',
        solution: `${inMl} − ${outMl} = ${deficit} mL. BSGE/ESGE 2016 : arrêt à ${limit} mL ${glycine ? 'd’hypotonique' : 'd’isotonique'} chez la femme jeune en bonne santé (${glycine ? '750' : '1 500'} mL chez la femme âgée ou fragile) ; CNGOF 2013 : discuter l’arrêt au-delà de ${glycine ? '1 L de glycocolle' : '2 L de sérum physiologique'}. ${deficit >= limit ? 'Limite atteinte : arrêter.' : 'Sous la limite : poursuivre la surveillance toutes les 10 min.'}`,
      };
    },
  },
  lqTurpSaline: {
    id: 'lqTurpSaline', title: 'TURP syndrome : débit de NaCl 3 %', claimIds: ['lq-rev-turp'],
    draw: (r) => {
      const kg = int(r, 55, 95, 5);
      const rate = pick(r, [1.2, 1.5, 2, 2.4]);
      const mlh = kg * rate;
      return {
        question: `Homme de ${kg} kg, natrémie 116 mmol/L et convulsion après une résection de prostate au glycocolle. NaCl 3 % à ${fmt(rate, 1)} mL/kg/h (revue de 2016) : débit en mL/h ?`,
        answer: mlh, unit: 'mL/h', tolerance: 2,
        formula: 'mL/h = poids × mL/kg/h',
        solution: `${kg} × ${fmt(rate, 1)} = ${fmt(mlh, 0)} mL/h, jusqu’à l’amélioration des symptômes ; natrémie surveillée, jamais plus de 12 mmol/L en 24 h. BSGE/ESGE (hystéroscopie) et le cas de Fès utilisent plutôt des bolus de 100 mL.`,
      };
    },
  },
};
