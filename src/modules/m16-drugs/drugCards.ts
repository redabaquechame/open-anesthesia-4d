/**
 * « Médicaments » room (M16): one card per drug used every day in a Moroccan theatre.
 * No clinical text is written here. Moroccan lines are key points of library resources (AMMPS list,
 * CHU Hassan II de Fès sheets, SMAR/SMAAR); French lines are claims taken from the product label (RCP),
 * found by their id prefix in DRUG_CLAIMS. scripts/sanity checks that every line resolves to a sourced text.
 */
import type { AppModuleId } from '../../standards/programmeTypes';
import type { SheetLine } from '../../standards/sheetLine';
import { DRUG_CLAIMS } from '../../standards/courseClaims/drugs';
import {
  ADRENALINE, ANTICHOLINERGIC, ANTIEMETIC, BENZO, HYPOTENSIVE, INDUCTION, LOCAL, NMB, NMB_REVERSAL, OPIOID, OPIOID_ANTAGONIST, SUXAMETHONIUM, VASOPRESSOR,
  type IsoLabel,
} from '../m9-crisis/drugLabels';

const AMMPS = 'ma-ammps-liste-medicaments';
const FES = 'ma-fes-aides-cognitives';
const SMAR = 'ma-smar-referentiels-2016';

export interface DrugCard {
  /** Also the claim prefix: rx-<id>-<category>-<n>. */
  id: string;
  name: string;
  /** Syringe-label class (ISO 26825 / AAGBI); none when the sources read give no class. */
  iso?: IsoLabel;
  /** Moroccan lines first: availability (AMMPS) and the CHU sheets. */
  ma: SheetLine[];
  practice?: { module: AppModuleId; label: string };
  /**
   * When two sources on the card disagree: which one to follow and why they differ. Holds no number that is not
   * in the card's lines or in `compareLines` (scripts/sanity/drugs.ts checks it).
   */
  compare?: { text: string; lines?: SheetLine[] };
}

export const DRUG_GROUPS: { title: string; ids: string[] }[] = [
  { title: 'Hypnotiques et halogénés', ids: ['propofol', 'ketamine', 'midazolam', 'sevoflurane', 'isoflurane', 'desflurane'] },
  { title: 'Morphiniques et antagoniste', ids: ['fentanyl', 'morphine', 'naloxone'] },
  { title: 'Curares et décurarisation', ids: ['suxamethonium', 'rocuronium', 'sugammadex', 'neostigmine', 'atropine'] },
  { title: 'Anesthésiques locaux', ids: ['lidocaine', 'bupivacaine', 'ropivacaine'] },
  { title: 'Vasopresseurs et urgences', ids: ['ephedrine', 'phenylephrine', 'noradrenaline', 'adrenaline', 'dobutamine', 'amiodarone', 'nicardipine'] },
  { title: 'Antibioprophylaxie, saignement et anticoagulation', ids: ['cefazoline', 'tranexamique', 'heparine', 'enoxaparine', 'protamine'] },
  { title: 'Nausées et vomissements', ids: ['ondansetron', 'dexamethasone'] },
];

