# Open Anesthésie 4D: the best free anaesthesia school we can build

*Report, 28 November 2026. It combines four inputs:*
- *our Morocco research report (`reports/Morocco anaesthesia training programmes.md`);*
- *the master plan (`handoff/gemini/MASTER_PLAN_2026-11-28.md`);*
- *Gemini's three research answers;*
- *a new round of checks run today on every new claim: 16 facts about Morocco, 18 papers and guidelines, 22 free resources and 35 software or data licences.*

*Each figure marked **[verified]** was read on the page or PDF that states it. Figures marked **[not found]** stay out of the app until a source is opened. Moroccan reviewers can supply most of the missing ones.*

---

## 1. The idea in one paragraph

Moroccan anaesthesia learners lack four things.

- **Who:** nurse anaesthetists (IAR, trained at the ISPITS) and physician residents (MAR).
- **What they lack:**
  - **practice:** simulation centres are few, in-person and paid;
  - **structured revision:** exam preparation is sold by the pack;
  - **advanced skills:** ultrasound and regional anaesthesia diplomas cost 12,000–22,000 DH;
  - **exposure to modern equipment:** most public hospitals have only the basics.

All four can be delivered by one free, offline, French-language app on a cheap Android phone, with three conditions:

- every number comes from an opened source;
- every simulator follows physical laws that the build tests;
- every lesson is reviewed by named Moroccan clinicians.

If a Moroccan pilot shows measurable learning gains, the same engine works for any specialty. That result would be the evidence that removes the gatekeepers. Saying so would not be enough.

---

## 2. Who the learners are and what they live with

### 2.1 Learners

| Learner | Training | Daily reality (sources) |
|---|---|---|
| **IAR student / nurse anaesthetist** | 3-year licence (6 semesters) at the ISPITS. The anaesthesia core is in S3–S4, including **« Matériel et appareillage d'anesthésie et réanimation »**. This module list comes from a private licence with the same title; the official ISPITS programme (CNPN) is not public. | <ul><li>Often anaesthetises alone in provincial hospitals, although loi 43-13 requires direct supervision by an anaesthesiologist.</li><li>The list of nursing acts (décret 2.17.535, art. 9) is still unpublished.</li><li>At CHU Ibn Sina, **55.2 % of nurse anaesthetists get continuing education only occasionally and 10.5 % regularly** [verified, Harfaoui 2024, PMC10853607].</li></ul> |
| **Physician resident, anaesthesia-reanimation (MAR)** | 4 years under décret 2-92-182; the press says 5, unconfirmed. Entry by concours: four 2-hour MCQ papers plus a « conduite à tenir » paper. Competency framework: SMAAR/MBACC « Jalons » 2023 (20 milestones × 5 phases). | <ul><li>Pay is 5,000 DH a month [verified].</li><li>A 2019 national survey of 396 anaesthesia/ICU staff found **48–49 % high emotional exhaustion** in physicians, 67.6 % working more than 50 h a week, and 75 % on call [verified, Benhamza, Cureus 2023, PMC10561900].</li><li>No public rotation list or end-of-specialty exam format exists.</li></ul> |
| **Teachers (ISPITS, faculties)** | — | At ISPITS Fès, 171 teachers were surveyed [verified, El Ougli thesis 2025]: <ul><li>only **10.3 %** have full-time access to a simulation room;</li><li>**47.3 %** lack equipment;</li><li>**84.9 %** cite lack of training.</li></ul> |
| **Newly posted specialists** | — | In 2025, 328 of 695 specialist posts (47 %) were opened in scarce specialties, "principalement" anaesthesia, in remote provinces. These specialists are often the only one on site. |

### 2.2 The hospitals they work in

The only detailed monitoring data come from one hospital, CHU Ibn Sina, 2021 [verified, PMC10853607]:
- ECG, NIBP and SpO₂ were used in every case and capnography in 94 %;
- there was **no neuromuscular monitoring at all**;
- recovery-room (SSPI) passage happened in only 58.8 % of cases.

**Drugs** [verified, same source]:
- propofol 92 %, fentanyl 92 %, rocuronium 82 %, sevoflurane 75 %;
- halothane fell from 70 % (1999) to 0 % (2021).

**Complications** [verified, PMC10853607 and PMC12413301]: **PONV** (post-operative nausea and vomiting) was the main post-operative complication.

**Antidotes** [verified, Eljaoudi, Eur J Hosp Pharm 2023, PMID 34183454]: **dantrolene was in 3 of 17 public and military hospitals** (2018–19). This is the antidote for malignant hyperthermia.

**Shortages, 2025–2026** [press, opened]:
- propofol, curares, ephedrine and neostigmine;
- morphine, from Oct 2024 to at least Apr 2026;
- at Agadir, surgery was delayed for more than 6 weeks.

