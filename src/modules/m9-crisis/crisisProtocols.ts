/**
 * M9 crisis protocols.
 *
 * Rules: steps and doses are paraphrased from the guideline text that was opened (see each
 * action's claimId in src/standards/claimRegistry.ts). The `target` functions are simulator
 * shapes (claim m9-dynamics, illustrative) and must never be read as clinical time courses.
 */
import type { CrisisProtocol } from './crisisTypes';
import { after } from './protocols/shared';
import { MH } from './protocols/mh';
import { ANAPHYLAXIS } from './protocols/anaphylaxis';
import { CICO } from './protocols/cico';
import { ARREST } from './protocols/arrest';
import { BLEEDING } from './protocols/bleeding';
import { PPH } from './protocols/pph';
import { ECLAMPSIA } from './protocols/eclampsia';

// ─────────────────────────────────────────── LAST (SFAR aide cognitive 2016, révision 2026; ASRA 2020 for the traps)
const LAST: CrisisProtocol = {
  id: 'last',
  title: { fr: 'Intoxication aux anesthésiques locaux', en: 'Local anaesthetic systemic toxicity (LAST)' },
  stem: {
    fr: 'Homme de 75 kg, bloc interscalénique : 2 minutes après l’injection il devient agité, se plaint d’un goût métallique puis convulse.',
    en: '75 kg man, interscalene block: 2 minutes after the injection he becomes agitated, reports a metallic taste, then has a seizure.',
  },
  caseWeightKg: 75,
  recognition: [
    { fr: 'Signes neurologiques : goût métallique, dysarthrie, vertiges, acouphènes, secousses musculaires, confusion, convulsions, coma.', en: 'CNS signs: metallic taste, dysarthria, dizziness, tinnitus, twitching, confusion, seizures, coma.' },
    { fr: 'Et/ou signes cardiovasculaires : bradycardie, troubles de conduction, hypotension, arythmie ventriculaire, arrêt cardiaque.', en: 'And/or cardiovascular signs: bradycardia, conduction block, hypotension, ventricular arrhythmia, cardiac arrest.' },
    { fr: 'Immédiat si injection intravasculaire, ou retardé jusqu’à 60 minutes après un bolus.', en: 'Immediate after intravascular injection, or delayed up to 60 minutes after a bolus.' },
  ],
  actions: [
    { id: 'help', label: { fr: 'Appeler à l’aide', en: 'Call for help' }, critical: true, phase: 0, claimId: 'm9-fr-last-ac' },
    { id: 'stopInj', label: { fr: 'Arrêter l’injection d’anesthésique local', en: 'Stop the local anaesthetic injection' }, critical: true, phase: 0, claimId: 'm9-fr-last-ac' },
    {
      id: 'airway',
      label: { fr: 'Oxygène FiO₂ = 1 (intuber si arrêt ou état de mal convulsif)', en: 'Oxygen FiO₂ 1 (intubate if arrest or status epilepticus)' },
      critical: true,
      phase: 1,
      claimId: 'm9-fr-last-ac',
    },
    {
      id: 'lipidBolus',
      label: { fr: 'Émulsion lipidique 20 % : bolus en 2–3 min', en: '20% lipid emulsion: bolus over 2–3 min' },
      detail: {
        fr: 'Dès la suspicion. > 70 kg : 100 mL ; < 70 kg : 1,5 mL/kg. Si l’hémodynamique reste instable : répéter après 5 min (3 bolus au plus).',
        en: 'As soon as suspected. > 70 kg: 100 mL; < 70 kg: 1.5 mL/kg. If still unstable: repeat after 5 min (3 boluses at most).',
      },
      critical: true,
      phase: 1,
      repeatable: true,
      dose: { perKg: 1.5, fixedAboveKg: { kg: 70, amount: 100 }, unit: 'mL', route: { fr: 'IV en 2–3 min', en: 'IV over 2–3 min' } },
      claimId: 'm9-fr-last-ac',
    },
    {
      id: 'benzo',
      label: { fr: 'Convulsions prolongées : benzodiazépine', en: 'Prolonged seizure: benzodiazepine' },
      detail: { fr: 'Éviter le propofol.', en: 'Avoid propofol.' },
      critical: true,
      phase: 1,
      claimId: 'm9-fr-last-ac',
    },
    { id: 'stopSurgery', label: { fr: 'Arrêter la chirurgie', en: 'Stop surgery' }, critical: false, phase: 1, claimId: 'm9-fr-last-ac' },
    {
      id: 'lipidInfusion',
      label: { fr: 'Émulsion lipidique 20 % : perfusion après le bolus', en: '20% lipid emulsion: infusion after the bolus' },
      detail: {
        fr: '> 70 kg : 250 mL en 15–20 min ; < 70 kg : 0,25 mL/kg/min. Si instable : 0,5 mL/kg/min. Poursuivre au moins 10 min après le retour à l’équilibre ; dose cumulée maximale 12 mL/kg (800 mL pour 70 kg).',
        en: '> 70 kg: 250 mL over 15–20 min; < 70 kg: 0.25 mL/kg/min. If unstable: 0.5 mL/kg/min. Continue at least 10 min after recovery; maximum cumulative dose 12 mL/kg (800 mL for 70 kg).',
      },
      critical: true,
      phase: 2,
      dose: { perKg: 0.25, fixedAboveKg: { kg: 70, amount: 250 }, unit: 'mL', route: { fr: 'IV (> 70 kg : en 15–20 min ; ≤ 70 kg : ce volume chaque minute)', en: 'IV (> 70 kg: over 15–20 min; ≤ 70 kg: this volume every minute)' } },
      claimId: 'm9-fr-last-ac',
    },
    {
      id: 'epiSmall',
      label: { fr: 'Arrêt cardiaque : adrénaline titrée, débuter à 50 µg', en: 'Cardiac arrest: titrated adrenaline, start at 50 µg' },
      detail: { fr: 'Faible dose, titrée. Arythmie ventriculaire : amiodarone uniquement. Arrêt réfractaire : envisager l’ECMO.', en: 'Low, titrated dose. Ventricular arrhythmia: amiodarone only. Refractory arrest: consider ECMO.' },
      critical: false,
      phase: 2,
      dose: { fixed: 50, unit: 'µg', route: { fr: 'IV, puis titrer', en: 'IV, then titrate' } },
      claimId: 'm9-fr-last-ac',
    },
    { id: 'sample', label: { fr: 'Prélever un tube sec pour le dosage du toxique', en: 'Draw a plain tube for drug levels' }, critical: false, phase: 2, claimId: 'm9-fr-last-ac' },
    {
      id: 'observe',
      label: { fr: 'Une fois stable : surveillance monitorée', en: 'Once stable: monitored observation' },
      detail: { fr: 'Au moins 2 h après des convulsions, 6 h après un arrêt cardiaque. Déclarer l’événement indésirable.', en: 'At least 2 h after seizures, 6 h after cardiac arrest. Report the adverse event.' },
      critical: false,
      phase: 3,
      claimId: 'm9-fr-last-ac',
    },
  ],
  distractors: [
    { id: 'vasopressin', label: { fr: 'Vasopressine', en: 'Vasopressin' }, why: { fr: 'À éviter dans l’intoxication aux AL (check-list ASRA).', en: 'Avoid in LAST (ASRA checklist).' }, claimId: 'm6-last-lipid' },
    { id: 'lidocaine', label: { fr: 'Lidocaïne IV pour l’arythmie', en: 'IV lidocaine for the arrhythmia' }, why: { fr: 'Arythmie ventriculaire : amiodarone uniquement (SFAR). Un anesthésique local aggrave l’intoxication.', en: 'Ventricular arrhythmia: amiodarone only (SFAR). A local anaesthetic worsens the toxicity.' }, claimId: 'm9-fr-last-ac' },
    { id: 'betablock', label: { fr: 'Bêtabloquant pour la tachycardie', en: 'Beta-blocker for the tachycardia' }, why: { fr: 'Bêtabloquants à éviter (check-list ASRA).', en: 'Beta-blockers must be avoided (ASRA checklist).' }, claimId: 'm6-last-lipid' },
    { id: 'ccb', label: { fr: 'Inhibiteur calcique', en: 'Calcium-channel blocker' }, why: { fr: 'Inhibiteurs calciques à éviter (check-list ASRA).', en: 'Calcium-channel blockers must be avoided (ASRA checklist).' }, claimId: 'm6-last-lipid' },
    { id: 'epiStd', label: { fr: 'Adrénaline 1 mg IV d’emblée', en: 'Adrenaline 1 mg IV straight away' }, why: { fr: 'SFAR : adrénaline titrée en débutant à 50 µg (faible dose).', en: 'SFAR: titrated adrenaline starting at 50 µg (low dose).' }, claimId: 'm9-fr-last-ac' },
    { id: 'propofolBig', label: { fr: 'Propofol 2 mg/kg pour les convulsions', en: 'Propofol 2 mg/kg for the seizure' }, why: { fr: 'SFAR : benzodiazépines si convulsions prolongées, éviter le propofol.', en: 'SFAR: benzodiazepines for prolonged seizures, avoid propofol.' }, claimId: 'm9-fr-last-ac' },
  ],
  initial: { hr: 118, sbp: 158, dbp: 92, spo2: 96, etco2: 42, tempC: 36.8, rhythm: 'sinusTachy' },
  target: (t, done) => {
    const lipid = after(done, 'lipidBolus', t, 45);
    const o2 = done.has('airway');
    const seizureCtrl = done.has('benzo');
    if (lipid) return { hr: 88, sbp: 112, dbp: 66, spo2: o2 ? 99 : 92, etco2: 38, rhythm: 'sinus' };
    if (t > 300) return { hr: 0, sbp: 0, dbp: 0, spo2: 60, etco2: 8, rhythm: 'VF' };
    if (t > 90) return { hr: 42, sbp: 68, dbp: 38, spo2: o2 ? 96 : 80, etco2: o2 ? 40 : 55, rhythm: 'sinus' };
    return { hr: 125, sbp: 150, dbp: 90, spo2: o2 ? 98 : seizureCtrl ? 90 : 84, etco2: o2 ? 42 : 52, rhythm: 'sinusTachy' };
  },
  durationSec: 420,
  claimIds: ['m9-fr-last-ac', 'm6-last-lipid', 'm9-dynamics'],
  evidenceId: 'sfar-ac-last',
  localNotes: [
    { region: 'ma', resourceId: 'ma-fes-aides-cognitives', text: { fr: 'Maroc, CHU Hassan II de Fès : la fiche du bloc central prévoit, à défaut d’Intralipide, la portion lipidique d’une poche de nutrition (Oliclinomel N7) à la même dose. La liste AMMPS marque aujourd’hui Oliclinomel « retiré du marché » : demandez à votre pharmacie quelle poche votre hôpital détient.', en: 'Morocco, CHU Hassan II Fès: the central theatre sheet uses, when Intralipid is missing, the lipid portion of a nutrition bag (Oliclinomel N7) at the same dose. The AMMPS list now marks Oliclinomel as withdrawn: ask your pharmacy which bag your hospital holds.' } },
    { region: 'ma', resourceId: 'ma-ammps-liste-medicaments', text: { fr: 'Maroc, décembre 2026 : aucune émulsion lipidique seule n’est enregistrée dans la liste officielle des médicaments (AMMPS). Avant toute ALR, demandez à la pharmacie si votre hôpital en détient et où est la poche. Sans émulsion, les autres gestes de l’aide cognitive restent : oxygène, benzodiazépine, réanimation et, si l’arrêt persiste, ECMO.', en: 'Morocco, December 2026: no stand-alone lipid emulsion is registered in the official medicines list (AMMPS). Before any regional block, ask the pharmacy whether your hospital holds it and where the bag is. Without it, the other steps of the cognitive aid remain: oxygen, benzodiazepine, resuscitation and, if arrest persists, ECMO.' } },
    { region: 'ma', resourceId: 'ma-smar-referentiels-2016', text: { fr: 'Maroc : l’émulsion lipidique à 20 % figurait parmi les médicaments indisponibles dans les référentiels SMAR 2016. Vérifiez qu’elle est dans votre bloc avant de faire une ALR.', en: 'Morocco: 20 % lipid emulsion was listed as unavailable in the SMAR 2016 standards. Check it is in your theatre before doing regional anaesthesia.' } },
    { region: 'fr', resourceId: 'fr-sfar-last', text: { fr: 'France : les doses de ce scénario sont celles de l’aide cognitive SFAR (révision 2026). La page SFAR de 2024 donnait un bolus unique de 3 mL/kg. Au moins une poche de 500 mL dans chaque bloc où l’on pratique l’ALR.', en: 'France: the doses in this scenario are those of the SFAR cognitive aid (2026 revision). The 2024 SFAR web page gave a single 3 mL/kg bolus. At least one 500 mL bag in every theatre suite doing regional anaesthesia.' } },
  ],
};

export const CRISES: CrisisProtocol[] = [LAST, MH, ANAPHYLAXIS, CICO, ARREST, BLEEDING, PPH, ECLAMPSIA];
