/**
 * Weight and patient factors for the local anaesthetic calculator (« Médicaments » room, M16).
 * The French adult labels give absolute limits only; the per-kg maxima come from an open-access review
 * (PubMed PMC6087022), and the older-patient sentences from the French labels. Opened on 2026-12-03;
 * every number in `fr` is in the quoted text kept in `note`.
 */
import type { CourseClaim } from './types';

const LOC = 'src/modules/m16-drugs/laLimits.ts';
const REVIEW =
  'El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth 2018;11:35-44. doi:10.2147/LRA.S154512, PMID 30122981, full text PMC6087022 (opened 2026-12-03)';
const ANSM = (name: string, cis: string) =>
  `${name}, RCP § 4.2, base de données publique des médicaments (ANSM), https://base-donnees-publique.medicaments.gouv.fr/medicament/${cis}/extrait (opened 2026-12-03)`;

export const LA_DOSING_CLAIMS: CourseClaim[] = [
  {
    id: 'la-review-max-per-kg',
    module: 'M14',
    claim: 'Suggested maximum doses without epinephrine (review, Table 1): bupivacaine 2 mg/kg (175 mg), lidocaine 5 mg/kg (350 mg), ropivacaine 3 mg/kg (200 mg).',
    fr: 'Doses maximales proposées sans adrénaline (revue de 2018, tableau 1) : bupivacaïne 2 mg/kg (175 mg), lidocaïne 5 mg/kg (350 mg), ropivacaïne 3 mg/kg (200 mg).',
    value: 'bupivacaine 2 mg/kg; lidocaine 5 mg/kg; ropivacaine 3 mg/kg',
    location: LOC,
    status: 'sourced',
    source: `${REVIEW}, Table 1`,
    note: 'Table 1, plain column: « Bupivacaine 2 mg⋅kg−1 175 mg », « Lidocaine 5 mg⋅kg−1 350 mg », « Ropivacaine 3 mg⋅kg−1 200 mg ». The table cites Berde and Strichartz (Miller’s Anesthesia).',
    noteFr: 'Tableau 1, colonne sans adrénaline : « Bupivacaine 2 mg⋅kg−1 175 mg », « Lidocaine 5 mg⋅kg−1 350 mg », « Ropivacaine 3 mg⋅kg−1 200 mg ». Le tableau cite Berde et Strichartz (Miller’s Anesthesia).',
    origin: 'LIT',
  },
  {
    id: 'la-review-low-weight',
    module: 'M14',
    claim: 'Per-kilogram maxima vary between countries and texts, but they serve as a reference and must be respected, especially in patients with low body weight.',
    fr: 'Les doses maximales au kilo varient selon les pays et les ouvrages, mais servent de référence et doivent être respectées, surtout chez le patient de faible poids.',
    location: LOC,
    status: 'sourced',
    source: `${REVIEW}, section « Risk factors: Drug »`,
    note: '« the maximum weight-based dose varies between countries and texts. However, these serve as a useful reference and maximum doses should be adhered to, especially in patients with low body weight (Table 1). »',
    noteFr: 'Texte de la revue : « the maximum weight-based dose varies between countries and texts. However, these serve as a useful reference and maximum doses should be adhered to, especially in patients with low body weight (Table 1). »',
    origin: 'LIT',
  },
  {
    id: 'la-review-lean-weight',
    module: 'M14',
    claim: 'The ASRA guidelines recommend basing the dose on lean body weight (cited for fascial plane blocks).',
    fr: 'Les recommandations de l’ASRA demandent de calculer la dose sur le poids maigre (cité pour les blocs des fascias).',
    location: LOC,
    status: 'sourced',
    source: `${REVIEW}, section « Fascial plane blocks »`,
    note: '« The American Society of Regional Anesthesia and Pain Medicine guidelines further recommend that dosing should be based on lean body weight. »',
    noteFr: 'Texte de la revue : « The American Society of Regional Anesthesia and Pain Medicine guidelines further recommend that dosing should be based on lean body weight. »',
    origin: 'LIT',
  },
  {
    id: 'la-review-pregnancy',
    module: 'M14',
    claim: 'Parturients are at increased risk of toxicity; doses of peripheral and neuraxial local anaesthetics should be reduced.',
    fr: 'La femme enceinte est plus exposée à la toxicité : les doses d’anesthésique local périphérique et périmédullaire doivent être réduites.',
    location: LOC,
    status: 'sourced',
    source: `${REVIEW}, section « Pregnancy »`,
    note: '« parturients are at an increased risk of LAST, and therefore, it is recommended that doses of peripheral and central neuraxial LAs be reduced. »',
    noteFr: 'Texte de la revue : « parturients are at an increased risk of LAST, and therefore, it is recommended that doses of peripheral and central neuraxial LAs be reduced. »',
    origin: 'LIT',
  },
  {
    id: 'la-review-elderly',
    module: 'M14',
    claim: 'In elderly patients, a dose reduction of 10–20 % seems reasonable.',
    fr: 'Chez le sujet âgé, une réduction de dose de 10 à 20 % paraît raisonnable.',
    location: LOC,
    status: 'sourced',
    source: `${REVIEW}, section « Age »`,
    note: '« It seems reasonable, therefore, to suggest a dose reduction of 10%–20% in these patients. »',
    noteFr: 'Texte de la revue : « It seems reasonable, therefore, to suggest a dose reduction of 10%–20% in these patients. »',
    origin: 'LIT',
  },
  {
    id: 'la-label-lidocaine-elderly',
    module: 'M14',
    claim: 'Elderly or frail patients may be more sensitive to standard doses; the lidocaine label nevertheless does not recommend lowering the dose, which could give insufficient anaesthesia.',
    fr: 'Le sujet âgé ou fragilisé peut être plus sensible aux doses standards ; le RCP de la lidocaïne ne recommande pourtant pas de diminuer la dose, ce qui pourrait donner une anesthésie insuffisante.',
    location: LOC,
    status: 'sourced',
    source: ANSM('Xylocaïne 20 mg/mL sans conservateur', '61751079'),
    note: 'Label text (§ 4.2): « Les patients âgés ou fragilisés peuvent être plus sensibles aux posologies standards […]. Néanmoins, il n’est pas recommandé de diminuer la dose de lidocaïne car cela pourrait entraîner une anesthésie insuffisante. »',
    noteFr: 'Texte du RCP (§ 4.2) : « Les patients âgés ou fragilisés peuvent être plus sensibles aux posologies standards […]. Néanmoins, il n’est pas recommandé de diminuer la dose de lidocaïne car cela pourrait entraîner une anesthésie insuffisante. »',
    origin: 'FR',
  },
  {
    id: 'la-label-bupivacaine-elderly',
    module: 'M14',
    claim: 'Bupivacaine label: in elderly patients a dose reduction should be considered, especially for reinjections.',
    fr: 'RCP de la bupivacaïne : chez le sujet âgé, envisager une réduction de la posologie, surtout lors des réinjections.',
    location: LOC,
    status: 'sourced',
    source: ANSM('Bupivacaïne Aguettant 5 mg/ml', '65603284'),
    note: 'Label text (§ 4.2): « Chez le sujet âgé une réduction de la posologie doit être envisagée, surtout lors des réinjections »',
    noteFr: 'Texte du RCP (§ 4.2) : « Chez le sujet âgé une réduction de la posologie doit être envisagée, surtout lors des réinjections »',
    origin: 'FR',
  },
];
