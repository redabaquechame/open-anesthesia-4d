# Open Anesthésie 4D — master plan (28 Nov 2026)

**Goal.** Build a free, offline, account-free, French-only platform. It gives Moroccan anaesthesia learners, ISPITS nurse anaesthetists (IAR) and physician residents (MAR), what they now pay thousands of dirhams for, and does it better:
- simulators;
- question banks and exam preparation;
- ultrasound and regional anaesthesia (ALR) training;
- a bedside reference;
- teacher tools.

**What we keep.** Everything already built stays and is improved: all 11 modules, every physics kernel, every calculator, the claim registry and the tests.

**Who it is for.** Morocco comes first because the only clinicians available to test it are Moroccan. The content stays valid for any French-speaking learner. France, Canada and Europe material moves to a small section.

**Inputs to this plan:**
- the research report `reports/Morocco anaesthesia training programmes.md`;
- Gemini's two research answers, every claim checked (see §8);
- a licence check of about 50 free resources;
- a map of the codebase;
- the medical-education evidence cited below.

---

## 0. Safety rules: this teaches people who will care for patients

1. **Ratchet rule, unchanged.** No clinical number ships without an opened source and an entry in `claimRegistry.ts`. Derived formulas are labelled « Modèle du simulateur ». Unverified values keep their flag.
2. **Calculators work on simulated patients only.**
   - EU guidance (MDCG 2019-11) says software that "calculates the drug dosage to be administered to a specific patient" is a medical device. Generic teaching content, atlases and templates are not.
   - Moroccan law 84-12 is unclear for stand-alone software; its text could not be opened.
   - So every dose calculator is attached to a case or to a simulated patient. Each one carries « Outil pédagogique — ne pas utiliser pour un patient réel ». No free "enter your patient's weight → dose to give" screen ships.
3. **Every question, drug card and protocol summary is clinical content.** Each one goes through the same review as a claim: source, status, two named reviewers before it is marked « revu ».
4. **No copied proprietary content.**
   - SFAR, SRLF, MAPAR, WFSA, Stanford, QRH, StatPearls and similar are **linked, never copied**.
   - Only material whose licence allows it is embedded, with its attribution (§4).
5. **Errata.** A public errata log. Safety errata are released the same day.
6. **Scope statement on every screen.** Educational simulator, not a medical device, not a substitute for supervised clinical training. Already present; it stays.

---

## 1. The learners and what they pay today (verified)

| Learner | Training | Verified facts |
|---|---|---|
| **IAR** (ISPITS nurse anaesthetist) | Bac+3 licence, 6 semesters | Only 10.3 % of 171 ISPITS Fès teachers have full-time simulation rooms; 47.3 % lack equipment and 47.3 % lack staff; 84.9 % cite lack of training. Emergency simulation for 49 S4 IAR/ISUSI students significantly improved knowledge, skills and anxiety (p < 0.001), still present at 1 month. Source: El Ougli thesis, FMP Fès, 23 Oct 2025. A Laâyoune study (Tunis Med 2025) found the clearest gains on the O₂ reserve, scavenging and suction checks. |
| **MAR résident** | 4 years (décret 2-92-182) | Entry: two concours sessions in 2026 (15 June, 16 Nov). Four 2-hour papers at coefficient 1, transcript at coefficient 2, and an admission paper of 4 questions in 2 h on « urgences et conduites à tenir ». Agadir alone opened 25 AR seats. Pay: 5,000 DH/month non-contract (décret 2.25.819); 2026 cohort bound to 6 years of public service (décret 2.26.342). |
| **Practising staff** | — | Nurses often anaesthetise alone in provincial hospitals. Monitoring and drug shortages are real (research report). |

**What they pay (opened pages):**
- DU ALR et échographie, UM6SS: **16,000 DH**.
- DU ultrasons en anesthésie-réanimation et urgences: **12,000 / 15,000 DH**.
- DU échographie générale: **20,000–22,000 DH**.
- DU pédagogie et simulation (for teachers): **12,000 DH**.
- EDAIC exam: **380–450 € + 600–660 €**, plus ESAIC membership **85 €/yr**.
- MAPAR book: **75 €**.
- Médecine Facile concours packs: **219 DH per faculty**.
- SonoSim: **599 $/yr**.

At 5,000 DH a month, one DU costs a resident 2–4 months of income.

---

## 2. Product structure (in French)

