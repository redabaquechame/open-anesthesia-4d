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
  },
  {
    id: 'neostigmine', name: 'Néostigmine', iso: NMB_REVERSAL,
    ma: [{ resource: AMMPS, startsWith: 'Antagonistes et anticholinergique' }, { resource: FES, startsWith: 'Chariot d’urgence' }],
    practice: { module: 'M5', label: 'Curares et TOF' },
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
  },
  {
    id: 'adrenaline', name: 'Adrénaline', iso: ADRENALINE,
    ma: [{ resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' }, { resource: FES, startsWith: 'Choc anaphylactique (p. 19)' }, { resource: FES, startsWith: 'Bradycardie au bloc' }],
    practice: { module: 'M9', label: 'Crises du bloc' },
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
