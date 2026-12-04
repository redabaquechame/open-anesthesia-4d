# Clinical review — Cours — Dose maximale d’anesthésiques locaux (poids et terrain)

Open Anesthesia 4D · generated 2026-12-04 from `src/standards/claimRegistry.ts` — do not edit by hand.

**For the reviewer.** Please open this module in the app, then mark each line. Items marked
**TO VERIFY** and **ILLUSTRATIVE** need the most attention. If something is wrong, write what it
should be and, if you can, the guideline or paper. About 1 hour.

| # | Status | Claim | Your verdict | Correction / source |
|---|---|---|---|---|
| 1 | SOURCED | Suggested maximum doses without epinephrine (review, Table 1): bupivacaine 2 mg/kg (175 mg), lidocaine 5 mg/kg (350 mg), ropivacaine 3 mg/kg (200 mg).<br><sub>Value: `bupivacaine 2 mg/kg; lidocaine 5 mg/kg; ropivacaine 3 mg/kg`<br>Source: El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth 2018;11:35-44. doi:10.2147/LRA.S154512, PMID 30122981, full text PMC6087022 (opened 2026-12-03), Table 1<br>Note: Table 1, plain column: « Bupivacaine 2 mg⋅kg−1 175 mg », « Lidocaine 5 mg⋅kg−1 350 mg », « Ropivacaine 3 mg⋅kg−1 200 mg ». The table cites Berde and Strichartz (Miller’s Anesthesia).</sub><br><sub>`la-review-max-per-kg` · src/modules/m16-drugs/laLimits.ts</sub> | ☐ Correct ☐ Wrong ☐ Unsure | |
| 2 | SOURCED | Per-kilogram maxima vary between countries and texts, but they serve as a reference and must be respected, especially in patients with low body weight.<br><sub>Source: El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth 2018;11:35-44. doi:10.2147/LRA.S154512, PMID 30122981, full text PMC6087022 (opened 2026-12-03), section « Risk factors: Drug »<br>Note: « the maximum weight-based dose varies between countries and texts. However, these serve as a useful reference and maximum doses should be adhered to, especially in patients with low body weight (Table 1). »</sub><br><sub>`la-review-low-weight` · src/modules/m16-drugs/laLimits.ts</sub> | ☐ Correct ☐ Wrong ☐ Unsure | |
| 3 | SOURCED | The ASRA guidelines recommend basing the dose on lean body weight (cited for fascial plane blocks).<br><sub>Source: El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth 2018;11:35-44. doi:10.2147/LRA.S154512, PMID 30122981, full text PMC6087022 (opened 2026-12-03), section « Fascial plane blocks »<br>Note: « The American Society of Regional Anesthesia and Pain Medicine guidelines further recommend that dosing should be based on lean body weight. »</sub><br><sub>`la-review-lean-weight` · src/modules/m16-drugs/laLimits.ts</sub> | ☐ Correct ☐ Wrong ☐ Unsure | |
| 4 | SOURCED | Parturients are at increased risk of toxicity; doses of peripheral and neuraxial local anaesthetics should be reduced.<br><sub>Source: El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth 2018;11:35-44. doi:10.2147/LRA.S154512, PMID 30122981, full text PMC6087022 (opened 2026-12-03), section « Pregnancy »<br>Note: « parturients are at an increased risk of LAST, and therefore, it is recommended that doses of peripheral and central neuraxial LAs be reduced. »</sub><br><sub>`la-review-pregnancy` · src/modules/m16-drugs/laLimits.ts</sub> | ☐ Correct ☐ Wrong ☐ Unsure | |
| 5 | SOURCED | In elderly patients, a dose reduction of 10–20 % seems reasonable.<br><sub>Source: El-Boghdadly K, Pawa A, Chin KJ. Local anesthetic systemic toxicity: current perspectives. Local Reg Anesth 2018;11:35-44. doi:10.2147/LRA.S154512, PMID 30122981, full text PMC6087022 (opened 2026-12-03), section « Age »<br>Note: « It seems reasonable, therefore, to suggest a dose reduction of 10%–20% in these patients. »</sub><br><sub>`la-review-elderly` · src/modules/m16-drugs/laLimits.ts</sub> | ☐ Correct ☐ Wrong ☐ Unsure | |
| 6 | SOURCED | Elderly or frail patients may be more sensitive to standard doses; the lidocaine label nevertheless does not recommend lowering the dose, which could give insufficient anaesthesia.<br><sub>Source: Xylocaïne 20 mg/mL sans conservateur, RCP § 4.2, base de données publique des médicaments (ANSM), https://base-donnees-publique.medicaments.gouv.fr/medicament/61751079/extrait (opened 2026-12-03)<br>Note: Label text (§ 4.2): « Les patients âgés ou fragilisés peuvent être plus sensibles aux posologies standards […]. Néanmoins, il n’est pas recommandé de diminuer la dose de lidocaïne car cela pourrait entraîner une anesthésie insuffisante. »</sub><br><sub>`la-label-lidocaine-elderly` · src/modules/m16-drugs/laLimits.ts</sub> | ☐ Correct ☐ Wrong ☐ Unsure | |
| 7 | SOURCED | Bupivacaine label: in elderly patients a dose reduction should be considered, especially for reinjections.<br><sub>Source: Bupivacaïne Aguettant 5 mg/ml, RCP § 4.2, base de données publique des médicaments (ANSM), https://base-donnees-publique.medicaments.gouv.fr/medicament/65603284/extrait (opened 2026-12-03)<br>Note: Label text (§ 4.2): « Chez le sujet âgé une réduction de la posologie doit être envisagée, surtout lors des réinjections »</sub><br><sub>`la-label-bupivacaine-elderly` · src/modules/m16-drugs/laLimits.ts</sub> | ☐ Correct ☐ Wrong ☐ Unsure | |

## General impression

- Would you show this module to trainees as it is?  ☐ Yes  ☐ After the corrections above  ☐ No
- Anything misleading that is not in the list above:

&nbsp;

## Sign-off

Name: ______________________  Role / specialty: ______________________  Country: ____________

Date: ____________  Signature: ______________________