**Difficult-airway equipment** [verified, PMC10853607]: a video laryngoscope and a fibrescope are listed in the difficult-airway kit at CHU Ibn Sina.

**Not documented anywhere public:**
- which anaesthesia machines (brand, model, bellows or piston) are in public hospitals;
- BIS, TCI pumps, ROTEM/TEG, or ultrasound for regional blocks.

**Workforce.** About 70 % of anaesthesiologists work in Casablanca–Rabat. Totals differ by source: 439, 524, 658 or 830.

### 2.3 What they complain about

1. **"We learn from slides, then we are alone on call."** Theory is taught in lectures. The first real crisis often happens at night with no senior present.
2. **"We are blamed for complications."** In 2022 some nurses who refused to anaesthetise alone were sent to disciplinary councils. In Nov 2025 the nurse-anaesthetist association AMIAR asked that complications be decriminalised when protocols were followed.
3. **"The drugs are not there."** See the shortages above.
4. **"Courses cost months of pay."**
   - UM6SS diplomas: ALR + ultrasound 16,000 DH; ultrasound in anaesthesia 12,000/15,000 DH; general ultrasound 20,000–22,000 DH; teaching & simulation 12,000 DH [verified].
   - EDAIC parts I + II: **980–1,110 €**, plus 85 €/yr ESAIC membership [verified, ESAIC fee page].
   - MAPAR book: 75 € [verified].
   - Concours packs: 219 DH per faculty [verified].
5. **"Simulation exists, but not for us."**
   - Centres exist in Marrakech (CSI2S), Casablanca, Tanger, Rabat and Fès.
   - The Casablanca faculty centre cost **about 30 MDH**; Rabat's cost **6 MDH** [verified, Pharmacie.ma, 2016].
   - The Marrakech centre's own guide says its cost and technical constraints "rendent parfois l'accès difficile" (sometimes make access difficult).
   - ISPITS students and provincial nurses rarely get in.
6. **"We have no single, simple national protocol."** The association asks for an emergency nurse-anaesthesia protocol adapted to the equipment available, and a one-page national anaesthesia record.

### 2.4 Measured weak points to aim at first

- In a Moroccan RCT, 39 IAR students did room-of-errors simulation or attended a lecture on preparing the anaesthesia ventilator. Simulation won on exactly three steps [verified, Amechghal, Tunis Med 2025, PMID 41949928]:
  - **O₂ reserve check** (p < 0.001);
  - **scavenging check** (p < 0.001);
  - **suction test** (p = 0.04).
- ISPITS Fès: emergency simulation for 49 S4 students improved knowledge, skills and anxiety (p < 0.001), with the effect still present at 1 month [verified, El Ougli 2025].

---

## 3. The best possible platform: what it contains

Rule: **everything already built stays**. That covers 11 modules, all physics kernels, all calculators, the claim registry with 142 claims, and the sanity and adversarial test suites. New work is added on top.

### 3.1 Five rooms and one search, in French
The rooms are « Apprendre », « Gestes & Écho », « Le Bloc », « Urgences » and « Outils & Examens », with global search and a « Je suis… » entry: infirmier(e) anesthésiste, résident(e), concours, enseignant(e). Internal module codes (M1–M11) never appear to learners. France, Canada and Europe material sits under « Autres référentiels ».

**Status:** « Je suis… » and « Autres référentiels » are built in P0 (§7).

### 3.2 Three depth levels in every advanced module
Gemini's idea, kept:

| Level | For | What it shows |
|---|---|---|
| **Niveau 1 — Essentiel** | IAR, beginners | 3 controls and a 3-minute guided task |
| **Niveau 2 — Clinique** | Residents | All controls, blind cases, « CHU vs hôpital provincial » choices |
| **Niveau 3 — Mathématiques et sources** | Teachers | Live equations, parameter sources, validity limits, downloadable verification data |

This is how a nurse who has never seen an equation and a professor can use the same TCI or EEG lab.

### 3.3 Master the basics they touch every day

**Machine and circuit (M1–M2, the reference lesson)**
- Bellows, piston and draw-over designs.
- Conserved gases, so the fractions always sum to 100 %. This is built and tested.
- Leaks, valve faults and APL.
- Concentrator O₂ with argon build-up.
- Cylinder-only operation and a **pipeline → cylinder O₂ failure drill**.
- The **three measured Moroccan weak points** become must-pass steps: O₂ reserve, scavenging and suction.

**Monitors**
- Two presets: « CHU » (full set) and « hôpital provincial » (capnography may be missing).
- Waveform reading: capnogram shapes (bronchospasm, rebreathing, curare cleft, falling cardiac output, oesophageal intubation, sampling leak), the pleth trace and alarm discipline.

