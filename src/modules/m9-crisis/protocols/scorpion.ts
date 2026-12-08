/**
 * Severe scorpion sting in a child (class III). Morocco first and only: the poster of the Moroccan poison
 * centre (CAPM, « Conduite à tenir devant une piqûre de scorpion », CAPM/PES/CAT/1/2013, image read in full)
 * gives the classes, the severity signs and the ICU management; the case (age, rural setting, delay, night)
 * follows the Marrakech paediatric ICU series (Rebahi 2022, abstract). Paraphrased; doses as on the poster.
 * The poster gives two dobutamine starting doses (7 µg/kg/min by syringe pump in the ICU section, 5 µg/kg/min
 * by drip in its transfer note): the scenario uses the ICU dose and the « si un matériel manque » block the other.
 */
import type { CrisisProtocol } from '../crisisTypes';
import { after } from './shared';

export const SCORPION: CrisisProtocol = {
  id: 'scorpion',
  title: { fr: 'Piqûre de scorpion grave de l’enfant (classe III)', en: 'Severe scorpion sting in a child (class III)' },
  stem: {
    fr: 'Garçon de 6 ans, 20 kg, piqué au pied par un scorpion la nuit dernière dans un douar, arrivé 3 h plus tard de l’hôpital provincial. Sueurs profuses, vomissements, extrémités froides et marbrées, polypnée, crépitants aux deux bases.',
    en: '6-year-old boy, 20 kg, stung on the foot by a scorpion last night in a rural village, arriving 3 h later from the provincial hospital. Profuse sweating, vomiting, cold mottled extremities, fast breathing, crackles at both bases.',
  },
  caseWeightKg: 20,
  // The CAPM child doses (per kg, diazepam capped at 10 mg) apply up to 15 years; adult fluids are a fixed 250 mL.
  weightRange: { min: 10, max: 50, label: { fr: 'Enfant (doses du CAPM par kg)', en: 'Child (CAPM per-kg doses)' } },
  recognition: [
    {
      fr: 'CAPM : classe I, signes locaux (douleur, rougeur, œdème, fourmillement) ; classe II, signes généraux (constantes modifiées, hypersudation, douleur abdominale) ; classe III, détresse vitale cardio-vasculaire, respiratoire ou neurologique.',
      en: 'CAPM: class I, local signs (pain, redness, oedema, tingling); class II, general signs (changed vital signs, profuse sweating, abdominal pain); class III, cardiovascular, respiratory or neurological distress.',
    },
    {
      fr: 'Signes de gravité (CAPM) : âge ≤ 15 ans, fièvre > 39 °C, hypersudation, vomissements, priapisme ; un seul suffit pour la mise en condition et le transfert en réanimation.',
      en: 'Severity signs (CAPM): age ≤ 15 years, fever > 39 °C, profuse sweating, vomiting, priapism; one is enough to stabilise and transfer to an ICU.',
    },
    {
      fr: 'Détresse vitale (CAPM) : état de choc ; œdème aigu du poumon (FR > 30/min, sueurs, cyanose, crépitants, SaO2 < 90 %) ; coma (Glasgow < 9/15). À Marrakech, diarrhée, marbrures, détresse respiratoire et Glasgow de 3 à 9 sont liés au décès.',
      en: 'Vital distress (CAPM): shock; pulmonary oedema (RR > 30/min, sweating, cyanosis, crackles, SaO2 < 90%); coma (Glasgow < 9/15). In Marrakech, diarrhoea, mottling, respiratory distress and Glasgow 3 to 9 were linked to death.',
    },
  ],
  actions: [
    {
      id: 'help',
      label: { fr: 'Classe III : équipe de réanimation, mise en condition', en: 'Class III: call the ICU team, stabilise' },
      detail: { fr: 'CAPM : classe III ou classe II avec un signe de gravité, mettre en condition et prendre en charge en réanimation.', en: 'CAPM: class III, or class II with a severity sign, stabilise and manage in the ICU.' },
      critical: true,
      phase: 1,
      claimId: 'm9-ma-scorpion',
    },
    {
      id: 'oxygen',
      label: { fr: 'Oxygène, CPAP ou VNI ; intubation et ventilation contrôlée si la détresse persiste', en: 'Oxygen, CPAP or NIV; intubate and ventilate if distress persists' },
      detail: { fr: 'CAPM : la ventilation artificielle contrôlée sous intubation est un acte décisif ; oxygénothérapie par masque CPAP, VNI ou ventilation mécanique.', en: 'CAPM: controlled ventilation after intubation is a decisive step; oxygen by CPAP mask, NIV or mechanical ventilation.' },
      critical: true,
      phase: 1,
      claimId: 'm9-ma-scorpion',
    },
    {
      id: 'monitor',
      label: { fr: 'Scope, SpO2, PA, sonde urinaire et diurèse horaire, Glasgow', en: 'Monitor, SpO2, BP, urinary catheter and hourly urine output, Glasgow' },
      detail: { fr: 'CAPM : surveillance continue de la SpO2, des constantes, de la diurèse horaire (> 0,5 mL/kg/h) et du score de Glasgow.', en: 'CAPM: continuous SpO2, vital signs, hourly urine output (> 0.5 mL/kg/h) and Glasgow score.' },
      critical: true,
      phase: 1,
      claimId: 'm9-ma-scorpion',
    },
    {
      id: 'dobutamine',
      label: { fr: 'Dobutamine à la seringue autopulseuse', en: 'Dobutamine by syringe pump' },
      detail: {
        fr: 'CAPM : 7 µg/kg/min, à augmenter par paliers de 2 µg toutes les 15 min jusqu’à 20 µg/kg/min selon la PA, la FC et la diurèse.',
        en: 'CAPM: 7 µg/kg/min, increased by 2 µg every 15 min up to 20 µg/kg/min according to BP, heart rate and urine output.',
      },
      critical: true,
      phase: 2,
      dose: { perKg: 7, unit: 'µg', route: { fr: 'par minute (7 µg/kg/min), seringue autopulseuse', en: 'per minute (7 µg/kg/min), syringe pump' } },
      claimId: 'm9-ma-scorpion',
    },
    {
      id: 'fluids',
      label: { fr: 'Remplissage prudent au sérum salé à 9 ‰ en 30 min', en: 'Cautious 0.9% saline over 30 min' },
      detail: { fr: 'CAPM : 5 mL/kg chez l’enfant, 250 mL chez l’adulte, en 30 min, sous contrôle de la PA et de la FC.', en: 'CAPM: 5 mL/kg in a child, 250 mL in an adult, over 30 min, watching BP and heart rate.' },
      critical: false,
      phase: 2,
      dose: { perKg: 5, unit: 'mL', route: { fr: 'en 30 min', en: 'over 30 min' } },
      claimId: 'm9-ma-scorpion',
    },
    {
      id: 'diazepam',
      label: { fr: 'S’il convulse : diazépam en intrarectal', en: 'If he seizes: rectal diazepam' },
      detail: { fr: 'CAPM : enfant, 0,5 mg/kg en intrarectal, sans dépasser 10 mg par injection.', en: 'CAPM: child, 0.5 mg/kg rectally, no more than 10 mg per dose.' },
      critical: false,
      dose: { perKg: 0.5, max: 10, unit: 'mg', route: { fr: 'intrarectal', en: 'rectal' } },
      claimId: 'm9-ma-scorpion',
    },
  ],
  distractors: [
    {
      id: 'bigFluids',
      label: { fr: 'Remplissage rapide de 20 mL/kg', en: 'Rapid 20 mL/kg fluid bolus' },
      why: { fr: 'CAPM : remplissage prudent, 5 mL/kg en 30 min sous contrôle de la PA et de la FC. L’enfant a un œdème pulmonaire.', en: 'CAPM: cautious fluids, 5 mL/kg over 30 min watching BP and heart rate. The child has pulmonary oedema.' },
      claimId: 'm9-ma-scorpion',
    },
    {
      id: 'nicardipine',
      label: { fr: 'Nicardipine IV', en: 'IV nicardipine' },
      why: { fr: 'CAPM : la nicardipine est pour l’hypertension menaçante. Ici la pression est basse : la priorité est la dobutamine.', en: 'CAPM: nicardipine is for threatening hypertension. Here the pressure is low: dobutamine comes first.' },
      claimId: 'm9-ma-scorpion',
    },
    {
      id: 'observe4h',
      label: { fr: 'Surveiller 4 h aux urgences, puis sortie', en: 'Observe 4 h in the emergency department, then discharge' },
      why: { fr: 'CAPM : la surveillance de 4 h puis la sortie concernent la classe I. Une classe III va en réanimation.', en: 'CAPM: 4 h of observation then discharge is for class I. Class III goes to the ICU.' },
      claimId: 'm9-ma-scorpion',
    },
  ],
  initial: { hr: 158, sbp: 82, dbp: 48, spo2: 86, etco2: 30, tempC: 38.4, rhythm: 'sinusTachy' },
  target: (t, done, _w, _counts, log) => {
    // Simulator model (m9-dynamics): untreated, the pulmonary oedema and low output get worse; ventilation
    // restores saturation, dobutamine restores pressure; a large fluid bolus worsens the oedema.
    const worse = Math.min(1, t / 360);
    const vent = after(done, 'oxygen', t, 30);
    const dobu = after(done, 'dobutamine', t, 90);
    const fluids = after(done, 'fluids', t, 60);
    const overload = log.some((e) => e.id === 'bigFluids');
    const spo2 = (vent ? 95 : 86 - 14 * worse) - (overload ? 8 : 0);
    const sbp = (dobu ? 96 : 82 - 22 * worse) + (fluids && !overload ? 4 : 0);
    const dbp = dobu ? 56 : 48 - 12 * worse;
    const hr = dobu ? 134 : 158 + 10 * worse;
    const etco2 = vent ? 38 : 30 + 14 * worse;
    return { hr, sbp, dbp, spo2, etco2, tempC: 38.4, rhythm: 'sinusTachy' };
  },
  modelSequence: ['help', 'oxygen', 'monitor', 'dobutamine', 'fluids'],
  durationSec: 480,
  claimIds: ['m9-ma-scorpion', 'm9-ma-scorpion-transfer', 'm9-ma-scorpion-children', 'm9-dynamics'],
  evidenceId: 'ma-capm-scorpion',
};
