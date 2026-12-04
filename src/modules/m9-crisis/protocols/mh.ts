/**
 * Malignant hyperthermia — steps and doses from the SFAR cognitive aid « Hyperthermie maligne »
 * (2016, updated 2023 and 2025) and the SFAR 2019 RPP summary sheets. The QRH (Association of
 * Anaesthetists 3-8) still backs the trigger/dantrolene causality model.
 */
import type { CrisisProtocol } from '../crisisTypes';
import { after } from './shared';

export const MH: CrisisProtocol = {
  id: 'mh',
  title: { fr: 'Hyperthermie maligne', en: 'Malignant hyperthermia' },
  stem: {
    fr: 'Homme de 25 ans, 70 kg, appendicectomie cœlioscopique sous sévoflurane (succinylcholine à l’induction). À 40 min, l’EtCO2 monte malgré l’augmentation de la ventilation et la fréquence cardiaque s’accélère.',
    en: '25-year-old man, 70 kg, laparoscopic appendicectomy under sevoflurane (succinylcholine at induction). At 40 min, EtCO2 keeps rising despite more ventilation and the heart rate climbs.',
  },
  caseWeightKg: 70,
  recognition: [
    { fr: 'Suspecter : EtCO₂ élevée, tachypnée, tachycardie, marbrures, hyperthermie et sueurs, trismus ou rigidité, CPK élevées, myoglobinurie, acidose. La hausse de température est souvent tardive.', en: 'Suspect: high EtCO₂, tachypnoea, tachycardia, mottling, hyperthermia and sweating, trismus or rigidity, raised CK, myoglobinuria, acidosis. The temperature rise is often late.' },
    { fr: 'Éliminer : anesthésie trop légère, hypoventilation, insufflation de CO₂ (cœlioscopie) ou anomalie du circuit, choc septique ; plus rarement crise thyréotoxique, phéochromocytome, syndrome malin des neuroleptiques, syndrome sérotoninergique.', en: 'Exclude: light anaesthesia, hypoventilation, CO₂ insufflation (laparoscopy) or a circuit fault, septic shock; rarely thyroid storm, phaeochromocytoma, neuroleptic malignant or serotonin syndrome.' },
    { fr: 'Déclencheurs : halogénés (sévoflurane, desflurane, isoflurane, halothane, méthoxyflurane) et succinylcholine.', en: 'Triggers: volatile agents (sevoflurane, desflurane, isoflurane, halothane, methoxyflurane) and succinylcholine.' },
  ],
  actions: [
    {
      id: 'help',
      label: { fr: 'Appeler à l’aide, chariot d’urgence, obtenir le dantrolène', en: 'Call for help, emergency trolley, get the dantrolene' },
      detail: { fr: 'Arrêter la procédure.', en: 'Stop the procedure.' },
      critical: true,
      phase: 1,
      claimId: 'm9-fr-hm-ac',
    },
    {
      id: 'trigger',
      label: { fr: 'Arrêter les halogénés ; FiO₂ 100 %, haut débit de gaz frais, hyperventiler', en: 'Stop volatile agents; FiO₂ 100%, high fresh gas flow, hyperventilate' },
      detail: {
        fr: 'Ventilation minute × 2 à 3 pour contrôler l’EtCO₂. Filtres à charbon actif si disponibles.',
        en: 'Minute ventilation × 2 to 3 to control EtCO₂. Activated charcoal filters if available.',
      },
      critical: true,
      phase: 1,
      claimId: 'm9-fr-hm-ac',
    },
    { id: 'tiva', label: { fr: 'Relais IV : propofol (et morphinique)', en: 'Switch to IV: propofol (and opioid)' }, critical: true, phase: 1, claimId: 'm9-fr-hm-ac' },
    {
      id: 'dantrolene',
      label: { fr: 'Dantrolène 2,5 mg/kg IVD', en: 'Dantrolene 2.5 mg/kg IV push' },
      detail: {
        fr: 'Attention : Dantrium ≠ Agilus. Dantrium : flacon de 20 mg dans une seringue de 60 mL (70 kg : 175 mg, soit 8,75 flacons). Agilus : flacon de 120 mg dans une seringue de 20 mL. La RPP SFAR 2019 donne 2 à 3 mg/kg. L’EMHG 2024 calcule sur le poids réel et plafonne chaque dose à 300 mg : l’outil applique ce plafond (au-delà de 120 kg). Reconstitution (RCP) : eau pour préparations injectables, 60 mL par flacon de Dantrium (filtrer avec le dispositif fourni) ou 20 mL par flacon d’Agilus ; ne pas mélanger à d’autres médicaments ; Agilus ni à d’autres solutions, ni par la même voie veineuse.',
        en: 'Caution: Dantrium ≠ Agilus. Dantrium: 20 mg vial in a 60 mL syringe (70 kg: 175 mg, i.e. 8.75 vials). Agilus: 120 mg vial in a 20 mL syringe. The 2019 SFAR RPP gives 2 to 3 mg/kg. EMHG 2024 uses actual body weight and caps each dose at 300 mg: the tool applies this cap (above 120 kg). Reconstitution (label): water for injections, 60 mL per Dantrium vial (filter with the device supplied) or 20 mL per Agilus vial; do not mix with other medicines; Agilus not with other solutions or through the same venous access.',
      },
      critical: true,
      phase: 2,
      dose: { perKg: 2.5, max: 300, unit: 'mg', route: { fr: 'IVD', en: 'IV push' } },
      claimId: 'm9-fr-hm-ac',
    },
    {
      id: 'dantroleneRepeat',
      label: { fr: 'Échec en quelques minutes : répéter le dantrolène', en: 'No response within minutes: repeat dantrolene' },
      detail: { fr: 'Dantrium : 1 mg/kg ; Agilus : 2,5 mg/kg. Jusqu’à 10 mg/kg au total. Puis entretien 1 mg/kg sur 4 h (RPP 2019).', en: 'Dantrium: 1 mg/kg; Agilus: 2.5 mg/kg. Up to 10 mg/kg in total. Then maintenance 1 mg/kg over 4 h (RPP 2019).' },
      critical: false,
      phase: 3,
      repeatable: true,
      dose: { perKg: 1, max: 300, unit: 'mg', route: { fr: 'IVD (Dantrium)', en: 'IV push (Dantrium)' } },
      claimId: 'm9-fr-hm-ac',
    },
    {
      id: 'cool',
      label: { fr: 'Refroidir (externe ± interne) jusqu’à 38 °C', en: 'Cool (external ± internal) to 38 °C' },
      detail: { fr: 'Arrêter le refroidissement sous 38 °C de température centrale.', en: 'Stop cooling below 38 °C core temperature.' },
      critical: true,
      claimId: 'm9-fr-hm-ac',
    },
    {
      id: 'monitor',
      label: { fr: '2e voie veineuse, température centrale, sonde urinaire', en: 'Second IV line, core temperature, urinary catheter' },
      detail: { fr: 'Diurèse > 1 mL/kg/h ; si oligurie : remplissage au NaCl 0,9 %.', en: 'Urine output > 1 mL/kg/h; if oliguric: 0.9% saline.' },
      critical: false,
      claimId: 'm9-fr-hm-ac',
    },
    { id: 'labs', label: { fr: 'Kaliémie, gaz du sang artériel, CPK, coagulation', en: 'Potassium, arterial blood gas, CK, coagulation' }, detail: { fr: 'CPK à 12 h et 24 h ; surveillance au moins 48 h.', en: 'CK at 12 h and 24 h; monitor for at least 48 h.' }, critical: false, claimId: 'm9-fr-hm-ac' },
    {
      id: 'bicarb',
      label: { fr: 'Acidose métabolique (pH < 7,2) : bicarbonate de sodium 1 mEq/kg', en: 'Metabolic acidosis (pH < 7.2): sodium bicarbonate 1 mEq/kg' },
      detail: {
        fr: 'Ou selon le déficit en bases : volume de bicarbonate à 8,4 % (mL) = déficit × poids × 0,2. La fiche britannique QRH 3-8 donne une dose fixe de 50 mmol si le pH reste < 7,2 malgré l’hyperventilation : chez un patient lourd, 1 mEq/kg en donne bien plus. Contrôlez les gaz du sang avant de répéter.',
        en: 'Or from the base deficit: volume of 8.4% bicarbonate (mL) = deficit × weight × 0.2. The UK QRH 3-8 card gives a fixed 50 mmol if pH stays < 7.2 despite hyperventilation: in a heavy patient 1 mEq/kg gives much more. Check blood gases before repeating.',
      },
      critical: false,
      phase: 3,
      dose: { perKg: 1, unit: 'mmol', route: { fr: 'IV (1 mL/kg de bicarbonate à 8,4 %)', en: 'IV (1 mL/kg of 8.4% bicarbonate)' } },
      claimId: 'm9-fr-hm-ac',
    },
    {
      id: 'hyperK',
      label: { fr: 'Hyperkaliémie : insuline 30 UI + glucosé 30 % 300 mL', en: 'Hyperkalaemia: insulin 30 IU + 300 mL of 30% glucose' },
      detail: {
        fr: 'Dose de l’aide cognitive SFAR, retenue ici. La fiche britannique QRH 3-8 donne une autre dose : 10 UI d’insuline avec 50 mL de glucosé à 50 %, plus bicarbonate de sodium 50 mmol (50 mL à 8,4 %) et calcium 0,1 mmol/kg en extrême urgence. Suivez le protocole de votre service et contrôlez la glycémie.',
        en: 'Dose of the SFAR cognitive aid, used here. The UK QRH 3-8 card gives another dose: 10 IU of insulin with 50 mL of 50% glucose, plus sodium bicarbonate 50 mmol (50 mL of 8.4%) and calcium 0.1 mmol/kg in extremis. Follow your unit’s protocol and check blood glucose.',
      },
      critical: false,
      phase: 3,
      dose: { fixed: 30, unit: 'IU', route: { fr: 'd’insuline IV avec 300 mL de glucosé à 30 %', en: 'insulin IV with 300 mL of 30% glucose' } },
      claimId: 'm9-fr-hm-ac',
    },
    {
      id: 'icu',
      label: { fr: 'Après : surveillance en réanimation, information écrite, centre de référence, pharmacovigilance', en: 'After: critical care monitoring, written information, reference centre, pharmacovigilance report' },
      detail: { fr: 'RPP 2019 : au moins 24 h en réanimation (recrudescence possible). L’aide cognitive dit au moins 6 h de surveillance intensive après la disparition des signes.', en: 'RPP 2019: at least 24 h in critical care (recrudescence possible). The cognitive aid says at least 6 h of intensive monitoring after the signs resolve.' },
      critical: false,
      phase: 4,
      claimId: 'm9-fr-hm-ac',
    },
  ],
  distractors: [
    { id: 'lowerSevo', label: { fr: 'Baisser le sévoflurane à 1 %', en: 'Turn sevoflurane down to 1%' }, why: { fr: 'Tous les halogénés déclenchent l’HM : les arrêter et passer au propofol.', en: 'All volatile agents trigger MH: stop them and switch to propofol.' }, claimId: 'm9-fr-hm-ac' },
    { id: 'sodaLime', label: { fr: 'Changer d’abord la chaux sodée et le circuit', en: 'Change the soda lime and circuit first' }, why: { fr: 'Pas une priorité (QRH) : filtres à charbon et haut débit d’O2.', en: 'Not a priority (QRH): charcoal filters and high O2 flow instead.' }, claimId: 'm9-mh-steps' },
    { id: 'waitTemp', label: { fr: 'Attendre la fièvre pour confirmer', en: 'Wait for a fever to confirm' }, why: { fr: 'La hausse de température est un signe tardif.', en: 'A rising temperature is a late sign.' }, claimId: 'm9-mh-steps' },
    { id: 'ccb', label: { fr: 'Inhibiteur calcique pour l’arythmie', en: 'Calcium-channel blocker for the arrhythmia' }, why: { fr: 'SFAR : ne pas associer inhibiteurs calciques IV et dantrolène.', en: 'SFAR: do not combine IV calcium-channel blockers with dantrolene.' }, claimId: 'm9-fr-hm-ac' },
  ],
  initial: { hr: 118, sbp: 138, dbp: 80, spo2: 96, etco2: 58, tempC: 37.9, rhythm: 'sinusTachy' },
  // Simulator model (claim m9-mh-causality): dantrolene only resolves the crisis once the trigger is removed.
  // With the volatile still running, dantrolene slows the course but the patient keeps deteriorating.
  target: (t, done) => {
    const dantAt = done.get('dantrolene');
    const offAt = done.get('trigger');
    const cool = done.has('cool');
    // When the heart stops: at 9 min without dantrolene, or 7 min after dantrolene if the trigger is still running.
    const arrestAt = dantAt === undefined || dantAt > 540 ? 540 : offAt === undefined || offAt > dantAt + 420 ? dantAt + 420 : Infinity;
    // Checked first: once in VF the patient stays there, whatever is given afterwards (audit 2026-12-03).
    if (t > arrestAt) return { hr: 0, sbp: 0, dbp: 0, spo2: 70, etco2: 20, tempC: 41, rhythm: 'VF' };
    const dant = after(done, 'dantrolene', t, 60);
    const off = offAt !== undefined;
    if (dant && off) return { hr: 92, sbp: 124, dbp: 72, spo2: 98, etco2: 40, tempC: cool ? 37.3 : 38.1, rhythm: 'sinus' };
    if (dant && !off) {
      // Partial, transient response, then worsening while exposure continues, up to arrest.
      const worse = t - (dantAt as number) > 240;
      return { hr: worse ? 146 : 128, sbp: worse ? 104 : 116, dbp: worse ? 58 : 64, spo2: worse ? 91 : 94, etco2: worse ? 78 : 66, tempC: cool ? 39.2 : 40.2, rhythm: 'sinusTachy' };
    }
    return { hr: off ? 132 : 150, sbp: 118, dbp: 64, spo2: off ? 96 : 91, etco2: off ? 62 : 85, tempC: cool ? 38.8 : 40.8, rhythm: 'sinusTachy' };
  },
  timingIssues: (log) => {
    const trig = log.find((l) => l.id === 'trigger');
    const dan = log.find((l) => l.id === 'dantrolene');
    const issues = [];
    if (dan && (!trig || trig.seq > dan.seq))
      issues.push({
        id: 'dantrolene',
        tSec: dan.tSec,
        claimId: 'm9-fr-hm-ac',
        text: {
          fr: 'Dantrolène donné alors que l’halogéné était encore administré : arrêter les halogénés d’abord (ou en même temps), sinon la crise continue.',
          en: 'Dantrolene given while the volatile was still running: stop the volatile first (or at the same time), otherwise the crisis continues.',
        },
      });
    const low = log.find((l) => l.id === 'lowerSevo');
    if (low)
      issues.push({ id: 'lowerSevo', tSec: low.tSec, claimId: 'm9-mh-steps', text: { fr: 'Baisser l’halogéné ne supprime pas le déclencheur.', en: 'Turning the volatile down does not remove the trigger.' } });
    return issues;
  },
  durationSec: 600,
  claimIds: ['m9-fr-hm-ac', 'm9-mh-dantrolene-rcp', 'm9-mh-qrh-complications', 'm9-mh-steps', 'm9-mh-causality', 'm9-dynamics'],
  evidenceId: 'sfar-ac-hm',
  localNotes: [
    { region: 'fr', resourceId: 'fr-sfar-hm-2019', text: { fr: 'France (RPP SFAR 2019) : stock d’urgence de 18 flacons de 20 mg ; 36 flacons peuvent être nécessaires pour traiter une crise.', en: 'France (SFAR 2019): emergency stock of 18 × 20 mg vials; 36 vials may be needed to treat a crisis.' } },
  ],
};