**Their real drugs**
- Propofol, fentanyl, rocuronium, sevoflurane first.
- Then ketamine, thiopental, etomidate, suxamethonium, neostigmine, atropine, ephedrine, phenylephrine, noradrenaline, adrenaline, bupivacaine, lidocaine, ropivacaine, oxytocin, MgSO₄ and tranexamic acid.
- **« Médicament indisponible » variants** teach what changes when propofol or neostigmine is missing. They never tell anyone to depart from their institution's protocol.

**Neuromuscular block** (rocuronium in 82 % of cases, no monitor available)
- Clinical signs together with qualitative and quantitative TOF.
- Neostigmine's ceiling effect.
- Sugammadex captures rocuronium in plasma, which draws it out of the junction [verified, Kleijn 2011, PMID 21535448].
- The app must never say "safe extubation" from TOF alone.

**Recovery room (SSPI) and handover**
- Recovery criteria (Aldrete), residual curarisation, airway obstruction, PONV prevention.
- A structured handover.
- PONV is the documented top complication [verified]. Handovers have no Moroccan data, so they are taught as good practice and not as a "Moroccan finding".

**Obstetrics first among crises** (25,000 deliveries a year at one CHU)
- Emergency caesarean under spinal with hypotension. Kinsella 2018 consensus: phenylephrine, keep SBP ≥ 90 % of baseline; **[VERIFY: full text not yet opened]**.
- Post-partum haemorrhage.
- Severe pre-eclampsia and eclampsia: SFAR–CNGOF guidelines, *ACCPM* 2021 [verified record].
- Difficult obstetric intubation (SMAAR 2018).

### 3.4 Master what they do not have: the frontier, simulated

Every device below is rare or absent in Moroccan public hospitals. Each can be taught in the browser with real models, so a Moroccan graduate understands it at world level before ever touching it.

| Frontier topic | How it is taught | Status in the app |
|---|---|---|
| **TCI / AIVOC pumps** | Eleveld, Marsh, Schnider and Minto; Cp and Ce; how the pump's target maps to manual boluses. **Teaching point:** models disagree; a 2025 systematic review finds Eleveld generally better but not always (Šafránková, *J Med Syst* 2025, PMID 40289063). | M4 exists; F26–F28 to finish |
| **Processed EEG / DSA** | Raw EEG sampled on a fixed clock, a real FFT spectrogram, burst suppression, ketamine and artefacts. | M4 exists; one-clock rebuild planned |
| **Quantitative NMT** | TOF, TOF count, PTC (post-tetanic count), reversal. | M5 exists |
| **Ultrasound for blocks + POCUS** | Knobology and artefacts; 8 blocks; FoCUS 4 views, lung and gastric antrum; persistent injectate; complications that stay once they happen (arterial puncture, pneumothorax). | M6 exists; academy is phase P5 |
| **Video laryngoscopy, fibre-optic, DLT** | Real BodyParts3D bronchial tree, DLT malposition and rescue, emergency front-of-neck access. | M8 exists; ventilation–blood-gas coupling is open audit item F09 |
| **ROTEM/TEG** | Curve reading (fibrinogen, platelets, factors, heparin, fibrinolysis) plus a lab-free massive-transfusion fallback. | **New.** Needs sourced reference curves before shipping |
| **Advanced haemodynamics** | Arterial-line damping test, PPV/SVV, PV loops, shock phenotypes. | PV loop lab exists (M6) |
| **ICU ventilation** | Tidal volume 4–8 mL/kg PBW and prone positioning if P/F < 150 (ESICM 2023 [verified]). **Correction to Gemini:** ESICM 2023 makes **no "driving pressure < 15" recommendation**; driving pressure is listed as a research gap. PBW = 50 + 0.91 × (height − 152.4) **[VERIFY: secondary source]**. | **New** room « Réanimation »; the app has no driving-pressure claim today |
| **Neuraxial + C-arm** | Median vs paramedian trajectories, bone-contact redirection. | M7 exists |

### 3.5 « La Chambre des erreurs »
- **What:** a 3D theatre with 8–12 planted hazards:
  - wrong syringe label;
  - O₂ hose disconnected;
  - exhausted absorbent;
  - alarms off;
  - missing suction or bougie.
- **Evidence:** room-of-errors evidence exists [verified: Lee 2023 systematic review; Amechghal 2025 Moroccan RCT].
- **Correction:** the Tanger "chambre des erreurs" thesis Gemini cited (N° 15/24) **was not found**. The only anaesthesia room-of-errors paper outside Laâyoune is Tunisian. We cite the Laâyoune RCT instead.

### 3.6 « Prendre la main au bloc »: real operations replayed
- **Data:** VitalDB, CC BY 4.0 plus a data-use agreement [verified]: 6,388 real surgical cases.
- **Size:** 10–15 short 1 Hz clips, about 40–70 KiB each, offline.
- **How it works:** the learner watches the real monitor, takes over at the crisis, then compares their curve with what really happened. Real and simulated traces are always labelled apart.

