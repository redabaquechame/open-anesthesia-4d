# Realism audit, 3 December 2026

**Why.** A Moroccan anaesthetist reviewed the platform. He found it generic and not accurate, with nothing new, and said many things are "not real", including the machines and the calculations. Read the same way a senior anaesthetist would, the code agrees with him.

**Verdict.**
- The physics are tidy, but the machine does not look or behave like any workstation in a Moroccan or French theatre.
- The calculations are textbook drills, not bedside sums.
- The courses read like UK, US and Canadian guideline cards translated into French.

How the audit was done:
- **What was read:** the M1 circuit kernel, the scene, the monitor and alarms, the room of errors (M13), every course's exercises, about four lessons per course, the M3 and M4 kernels, M5, M9 and `src/benchmarks/results.json`.
- **Sourcing limit:** apart from the GE Aestiva/5 specification and the existence of the SFAR 2017 and HAS airway documents, statements about manufacturer behaviour and Moroccan drug availability come from clinical practice and are **unverified**.

## Fix status

| # | Fix | Status |
|---|---|---|
| 1 | Named machine profiles (Dräger Fabius/Primus, GE Aespire/Aisys, Mindray WATO), each with its own screen, alarm names, settable limits, fresh-gas compensation and backup O₂ cylinder | to do (needs the hospital's machine model) |
| 2 | Monitor shows what a workstation shows: argon removed, Ppeak/PEEP, VTe/MV, Fi agent, N₂O; minute-volume alarm added | **partly done (PR 30)**: still missing Pplat, Et agent, age-adjusted MAC, FeO₂ |
| 3 | Manual bag and mask ventilation; PCV-VG, pressure support, SIMV | to do |
| 4 | Room of errors rebuilt around the manufacturer self-test, then the manual checks that remain | to do |
| 5 | M3 circuit volume and emergence benchmark misses (isoflurane 47.6 vs 19.3 min) | to do |
| 6 | French and Moroccan protocols first in M9 and the crises course; "no dantrolene" MH branch | to do |
| 7 | Crisis room with dose and time responses, and harm from overdose | to do |
| 8 | Bedside exercises: PBW → Vt, % → mg/mL → mL, vials, syringe dilutions, mL/h | to do |
| 9 | Missing practice: sufentanil, atracurium/cisatracurium with neostigmine and tactile TOF, spinal for caesarean, SSPI analgesia | to do |
| 10 | Airway and "déroulement" courses rebuilt on French texts (SFAR 2017 airway RFE, HAS, 1994 decree, HAS checklist) | to do |
| — | Vaporiser dial maximum per agent; enflurane removed from the machine | **done (PR 30)** |
| — | Fault list names the fault, not its diagnostic sign | **done (PR 30)** |

## A) Wrong or dangerous

1. **Bellows always add the fresh-gas flow to the tidal volume** (`circuitLungKernel.ts`, claim `m1-bellows-fgf`, exercise `bellowsVt`). GE and Mindray bellows machines compensate for fresh gas; GE's Aestiva/5 specification lists automatic compensation from 200 mL/min to 15 L/min. A resident on an Aisys or WATO sees the set volume delivered. **Fix:** compensation becomes the default; the uncompensated case is labelled "older machine".
2. **Emergence is too slow in M3.** Time for the agent to fall by 90 %, simulator vs reference:

   | Agent | Simulator | Reference |
   |---|---|---|
   | Isoflurane | 47.6 min | 19.3 min |
   | Sevoflurane | 17.5 min | 12.7 min |
   | Desflurane | 11.1 min | 8.8 min |

   The likely cause is the circuit volume: 1.5 L in the M3 kernel against 5.5 L in M1, plus unverified tissue values.
3. **The crisis room has no dose response.** An adrenaline overdose does nothing to the patient. One click on "fluids" counts as done. The patient goes into PEA at 240 s whatever was done.
4. **French doses are relegated to a footnote.** For anaphylaxis, the SFAR/SFA 2025 dose appears only as a local note. The hypotension block uses metaraminol, which is not marketed in France or Morocco, and gives no ephedrine or phenylephrine dilutions.
5. **The MH scenario only resolves with dantrolene,** although the platform itself reports it stocked in 3 of 17 Moroccan hospitals.
6. **Vaporiser dials.** Every agent went to 8 %; desflurane is not drawn as a heated vaporiser; enflurane was offered. *(Dials and enflurane fixed in PR 30; the desflurane drawing is still to do.)*
7. **Lidocaine and dantrolene exercises answer in mg.** The bedside step where errors happen is % → mg/mL → mL, and the number of vials.

## B) Not real / fake-looking

1. **No real machine exists.** The drive types are generic, and the volume reflector and Glostavent are not found in Moroccan theatres.
2. **The ventilator has only three modes.** No PCV-VG, pressure support, SIMV or adjustable Pmax. **You cannot squeeze the bag.**
3. **The monitor showed argon,** and lacked MV, Pplat and Et agent/MAC. *(Partly fixed in PR 30.)*
4. **Alarms were hard-coded,** with no minute-volume alarm. *(MV alarm added in PR 30; limits still cannot be set.)*
5. **Missing machine parts:** no N₂O flow control, no backup O₂ cylinder, no hypoxic guard, no drive-gas switch to air, no AGSS flow indicator.
6. **The room of errors skips the manufacturer self-test.** It also asks learners to watch valve domes that cannot be seen on a Primus, and has no 30 cmH₂O breathing-system leak test.
7. **The fault list gave the answer.** *(Fixed in PR 30.)*
8. **TCI.** Marsh is run in effect-site mode; there is no sufentanil TCI.
9. **M5 is a rocuronium–sugammadex world.** No atracurium or cisatracurium, no neostigmine reversal, no tactile TOF.

## C) Generic

- The airway course follows DAS/Canada/NAP4, without the SFAR 2017 airway RFE or the HAS document.
- The "déroulement" course is built on WHO, UK and US texts. It leaves out the 1994 French decree, the HAS checklist and SFAR antibioprophylaxis.
- The IV and volatile courses rely on US/UK drug labels and US/EU rules.
- Exercises put the formula in the question, and include PK sums that no clinician does.

## D) Missing essentials

- Ventilation: predicted body weight and protective ventilation; how to actually run low-flow anaesthesia.
- Drugs: sufentanil; morphine titration in SSPI; multimodal analgesia.
- Syringe preparation: standard dilutions (ephedrine, phenylephrine, noradrenaline).
- Neuraxial anaesthesia: spinal for caesarean, spinal hypotension, high spinal.
- Paediatrics: weight estimation, 4-2-1 fluids, tube sizes.
- Crisis scenarios missing from M9: hypoxaemia, laryngospasm, aspiration, O₂ pipeline or machine failure, hyperkalaemia, pneumothorax.
- Fasting rules and an SSPI discharge score.

## What only the reviewer can give

- The machine models used in his hospital: needed for fix 1, which is the biggest one.
- The local protocols: anaphylaxis, vasopressor dilutions, MH without dantrolene.
- Drug availability.

Until then, fixes 2–10 go ahead on French sources (SFAR, HAS) and published manufacturer manuals.