The 5 rooms already exist (`moduleGuides.ts`, `HomePage.tsx`). We keep them and add a learner-first entry and four new pillars.

**Home page:**
- « Je suis… »: **Infirmier(e) anesthésiste (ISPITS)**, **Résident(e) MAR**, **Préparer le concours de résidanat**, **Enseignant(e)**.
- « Reprendre », global search, the 5 rooms.
- A small collapsed « Autres référentiels (France, Canada, Europe) ».

| Pillar | What it is | Replaces | Evidence it works |
|---|---|---|---|
| **A. Parcours** | IAR S1–S6 track (indicative until the official ISPITS programme is obtained), MAR Jalons track (exists), résidanat concours track, other countries. Each item links to a simulator, questions and resources. | Course outlines people cannot find | Competency-based design (SMAAR Jalons) |
| **B. Centre de révision** | French question bank with **adaptive spaced repetition** (FSRS, open source) and **retrieval practice**. Modes: daily review, IAR semester quiz, concours « CAT » (4 questions / 2 h), EDAIC-style MCQ, image/waveform drills (capnogram, Paw, TOF, ultrasound). Mastery thresholds. | Médecine Facile packs, Khypnos/EVC prep, EDAIC prep | Repeated testing beat repeated study at 6 months (+13 %, d = 0.91; Larsen 2009, [DOI](https://doi.org/10.1111/j.1365-2923.2009.03518.x)). Adaptive spacing made learning 38 % more efficient (Kerfoot 2010, [DOI](https://doi.org/10.1016/j.juro.2009.10.005)). |
| **C. Simulateurs** | All of M1–M10, hardened gate by gate. New: **« Chambre des erreurs »** (find the planted hazards in a 3D theatre). **Mode Enseignant**: projection, QR share of a scenario, pause and cutaway, PEARLS printed debrief. | 15–30 MDH simulation centres; the DU pédagogie et simulation | Simulation vs nothing: large effects on knowledge and skills (Cook 2011 JAMA, 609 studies, [DOI](https://doi.org/10.1001/jama.2011.1234)). Mastery learning (Cook 2013, [DOI](https://doi.org/10.1097/ACM.0b013e31829a365d)). Room of horrors (Lee 2023, [DOI](https://doi.org/10.1016/j.nedt.2023.105824); Lee 2025, [DOI](https://doi.org/10.1186/s12912-025-03700-x)). PEARLS (Eppich & Cheng 2015, [DOI](https://doi.org/10.1097/SIH.0000000000000072)). A free online simulator beat a PDF in a randomised trial (Chatelain 2025, [DOI](https://doi.org/10.1016/j.otsr.2025.104316)). |
| **D. Gestes & Écho** | M6 grown into an ultrasound/ALR academy: physics and knobology lab; upper limb, lower limb and truncal blocks; local-anaesthetic dose ceilings tied to LAST; POCUS (FoCUS 4 views, lung, gastric antrum). Plus a « fantômes à imprimer » annex (licences checked per model). | 12,000–22,000 DH DUs, SonoSim 599 $/yr | Same simulation evidence; each block's anatomy and volumes sourced |
| **E. Boîte à outils** | Drug cards: class, onset/offset, contraindications, ISO 26825 label colour, dilution examples. Calculators attached to simulated patients (§0.2). Cognitive-aid index linking to SFAR, CARO, Stanford FR v3 and QRH. | MAPAR (75 €) | Sourced card by card (SmPC, BDPM) |
| **F. Bibliothèque libre** | Curated French index of every free resource, each tagged by licence, language, offline yes/no, and the Jalon or IAR semester it serves. Embedded only when the licence allows (§4). | Scattered links | — |

---

## 3. Engineering

1. **French only.**
   - Step 1 (hours): one locale `fr-MA`; remove the selector, the Arabic fonts and RTL; `L()`/`T()` return French.
   - Step 2 (2–3 days, a separate PR): delete the 561 English strings; merge `CLAIM_FR`/`EVIDENCE_FR` into the registries; update the sanity, adversarial and review-docs scripts.
   - Gas-colour standards and checklists are **country content**, not language. They stay as options: ISO is the default, CSA/NFPA are under « Autres référentiels ».
2. **Phone budget (A51-class, about 365 KiB compressed JS on first load).**
   - Today the main chunk is 877 kB.
   - Move the registries, programme and resource data, question bank and drug cards into lazy JSON/chunks.
   - Split M1 out of `App.tsx` into its own lazy module.
   - `manualChunks` for lucide and qrcode.
   - Add a CI size check.
3. **Data pipelines** (scripts, run at build time, output committed JSON with source and date):
   - `scripts/data/bdpm.ts`: ANSM BDPM (BDPM licence: source + date, data unaltered) → anaesthesia drug presentations and the **shortage file**. Labelled « données France ». Moroccan presentations come from reviewers, because medicament.ma forbids reuse.
   - `scripts/data/questions.ts`: our own items (YAML → JSON), validated against the claim registry. Open banks (FrenchMedMCQA Apache-2.0; ECN-QA Apache-2.0; MediQAl CC BY 4.0) only after a rights check and a clinical review per item.
   - Later: `scripts/data/vitaldb.ts`, small curated CC BY 4.0 VitalDB excerpts (Dräger Primus, Orchestra TCI, BIS) for case replay.
4. **Reuse instead of rewrite:**
   - **open-vent-sim** (MIT, same stack): study and port pieces (PSV/PRVC modes, instructor console, QR + PIN pairing), with attribution.
   - three-mesh-bvh (needle and bronchoscope collisions), gltf-transform/meshoptimizer (already present), BodyParts3D / Z-Anatomy non-NC models (CC BY-SA) as separately licensed assets with French labels.
   - FSRS (MIT) for spacing.
   - Existing code:
     - M10 `preopMath` marking: unanswered = incomplete.
     - M9 distractors with their "why", ready as wrong options.
     - `computeDose`/`DoseRule`, for weight-capped doses.
     - `openPrintableDebriefCard`, extended to print the real run.
     - QR state sharing.
     - `localStorage` progress (M11).
5. **Offline:** everything precached except the external links. Those show « nécessite Internet » and a one-line French summary we write.

---

## 4. Licences (checked)

- **Embed:**
  - BDPM, with source and date;
  - VitalDB (CC BY 4.0);
  - BodyParts3D (CC BY-SA 2.1 JP) and Z-Anatomy (CC BY-SA 4.0, excluding the NC models);
  - Visible Human (NLM terms);
  - open-vent-sim (MIT);
  - FrenchMedMCQA and ECN-QA (Apache-2.0) and MediQAl (CC BY 4.0), after a rights check;
  - the WHO surgical checklist, unmodified;
  - the public-domain cric trainer STL, once its licence is confirmed;
  - WikEM FR (CC BY-SA), selectively.
- **Link only:** SFAR aides cognitives, CARO, SRLF, MAPAR communications, CHUV cahier, WFSA ATOTW (CC BY-NC-ND, login), SURGhub, Lifebox, Stanford EM (FR v3) and OB EM, QRH (CC BY-NC-SA), Toronto PIE, OPENPediatrics, OpenAnesthesia, Deranged Physiology, LITFL, IBCC, StatPearls, POCUS101, USRA, GastricUltraSound, NYSORA FR, OpenWHO.
- **Avoid:**
  - medicament.ma: even linking needs permission.
  - projectcheck.org: the domain now shows casino ads.
  - UNESS: not public.
- **Ask permission (the owner, by email):**
  - SFAR, to embed the aides cognitives offline;
  - the Toronto TGH-APIL team, for the STL phantoms;
  - the ISPITS authors, for the IAR carnet de stage.

---

## 5. Order of work

Each step is one or more PRs, each merged only with the owner's yes. Gate 0 is done; Gate 1 PR 5 and PR 6 are done. Open audit items: F05 (named review) and F09 (M8 coupling).

| Phase | Content | Who | Done when |
|---|---|---|---|
| **P0 — Langue et accueil** (1 week) | `fr-MA` only; « Je suis… » home; « Autres référentiels » section; Morocco defaults for programmes and crises; bundle split, phone budget met. | Claude (layout from Gemini G1) | Builds, all tests pass, first-load JS ≤ 365 KiB gz, no Arabic or English visible |
| **P1 — Moteur de révision** (2 weeks) | Question schema (stem, options, answer, explanation, claim ids, Jalon/IAR tags, difficulty, reviewers); FSRS scheduler; review, quiz and concours-CAT modes; first 150 items written from the sourced claims already in the app (M1, M3, M5, M9, M10); waveform spot-diagnosis drills from our own kernels (capnogram, Paw, TOF). | Claude writes, Gemini designs screens | Every item has a source; no unanswered-as-correct bug (audit F36); sanity checks on the scheduler |
| **P2 — Leçon de référence M1** (2–3 weeks) | PR 6b panel; PR 7 machine with Gemini; PR 8 lesson: **Chambre des erreurs** checkout (must-pass: O₂ reserve, scavenging, suction, disconnection), predict → worked → faded → independent → PEARLS debrief → mastery; Mode Enseignant (projection, QR scenario, PIN, printable run debrief). PR 5 leftovers (agent identity, absorbent capacity, squeeze bag, snapshot edges, schematic-variant labels). | Claude + Gemini | Credibility plan filled with test results; adversarial suite green |
| **P3 — Parcours Maroc** (1 week) | IAR S1–S6 track (structure indicative, labelled); concours track; every item mapped to a simulator, questions and resources; progress and portfolio export (exists). | Claude | Each Jalon phase 1–4 and each IAR theme has at least one activity |
| **P4 — Boîte à outils** (2 weeks) | BDPM pipeline; 30 anaesthesia drug cards (propofol, kétamine, étomidate, thiopental, sévoflurane, isoflurane, fentanyl, sufentanil, rémifentanil, morphine, rocuronium, atracurium, cisatracurium, succinylcholine, néostigmine, sugammadex, éphédrine, phényléphrine, noradrénaline, adrénaline, atropine, dantrolène, lidocaïne, bupivacaïne, ropivacaïne, ocytocine, MgSO₄, acide tranexamique, ondansétron, dexaméthasone); calculators bound to simulated patients; cognitive-aid link index. | Claude | Each card has SmPC/BDPM citations, a reviewer checklist and the scope label |
| **P5 — Gestes & Écho** (3–4 weeks) | Knobology and artefact lab; 8 blocks (interscalène, supraclaviculaire, axillaire, fémoral, canal des adducteurs, poplité, TAP, ESP); LA ceilings ↔ LAST; FoCUS, lung and gastric POCUS views; phantom annex. | Gemini (visuals, speckle shader) + Claude (anatomy, sources, collisions) | Each block's anatomy and volumes are sourced; needle-history tests extended |
| **P6 — Crises Maroc** (2 weeks) | Obstetric first: emergency caesarean with spinal hypotension, HPP (SMAR checklist), pre-eclampsia/eclampsia, difficult obstetric intubation (SMAAR 2018); « médicament indisponible » variants; two monitoring presets (CHU / hôpital provincial). | Claude (sources), Gemini (storyboards G5) | State-machine tests like M9 PR 2 |
| **P7 — Preuve** (parallel, starts with P2) | Two named Moroccan reviewers per lesson + one ISPITS teacher; 5–8 think-alouds; pilot with one ISPITS cohort and one resident group (pre/post test); item analysis of questions; Angoff pass marks; errata log; README/ROADMAP in French; presentation at SMAAR congress (Marrakech, 17–19 Dec 2026) or E-SMAAR. | Owner (contacts), Claude (French review packets, analysis) | `reviewedBy` filled; F05 closed |
| **P8 — Approfondissement** | Gate 3 modules (M3, M4 F26–F28, M5 clinical signs + TOF, M7, M8 F09 coupling); VitalDB replay; one coupled patient across modules. | Both | Each module passes its gates and loses its Prototype badge |

**Order rationale.** P0 unblocks everything. P1 gives the biggest value per day of work, because it is the thing they pay most often for. P2 finishes the reference lesson. P4–P6 replace the paid DUs and books.

---

## 6. Only the owner can

1. Find the **reviewers**: two Moroccan anaesthesiologists per lesson and one ISPITS anaesthesia teacher. Names in publications, none contacted: El Ougli and Boukatta (Fès), Amechghal and Naciri (Laâyoune), Takhdat (Marrakech), El Adib (Marrakech/UM6SS).
2. Get from them:
   - the **machine models** in their hospitals;
   - their **carnet de stage**;
   - the **ISPITS CNPN**;
   - the **drugs actually stocked**;
   - 4 vs 5 years.
3. Ask SFAR and the Toronto authors for permission (§4).
4. Arrange a pilot cohort.
5. Say yes to each PR.

## 7. What Gemini does next

The briefs are in `MOROCCO_PLAN_2026-11-28.md` §5:
- G1 design and home page;
- G2 panel;
- G3 machine glTF;
- G4 lesson storyboard;
- G5 obstetric storyboards.

**New:**
- **G6:** question-bank screens (review card, quiz, concours-CAT timer, results with explanation and source).
- **G7:** Mode Enseignant screens (projection, QR/PIN join, run debrief print).
- **G8:** ultrasound academy visuals (knobology lab, artefacts).

**Rules:**
- French text only.
- Every number is a lead that Claude must source.
- Assets CC0/MIT/Apache/CC BY(-SA), never NC/ND.
- Files go in `handoff/gemini/<task>/`.

## 8. Gemini's research: what was confirmed and what was not

- **Confirmed:**
  - 2026 concours dates and format; Agadir 25 AR seats;
  - décret 2.25.819 pay; décret 2.26.342 six-year commitment;
  - the ISPITS Fès thesis figures;
  - UM6SS DU prices; EDAIC/ESAIC fees; MAPAR 75 €; Médecine Facile 219 DH; SonoSim 599 $;
  - VitalDB CC BY 4.0, BodyParts3D, QRH CC BY-NC-SA, open-vent-sim MIT.
- **Wrong or overstated:**
  - The contract break cost is about 2× everything received during training, not 2× a salary.
  - The thesis says lack of training in general, not "debriefing" specifically.
  - 30 % structured scenarios applies to simulation users, not to all teachers.
  - ATOTW is CC BY-NC-ND and needs a login.
  - MAPAR « fiches urgence 2016 » are part of the paid book.
  - BDPM has its own licence and no RCP text.
  - Stanford EM French is v3 only.
  - The ProjectCheck domain is compromised and has no code.
  - Z-Anatomy contains some NC models.
  - The Toronto STLs have no licence shown.
  - medicament.ma forbids reuse.
  - "17 bugs not fixed": Gate 0 and Gate 1 PR 5–6 are already merged.
- **Not found (not used):**
  - Rabat/Marrakech/Fès seat counts;
  - the A4 burnout thesis;
  - the FMPT « chambre des erreurs » thesis;
  - ISPITS hours and entry rules;
  - the 15 MDH centre (one snippet says 30 MDH);
  - IIFS workshop; FMPC POCUS DU;
  - the 120 € MAPAR bundle; NYSORA360 price;
  - the contract résident pay in DH;
  - SIMAR scenario bank.

## 9. Verification for every phase

- `npm run build`, `npm run sanity`, `npm run adversarial`, and `npm run review:docs` with no diff, before every PR.
- New checks:
  - question bank: every item has a source, an answer and an explanation; no unanswered-as-correct;
  - scheduler properties;
  - drug cards: every number has a claim;
  - bundle-size gate;
  - no English or Arabic UI strings (a scan).
- Browser check of each changed screen on a desktop and a 360 × 800 phone profile with throttling.

## 10. Addendum, same day: Gemini's third answer, checked

Full details are in `reports/BEST_POSSIBLE_PLATFORM_2026-11-28.md` (§3 product, §8 ledger).

- **Adopted from Gemini:**
  - three depth levels in every advanced module (Essentiel / Clinique / Mathématiques et sources);
  - five evidence levels in the registry (source → equation → benchmark → named reviewer → pilot);
  - a « Réanimation » room (ESICM 2023 ventilation, sepsis);
  - a ROTEM/TEG reading lab, needing sourced reference curves first;
  - VitalDB « Prendre la main » replay;
  - an SSPI and handover trainer;
  - 10-part procedure playbooks with evidence tags;
  - INACSL 2025 and HAS 2024 as the simulation design references (cited, not copied).
- **Rejected or corrected:**
  - no "driving pressure < 15" (not an ESICM 2023 recommendation);
  - no "GIHP–SFAR April 2026" (does not exist);
  - no "Venegas" mass-balance reference (use Mapleson 1954);
  - Rüggeberg 2026 has no light-meal category;
  - the "Reims RCT" is neonatal only, n = 28, so it cannot show equivalence;
  - MIMIC-IV-Echo needs credentialed access and cannot be bundled;
  - OpenWHO is all rights reserved;
  - MOOC RéaCTIF, the IFNA 700-page manual, the Tanger thesis 15/24, the 15 MDH centre and about ten Moroccan figures were not found.
- **New licence facts:**
  - BodyParts3D now CC BY 4.0;
  - Toronto spine phantom GPL-3.0 (owner decides);
  - k-Wave LGPL and SimTIVA GPL stay offline references.
- **P0 delivered** on branch `feat/p0-francais-maroc`: French-only UI, « Je suis… » home, Morocco-first defaults, « Autres référentiels », first load 228 KiB with a CI gate.
