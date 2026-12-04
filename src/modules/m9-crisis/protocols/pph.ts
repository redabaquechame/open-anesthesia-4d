/**
 * Postpartum haemorrhage after vaginal birth (uterine atony). Morocco first: the SMAAR « Protocole /
 * check-list HPP » (full text), then France: the SFAR cognitive aid « Hémorragie du post-partum »
 * (2016, revalidated 2019) and the CNGOF 2014 guideline (full text). SOGC 431 backs two traps.
 */
import type { CrisisProtocol } from '../crisisTypes';
import { after } from './shared';

export const PPH: CrisisProtocol = {
  id: 'pph',
  title: { fr: 'Hémorragie du post-partum (atonie utérine)', en: 'Postpartum haemorrhage (uterine atony)' },
  stem: {
    fr: 'Femme de 29 ans, 70 kg, accouchement par voie basse il y a 20 min, ocytocine prophylactique faite. Le sac de recueil indique 900 ml et le saignement continue ; utérus mou. FC 118, PA 96/58.',
    en: '29-year-old woman, 70 kg, vaginal birth 20 min ago, prophylactic oxytocin given. The collection bag shows 900 mL and bleeding continues; the uterus is soft. HR 118, BP 96/58.',
  },
  caseWeightKg: 70,
  recognition: [
    {
      fr: 'HPP : saignement > 500 mL, ou diagnostic indirect (chute de l’hémoglobine, tachycardie, malaise). Maroc (SMAAR), stade 1 : 500 à 1 000 mL, ou signes vitaux modifiés de plus de 15 %, saignement continu, gros caillots, utérus atone.',
      en: 'PPH: bleeding > 500 mL, or indirect signs (falling haemoglobin, tachycardia, faintness). Morocco (SMAAR) stage 1: 500 to 1,000 mL, or vital signs changed by more than 15 %, continuous bleeding, large clots, atonic uterus.',
    },
    { fr: 'Causes : les 4 T — tonus, tissu, traumatisme, thrombine.', en: 'Causes: the four Ts — tone, tissue, trauma, thrombin.' },
  ],
  actions: [
    {
      id: 'help',
      label: { fr: 'Noter l’heure, appeler ensemble obstétricien, anesthésiste et sage-femme ; feuille HPP', en: 'Note the time, call obstetrician, anaesthetist and midwife together; PPH sheet' },
      detail: { fr: 'CNGOF : tous les acteurs appelés simultanément dès le diagnostic. Sac de recueil gradué.', en: 'CNGOF: everyone called at the same time as soon as PPH is diagnosed. Graduated collection bag.' },
      critical: true,
      phase: 1,
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'cause',
      label: { fr: 'Délivrance artificielle ou révision utérine, examen sous valves', en: 'Manual removal of the placenta or uterine exploration, speculum examination' },
      detail: { fr: 'Sous anesthésie, avec antibioprophylaxie. Si une AG est nécessaire : induction en séquence rapide, éviter les halogénés.', en: 'Under anaesthesia, with antibiotic prophylaxis. If general anaesthesia is needed: rapid sequence induction, avoid volatile agents.' },
      critical: true,
      phase: 2,
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'massage',
      label: { fr: 'Massage utérin, vidange vésicale', en: 'Uterine massage, empty the bladder' },
      critical: true,
      phase: 2,
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'access',
      label: { fr: '2 voies veineuses 14–16 G, bilan, remplissage, O₂, réchauffement', en: 'Two 14–16 G IV lines, bloods, fluids, O₂, warming' },
      detail: { fr: 'NFS, hémostase, fibrinogène, groupe et RAI, Hb capillaire. Cristalloïdes ± éphédrine ou néosynéphrine (PAM 60–65 mmHg).', en: 'FBC, coagulation, fibrinogen, group and antibodies, point-of-care Hb. Crystalloids ± ephedrine or phenylephrine (MAP 60–65 mmHg).' },
      critical: true,
      phase: 2,
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'oxytocin',
      label: { fr: 'Ocytocine', en: 'Oxytocin' },
      detail: {
        fr: 'Maroc (SMAAR, stade 1) : 40 UI en perfusion sur 30 min. France : 5 à 10 UI en IV lente ou IM, puis 5 à 10 UI/h pendant 2 h ; 40 UI cumulées au plus.',
        en: 'Morocco (SMAAR, stage 1): 40 IU infused over 30 min. France: 5 to 10 IU slow IV or IM, then 5 to 10 IU/h for 2 h; 40 IU in total at most.',
      },
      critical: true,
      phase: 2,
      dose: { fixed: 40, unit: 'IU', route: { fr: 'en perfusion sur 30 min (Maroc)', en: 'infused over 30 min (Morocco)' } },
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'second',
      label: { fr: 'Pas de réponse : utérotonique de 2e ligne', en: 'No response: second-line uterotonic' },
      detail: {
        fr: 'Maroc (SMAAR, à 15 min) : méthylergométrine 0,2 mg IM, misoprostol 4 comprimés en intrarectal. France (dans les 30 min) : sulprostone 0,5 mg dans 50 mL sur 1 h ; le CNGOF ne recommande pas le misoprostol en 2e ligne.',
        en: 'Morocco (SMAAR, at 15 min): methylergometrine 0.2 mg IM, misoprostol 4 tablets rectally. France (within 30 min): sulprostone 0.5 mg in 50 mL over 1 h; CNGOF does not recommend misoprostol as second line.',
      },
      critical: true,
      phase: 3,
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'txa',
      label: { fr: 'Acide tranexamique 1 g IV lente (10 min)', en: 'Tranexamic acid 1 g slow IV (10 min)' },
      detail: {
        fr: 'Maroc : à 15 min sans réponse. SFAR : avec la sulprostone, renouvelable 1 g sur 4 h. CNGOF 2014 : en cas d’HPP résistant à la sulprostone. OMS 2017 : le plus tôt possible, dans les 3 h après la naissance ; 2e dose de 1 g si le saignement continue après 30 min ou reprend dans les 24 h ; l’OMS ne le soutient pas au-delà de 3 h.',
        en: 'Morocco: at 15 min without response. SFAR: with sulprostone, repeat 1 g over 4 h. CNGOF 2014: for PPH resistant to sulprostone. WHO 2017: as early as possible, within 3 h of birth; second 1 g if bleeding continues after 30 min or restarts within 24 h; WHO does not support it beyond 3 h.',
      },
      critical: true,
      phase: 3,
      dose: { fixed: 1, unit: 'g', route: { fr: 'IV en 10 min', en: 'IV over 10 min' } },
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'blood',
      label: { fr: 'Transfuser : CGR, puis PFC, fibrinogène, plaquettes, calcium', en: 'Transfuse: red cells, then FFP, fibrinogen, platelets, calcium' },
      detail: {
        fr: 'Hb > 8 g/dL, fibrinogène ≥ 2 g/L, plaquettes > 50 G/L. PFC/CGR 1:1 (Maroc) ou 1:1 à 1:2 (SFAR). Calcium 1 g IV lente. CGR sur la clinique, sans attendre le laboratoire.',
        en: 'Hb > 8 g/dL, fibrinogen ≥ 2 g/L, platelets > 50 G/L. FFP:RBC 1:1 (Morocco) or 1:1 to 1:2 (SFAR). Calcium 1 g slow IV. Red cells on clinical grounds, without waiting for the lab.',
      },
      critical: true,
      phase: 3,
      repeatable: true,
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'tamponade',
      label: { fr: 'Échec : ballon de tamponnement, puis embolisation ou chirurgie', en: 'Failure: tamponade balloon, then embolisation or surgery' },
      detail: { fr: 'Embolisation si l’hémodynamique est stable et qu’elle est disponible ; sinon chirurgie conservatrice, puis hystérectomie.', en: 'Embolisation if haemodynamically stable and available; otherwise conservative surgery, then hysterectomy.' },
      critical: false,
      phase: 4,
      claimId: 'm9-fr-hpp',
    },
  ],
  distractors: [
    {
      id: 'bolus10',
      label: { fr: 'Ocytocine 10 UI en IV directe rapide', en: 'Oxytocin 10 IU rapid IV push' },
      why: { fr: 'France : 5 à 10 UI en IV lente ou IM ; Maroc : 40 UI en perfusion sur 30 min. Une injection rapide expose à l’hypotension chez une patiente qui saigne.', en: 'France: 5 to 10 IU slow IV or IM; Morocco: 40 IU infused over 30 min. A rapid push risks hypotension in a bleeding patient.' },
      claimId: 'm9-fr-hpp',
    },
    {
      id: 'carboIV',
      label: { fr: 'Carboprost (Hemabate) en IV', en: 'Carboprost (Hemabate) IV' },
      why: { fr: 'Carboprost uniquement en IM ou intramyométrial, jamais en IV (SOGC ; la check-list SMAAR le donne en IM).', en: 'Carboprost IM or intramyometrial only, never IV (SOGC; the SMAAR checklist gives it IM).' },
      claimId: 'm9-pph-second',
    },
    {
      id: 'crystal',
      label: { fr: '4 L de cristalloïdes avant tout produit sanguin', en: '4 L of crystalloid before any blood product' },
      why: { fr: 'Les grands volumes de cristalloïdes diluent la coagulation (SOGC). Les CGR se prescrivent sur la clinique, sans attendre le laboratoire (CNGOF).', en: 'Large crystalloid volumes dilute clotting (SOGC). Red cells are ordered on clinical grounds without waiting for the lab (CNGOF).' },
      claimId: 'm9-pph-blood',
    },
    {
      id: 'waitVitals',
      label: { fr: 'Attendre que la PA baisse pour déclencher l’alerte', en: 'Wait for the blood pressure to fall before raising the alarm' },
      why: { fr: 'CNGOF : appeler tous les acteurs dès le diagnostic (> 500 mL). La tachycardie et l’hypotension sont tardives chez la femme jeune.', en: 'CNGOF: call everyone as soon as PPH is diagnosed (> 500 mL). Tachycardia and hypotension come late in young women.' },
      claimId: 'm9-fr-hpp',
    },
  ],
  initial: { hr: 118, sbp: 96, dbp: 58, spo2: 98, etco2: 32, tempC: 36.4, rhythm: 'sinusTachy' },
  target: (t, done) => {
    // Simulator model: tone returns with massage + oxytocin (± second line); blood limits the slide.
    // Without blood by 6 min the patient arrests, and transfusion alone does not restart the heart.
    const bloodAt = done.get('blood');
    const warm = done.has('access');
    const temp = warm ? 36.4 : Math.max(35.0, 36.4 - t / 600);
    const toneAt = (x: number) => after(done, 'massage', x, 30) && (after(done, 'oxytocin', x, 120) || after(done, 'second', x, 120));
    const tone = toneAt(t);
    // Judged at 6 min, not now: once in arrest, tone or blood given later does not restart the heart (audit 2026-12-04).
    if (t > 360 && !toneAt(360) && (bloodAt === undefined || bloodAt > 360)) return { hr: 0, sbp: 0, dbp: 0, spo2: 70, etco2: 10, tempC: temp, rhythm: 'PEA' };
    const fixed = tone && done.has('cause');
    const blood = after(done, 'blood', t, 60);
    if (fixed) return { hr: blood ? 96 : 104, sbp: blood ? 112 : 104, dbp: 66, spo2: 99, etco2: 35, tempC: temp, rhythm: 'sinus' };
    if (tone) return { hr: 108, sbp: blood ? 104 : 98, dbp: 60, spo2: 98, etco2: 33, tempC: temp, rhythm: 'sinusTachy' };
    if (t > 180) return { hr: blood ? 128 : 142, sbp: blood ? 82 : 64, dbp: blood ? 46 : 34, spo2: 96, etco2: 26, tempC: temp, rhythm: 'sinusTachy' };
    return { hr: 126, sbp: 88, dbp: 52, spo2: 98, etco2: 30, tempC: temp, rhythm: 'sinusTachy' };
  },
  modelSequence: ['help', 'cause', 'massage', 'access', 'oxytocin', 'second', 'txa', 'blood'],
  durationSec: 540,
  claimIds: ['m9-fr-hpp', 'm9-pph-second', 'm9-pph-txa', 'm9-pph-blood', 'm9-dynamics'],
  evidenceId: 'smaar-sfar-hpp',
  localNotes: [
    {
      region: 'ma',
      resourceId: 'ma-smaar-hpp',
      text: {
        fr: 'Maroc (check-list SMAAR) : stade 1 (500–1000 ml) ocytocine 40 UI sur 30 min ; sans réponse à 15 min, méthylergométrine 0,2 mg IM, misoprostol, acide tranexamique 1 g, calcium 1 g. Cibles : Hb > 8 g/dl, fibrinogène > 2 g/l, température > 35 °C ; PAS 80–90 mmHg avant l’hémostase définitive.',
        en: 'Morocco (SMAAR checklist): stage 1 (500–1000 mL) oxytocin 40 IU over 30 min; no response at 15 min, methylergometrine 0.2 mg IM, misoprostol, tranexamic acid 1 g, calcium 1 g. Targets: Hb > 8 g/dL, fibrinogen > 2 g/L, temperature > 35 °C; SBP 80–90 mmHg before definitive haemostasis.',
      },
    },
    {
      region: 'fr',
      resourceId: 'fr-cngof-hpp-2014',
      text: {
        fr: 'France (CNGOF/SFAR 2014) : HPP ≥ 500 ml, sévère ≥ 1000 ml ; ocytocine 5–10 UI IV ou IM, au plus 40 UI cumulées ; sulprostone dans les 30 min ; Hb > 8 g/dl, fibrinogène ≥ 2 g/l ; acide tranexamique 1 g, renouvelable une fois.',
        en: 'France (CNGOF/SFAR 2014): PPH ≥ 500 mL, severe ≥ 1000 mL; oxytocin 5–10 IU IV or IM, at most 40 IU in total; sulprostone within 30 min; Hb > 8 g/dL, fibrinogen ≥ 2 g/L; tranexamic acid 1 g, repeatable once.',
      },
    },
  ],
};
