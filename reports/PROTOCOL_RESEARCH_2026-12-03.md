# What "protocol" means in theatre, and what anaesthetists trust (3 December 2026)

**Why.** A Moroccan anaesthetist made three points about the platform:
- no anaesthetist would use it;
- journals and trusted sites already exist;
- "everything is done by protocol".

This note checks those points against official sites and PubMed.

**How sources were handled.**
- "Opened" means the page or text was read.
- "Search only" means it was found but not read.
- sfar.org blocks automated reading. SFAR items are therefore search-only until they are opened by hand.

## 1. The three layers of "protocol"

**1. The law (France), opened on Légifrance.** Articles D6124-91 to D6124-103 of the Code de la santé publique come from the décret 94-1050 of 1994. They make these mandatory:
- the pre-anaesthesia consultation, several days before planned surgery;
- the pre-anaesthesia visit;
- a written anaesthesia strategy;
- minimum monitoring: ECG, blood pressure, O₂ supply and FiO₂, SpO₂, airway pressures and volumes, and capnography when intubated;
- monitoring until recovery;
- a recovery room with defined equipment and staff;
- written records;
- an equipment check, set by an arrêté.

The arrêté of 3 October 1995 requires the check before use, at the start of each list and for each patient (search only).

**2. National texts.**
- SFAR guidelines (RFE), SFAR one-page cognitive aids for crises, and HAS guides.
- **HAS theatre check-list (opened):** version 2018, page updated 23 May 2024. Teams are encouraged to adapt it.
- **HAS-labelled guideline "Prise en charge des voies aériennes de l'adulte au bloc opératoire" (opened):** written by SFAR, CARORL, CARO, FHS and SFORL. Validated 3 September 2026, published 23 September 2026, with 7 tools.
- **Search only:**
  - SFAR/SFA anaphylaxis 2025 (ACCPM 2026);
  - SFAR malignant hyperthermia 2018 and its 2019 cognitive aid;
  - SFAR curares 2018;
  - SFAR/SPILF antibioprophylaxis 2024;
  - CNGOF/SFAR post-partum haemorrhage 2014.

**3. The protocole de service.** Each unit writes short sheets for its own drugs and equipment and keeps them posted or in kits:
- anaphylaxis;
- the malignant hyperthermia kit;
- ouverture de salle;
- dilutions.

The principle of adapting the national text locally is stated in two documents that were opened:
- the HAS check-list page;
- the European Malignant Hyperthermia Group guideline, v2024: "adapt to local routines; keep with the dantrolene".

**Morocco.**
- The Ministry of Health guides page was opened. It lists guides on emergencies, paediatric emergencies, stroke and heart attack, newborns, blood exposure and mother-to-child transmission. It lists **no anaesthesia guide**.
- No official national set of anaesthesia protocols was found online.
- Moroccan units work from local sheets inspired by French or international texts.
- Search only: the nursing law 43-13 places nurse anaesthetists under a doctor's direct supervision.

## 2. What the platform got wrong

**Origin of the teaching content** (computed by `src/standards/provenanceStats.ts`): 39 of 319 course blocks rest on a French or Moroccan text.

| Course | Blocks resting on a French or Moroccan text |
|---|---|
| Déroulement | 0 / 48 |
| Airway | 0 / 50 |
| Crises | 0 / 50 |

These three courses rest on UK, US and Canadian texts: DAS, the Association of Anaesthetists, NAP, RCUK, ASA and SOGC.

**French and Moroccan texts are present but not used in the teaching.** Thirty-two French and seventeen Moroccan texts are already summarised in M11, but they do not reach the courses. In the crisis room they appear only as one-line notes.

**Absent from the code:** the décret 94-1050, the arrêté of 1995 and the HAS check-list.

## 3. What anaesthetists already have, and the real gap

**What they already have.** Knowledge and guidelines are well covered:
- SFAR and CFAR in French;
- WFSA's "Anaesthesia Tutorial of the Week", free and peer reviewed;
- the journals.

**The real gap.** No free, French, offline, interactive simulator of the machine and the protocols was found.
- The Virtual Anesthesia Machine needs Shockwave, which browsers no longer run; its site was last updated in 2016.
- Gas Man is paid and in English.

**Who needs it most.**
- Nurse anaesthetists and residents, more than senior anaesthetists.
- 55 % of Moroccan nurse anaesthetists have only occasional continuing education.
- No national e-learning programme was found (Harfaoui et al., Cureus 2025, opened).

**What builds trust.**
- Credibility comes before convenience.
- That means named authors and reviewers, dated versions and French texts.
- It also means endorsement by a society or faculty; later, European accreditation of the app as continuing education (EACCME).

## 4. Evidence that simulation helps (PubMed)

- **Cook et al., JAMA 2011:** 609 studies. Simulation beats no training, with effect sizes of 0.8–1.2 and 0.5 for patient outcomes. [doi:10.1001/jama.2011.1234](https://doi.org/10.1001/jama.2011.1234)
- **Lorello et al., BJA 2014:** 77 anaesthesia studies. Simulation beats no training and is **equal to, not better than**, other teaching. [doi:10.1093/bja/aet414](https://doi.org/10.1093/bja/aet414)
- **Arriaga et al., NEJM 2013:** rehearsing a crisis checklist cut missed critical steps from 23 % to 6 %. [doi:10.1056/NEJMsa1204720](https://doi.org/10.1056/NEJMsa1204720)
- **March & Crowley, Anesthesiology 1991:** anaesthetists found 26–30 % of planted machine faults. [doi:10.1097/00000542-199111000-00002](https://doi.org/10.1097/00000542-199111000-00002)
- **Fischler et al., Simul Healthc 2008:** a transparent virtual machine improved understanding compared with an opaque one. [doi:10.1097/SIH.0b013e31816366d3](https://doi.org/10.1097/SIH.0b013e31816366d3)
- **Limits:**
  - most outcomes are measured in learners or in simulation;
  - no peer-reviewed study of anaesthesia simulation in Morocco was found;
  - the quote "jamais la première fois sur le patient" is **not yet confirmed** in the HAS 2012 report.

## 5. Consequences (plan approved 3 Dec 2026)

1. **Trust layer (done in this PR):**
   - every source shows its country and the date it was opened;
   - a live page shows who wrote and who reviewed;
   - a check stops the French/Moroccan share from falling.
2. **Re-base the courses** on the French texts above: déroulement, then airway, then crises. Each text is opened before it is used.
3. **« Mon protocole de service »:** the learner enters the unit's local sheet, and the crisis room and Course 1 drill it next to the national text.
4. **Course 1 « Avant d'endormir »:** the legal equipment check as scored steps.
5. **Reviewer pack for the Moroccan anaesthetist:** his machines, his unit's protocols, and his name as reviewer.
6. **A pre/post study with one ISPITS class,** using the outcome measures of March & Crowley and Arriaga.