### 3.7 Centre de révision (replaces paid packs and exam prep)
- **Question bank** in French. Each item links to a claim, a Jalon or IAR semester, a difficulty level, an explanation, a source and two reviewers.
- **Spacing:** FSRS spaced repetition (ts-fsrs, MIT, 17 KiB, loaded only in this room) [verified licence].
- **Modes:**
  - daily review;
  - IAR semester quiz;
  - **concours « conduite à tenir »**;
  - EDAIC-style questions;
  - **60-second spot diagnosis** on capnograms, Paw, TOF and ultrasound produced by our own models.
- **Evidence:**
  - Testing beats re-study at 6 months (Larsen 2009).
  - Adaptive spacing is 38 % more efficient (Kerfoot 2010).
  - **Gap:** no 2024–2026 RCT of spaced repetition in anaesthesia residents was found, so our pilot can produce that evidence.
- **Open question sets** [verified licences]: MediQAl (CC BY 4.0), FrenchMedMCQA (Apache-2.0, pharmacy, no anaesthesia) and ECN-QA (Apache-2.0, login). They can be used only after a clinical review of each item.

### 3.8 Boîte à outils (replaces the 75 € protocol book)
- **30 drug cards:**
  - source: BDPM data (licence: source and date shown, data unaltered), labelled « données France »;
  - Moroccan presentations come from reviewers, because medicament.ma forbids reuse.
- **Calculators** work on simulated patients only. Each carries « Outil pédagogique — ne pas utiliser pour un patient réel ». Under EU MDCG 2019-11, software that doses a real patient is a medical device.
- **Pre-op scores:** an unanswered item means "not known", never "healthy". This is fixed and tested (audit F36).
- **Fasting:** Rüggeberg 2026 consensus [verified]: solids ≥ 6 h, ≥ 8 h after large or fatty meals, non-clear liquids 6 h, clear liquids up to 2 h, gastric ultrasound allowed; GLP-1 receptor agonists discussed only qualitatively.
  - **Follow-up:** the paper has no separate "light meal" category, so our label « Repas solide léger » should become « Repas solide ».
- **Correction:** the "GIHP–SFAR April 2026 anticoagulant rules" Gemini cited **do not exist**. The nearest real documents are the 2024 SFMU/SFAR/GIHP/SFTH emergency anticoagulant guidelines (*ACCPM* 2025) and an HAS 2026 sheet. Neither is used until it has been opened.

### 3.9 Gestes & Écho plus printable trainers
Each procedure is one playbook:

| Part | Content |
|---|---|
| Before | Anatomy, indications, set-up |
| Rehearsal | 3D or ultrasound rehearsal |
| Expert tips | « Problème → Cause → Correction », each tagged Recommandation / Étude / Pratique d'expert / Expérimental |
| Risks | Lethal pitfalls |
| Mental rehearsal | 60 seconds. Evidence [verified]: Levy, *BMC Med Educ* 2025, n = 24, better non-technical score at 6 months, **no technical difference**. Gemini's "June 2025 retention study" was not found. |
| Supervised | Supervised-practice checklist |
| Build the model | « Fabriquer le modèle » |

**Printable trainers** [verified licences]:

| Trainer | Licence | Decision |
|---|---|---|
| Toronto lumbar spine phantom | **GPL-3.0**, about $13 | Needs your decision before we embed it; we can link it in any case |
| 3D-printed cricothyrotomy trainer (Huang, *JEPM* 2021) | — | Non-inferior to pig trachea for time to completion (P = 0.017) [verified] |
| Dartmouth cricothyrotomy STL | — | **Not found** |
| POCUS Collective phantom files | Not confirmed | Not used yet |

### 3.10 Studio Enseignant
- Projector mode (built: P0 adds a one-click teacher entry).
- Scenario sharing by QR code (built).
- Pause and cutaway.
- Printable debrief based on PEARLS (Eppich & Cheng 2015).
- **Standards** [verified]: the INACSL standards (revised 2025, copyrighted: cited, not copied) and the HAS 2024 « Guide de bonnes pratiques en matière de simulation en santé » shape prebriefing, design and debriefing.

### 3.11 Bibliothèque libre: the free-resource vault
Every entry is tagged with licence, language, offline yes/no, and the Jalon or IAR semester it serves.

