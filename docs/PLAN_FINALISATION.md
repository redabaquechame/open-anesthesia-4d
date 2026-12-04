# Open Anesthésie 4D: finalisation plan

*Written 3 December 2026. The owner's goal: everything an anaesthesia student or resident needs to pass every exam and handle every situation, in one free platform. It should become the standard.*

*Updated the same day after rereading all 97 prompts: [EXIGENCES.md](EXIGENCES.md) lists each request with its status. The added items are in steps 1, 2, 5, 6, 8 and 10, and in the new step 11.*

## 0. Who it is for, and which exams

| User | Exams and tasks the platform must cover |
|---|---|
| **Anaesthesia students**: ISPITS, option anesthésie-réanimation, licence in 6 semesters | Module exams S1–S6 (IAR15 to IAR34), internship evaluations (stages), end-of-studies project (IAR37–38) |
| **Residents** in anaesthesia-réanimation | Yearly exams, the final specialty diploma (diplôme de spécialité), the 20 SMAAR/MBACC milestones, daily work at the CHU |
| **Résidanat candidates** | Concours: the **Biologie** paper (physiology, pharmacology) and the **Urgences** paper. There is no anaesthesia paper. |
| Secondary: working IAR nurses | EAP Échelle 11 (link to the corrected annales) |

## 1. "Everything is by protocol": what it means and where it stands

The brother's sentence is how anaesthesia really works in Morocco and France. Nobody improvises. For each situation there is a **written protocol**, at three levels:

1. **National or society protocol.** Morocco: the SMAAR référentiels (HPP, massive transfusion, cardiac arrest, difficult intubation in obstetrics, sedation, post-op pain, anticoagulant reversal). France: the SFAR recommendations and aides cognitives.
2. **Hospital protocol.** For example the CHU Hassan II Fès cognitive-aid sheets (check-list, crisis, toxicity…).
3. **The unit's own protocole de service.** The sheet on the wall of each theatre: antibiotic prophylaxis, fasting, post-op pain, PONV, transfusion, crisis sheets.

Exams ask exactly this: "**conduite à tenir**" questions are protocol questions.

**What the platform has today:**
- the **Protocoles** room (M15, merged in PR 40): the 8 crisis protocols as printable sheets, Moroccan notes first, with « Dans mon service » and a link to the drill;
- the crisis room drills the same 8 protocols (SFAR aides cognitives with Moroccan notes);
- the Morocco library lists about 20 Moroccan and 30 French protocols as references.

**What is missing:**
- one place where each situation shows its protocol, step by step, Moroccan first, with doses and sources;
- the routine protocols (antibiotic prophylaxis, fasting, PONV, pain, transfusion, anticoagulants, sedation);
- "Mon protocole de service", where the learner enters the unit's sheet.

→ **This is step 1 below.**

## 2. What exists today (measured 3 Dec 2026)

- **Simulators:** machine and ventilation, room of errors, inhaled agents, AIVOC/EEG, curares/TOF, ultrasound block, epidural/spine, bronchoscopy/double-lumen tube, 8 crises, pre-op cases.
- **6 courses:** machine, inhaled agents, IV anaesthesia, conduct of anaesthesia, airway, crises.
- **330 questions.**
- **506 clinical values with sources.** None has been reviewed by a clinician.

**Questions per ISPITS module:**

| Module | Questions | Gap |
|---|---|---|
| IAR15 Déroulement d'anesthésie | 92 | — |
| IAR18 Pharmacologie anesthésique | 127 | Opioids, local anaesthetics, vasopressors and emergency drugs are missing |
| IAR21 Matériels et appareillage | 31 | — |
| IAR27 Réanimation chirurgicale / IAR34 Secourisme | 59 | Crises only |
| IAR23 Anesthésie selon la chirurgie | 21 | Thin |
| IAR24 Réanimation médicale | 13 | Thin |
| IAR22 Anesthésie selon le terrain | 9 | Almost empty |
| IAR28 Gestion de la douleur | 6 | Almost empty |
| IAR16 / IAR17 Pathologies | 0 | Missing |
| IAR33 Qualité et organisation | 0 | Missing |

## 3. The plan: one complete pack per step

**Every pack contains:**
- a course: short lessons, Moroccan source first;
- the matching protocols;
- original exam-style questions (QCM and clinical cases) with explanation and source;
- the matching simulator, where one exists;
- a mock exam.