export const DRUG_CARDS: DrugCard[] = [
  {
    id: 'sevoflurane', name: 'Sévoflurane',
    ma: [{ resource: AMMPS, startsWith: 'Halogénés' }, { resource: SMAR, startsWith: 'Monitorage minimal' }],
    practice: { module: 'M3', label: 'Halogénés et bas débit' },
  },
  {
    id: 'isoflurane', name: 'Isoflurane',
    ma: [{ resource: AMMPS, startsWith: 'Halogénés' }, { resource: SMAR, startsWith: 'Monitorage minimal' }],
    practice: { module: 'M3', label: 'Halogénés et bas débit' },
  },
  {
    id: 'desflurane', name: 'Desflurane',
    ma: [{ resource: AMMPS, startsWith: 'Halogénés' }],
    practice: { module: 'M3', label: 'Halogénés et bas débit' },
  },
  {
    id: 'suxamethonium', name: 'Suxaméthonium', iso: SUXAMETHONIUM,
    ma: [{ resource: AMMPS, startsWith: 'Succinylcholine (suxaméthonium)' }, { resource: FES, startsWith: 'Induction en séquence rapide' }],
    practice: { module: 'M5', label: 'Curares et TOF' },
  },
  {
    id: 'dobutamine', name: 'Dobutamine',
    ma: [{ resource: AMMPS, startsWith: 'Inotrope' }, { resource: FES, startsWith: 'Chariot d’urgence' }],
  },
  {
    id: 'cefazoline', name: 'Céfazoline',
    ma: [{ resource: AMMPS, startsWith: 'Céphalosporines injectables' }, { resource: FES, startsWith: 'Antibioprophylaxie (p. 36' }],
    compare: {
      text: 'Trois textes, trois façons de dire le moment : la fiche de Fès « au plus tard 1 h avant l’incision », le RCP 30 minutes à 1 heure avant la chirurgie, la SFAR/SPILF 2024 au plus tôt 60 minutes avant l’incision et au plus tard avant elle. Lue à la lettre, la fiche de Fès place l’injection plus d’une heure avant l’incision, ce que la SFAR/SPILF 2024 exclut. Le RCP et la SFAR se recouvrent : injecter dans l’heure qui précède l’incision respecte ces deux textes. La recommandation de 2024 est la plus récente et la seule graduée ; si la fiche de votre bloc dit autre chose, signalez l’écart.',
      lines: [{ claim: 'dr-sfar-abp-timing' }],
    },
  },
  {
    id: 'tranexamique', name: 'Acide tranexamique',
    ma: [{ resource: AMMPS, startsWith: 'Hémorragie :' }, { resource: 'ma-smaar-pbm-ortho', startsWith: 'Acide tranexamique, chirurgie hémorragique' }, { resource: 'ma-smaar-hpp', startsWith: 'Stade 1' }],
  },
  {
    id: 'heparine', name: 'Héparine non fractionnée',
    ma: [{ resource: AMMPS, startsWith: 'Héparines injectables' }, { resource: 'ma-smaar-anticoag-2019', startsWith: 'Héparines' }],
  },
  {
    id: 'enoxaparine', name: 'Énoxaparine',
    ma: [{ resource: AMMPS, startsWith: 'Héparines injectables' }, { resource: 'ma-smaar-anticoag-2019', startsWith: 'Héparines' }],
  },
  {
    id: 'ondansetron', name: 'Ondansétron', iso: ANTIEMETIC,
    ma: [{ resource: AMMPS, startsWith: 'Antiémétique et corticoïde' }],
  },
  {
    id: 'dexamethasone', name: 'Dexaméthasone',
    ma: [{ resource: AMMPS, startsWith: 'Antiémétique et corticoïde' }],
  },
  {
    id: 'propofol', name: 'Propofol', iso: INDUCTION,
    ma: [{ resource: AMMPS, startsWith: 'Hypnotiques injectables' }, { resource: FES, startsWith: 'Induction en séquence rapide' }],
    practice: { module: 'M4', label: 'AIVOC propofol' },
  },
  {
    id: 'ketamine', name: 'Kétamine', iso: INDUCTION,
    ma: [{ resource: AMMPS, startsWith: 'Hypnotiques injectables' }, { resource: FES, startsWith: 'Kétamine analgésique' }, { resource: FES, startsWith: 'Induction en séquence rapide' }],
  },
  {
    id: 'midazolam', name: 'Midazolam', iso: BENZO,
    ma: [{ resource: AMMPS, startsWith: 'Hypnotiques injectables' }, { resource: FES, startsWith: 'Chariot d’urgence' }],
  },
  {
    id: 'fentanyl', name: 'Fentanyl', iso: OPIOID,
    ma: [{ resource: AMMPS, startsWith: 'Morphiniques injectables' }, { resource: FES, startsWith: 'Rachianesthésie' }],
    compare: {
      text: 'Deux schémas d’induction figurent dans le RCP : l’anesthésie balancée et la neuroleptanalgésie (1 - 7 µg/kg en IV directe) et l’anesthésie-analgésie (20 - 100 µg/kg en IV directe lente). Ne confondez pas les deux. Sur le délai, le RCP indique à la fois 30 secondes et 2 à 3 minutes pour 1 à 2 µg/kg.',
    },
  },
  {
    id: 'morphine', name: 'Morphine', iso: OPIOID,
    ma: [{ resource: AMMPS, startsWith: 'Morphiniques injectables' }, { resource: FES, startsWith: 'Morphine (p. 42)' }, { resource: FES, startsWith: 'Rachianesthésie' }],
  },
  {
    id: 'naloxone', name: 'Naloxone', iso: OPIOID_ANTAGONIST,
    ma: [{ resource: AMMPS, startsWith: 'Antagonistes et anticholinergique' }, { resource: FES, startsWith: 'Naloxone' }],
  },
  {
    id: 'rocuronium', name: 'Rocuronium', iso: NMB,
    ma: [{ resource: AMMPS, startsWith: 'Curare et antagoniste' }, { resource: FES, startsWith: 'Induction en séquence rapide' }],
    practice: { module: 'M5', label: 'Curares et TOF' },
  },
  {
    id: 'sugammadex', name: 'Sugammadex', iso: NMB_REVERSAL,
    ma: [{ resource: AMMPS, startsWith: 'Curare et antagoniste' }, { resource: FES, startsWith: 'Sugammadex' }],
    practice: { module: 'M5', label: 'Curares et TOF' },
    compare: {
      text: 'Insuffisance rénale : le RCP n’a qu’une contre-indication, l’allergie ; il déconseille le sugammadex si la clairance est inférieure à 30 mL/min (mise en garde, pas contre-indication). La fiche de Fès retient cette clairance < 30 ml/min comme contre-indication : c’est un choix de service, plus prudent que le RCP. À l’examen, dites « non recommandé » et citez le RCP ; au bloc, suivez la fiche de votre service.',
      lines: [{ claim: 'm5-sugammadex-renal' }],
    },
  },
  {
    id: 'neostigmine', name: 'Néostigmine', iso: NMB_REVERSAL,
    ma: [{ resource: AMMPS, startsWith: 'Antagonistes et anticholinergique' }, { resource: FES, startsWith: 'Chariot d’urgence' }],
    practice: { module: 'M5', label: 'Curares et TOF' },
    compare: {
      text: 'Deux RCP, deux façons de doser l’atropine associée : celui de la néostigmine dit « la moitié de la dose de néostigmine », celui de l’atropine donne une fourchette fixe de 0,6 à 1,2 mg chez l’adulte. À forte dose de néostigmine, la moitié dépasse cette fourchette. Suivez le protocole de votre service et surveillez la fréquence cardiaque. Quand antagoniser : le RCP attend quatre réponses au train de quatre ; la recommandation européenne de l’ESAIC demande un rapport TOF > 0,2, ce qui suppose un moniteur quantitatif. Les deux vont dans le même sens (ne jamais antagoniser un bloc profond) ; le rapport est le critère le plus précis.',
      lines: [{ claim: 'rx-atropine-dose-2' }, { resource: 'esaic-nmb-2023', startsWith: 'Néostigmine seulement après' }],
    },
  },
  {
    id: 'atropine', name: 'Atropine', iso: ANTICHOLINERGIC,
    ma: [{ resource: AMMPS, startsWith: 'Antagonistes et anticholinergique' }, { resource: FES, startsWith: 'Bradycardie au bloc' }],
  },
  {
    id: 'lidocaine', name: 'Lidocaïne', iso: LOCAL,
    ma: [{ resource: AMMPS, startsWith: 'Anesthésiques locaux' }, { resource: FES, startsWith: 'Lidocaïne IV' }],
    practice: { module: 'M6', label: 'Bloc échoguidé' },
  },
  {
    id: 'bupivacaine', name: 'Bupivacaïne', iso: LOCAL,
    ma: [{ resource: AMMPS, startsWith: 'Anesthésiques locaux' }, { resource: FES, startsWith: 'Rachianesthésie' }],
    practice: { module: 'M7', label: 'Rachis et péridurale' },
  },
  {
    id: 'ropivacaine', name: 'Ropivacaïne', iso: LOCAL,
    ma: [{ resource: AMMPS, startsWith: 'Anesthésiques locaux' }, { resource: 'ma-smaar-dpo-ortho-2018', startsWith: 'ALR selon la chirurgie' }],
    practice: { module: 'M6', label: 'Bloc échoguidé' },
  },
  {
    id: 'ephedrine', name: 'Éphédrine', iso: VASOPRESSOR,
    ma: [{ resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' }, { resource: FES, startsWith: 'Bradycardie au bloc' }],
  },
  {
    id: 'phenylephrine', name: 'Phényléphrine', iso: VASOPRESSOR,
    ma: [{ resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' }, { resource: SMAR, startsWith: 'Médicaments signalés indisponibles' }],
  },
  {
    id: 'noradrenaline', name: 'Noradrénaline', iso: VASOPRESSOR,
    ma: [{ resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' }, { resource: FES, startsWith: 'Noradrénaline (p. 40)' }],
    compare: {
      text: 'Attention aux milligrammes. Le RCP français lu (Aguettant) compte en tartrate : 8 mg de tartrate dans 4 ml, soit 4 mg de noradrénaline base. La fiche de Fès écrit 8 mg/2 ml (4 mg/ml) sans dire s’il s’agit de tartrate ou de base : ce peut être une autre présentation. 8 mg de tartrate = 4 mg de base : confondre les deux double ou divise par deux la dose. Avant de préparer la seringue, lisez sur l’ampoule le volume et la forme (tartrate ou base). Dilution : la fiche de Fès demande du glucosé 5 % et déclare le sérum salé 0,9 % incompatible ; le RCP accepte glucose 5 %, chlorure de sodium 0,9 % ou un mélange des deux. Suivez la fiche de votre service.',
    },
  },
  {
    id: 'adrenaline', name: 'Adrénaline', iso: ADRENALINE,
    ma: [{ resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' }, { resource: FES, startsWith: 'Choc anaphylactique (p. 19)' }, { resource: FES, startsWith: 'Bradycardie au bloc' }],
    practice: { module: 'M9', label: 'Crises du bloc' },
    compare: {
      text: 'Plusieurs concentrations coexistent selon l’indication : ampoule pure à 1 mg/mL (1 mL) pour l’arrêt cardiaque, solution diluée (1 mg dans 9 mL de NaCl 0,9 %, soit 0,1 mg/mL = 100 µg/mL) pour le choc anaphylactique, et seringue très diluée (10 µg/ml) pour la bradycardie sur la fiche de Fès. Attention au risque d’erreur d’un facteur dix ou cent entre seringues : vérifiez toujours l’étiquette et la dilution avant injection.',
    },
  },
  {
    id: 'amiodarone', name: 'Amiodarone',
    ma: [{ resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' }, { resource: FES, startsWith: 'Amiodarone (p. 41' }],
    practice: { module: 'M9', label: 'Crises du bloc' },
  },
  {
    id: 'nicardipine', name: 'Nicardipine', iso: HYPOTENSIVE,
    ma: [{ resource: AMMPS, startsWith: 'Éclampsie :' }, { resource: 'ma-preeclampsie', startsWith: 'Forme sévère' }],
  },
  {
    id: 'protamine', name: 'Protamine',
    ma: [{ resource: AMMPS, startsWith: 'Antagonistes et anticholinergique' }, { resource: FES, startsWith: 'Protamine' }, { resource: 'ma-smaar-anticoag-2019', startsWith: 'Héparines' }],
    // Audit 2026-12-04 (Antigravity): the SMAAR line contradicts itself; say so instead of copying it silently.
    compare: { text: 'Protamine : deux textes marocains, une contradiction. Le texte SMAAR sur les anticoagulants écrit « 50 mg au plus par dose », injectés « en 10 min », puis « sans dépasser 30 mg/h » : ces deux phrases ne vont pas ensemble, puisque 50 mg en 10 min dépasse déjà 30 mg en une heure. La fiche de Fès demande une injection lente en 10 min environ, 80 % de la dose d’héparine (1 mg neutralise 100 U), sans dépasser 5000 UAH ni un rapport protamine/héparine de 1,2:1, et rappelle le risque d’hypotension, d’HTAP et de choc anaphylactique. Ne retenez pas le chiffre de 30 mg/h sans l’avoir vérifié : lisez la notice de l’ampoule et suivez le protocole de votre service.' },
  },
];

export type RcpCategory = 'presentation' | 'dose' | 'onset' | 'dilution' | 'maxDose' | 'additive' | 'contraindications' | 'warning';

export const RCP_SECTIONS: { cat: RcpCategory; title: string }[] = [
  { cat: 'presentation', title: 'Présentation de référence' },
  { cat: 'dose', title: 'Posologie de l’adulte' },
  { cat: 'onset', title: 'Délai et durée d’action' },
  { cat: 'dilution', title: 'Dilution, conservation et compatibilités' },
  { cat: 'maxDose', title: 'Dose maximale' },
  { cat: 'additive', title: 'Association d’anesthésiques locaux' },
  { cat: 'contraindications', title: 'Contre-indications' },
  { cat: 'warning', title: 'Points de sécurité' },
];

/** The French label lines of one card, grouped by section, in the order of RCP_SECTIONS. */
export function rcpLines(drugId: string): { cat: RcpCategory; title: string; lines: SheetLine[] }[] {
  return RCP_SECTIONS.map((s) => ({
    ...s,
    lines: DRUG_CLAIMS.filter((c) => c.id.startsWith(`rx-${drugId}-${s.cat}-`)).map((c) => ({ claim: c.id })),
  })).filter((s) => s.lines.length > 0);
}