| Resource | Use | Licence (checked today) |
|---|---|---|
| WFSA ATOTW (some French translations) | Link | CC BY-NC-ND, login |
| WFSA courses on SURGhub (free certificates) | Link | free account |
| SFAR guidelines (RFE), SFAR cognitive aids, SRLF | Link | no open licence; permission requested for offline aids |
| Stanford Emergency Manual, French v3; SPA paediatric checklists in French | Link | all rights reserved / unconfirmed |
| CHUV Lausanne student booklet (French, 103 p.) | Link | public PDF, licence not shown |
| Stanford CA-1 tutorial book (103 p.) | Link (embed only if Stanford confirms) | CC BY-SA 4.0 is shown only on a wiki copy |
| Deranged Physiology, LITFL, IBCC, OpenAnesthesia, StatPearls | Link | copyright or NC |
| Lifebox pulse oximetry course | Link | English; some French videos |
| OpenWHO Basic Emergency Care | Link | **all rights reserved** (Gemini said CC) |
| TOUBK@L Moroccan theses | Link | open access, no licence shown |
| Toronto PIE virtual TEE/TTE | Link | all rights reserved; last updated 2014 |
| BDPM | Embed | BDPM licence |
| VitalDB | Embed excerpts | CC BY 4.0 + data-use agreement |
| BodyParts3D | Embed | licence page (updated 27 Feb 2025) says CC BY 4.0; our meshes are credited CC BY-SA 2.1 JP / CC BY 4.0 |
| Z-Anatomy | Embed with share-alike | CC BY-SA 4.0 |
| Poly Haven, ambientCG | Embed | CC0 |

**Gemini resources that do not hold up** [checked today]:
- **« MOOC RéaCTIF » (SFAR + SRLF): not found.** The nearest are an SRLF-partnered COVID critical-care mini-MOOC and the EIVASION ventilation MOOCs.
- **MIMIC-IV-Echo:** real, but credentialed access under a data-use agreement. It cannot be bundled or offered to learners.
- **OpenPOCUS:** a spreadsheet of links with no licence.
- **IFNA "Safe Anaesthesia" 700-page manual:** not found.
- **Primary Trauma Care manual:** sent on request only.
- **Virtual Anesthesia Machine:** runs on Shockwave, which modern browsers no longer run.
- **CNEAR / SIMAR scenario bank:** not public.
- **MedMastery:** the full course may be paid.

---

## 4. Engineering: the "two factories"

**Factory A (offline, never shipped to phones)**
- Blender and CadQuery for the dimensioned machine.
- 3D Slicer and TotalSegmentator, Apache tasks only (some models need a licence, `brain_aneurysm` is NC).
- Pulse Physiology Engine (Apache-2.0, no web build) as a numerical reference.
- k-Wave (**LGPL-3.0**) for ultrasound ground truth.
- SimTIVA (**GPL-3.0**) and tivatci (MIT) to cross-check TCI.
- WFDB and MNE to prepare VitalDB clips.
- None of the copyleft tools is bundled.

**Factory B (the app)**
- **Stack:** React 19, TypeScript and three.js r172.
- **To add:**
  - three-mesh-bvh 0.10 (MIT, 28 KiB) for needle collisions;
  - uPlot (MIT, 21 KiB) for debrief curves;
  - fft.js (MIT, 2 KiB) for DSA;
  - MiniSearch (MIT, 6 KiB) for search;
  - ts-fsrs, loaded lazily.
- **Kept out of the core:**
  - VTK.js and Spark (Gaussian splats): too heavy, and Spark needs three ≥ 0.180;
  - optional later, in a lazy room.

**Phone budget**
- At most 365 KiB compressed JS + CSS on the first load. **Today, after P0: 228 KiB**, down from about 430.
- A build gate now fails the deploy if the budget is exceeded.