| Step | Pack | Content | Main exams served |
|---|---|---|---|
| **1** | **Protocoles** | ✅ Protocoles room with the 8 crisis sheets and « Mon protocole de service ». ✅ 15 routine sheets: check-list, jeûne, antibioprophylaxie, NVPO, bradycardie, tachycardie, sédation hors bloc, complications respiratoires, transport, douleur postopératoire, épargne sanguine (PBM), transfusion massive, anticoagulants, pré-éclampsie, intubation obstétricale (Fès CHU, SMAAR, AMMPS first). ✅ Every crisis has a « Si un médicament ou un matériel manque » block (CHU, CHR, CHP): 14 items from the AMMPS list (checked 3 Dec 2026), the 2018–2019 antidote survey and the SMAR 2016 norms, with the steps of the sheet that still apply | All, plus daily work |
| **2** | **Pharmacologie** | Hypnotics, opioids, local anaesthetics (with toxicity), curares and reversal, halogenated agents, vasopressors and inotropes, emergency drugs, antibiotics, anticoagulants. Moroccan availability from AMMPS. **Drug cards** for the drugs used every day in Morocco (dilution, onset, contraindications, ISO syringe colour) and a **local anaesthetic maximum-dose calculator** that adds up several agents. ✅ « Médicaments » room (3 Dec 2026): 31 drug cards (hypnotics and halogenated agents, opioids and naloxone, curares and reversal, local anaesthetics, vasopressors, inotrope and emergency drugs, antibiotic prophylaxis, bleeding and anticoagulation, PONV), 300 label claims, and the adult calculator. Still to do: questions for IAR18 built on the cards | ISPITS S3 (IAR18), résidanat Biologie, residents |
| **3** | **Réanimation** | Shock (all types), cardiac arrest, ARDS and ventilation, fluids and electrolytes, acid-base, transfusion, sepsis (SMAAR 2025), ICU nutrition (SMAAR 2024) | ISPITS S4–S5 (IAR24, IAR27), résidanat Urgences + Biologie |
| **4** | **Physiologie** | Respiration, O₂/CO₂ transport, cardiac output and blood pressure, haemostasis, fluid compartments, renal and acid-base, all using the existing simulators | Résidanat Biologie, ISPITS S1 |
| **5** | **Anesthésie selon le terrain et la chirurgie** | Cardiac, respiratory, renal, hepatic, diabetic, obese, elderly patients, pregnancy, child; obstetrics, paediatrics, thoracic, neuro, urology (TURP), ambulatory. **Paediatric calculator** (tube size and depth, fluids, capped emergency doses), laryngospasm; spinal hypotension at caesarean | ISPITS S3–S4 (IAR22, IAR23, IAR15), residents |
| **6** | **ALR et douleur** | Neuraxial and peripheral blocks (with the ultrasound simulator), post-operative and chronic pain, local anaesthetic toxicity, anticoagulants and neuraxial blocks (stop times). **POCUS**: lung, gastric antrum (full stomach), basic heart views | ISPITS S5 (IAR28), residents |
| **7** | **Pathologies, qualité, secourisme** | The medical and surgical diseases that matter for anaesthesia; quality, risk, hygiene, vigilance; first aid and disasters | ISPITS S3, S6 (IAR16, IAR17, IAR33, IAR34) |
| **8** | **Examens blancs** | One mock exam per ISPITS semester, résidanat Biologie and Urgences mock papers, a resident milestone self-test, a French EVC / EDAIC bridge, and 60-second spot-the-waveform drills (capnogram, Paw, ECG). A daily goal per chosen exam, so learners come back | All |
| **9** | **Veille** | Each month: new guidelines and key studies (SMAAR, SFAR, ESAIC, ASA, major journals), summarised in French with source and "what changes for the exam and for practice" | Residents, state of the art |
| **10** | **Machine 3D et patient** | Look of the Moroccan machines (Mindray WATO EX, GE Avance, Dräger Fabius); one patient shared by the modules (propofol lowers the blood pressure); replay of real anaesthetic records (VitalDB, CC BY 4.0); ECG and arterial-line waveforms | Students, residents |
| **11** | **Outils, recherche, enseignant, bibliothèque** | Quick search (Ctrl+K) across modules, protocols, questions and lessons; a « Boîte à outils » page with every calculator; teacher mode (projector, hidden answers, printable debrief); one level switch (Essentiel / Clinique / Preuves); a library of free courses linked to each module (WFSA ATOTW in French, Lifebox French courses, MOOC RéaCTIF, TOUBK@l theses, GastricUltrasound, USRA, open 3D-printable trainers) | All |

**Benchmark (3 Dec 2026):** Anaesth-AI (anaesthesia-ai.com), praised by the owner's brother, is compared in `docs/BENCHMARK_ANAESTH_AI.md`. To be better for our users: more crises with drills (step 3), « Préparer mon patient » per common Moroccan operation with French doses and Moroccan drugs (step 5), blood gas, ROTEM/TEG, children's doses and risk scores (steps 3, 5, 11), logbook (step 11), and a public page of the automatic source checks.

## 4. Rules that do not change

- 100 % French; Morocco first, then France and Europe.
- Every fact comes from a source that was actually opened. Annales, polycopiés and protected sites are never copied: questions and lessons are original.
- Values not checked stay marked. The "0 relue par un clinicien" label stays until a clinician reads them.
- Free, no account, works offline on a phone.
- After each pack: sanity, build and bundle checks, a browser check, then a PR. The owner says when to merge.

## 5. Done when

- Every ISPITS anaesthesia module and every anaesthesia-related résidanat topic has a course, its protocols, at least 40 original questions and a mock exam.
- Every situation in the Protocoles room has a Moroccan or French sheet with sources and a drill or case.
- The "Ce qui est couvert" page shows no empty module.
- Real students have used it, and the return rate is measured locally and anonymously, without sending data.
