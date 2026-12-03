/**
 * Peri-operative anaphylaxis, grade III — doses and steps from the SFAR/SFA 2025 guideline on
 * perioperative immediate hypersensitivity (full text) and the SFAR cognitive aid « Choc anaphylactique
 * au bloc opératoire » (2016, updated 2022). Garvey et al. BJA 2019 backs the causality model.
 */
import type { CrisisProtocol } from '../crisisTypes';
import { after } from './shared';

export const ANAPHYLAXIS: CrisisProtocol = {
  id: 'anaphylaxis',
  title: { fr: 'Choc anaphylactique peropératoire (grade III)', en: 'Peri-operative anaphylactic shock (grade III)' },
  stem: {
    fr: 'Femme de 70 kg, induction : propofol, rocuronium puis céfazoline. 3 min plus tard : PAS 58 mmHg, FC 135, chute de l’EtCO₂, pressions d’insufflation élevées. Pas d’éruption.',
    en: '70 kg woman, induction: propofol, rocuronium, then cefazolin. 3 min later: SBP 58 mmHg, HR 135, falling EtCO₂, high airway pressures. No rash.',
  },
  caseWeightKg: 70,
  recognition: [
    { fr: 'Hypotension, chute de la capnie (signe précoce chez le patient ventilé), tachycardie, bronchospasme ; éruption souvent retardée, angio-œdème.', en: 'Hypotension, falling EtCO₂ (an early sign in a ventilated patient), tachycardia, bronchospasm; rash often delayed, angioedema.' },
    { fr: 'Grade III (Ring et Messmer modifiée) : menace vitale (collapsus, tachycardie ou bradycardie, troubles du rythme, bronchospasme). Grade IV : arrêt cardiaque.', en: 'Grade III (modified Ring and Messmer): life-threatening (collapse, tachycardia or bradycardia, arrhythmia, bronchospasm). Grade IV: cardiac arrest.' },
    { fr: 'Éliminer : embolie pulmonaire ou amniotique, infarctus, pneumothorax, obstruction trachéobronchique, surdosage en anesthésiques, hémorragie.', en: 'Exclude: pulmonary or amniotic embolism, myocardial infarction, pneumothorax, airway obstruction, anaesthetic overdose, haemorrhage.' },
  ],
  actions: [
    { id: 'removeTrigger', label: { fr: 'Interrompre le produit suspect', en: 'Stop the suspected drug' }, critical: true, phase: 1, claimId: 'm9-fr-anaph' },
    { id: 'help', label: { fr: 'Appeler à l’aide, arrêter la chirurgie', en: 'Call for help, stop surgery' }, critical: true, phase: 1, claimId: 'm9-fr-anaph' },
    { id: 'o2Airway', label: { fr: 'Voies aériennes, O₂ pur, voie veineuse de bon calibre, Trendelenburg', en: 'Airway, 100% O₂, large-bore IV, Trendelenburg' }, critical: true, phase: 1, claimId: 'm9-fr-anaph' },
    {
      id: 'adrenaline',
      label: { fr: 'Adrénaline IV grade III : 100–200 µg toutes les 1–2 min', en: 'IV adrenaline, grade III: 100–200 µg every 1–2 min' },
      detail: {
        fr: 'Sans délai, titrée sous ECG et pression artérielle (ampoule de 1 mg dans 10 mL = 100 µg/mL), pour une PAM ≥ 60 mmHg. Grade II : 10–20 µg.',
        en: 'Without delay, titrated under ECG and blood pressure (1 mg in 10 mL = 100 µg/mL), aiming for MAP ≥ 60 mmHg. Grade II: 10–20 µg.',
      },
      critical: true,
      phase: 1,
      repeatable: true,
      dose: { fixed: 100, unit: 'µg', route: { fr: 'IV (à 200 µg), toutes les 1–2 min', en: 'IV (to 200 µg), every 1–2 min' } },
      claimId: 'm9-fr-anaph',
    },
    {
      id: 'fluids',
      label: { fr: 'Remplissage rapide par cristalloïde isotonique : ≥ 20 mL/kg en 30 min', en: 'Rapid isotonic crystalloid: ≥ 20 mL/kg within 30 min' },
      detail: { fr: 'RFE 2025, grades III–IV, avec l’adrénaline. L’aide cognitive de 2022 donnait 1 000 mL, à renouveler une fois.', en: '2025 guideline, grades III–IV, together with adrenaline. The 2022 cognitive aid gave 1,000 mL, repeated once.' },
      critical: true,
      phase: 1,
      repeatable: true,
      dose: { perKg: 20, unit: 'mL', route: { fr: 'IV en 30 min', en: 'IV within 30 min' } },
      claimId: 'm9-fr-anaph',
    },
    {
      id: 'tryptase',
      label: { fr: 'Prélever la tryptase (et l’histamine)', en: 'Take tryptase (and histamine) samples' },
      detail: { fr: 'Tryptase 30 min à 2 h après le début, puis au moins 24 h après la résolution. Histamine avant 30 min.', en: 'Tryptase 30 min to 2 h after onset, then at least 24 h after resolution. Histamine before 30 min.' },
      critical: false,
      phase: 2,
      claimId: 'm9-fr-anaph',
    },
    {
      id: 'infusion',
      label: { fr: 'Instable après 3 doses : adrénaline en perfusion continue', en: 'Unstable after 3 doses: continuous adrenaline infusion' },
      critical: false,
      phase: 3,
      dose: { perKg: 0.05, perKgHigh: 0.1, unit: 'µg', route: { fr: 'IV par min', en: 'IV per min' } },
      claimId: 'm9-fr-anaph',
    },
    {
      id: 'refractory',
      label: { fr: 'Réfractaire : noradrénaline, bleu de méthylène ou argipressine', en: 'Refractory: noradrenaline, methylene blue or argipressin' },
      detail: { fr: 'Après avoir éliminé une hypovolémie persistante et une dysfonction cardiaque (échographie ou débit cardiaque). Selon l’expertise et la disponibilité locales.', en: 'After excluding persistent hypovolaemia and cardiac dysfunction (echo or cardiac output). According to local expertise and availability.' },
      critical: false,
      phase: 3,
      claimId: 'm9-fr-anaph',
    },
    {
      id: 'bronchospasm',
      label: { fr: 'Bronchospasme : salbutamol, après correction de l’hypotension', en: 'Bronchospasm: salbutamol, once hypotension is corrected' },
      detail: { fr: 'Le salbutamol peut aggraver l’hypotension. Nébulisation, ou IV.', en: 'Salbutamol can worsen hypotension. Nebulised, or IV.' },
      critical: false,
      phase: 3,
      claimId: 'm9-fr-anaph',
    },
    {
      id: 'cpr',
      label: { fr: 'Arrêt cardiaque (grade IV) : RCP, adrénaline 1 mg', en: 'Cardiac arrest (grade IV): CPR, adrenaline 1 mg' },
      detail: { fr: 'Suivre l’aide cognitive arrêt cardiaque. ECLS si arrêt réfractaire.', en: 'Follow the cardiac arrest aid. ECLS for refractory arrest.' },
      critical: false,
      claimId: 'm9-fr-anaph',
    },
    {
      id: 'refer',
      label: { fr: 'Après : réanimation ou SSPI prolongée, consultation d’allergo-anesthésie, pharmacovigilance', en: 'After: critical care or prolonged recovery, allergy-anaesthesia clinic, pharmacovigilance' },
      detail: { fr: 'Grade III : surveillance au moins 24 h après la résolution complète (RFE 2025). Informer le patient ; tests cutanés après 4 semaines.', en: 'Grade III: monitor at least 24 h after complete resolution (2025 guideline). Inform the patient; skin tests after 4 weeks.' },
      critical: false,
      phase: 4,
      claimId: 'm9-fr-anaph',
    },
  ],
  distractors: [
    {
      id: 'steroidsFirst',
      label: { fr: 'Hydrocortisone + antihistaminique en premier', en: 'Hydrocortisone + antihistamine first' },
      why: { fr: 'Ils ne remplacent pas l’adrénaline. La RFE 2025 ne fait pas de recommandation sur les corticoïdes ; l’aide cognitive de 2022 cite l’hydrocortisone 200 mg après le traitement initial.', en: 'They do not replace adrenaline. The 2025 guideline makes no recommendation on steroids; the 2022 cognitive aid lists hydrocortisone 200 mg after the initial treatment.' },
      claimId: 'm9-fr-anaph',
    },
    { id: 'adrenaline1mg', label: { fr: 'Adrénaline 1 mg IV', en: 'Adrenaline 1 mg IV' }, why: { fr: '1 mg est la dose de l’arrêt cardiaque (grade IV). Grade III : 100–200 µg titrés.', en: '1 mg is the cardiac arrest dose (grade IV). Grade III: titrated 100–200 µg.' }, claimId: 'm9-fr-anaph' },
    { id: 'noradrenalineFirst', label: { fr: 'Noradrénaline en première intention', en: 'Noradrenaline first-line' }, why: { fr: 'RFE 2025 : pas de noradrénaline à la place de l’adrénaline en première intention.', en: '2025 guideline: no noradrenaline instead of adrenaline first-line.' }, claimId: 'm9-fr-anaph' },
    { id: 'sugammadex', label: { fr: 'Sugammadex pour « neutraliser » le rocuronium', en: 'Sugammadex to "neutralise" the rocuronium' }, why: { fr: 'RFE 2025 : ne pas utiliser le sugammadex pour traiter une réaction réfractaire attribuée au rocuronium.', en: '2025 guideline: do not use sugammadex to treat a refractory reaction attributed to rocuronium.' }, claimId: 'm9-fr-anaph' },
  ],
  initial: { hr: 135, sbp: 58, dbp: 30, spo2: 93, etco2: 28, tempC: 36.6, rhythm: 'sinusTachy' },
  target: (t, done, _w, counts) => {
    // Without adrenaline by 4 min the patient arrests, and a late drug does not restart the heart without CPR.
    const adrAt = done.get('adrenaline');
    if (t > 240 && (adrAt === undefined || adrAt > 240)) return { hr: 0, sbp: 0, dbp: 0, spo2: 70, etco2: 10, rhythm: 'PEA' };
    const adr = after(done, 'adrenaline', t, 20);
    const boluses = counts.get('adrenaline') ?? 0;
    const fl = done.has('fluids');
    const o2 = done.has('o2Airway');
    const trig = done.has('removeTrigger');
    if (adr && fl) return { hr: 102, sbp: trig || boluses > 1 ? 108 : 96, dbp: 58, spo2: o2 ? 98 : 93, etco2: 36, rhythm: 'sinus' };
    if (adr) return { hr: 118, sbp: 82, dbp: 44, spo2: o2 ? 96 : 91, etco2: 32, rhythm: 'sinusTachy' };
    return { hr: 142, sbp: 46, dbp: 24, spo2: o2 ? 92 : 84, etco2: 22, rhythm: 'sinusTachy' };
  },
  durationSec: 420,
  claimIds: ['m9-fr-anaph', 'm9-anaph-adrenaline', 'm9-dynamics'],
  evidenceId: 'sfar-hsi-2025',
  localNotes: [
    { region: 'fr', resourceId: 'fr-sfar-hsi-2025', text: { fr: 'France (RFE SFAR/SFA 2025) : adrénaline IV chez l’adulte 10–20 µg au grade II, 100–200 µg au grade III, toutes les 2 min ; perfusion après 3 doses.', en: 'France (SFAR/SFA 2025): IV adrenaline in adults 10–20 µg for grade II, 100–200 µg for grade III, every 2 min; infusion after 3 doses.' } },
  ],
};
