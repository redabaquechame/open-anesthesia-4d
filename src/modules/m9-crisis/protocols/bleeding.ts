/**
 * Massive peri-operative bleeding in elective surgery — steps, targets and doses from the SFAR cognitive
 * aid « Choc hémorragique per et/ou post-opératoire » (2019, updated 2024; based on the SFAR 2014
 * guideline and ESAIC 2023). ESAIC 2023 (Kietaibl et al., EJA 2023, full text) backs the traps.
 */
import type { CrisisProtocol } from '../crisisTypes';
import { after } from './shared';

export const BLEEDING: CrisisProtocol = {
  id: 'bleeding',
  title: { fr: 'Choc hémorragique peropératoire', en: 'Peri-operative haemorrhagic shock' },
  stem: {
    fr: 'Femme de 60 ans, 75 kg, hépatectomie programmée : saignement brutal et non contrôlé. PAS 70 mmHg, FC 130, 2 L dans l’aspiration en 15 min.',
    en: '60-year-old woman, 75 kg, elective liver resection: sudden uncontrolled bleeding. SBP 70 mmHg, HR 130, 2 L in the suction in 15 min.',
  },
  caseWeightKg: 75,
  recognition: [
    { fr: 'Défaillance hémodynamique, chute de l’hémoglobine (parfois retardée), hémorragie extériorisée ou non.', en: 'Haemodynamic failure, falling haemoglobin (sometimes delayed), visible or concealed bleeding.' },
    { fr: 'En peropératoire : regarder l’aspiration, parler au chirurgien. Éliminer les autres causes de choc.', en: 'Intra-operatively: check the suction, talk to the surgeon. Exclude other causes of shock.' },
  ],
  actions: [
    { id: 'help', label: { fr: 'Appeler à l’aide', en: 'Call for help' }, critical: true, phase: 1, claimId: 'm9-fr-choc-hemo-ac' },
    {
      id: 'surgical',
      label: { fr: 'Priorité : arrêter le saignement (hémostase chirurgicale, compression)', en: 'Priority: stop the bleeding (surgical haemostasis, compression)' },
      detail: { fr: 'Discuter la radiologie interventionnelle.', en: 'Discuss interventional radiology.' },
      critical: true,
      phase: 1,
      claimId: 'm9-fr-choc-hemo-ac',
    },
    {
      id: 'mtp',
      label: { fr: 'CGR en urgence vitale ; activer la procédure de transfusion massive', en: 'Emergency red cells; activate the massive transfusion procedure' },
      detail: { fr: 'Contacter la banque de sang. 2 voies veineuses de 14–16 G ; prélever groupe, Rhésus, RAI, NFS, hémostase, fibrinogène, lactate.', en: 'Call the blood bank. Two 14–16 G IV lines; samples for group, Rh, antibodies, FBC, coagulation, fibrinogen, lactate.' },
      critical: true,
      phase: 1,
      repeatable: true,
      claimId: 'm9-fr-choc-hemo-ac',
    },
    {
      id: 'pressure',
      label: { fr: 'Remplissage au réchauffeur + noradrénaline IVSE : PAM 60–65 ou PAS ≥ 80 mmHg', en: 'Warmed fluids + noradrenaline infusion: MAP 60–65 or SBP ≥ 80 mmHg' },
      critical: true,
      claimId: 'm9-fr-choc-hemo-ac',
    },
    {
      id: 'goal',
      label: { fr: 'Puis tôt : PFC/CGR 1/1 à 1/2, plaquettes et fibrinogène 3 g', en: 'Then early: FFP:RBC 1:1 to 1:2, platelets and fibrinogen 3 g' },
      detail: {
        fr: 'Selon les objectifs et la vitesse du saignement : fibrinogène ≥ 1,5–2 g/L, plaquettes > 50 G/L (100 si hémorragie incontrôlée), TP > 40 %, rTCA < 1,5.',
        en: 'By targets and bleeding rate: fibrinogen ≥ 1.5–2 g/L, platelets > 50 G/L (100 if uncontrolled), PT > 40 %, rAPTT < 1.5.',
      },
      critical: true,
      phase: 2,
      claimId: 'm9-fr-choc-hemo-ac',
    },
    {
      id: 'txa',
      label: { fr: 'Acide tranexamique 1 g IV en 10 min, puis 1 g sur 8 h', en: 'Tranexamic acid 1 g IV over 10 min, then 1 g over 8 h' },
      critical: true,
      dose: { fixed: 1, unit: 'g', route: { fr: 'IV en 10 min, puis 1 g IVSE sur 8 h', en: 'IV over 10 min, then 1 g over 8 h' } },
      claimId: 'm9-fr-choc-hemo-ac',
    },
    {
      id: 'calcium',
      label: { fr: 'Calcium ionisé 1,1–1,3 mmol/L (chlorure de calcium 1 g IV)', en: 'Ionised calcium 1.1–1.3 mmol/L (calcium chloride 1 g IV)' },
      critical: true,
      dose: { fixed: 1, unit: 'g', route: { fr: 'IV (chlorure de calcium)', en: 'IV (calcium chloride)' } },
      claimId: 'm9-fr-choc-hemo-ac',
    },
    { id: 'warm', label: { fr: 'Lutter contre l’hypothermie', en: 'Prevent hypothermia' }, detail: { fr: 'Accélérateur-réchauffeur, couverture chauffante.', en: 'Rapid infuser-warmer, forced-air warming.' }, critical: true, claimId: 'm9-fr-choc-hemo-ac' },
    { id: 'hbTarget', label: { fr: 'Cible d’hémoglobine 7–9 g/dL pendant le saignement', en: 'Target haemoglobin 7–9 g/dL while bleeding' }, critical: false, claimId: 'm9-fr-choc-hemo-ac' },
  ],
  distractors: [
    { id: 'saline', label: { fr: 'Plusieurs litres de NaCl 0,9 % sans transfuser', en: 'Several litres of 0.9% saline without transfusing' }, why: { fr: 'Le remplissage accompagne la transfusion, il ne la remplace pas. ESAIC 2023 suggère des cristalloïdes balancés (2C).', en: 'Fluids go with transfusion, not instead of it. ESAIC 2023 suggests balanced crystalloids (2C).' }, claimId: 'm9-bleed-esaic' },
    { id: 'pcc', label: { fr: 'Concentrés de complexe prothrombinique (CCP) pour la coagulopathie', en: 'Prothrombin complex concentrate (PCC) for the coagulopathy' }, why: { fr: 'SFAR : pas de CCP en dehors de la réversion des anticoagulants.', en: 'SFAR: no PCC outside anticoagulant reversal.' }, claimId: 'm9-fr-choc-hemo-ac' },
    { id: 'rf7', label: { fr: 'Facteur VIIa recombinant d’emblée', en: 'Recombinant factor VIIa straight away' }, why: { fr: 'SFAR : rFVIIa en dernier recours seulement.', en: 'SFAR: rFVIIa only as a last resort.' }, claimId: 'm9-fr-choc-hemo-ac' },
    { id: 'hb10', label: { fr: 'Transfuser jusqu’à Hb > 10 g/dL', en: 'Transfuse to Hb > 10 g/dL' }, why: { fr: 'Cible 7–9 g/dL pendant le saignement (≥ 10 g/dL seulement en neurochirurgie).', en: 'Target 7–9 g/dL while bleeding (≥ 10 g/dL only in neurosurgery).' }, claimId: 'm9-fr-choc-hemo-ac' },
  ],
  initial: { hr: 130, sbp: 70, dbp: 40, spo2: 97, etco2: 30, tempC: 35.9, rhythm: 'sinusTachy' },
  // Simulator shapes (m9-dynamics): stopping the bleeding halts the decline; blood and pressure support
  // keep the patient alive until it is stopped; both together restore the circulation.
  target: (t, done) => {
    const ctrl = after(done, 'surgical', t, 60);
    const blood = after(done, 'mtp', t, 30);
    const support = done.has('pressure');
    const temp = done.has('warm') ? 36.6 : 34.8;
    // PEA at 5 min if nothing (haemostasis, blood or pressure support) is acting by then. Checked first: once in
    // arrest the patient stays there, whatever is given afterwards; this scenario has no CPR (audit 2026-12-04).
    const heldAt300 = after(done, 'surgical', 300, 60) || after(done, 'mtp', 300, 30) || after(done, 'pressure', 300);
    if (t > 300 && !heldAt300) return { hr: 0, sbp: 0, dbp: 0, spo2: 75, etco2: 10, tempC: temp, rhythm: 'PEA' };
    if (ctrl && blood) return { hr: 96, sbp: 108, dbp: 62, spo2: 98, etco2: 36, tempC: temp, rhythm: 'sinus' };
    if (ctrl) return { hr: 118, sbp: support ? 84 : 76, dbp: 44, spo2: 97, etco2: 32, tempC: temp, rhythm: 'sinusTachy' };
    if (blood) return { hr: 112, sbp: support ? 88 : 82, dbp: 50, spo2: 97, etco2: 33, tempC: temp, rhythm: 'sinusTachy' };
    return { hr: 145, sbp: support ? 62 : 55, dbp: 28, spo2: 95, etco2: 24, tempC: temp, rhythm: 'sinusTachy' };
  },
  durationSec: 480,
  claimIds: ['m9-fr-choc-hemo-ac', 'm9-bleed-esaic', 'm9-dynamics'],
  evidenceId: 'sfar-ac-choc-hemo',
  localNotes: [
    { region: 'ma', resourceId: 'ma-smaar-transfusion-massive', text: { fr: 'Maroc (protocole SMAR/SMMUC, écrit pour le traumatisé grave) : 4 CGR O négatif à 30 min, puis 4 CGR + 4 PFC + fibrinogène 3 g + calcium 1 g + acide tranexamique 1 g à 60 min. Son déclenchement (score TASH > 18) est un score de traumatologie.', en: 'Morocco (SMAR/SMMUC protocol, written for major trauma): 4 O-negative RBC at 30 min, then 4 RBC + 4 FFP + fibrinogen 3 g + calcium 1 g + tranexamic acid 1 g at 60 min. Its trigger (TASH > 18) is a trauma score.' } },
    { region: 'fr', resourceId: 'fr-sfar-choc-hemo-2015', text: { fr: 'France : l’aide cognitive SFAR ci-dessus reprend la RFE SFAR (Hb 7–9 g/dL ; acide tranexamique 1 g en 10 min puis 1 g en 8 h).', en: 'France: the SFAR cognitive aid above follows the SFAR guideline (Hb 7–9 g/dL; tranexamic acid 1 g over 10 min then 1 g over 8 h).' } },
  ],
};
