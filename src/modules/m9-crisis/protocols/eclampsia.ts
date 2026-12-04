/**
 * Eclampsia (convulsion with severe hypertension at 34 weeks). Morocco first: the national document
 * « Pré-éclampsie / éclampsie » (2014, full text); France: SFAR-CNGOF RFE 2020 on severe pre-eclampsia
 * (full text and fiches). Further steps and doses: WHO, Managing complications in pregnancy and childbirth (MCPC), 2nd ed. 2017,
 * pp. S-49 to S-61: general management, Box S-4 (magnesium sulfate regimens), Box S-5 (toxicity)
 * and Table S-13 (acute antihypertensives); full text read. Licence CC BY-NC-SA 3.0 IGO; paraphrased.
 */
import type { CrisisProtocol } from '../crisisTypes';
import { after } from './shared';

export const ECLAMPSIA: CrisisProtocol = {
  id: 'eclampsia',
  title: { fr: 'Éclampsie', en: 'Eclampsia' },
  stem: {
    fr: 'Femme de 31 ans, 68 kg, grossesse de 34 SA, céphalées et vision floue depuis le matin, PA 168/112 au tri. Elle fait sous vos yeux une crise convulsive généralisée.',
    en: '31-year-old woman, 68 kg, 34 weeks pregnant, headache and blurred vision since this morning, BP 168/112 at triage. She has a generalised seizure in front of you.',
  },
  caseWeightKg: 68,
  recognition: [
    {
      fr: 'Convulsions pendant la grossesse ou dans les 6 semaines du post-partum : traiter comme une éclampsie tant qu’une autre cause n’est pas trouvée (OMS).',
      en: 'Convulsions in pregnancy or up to 6 weeks postpartum: manage as eclampsia until another cause is found (WHO).',
    },
    {
      fr: 'Hypertension sévère : PAS ≥ 160 et/ou PAD ≥ 110 mmHg. Signes de gravité (RFE 2020) : céphalées sévères, troubles visuels persistants, réflexes vifs et diffusés, douleur épigastrique, détresse respiratoire. Le sulfate de magnésium est indiqué devant un signe de gravité, et d’emblée en cas d’éclampsie.',
      en: 'Severe hypertension: SBP ≥ 160 and/or DBP ≥ 110 mmHg. Severity signs (2020 guideline): severe headache, persistent visual disturbance, brisk spreading reflexes, epigastric pain, respiratory distress. Magnesium sulfate is indicated with any severity sign, and at once in eclampsia.',
    },
  ],
  actions: [
    {
      id: 'help',
      label: { fr: 'Appeler à l’aide, ne jamais la laisser seule', en: 'Shout for help, never leave her alone' },
      detail: { fr: 'OMS : mobiliser tout le personnel disponible ; surveillance constante (une convulsion suivie d’inhalation peut tuer la mère et le fœtus).', en: 'WHO: mobilise all available staff; constant supervision (a convulsion followed by aspiration can kill mother and fetus).' },
      critical: true,
      phase: 1,
      claimId: 'm9-ecl-steps',
    },
    {
      id: 'position',
      label: { fr: 'Décubitus latéral gauche, protéger sans contenir ; voies aériennes, O₂ ; voie veineuse', en: 'Left lateral position, protect without restraining; airway, O₂; IV line' },
      detail: { fr: 'OMS : sur le côté gauche pour limiter l’inhalation ; protéger des chutes sans tenter de la maintenir ; O₂ au masque ou aux lunettes, ventilation au ballon si elle ne respire pas.', en: 'WHO: on her left side to reduce aspiration; protect from falls without trying to restrain her; O₂ by mask or nasal cannulae, bag-mask ventilation if she is not breathing.' },
      critical: true,
      phase: 1,
      claimId: 'm9-ecl-steps',
    },
    {
      id: 'mgLoad',
      label: { fr: 'Sulfate de magnésium : dose de charge', en: 'Magnesium sulfate: loading dose' },
      detail: { fr: 'Maroc : 4,5 g (3 ampoules) dans 250 mL de sérum salé en 20–30 min ; en IM si pas de voie veineuse (avec 1 mL de lidocaïne 2 %). OMS : 4 g IV. France (RFE 2020) : indiqué d’emblée en cas d’éclampsie, sans dose précisée.', en: 'Morocco: 4.5 g (3 ampoules) in 250 mL saline over 20–30 min; IM if there is no IV access (with 1 mL 2% lidocaine). WHO: 4 g IV. France (2020 guideline): indicated at once in eclampsia, no dose given.' },
      critical: true,
      phase: 2,
      dose: { fixed: 4.5, unit: 'g', route: { fr: 'IV en 20–30 min (Maroc)', en: 'IV over 20–30 min (Morocco)' } },
      claimId: 'm9-fr-ma-eclampsie',
    },
    {
      id: 'bp',
      label: { fr: 'Traiter l’hypertension sévère, sans la faire chuter', en: 'Treat the severe hypertension without dropping it' },
      detail: {
        fr: 'Maroc : nifédipine 10 mg ou nicardipine 1–6 mg/h ; baisser lentement, PAD entre 90 et 100 mmHg. France (RFE 2020) : labétalol IV en 1re intention, 0,5–1 mg/kg/h ; bolus de 20, 40, 80 puis 80 mg seulement si PAS ≥ 180 ou PAD ≥ 120 mmHg ; nicardipine ou urapidil en 2e intention ; objectif PAS < 160 et PAD < 110 mmHg.',
        en: 'Morocco: nifedipine 10 mg or nicardipine 1–6 mg/h; lower slowly, DBP 90–100 mmHg. France (2020 guideline): IV labetalol first line, 0.5–1 mg/kg/h; boluses of 20, 40, 80 then 80 mg only if SBP ≥ 180 or DBP ≥ 120 mmHg; nicardipine or urapidil second line; target SBP < 160 and DBP < 110 mmHg.',
      },
      critical: true,
      phase: 2,
      claimId: 'm9-fr-ma-eclampsie',
    },
    {
      id: 'mgMaint',
      label: { fr: 'Entretien du magnésium, 24 h après l’accouchement', en: 'Magnesium maintenance, 24 h after birth' },
      detail: { fr: 'Maroc : maintenir l’anticonvulsivant 24 h après l’accouchement. OMS : 1 g/h IV ou 5 g IM toutes les 4 h, jusqu’à 24 h après la naissance ou la dernière convulsion.', en: 'Morocco: continue the anticonvulsant for 24 h after birth. WHO: 1 g/h IV or 5 g IM every 4 h, until 24 h after birth or the last convulsion.' },
      critical: true,
      phase: 3,
      dose: { fixed: 1, max: 1, unit: 'g', route: { fr: 'IV par heure (pompe), ou 5 g IM / 4 h', en: 'IV per hour (pump), or 5 g IM every 4 h' } },
      claimId: 'm9-ecl-mg',
    },
    {
      id: 'monitor',
      label: { fr: 'Surveiller : respiration, réflexes, diurèse (sonde urinaire), PA, rythme cardiaque fœtal', en: 'Monitor: breathing, reflexes, urine output (catheter), BP, fetal heart rate' },
      detail: { fr: 'OMS, encadré S-5 : suspendre ou retarder le magnésium si FR < 16/min, réflexes rotuliens absents ou diurèse < 30 ml/h sur 4 h. Bilan hydrique strict pour éviter la surcharge.', en: 'WHO Box S-5: withhold or delay magnesium if RR < 16/min, patellar reflexes are absent or urine < 30 mL/h over 4 h. Strict fluid balance to avoid overload.' },
      critical: true,
      phase: 3,
      claimId: 'm9-ecl-tox',
    },
    {
      id: 'betamethasone',
      label: { fr: 'Bétaméthasone 12 mg IM (maturation pulmonaire fœtale)', en: 'Betamethasone 12 mg IM (fetal lung maturation)' },
      detail: { fr: 'Maroc : si grossesse < 34–36 SA ; 2e dose 24 h plus tard.', en: 'Morocco: if under 34–36 weeks; second dose 24 h later.' },
      critical: false,
      phase: 3,
      dose: { fixed: 12, unit: 'mg', route: 'IM' },
      claimId: 'm9-fr-ma-eclampsie',
    },
    {
      id: 'birth',
      label: { fr: 'Stabiliser, puis décider de la naissance', en: 'Stabilise, then decide on birth' },
      detail: { fr: 'France (RFE 2020) : sans urgence vitale, stabiliser et commencer le magnésium avant de décider de la naissance. Maroc et OMS : naissance dans les 12 h suivant le début des convulsions.', en: 'France (2020 guideline): without a life-threatening emergency, stabilise and start magnesium before deciding on birth. Morocco and WHO: birth within 12 h of the onset of convulsions.' },
      critical: true,
      phase: 4,
      claimId: 'm9-fr-ma-eclampsie',
    },
    {
      id: 'recur',
      label: { fr: 'Récidive après 15 min : 2 g de sulfate de magnésium IV en 5 min', en: 'Recurrence after 15 min: magnesium sulfate 2 g IV over 5 min' },
      detail: {
        fr: 'OMS, encadré S-4 : 2 g de solution à 50 % IV en 5 min si les convulsions reprennent après 15 min. Une solution à 50 % contient 0,5 g par mL. Au Maroc, 3 ampoules = 4,5 g, soit 1,5 g par ampoule : lisez la concentration sur l’étiquette avant de calculer le volume.',
        en: 'WHO Box S-4: 2 g of 50% solution IV over 5 min if convulsions recur after 15 min. A 50% solution holds 0.5 g per mL. In Morocco, 3 ampoules = 4.5 g, i.e. 1.5 g per ampoule: read the strength on the label before working out the volume.',
      },
      critical: false,
      dose: { fixed: 2, max: 2, unit: 'g', route: { fr: 'IV en 5 min', en: 'IV over 5 min' } },
      claimId: 'm9-ecl-mg',
    },
    {
      id: 'calcium',
      label: { fr: 'Arrêt respiratoire : ventiler et gluconate de calcium 1 g IV lente', en: 'Respiratory arrest: ventilate and give calcium gluconate 1 g slow IV' },
      detail: { fr: 'Antidote toujours disponible. Maroc : 1 g (10 mL à 10 %) en 5 à 10 min. OMS : en 3 min.', en: 'Antidote always at hand. Morocco: 1 g (10 mL of 10%) over 5 to 10 min. WHO: over 3 min.' },
      critical: false,
      dose: { fixed: 1, max: 1, unit: 'g', route: { fr: 'IV lente en 5–10 min (10 mL à 10 %)', en: 'slow IV over 5–10 min (10 mL of 10%)' } },
      claimId: 'm9-fr-ma-eclampsie',
    },
  ],
  distractors: [
    {
      id: 'diazepam',
      label: { fr: 'Diazépam à la place du magnésium', en: 'Diazepam instead of magnesium' },
      why: { fr: 'OMS : le sulfate de magnésium est le médicament de choix pour prévenir et traiter les convulsions de la pré-éclampsie sévère et de l’éclampsie.', en: 'WHO: magnesium sulfate is the drug of choice to prevent and treat convulsions in severe pre-eclampsia and eclampsia.' },
      claimId: 'm9-ecl-mg',
    },
    {
      id: 'restrain',
      label: { fr: 'La maintenir fermement pour arrêter la crise', en: 'Hold her down to stop the seizure' },
      why: { fr: 'OMS : la protéger des blessures mais ne pas tenter de la contenir.', en: 'WHO: protect her from injury but do not try to restrain her.' },
      claimId: 'm9-ecl-steps',
    },
    {
      id: 'normalBP',
      label: { fr: 'Ramener vite la PA à 120/80', en: 'Bring the BP quickly down to 120/80' },
      why: { fr: 'France : objectif PAS < 160 et PAD < 110 mmHg ; Maroc : baisser lentement, PAD entre 90 et 100 mmHg. Une chute brutale de la PA risque une hypoperfusion.', en: 'France: target SBP < 160 and DBP < 110 mmHg; Morocco: lower slowly, DBP 90–100 mmHg. A sudden fall in BP risks hypoperfusion.' },
      claimId: 'm9-fr-ma-eclampsie',
    },
    {
      id: 'fluids',
      label: { fr: 'Remplissage rapide de 2 L', en: 'Rapid 2 L fluid bolus' },
      why: { fr: 'OMS : bilan hydrique strict pour prévenir la surcharge ; ausculter les bases à la recherche d’un œdème pulmonaire.', en: 'WHO: strict fluid balance to prevent overload; listen at the lung bases for pulmonary oedema.' },
      claimId: 'm9-ecl-steps',
    },
  ],
  initial: { hr: 124, sbp: 172, dbp: 114, spo2: 88, etco2: 30, tempC: 36.9, rhythm: 'sinusTachy' },
  target: (t, done) => {
    // Simulator model: seizures stop once magnesium is loaded and recur without maintenance;
    // positioning + O₂ restore saturation; antihypertensive brings BP below 160/110.
    const o2 = after(done, 'position', t, 20);
    const loaded = after(done, 'mgLoad', t, 60);
    const loadT = done.get('mgLoad');
    const relapse = loaded && !done.has('mgMaint') && loadT !== undefined && t > loadT + 900;
    const seizing = (!loaded && (t < 90 || t % 180 < 70)) || (relapse && t % 240 < 60);
    const status = !loaded && t > 330;
    const bpDone = after(done, 'bp', t, 120);
    const sbp = bpDone ? 148 : Math.min(186, 172 + t / 40);
    const dbp = bpDone ? 96 : Math.min(122, 114 + t / 60);
    const temp = 36.9;
    if (status) return { hr: 138, sbp: 188, dbp: 122, spo2: o2 ? 86 : 80, etco2: 46, tempC: temp, rhythm: 'sinusTachy' };
    if (seizing) return { hr: 132, sbp, dbp, spo2: o2 ? 90 : 84, etco2: 42, tempC: temp, rhythm: 'sinusTachy' };
    return { hr: bpDone ? 96 : 112, sbp, dbp, spo2: o2 ? 98 : 94, etco2: 34, tempC: temp, rhythm: bpDone ? 'sinus' : 'sinusTachy' };
  },
  modelSequence: ['help', 'position', 'mgLoad', 'bp', 'mgMaint', 'monitor', 'birth'],
  durationSec: 600,
  claimIds: ['m9-fr-ma-eclampsie', 'm9-ecl-steps', 'm9-ecl-mg', 'm9-ecl-tox', 'm9-ecl-bp', 'm9-dynamics'],
  evidenceId: 'ma-sfar-eclampsie',
  localNotes: [
    {
      region: 'ma',
      resourceId: 'ma-preeclampsie',
      text: {
        fr: 'Maroc (document national de 2014) : 2e cause de mortalité maternelle ; sulfate de magnésium 4,5 g IV en 20–30 min ; nicardipine 1–6 mg/h ou nifédipine 10 mg ; gluconate de calcium 1 g en antidote.',
        en: 'Morocco (2014 national document): 2nd cause of maternal death; magnesium sulfate 4.5 g IV over 20–30 min; nicardipine 1–6 mg/h or nifedipine 10 mg; calcium gluconate 1 g as antidote.',
      },
    },
  ],
};