**Circuit maths**
- Each gas is tracked by amount, so fractions sum to 1 by construction. This is built (PR #15) and tested against analytic results:
  - N₂ washout τ = V/Q;
  - expiratory decay τ = RC;
  - dt convergence within 1 %.
- **Correction to Gemini:** the canonical reference is Mapleson 1954, *Br J Anaesth* 26:323 [verified]. The "Venegas mass-balance paper" does not exist.

**Bench comparisons still to run once the full texts are opened:** Bachiller 2008, Pan 1995, Lucangelo 2017. A Gas Man RCT supports screen simulation for volatile uptake (Heriwardito, *J Anaesthesiol Clin Pharmacol* 2024 [verified]). It is relevant to M3.

---

## 5. Non-negotiable safety standards (it teaches people who treat patients)

1. **Ratchet rule.** No clinical number ships without an opened source and a `claimRegistry` entry. Derived formulas are labelled « Modèle du simulateur ». Unverified values keep their flag.
2. **Simulated patients only** for every calculator.
3. **Five evidence levels**, Gemini's proposal, adopted:
   1. source checked;
   2. equation verified;
   3. numerically benchmarked;
   4. named clinician reviewed;
   5. learner pilot tested.

   Today the app records levels 1 and part of 3. Level 4 needs the Moroccan reviewers.
4. **Two named Moroccan reviewers** per lesson, plus one ISPITS teacher for IAR content. The record holds name, institution, commit and date. Nobody is contacted except by the owner.
5. **Faithful state machines in crises.** Already fixed and tested:
   - 2-minute CPR cycles (RCUK 2025 ALS [verified]);
   - the MH trigger must be stopped;
   - correct ordering of actions.
6. **No unsafe reassurance.** No "safe extubation" from TOF alone. No healthy defaults. Ultrasound complications stay once they happen.
7. **Release gate.** Deploy is blocked unless all of these pass: types, physics sanity, 23 adversarial regression checks, up-to-date review documents and, from now on, the phone budget.
8. **Public errata log.** Safety errata are released the same day.
9. **Intended use stated everywhere.** Educational simulator, not a medical device, not a substitute for supervised training.

---

## 6. Proving it works, then scaling it

**The Moroccan experiment**
- **Cohorts:** one ISPITS cohort and one resident group.
- **Design:** pre-test, post-test and 3-month retention.
- **Measures:** machine-fault diagnosis, time to critical action, missed critical steps, misconceptions, and teacher preparation time.
- **Benchmark for missed steps:** Arriaga, *NEJM* 2013 [verified]. With crisis checklists teams missed 6 % of steps, against 23 % without.
- **Simplest first study:** repeat the Laâyoune room-of-errors trial with a screen-based arm.

**Honest framing of the evidence**
- Fidelity adds little to transfer: high and low fidelity both beat nothing (Norman, *Med Educ* 2012 [verified]).
- The trial Gemini called "Reims" (Louvel, *JMIR Serious Games* 2025 [verified]):
  - 28 residents in **neonatal resuscitation only**;
  - no significant difference at 6 months between screen-based and high-fidelity recall;
  - too small to prove the two are equivalent.
- So we claim **"worth testing"**, never "proven equal".

**The gap we fill**
- No 2024–2026 randomised trial of anaesthesia simulation in Africa or other LMICs was found.
- A published Moroccan pilot would be among the first.

**Scaling to other specialties.** The same parts carry over:
- coupled patient;
- sweeping monitor;
- blind crises;
- ultrasound engine;
- chambre des erreurs;
- spaced repetition;
- printable trainers;
- evidence registry.

Candidates are emergency medicine (eFAST/RUSH), obstetrics (PPH, CTG), paediatrics (neonatal resuscitation) and cardiology (TTE views, PV loops). This happens after the anaesthesia pilot has produced results, not before.

---

## 7. What is done today and what comes next

**Done today, P0, branch `feat/p0-francais-maroc`:**
- **Language:**
  - French-only interface: the language selector, the Arabic strings (58 entries), the Arabic font and right-to-left layout are removed;
  - the installed app's name and description are now French.
- **Morocco first:**
  - the « Je suis… » home with four entries: infirmier(e) anesthésiste first, résident(e), concours, enseignant(e) with one-click projector mode;
  - Morocco opens first in Parcours, Crises and the curriculum drawer;
  - France, Canada and Europe are under « Autres référentiels ».
- **Phone size:**
  - three.js, the M1 scene, the 3D hero and the QR library load only when needed;
  - first load is **228 KiB** (budget 365), with a CI gate.
- **Checks:** sanity checks all pass; adversarial: 23 fixed, 2 known-open, 0 failures; review documents unchanged. Browser check on desktop and 360 × 800: no console errors, no Arabic, no sideways scroll.

**Next, in order** (each PR waits for your yes):
1. **P0 step 2:** remove the remaining English strings and merge the French registries.
2. **P1 Centre de révision:** schema, FSRS, first 150 items from claims already sourced, spot-diagnosis drills.
3. **P2 Leçon M1:**
   - set and measured values side by side;
   - Pmax;
   - simple and full modes;
   - the chambre des erreurs with the 3 Moroccan must-pass items;
   - the Studio Enseignant debrief.
4. **P3 Parcours Maroc:** IAR S1–S6 (labelled "indicative") and the concours track.
5. **P4 Boîte à outils:** BDPM, 30 drug cards, fasting label fix.
6. **P5 Gestes & Écho**, the academy.
7. **P6 Obstetric crises** and missing-drug variants.
8. **P7 Reviewers and pilot**, in parallel.
9. **P8:** ROTEM, Réanimation room, VitalDB replay, coupled patient.

**Only you can:**
- recruit 2 Moroccan anaesthesiologists and 1 ISPITS teacher;
- get from them:
  - the machine models;
  - the residents' rotation logbook and the end-of-specialty exam format;
  - the ISPITS programme (CNPN);
  - which drugs are stocked;
  - whether the specialty is 4 or 5 years;
- ask SFAR and the Toronto team for permissions;
- decide whether GPL-3.0 phantom files may be embedded.

**SMAAR congress:** 37th national congress, Marrakech, 17–19 Dec 2026.

---

## 8. Ledger: Gemini's new claims, checked today

| Claim | Verdict |
|---|---|
| Dantrolene in 17.7 % of hospitals | **True**, with limits: 3/17 public and military hospitals, 2018–19, Eljaoudi 2023 |
| Simulation centre 15 MDH | **Not found.** The real figure is about 30 MDH for Casablanca and 6 MDH for Rabat (2016) |
| PONV the top complication | **True** (Harfaoui 2024/2025) |
| Video laryngoscope available | **Partly:** listed at CHU Ibn Sina |
| EDAIC about 1,000–1,110 € | **True for parts I + II together** (980–1,110 €) |
| 34.14 % burnout (Fès 2026) | Not found |
| 2.2 anaesthesiologists per 100,000 | Not found |
| Bupivacaine in 67 % of spinals | Not found |
| Tanger thesis 15/24 | Not found |
| Tanger IR audit | Not found |
| POCUS workshop 3,900–5,450 MAD | Not found |
| EVC prep 1,140–2,095 € | Not found (2,095 $ is a NYSORA Toronto workshop) |
| ISPITS 2,800 h | Not found |
| Fibre-optic < 2 % | Not found |
| Cheikh Khalifa ECMO/TAVI | Not found |
| Weak handoffs | Not found |
| Machine brands | Not found |
| "Reims RCT: screen = high-fidelity" | **Overstated:** neonatal only, n = 28, no difference ≠ equivalence |
| Eleveld review with MDPE/MdAPE | **Partly:** review is real; no pooled figures |
| Rüggeberg light-meal category | **Wrong:** no light-meal category |
| ESICM driving pressure < 15 | **Wrong:** not a recommendation |
| GIHP–SFAR April 2026 | **Does not exist** |
| Venegas mass balance | **Does not exist**; use Mapleson 1954 |
| June 2025 mental rehearsal | **Not found**; Levy Aug 2025 instead |
| Kleijn 2011 | **True** |
| Khine 1997 | **True** |
| Arriaga 2013 | **True** |
| SSC 2021 | **True** |
| RCUK 2025 | **True** |
| HAS 2024 | **True** |
| INACSL 2025 | **True**, copyrighted |
| Kinsella 2018 | Real; **details to verify** |
| ARDSNet PBW | Real; **details to verify** |
| MOOC RéaCTIF, IFNA 700-page manual, Dartmouth STL | Not found |
| MIMIC-IV-Echo | Not usable by learners (data-use agreement) |
| OpenWHO "CC" | Wrong: all rights reserved |
| BodyParts3D | Now CC BY 4.0 |
| Toronto spine STL | GPL-3.0 |

---

## 9. Every Gemini item, kept, and where it lives

**No Gemini idea is dropped.** Every feature, room, tool and resource is in the plan below.

The only thing the checks changed is how a **number or citation** enters the app. Each one has one of three statuses:
- **sourced**: opened and checked;
- **corrected**: the real source says something slightly different, and we teach the real version;
- **lead**: kept on the list (`research_notes/leads.md`) and shown in the app only once a source or a Moroccan reviewer confirms it.

This is the project's ratchet rule. It is what makes the platform more trustworthy than any paid course.

### 9.1 Features, rooms and tools

| Gemini item | Where it lives | Status |
|---|---|---|
| 5 rooms + 🔍 search (Ctrl+K) | Navigation | Rooms built; search in P1 |
| « Je suis… » role entry | Home | **Built (P0, merged)** |
| 3-depth toggle: Essentiel / Clinique / Mathématiques & Preuves | Every advanced module | P2 (M1 first), then each module |
| Studio Enseignant: projector, hidden answers, QR + PIN, pause and cutaway, scenario builder, INACSL debrief sheet | All modules | Projector and QR built; the rest in P2 |
| Mass-conserving circuit; leaks in VCV and PCV; valves; APL; bag; Pmus | M1 kernel | **Built (PR #15)**; Pmus and squeeze bag in P2 |
| Fixed-step clock with ×1 badge | All kernels | Built for M1 and M9; M4 in P8 |
| Set vs measured values, Pmax, simple/full mode | M1 panel | P2 |
| Dimensioned opaque .glb workstation, 4 views (Réaliste, Transparent, Éclaté, Panne) | M1 | P2 (Gemini G3) |
| INACSL 3-pass lesson: prebrief → guided → blind transfer | M1 lesson | P2 |
| M9 state machine: 2-min CPR cycles, MH trigger, action order | Crises | **Built and tested** |
| M5 badge wording; sugammadex plasma capture | NMJ | **Built and tested** |
| M10 « inconnu » state; meal-type fasting | Pre-op | **Built and tested** |
| M6 in-plane tip, latched complications, world-space injectate | Ultrasound | **Built**; academy in P5 |
| M8 ventilation ↔ blood gas coupling | Bronchoscopy / DLT | P8 (audit F09) |
| Académie Échographie: knobology, artefacts, blocks, FoCUS, lung, gastric, FAST, TCD, US-guided CVC and arterial lines | Gestes & Écho | P5 |
| Combined local-anaesthetic toxicity calculator | Outils | P4/P5, simulated patients only |
| CTA tables, 60-s mental rehearsal, 10-part playbooks, 4-tier evidence badges | Gestes & Écho | P5 |
| « Fabriquer le modèle »: Toronto spine, cric trainer, gel phantoms, POCUSim | Gestes & Écho | P5. Toronto spine is GPL-3.0: linked now, embedded if you say yes |
| Coupled virtual patient | Le Bloc | P8 |
| VitalDB « Prendre la main au bloc » | Le Bloc | P8 (CC BY 4.0) |
| « Chambre des erreurs » 3D (theatre and ICU) | Le Bloc | P2 |
| Full crisis catalogue (anaphylaxis to O₂/power failure) | Urgences | Many built in M9; obstetric set in P6; rest P6–P8 |
| WebAudio alarms, 120-s silence, ISO 26825 syringe strips | Urgences | P6 |
| CHU vs CHP/CHR fallback cards | Every protocol | P6 (presets in P2) |
| SSPI and handover trainer: Aldrete, residual curarisation, PONV, SBAR | Urgences / Outils | P6 |
| ROTEM/TEG lab plus lab-free transfusion fallback | Urgences | P8, after the reference curves are sourced |
| Arterial-line square-wave test, PPV/SVV, PLR, PV loops, shock phenotypes | Le Bloc | PV loops built; the rest in P8 |
| Réanimation room: ARDS, sepsis, ABG solver, CRRT/ECMO schematics | Apprendre / Urgences | P8. **Driving pressure is taught** as a core concept with its own evidence |
| Paediatrics: Motoyama vs Khine vs Cole; weight-capped doses | Outils | P4 (Khine 1997 verified) |
| Offline drug cards (BDPM) | Outils | P4 |
| Anticoagulant and neuraxial hold windows | Outils | P4, from the real 2024 SFMU/SFAR/GIHP/SFTH guidelines |
| Pre-op workbench: ASA, RCRI, STOP-Bang, Apfel, ARISCAT | Outils | Built (M10) |
| Exam centre: 60-s spot diagnosis, concours CAT, MAR, IAR S1–S6, EVC/EDAIC vignettes with a Maroc/SFAR box, spaced repetition (fatal misses re-queued within 6 h) | Outils & Examens | **P1, started now** |
| Curricula: Maroc MAR, Maroc IAR + loi 43-13, France, Canada, Europe, WFSA | Apprendre | MAR built; IAR in P3; others under « Autres référentiels » |
| Gate 0: CI gate, commit SHA, LICENSE, THIRD_PARTY_NOTICES, npm advisories | Repo | CI, SHA and bundle gates built; the rest in P0 step 2 |
| 5-tier evidence registry; learner-safety hazard log | claimRegistry | P7 |
| Named Moroccan review board with 15-min packets | P7 | You recruit; packets already generated (`docs/clinical-review`) |
| Low-end Android device matrix | P7 | Bundle budget built; a real phone test is needed |
| Publishable Moroccan pilot (pre/post, 3- and 6-month retention) | P7 | Protocol in P7 |
| Factory A tools; Factory B libraries | Offline / app | Licences checked (§4) |
| Scaling to other specialties | After the pilot | §6 |

### 9.2 Resources

**Every resource Gemini named stays in the Bibliothèque.** Each one has a link and shows what its own page says about access (free / login / licence).

| Resource | What the library shows |
|---|---|
| MIMIC-IV-Echo | Listed as a credentialed research dataset |
| VAM | Listed with a note that it needs the retired Shockwave plug-in |
| MOOC RéaCTIF | Kept as a lead until FUN-MOOC publishes it. EIVASION ventilation MOOCs are listed meanwhile |
| IFNA | Links to ifna.org, where the site moved |
| medicament.ma | **The only exception:** its terms forbid reuse, so the Moroccan column of the drug cards comes from reviewers |

### 9.3 Moroccan numbers

All 16 numbers Gemini gave that could not be opened today are **kept as leads** in `research_notes/leads.md`, each with the question to ask the Moroccan reviewers.

### 9.4 Where Gemini's citation differs from the paper

In each case the topic stays; the citation is corrected.

| Gemini wrote | The paper says | The app teaches |
|---|---|---|
| ESICM "ΔP < 15" | ESICM 2023 lists driving pressure as a research priority | Driving pressure as a concept with its own evidence (Amato, *NEJM* 2015, to open), next to the ESICM Vt and prone recommendations |
| GIHP–SFAR April 2026 | No such document | The real 2024 guidelines |
| Rüggeberg "light meal" | Solids ≥ 6 h; ≥ 8 h after large or fatty meals | Those categories |
| "Reims: screen = mannequin" | Neonatal resuscitation, n = 28, no significant difference | The trial as it is |
| Venegas | Not found | Mapleson 1954 |
| June 2025 mental rehearsal | Published August 2025 | Levy 2025 |
