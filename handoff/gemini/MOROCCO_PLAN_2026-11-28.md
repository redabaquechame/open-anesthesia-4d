# Open Anesthésie 4D — Morocco plan (28 Nov 2026)

The owner's decision on 28 Nov 2026:
- The app is **100 % French, with no Arabic**.
- It is **for Moroccan anaesthesia learners first**, because they have the least access to teaching and tools.
- What exists for France, Canada and Europe stays, in a **small "Autres référentiels" section**.
- **Every machine, every physics model and every calculator stays.**
- The **anaesthesia training programme** is the priority.
- Everything should look and feel professional.
- Gemini and Claude work together. The owner passes the tasks to Gemini.

The research behind this plan is in `reports/Morocco anaesthesia training programmes.md`, with sources, and in the notes under `research_notes/`.

---

## 1. Who we build for

| Learner | How they train | What we know | What is missing |
|---|---|---|---|
| **Physician resident** (résident en anesthésie-réanimation) | 4-year résidanat (décret 2-92-182). Entry by concours or sur titre. Common end-of-specialty exam. | SMAAR/MBACC « Jalons » 2023: 20 milestones × 5 phases. It is already in the app (M11 Parcours). | No published plan d'études, rotation list or per-rotation duration. The press says 5 years, the decree says 4: unverified. |
| **Nurse anaesthetist** (infirmier(e) en anesthésie-réanimation, IAR) | 3-year licence (LMD) at the ISPITS. Example sites: Marrakech, Laâyoune. | A private licence with the same title lists the anaesthesia core in semesters 3–4: pharmacology, conduct of anaesthesia, **anaesthesia equipment**, réanimation. There are 7 clinical placements. | The official ISPITS programme (CNPN) is not public. Intake per site is unknown. |
| **Practising staff** (doctors and nurses, often alone in provincial hospitals) | Little continuing education. Figures differ: one 2025 review says 45 % of nurse anaesthetists get no regular training; at one CHU about 10.5 % get it regularly. | Law 43-13: the IAR works under the direct supervision of an anaesthesiologist. In practice, nurses often anaesthetise alone for emergency caesareans. | — |

The workforce is small and concentrated. Sources disagree: 439, 658 or 830 physicians, and about 1,500–2,000 non-physicians. About 70 % of physicians work in Casablanca–Rabat.

The app must therefore work on a **low-end Android phone, offline, with no account**.

---

## 2. What changes in the app

1. **Language: French only.**
   - Remove `ar-MA`: about 50 strings, plus the RTL code.
   - The UI loses English as well. The single locale becomes `fr-MA`.
   - `fr-FR` and `fr-CA` wording differences survive only inside the "Autres référentiels" section.
   - Source names stay in their original language.
2. **Home page: Morocco first.** It offers two entry tracks. The nurse track comes first because nurses are the larger and least-served group:
   - **Infirmier(e) anesthésiste**: an ISPITS-style track. It is built around the S3–S4 themes, with « Matériel et appareillage d'anesthésie » mapped to M1. It is clearly labelled as "structure indicative" until the official ISPITS programme is obtained.
   - **Résident(e)**: the SMAAR Jalons mapped to modules (as today, made more prominent).
   - Moroccan official texts and protocols (SMAAR/SMAR, Ministry) come first.
   - France (SFAR), Canada and Europe move into a collapsed **"Autres référentiels"** section.
3. **Moroccan reality in the content.** Every number must be sourced (ratchet rule).
   - **Machine checkout:** an ISPITS study (Tunis Med 2025, 39 IAR students) found that simulation improved the **O₂ reserve check, scavenging check and suction test** most. These become must-pass items in the M1 lesson.
   - **Oxygen supply:** concentrator O₂ and argon is already modelled; add cylinder-only operation. The SMAAR 2026 report moves N₂O to cylinders only (N₂O-free).
   - **Drug shortages:** 2025–2026 shortages of propofol, curares, ephedrine, neostigmine and morphine; dantrolene in 3 of 17 public hospitals (2018–19 survey); drugs SMAR 2016 listed as unavailable in Morocco.
     - Scenarios become "what you do when X is missing", without telling anyone to deviate from protocol.
   - **Two monitoring presets:** « CHU » (full monitoring) and « hôpital provincial » (ECG, PA, SpO₂; capnography may be missing). Add an O₂ supply failure drill (pipeline → cylinder).
   - **Monitoring:** there was no neuromuscular monitor at CHU Ibn Sina in 2021. M5 teaches clinical signs and qualitative TOF next to the quantitative ratio.
   - **Obstetrics first among the crises:**
     - emergency caesarean;
     - postpartum haemorrhage (SMAR checklist);
     - pre-eclampsia / eclampsia (Moroccan protocol);
     - difficult obstetric intubation (SMAAR 2018).
4. **Kept unchanged:** M1–M11, all kernels, sanity and adversarial tests, the claim registry and the evidence drawer.

---

## 3. What is still missing: full list

### Gate 1: one reference-grade lesson (M1)
- **PR 5 leftovers:**
  - agent identity in uptake (F20);
  - absorbent capacity that runs down (needs a source);
  - a "squeeze the bag" action;
  - WorkstationScene reading the per-edge flows from the snapshot (F21);
  - the five other architectures labelled "schematic variant" until each is sourced (F19);
  - Glostavent draw-over hidden until it has its own physics;
  - bench comparisons (Bachiller 2008, Pan 1995, Lucangelo 2017) once the full texts are opened;
  - optional Pulse CSV trend checks.
- **PR 6b, the rest of the ventilator panel:**
  - Pmax / pressure limit;
  - set and measured values side by side;
  - simple mode (4 controls) and full mode;
  - bag/ventilator switch;
  - 44 px controls, text ≥ 12 px.
- **PR 7, the machine design pass (Gemini designs, Claude wires):**
  - one dimensioned generic workstation;
  - opaque by default, cutaway on demand;
  - every animation traceable to a snapshot value.
- **PR 8, the 15-minute lesson:**
  - machine checkout ("salle des erreurs") and patient-circuit disconnection, in steps: predict → worked example → faded example → independent case → PEARLS-style debrief → mastery;
  - teacher view and formative export.

### Gate 2: evidence (with Moroccan reviewers)
- A credibility plan for M1 (`docs/credibility/M1-disconnection.md`).
- **Named review (F05):** two Moroccan anaesthesiologists per lesson, plus, for the IAR track, an ISPITS anaesthesia teacher. Their names go in `reviewedBy`.
- A public errata log.
- 5–8 think-aloud sessions, then a pilot with 20–30 learners: one ISPITS cohort and one resident group.
- A test on a Galaxy A51-class phone, with a budget of about 365 KiB of compressed JavaScript.
- `npm audit`, and README/ROADMAP rewritten in French.

### Gate 3: harden each module, in this order
- M9 crises (Moroccan obstetric scenarios first).
- M3 volatiles (sevoflurane-first; halothane is gone at CHU Ibn Sina).
- M4 TCI (F26–F28).
- M5 (clinical signs plus TOF).
- M6 ultrasound (three-mesh-bvh for needle collisions; FastNoiseLite speckle).
- M8 (couple ventilation to the blood gas, F09).
- M7 (trajectory lesson, F33–F34).

### Facts only Moroccan reviewers can give us (no public source found)
1. Which anaesthesia machines are in their hospitals (brand, model, bellows/piston/turbine). This decides which architecture is the default.
2. Their faculty's **carnet de stage** (rotations and durations) and the format of the end-of-specialty exam.
3. The ISPITS anaesthesia **CNPN** (official module list and hours).
4. Whether the specialty is 4 or 5 years today, and how many posts open each year.
5. Which drugs are actually stocked, and the exact law number for nursing practice (43-13 or 34-13).

### Still unverified in the app (unchanged)
These are listed in `CLAUDE.md`: muscle/fat partitions, Eleveld gamma, covariate equations, Marsh ke0, CSA colours, ISO 80601-2-13 limits, drug prices, DLT lumen sizes.

---

## 4. Order of work

| Step | What | Who |
|---|---|---|
| **M0** | French-only locale (`fr-MA`), Arabic and English removed, Morocco-first home, "Autres référentiels" section. One PR, no physics change. | Claude (layout from Gemini's G1 if ready, else the current layout) |
| **M1** | Two Moroccan tracks in Parcours: IAR (indicative S3–S4 structure, labelled) and résident (Jalons). Moroccan resources first. | Claude |
| **M2** | PR 6b (panel), PR 7 (machine), PR 8 (checkout + disconnection lesson with the three Moroccan must-pass items). | Gemini designs, Claude builds |
| **M3** | Moroccan obstetric crises and "missing drug" variants in M9. | Claude (sources), Gemini (scenario storyboards) |
| **M4** | Gate 2 with Moroccan reviewers; pilot at an ISPITS and a CHU. | Owner contacts people; Claude prepares French review packets |
| **M5** | Gate 3 module hardening. | Both |

**Outreach dates:** SMAAR 37th national congress, Marrakech, 17–19 Dec 2026; E-SMAAR. Each regional health group (GST) lists training as one of its missions.

**People named in publications, none contacted:**
- ISPITS side: Takhdat (Marrakech), Amechghal and Naciri (Laâyoune), Nassik (Agadir), El Ougli (Fès).
- Physician side: El Adib (Marrakech / UM6SS simulation), the Fès anaesthesia team, Younous (paediatric DU).

Only the owner decides whether and how to contact them.

---

## 5. Brief for Gemini

Rules:
- All UI text is in **French**; no Arabic, no English.
- Every clinical number you propose is a **lead only**: Claude opens the source before it ships.
- No logins, trackers or paid services.
- Assets must be CC0/MIT/Apache; no NC or AGPL.
- Target: a low-end Android phone, offline.
- Put your files in `handoff/gemini/<task>/`.

**G1: design system and home page (first).**
- `DESIGN.md` v2: a professional, calm, clinical look (no gamer neon). Moroccan identity through colour and typography, not flags or clichés.
- Home page mock-ups (phone and desktop) with:
  - two tracks: **Infirmier(e) anesthésiste** first, then **Résident(e)**;
  - a "Reprendre" (continue) entry;
  - the module grid;
  - a small collapsed **"Autres référentiels (France, Canada, Europe)"** section.
- Tokens as CSS variables Claude can drop into Tailwind 4.

**G2: ventilator panel (PR 6b).**
- Layout for simple mode (Vt or Pinsp, FR, PEP, FiO₂/débits) and full mode (plus I:E, Pmax, mode, ballon/ventilateur switch).
- Set value next to measured value.
- 44 px targets, text ≥ 12 px.
- Alarm ribbon states.

**G3: the machine (PR 7).**
- One generic, dimensioned circle-system workstation in real units (mm), with a component list:
  - flowmeters, vaporizer, CGO, absorber, unidirectional valves, APL, bag, bellows, Y-piece, scavenging;
  - O₂ cylinder + gauge, suction.
- Opaque materials plus a cutaway variant.
- Deliver as glTF (Blender is fine). Under about 60k triangles. CC0 materials (Poly Haven / ambientCG).
- Claude will compress it with gltf-transform/meshoptimizer.
- Each moving part names the snapshot value that drives it: bellows height, valve disc, bag volume, flowmeter bobbin.

**G4: lesson storyboard (PR 8), French.**
- "Vérification de l'appareil — salle des erreurs" followed by "Déconnexion du circuit".
- Screens for each step: predict, worked example, faded example, independent case, debrief (prediction vs real trace, self-assessment first), mastery.
- Must-pass items: **réserve d'O₂, évacuation des gaz (SEGA), test d'aspiration**, plus the disconnection.
- Teacher view: pause, cutaway, replay.
- Teaching design only: no clinical numbers.

**G5 (later): obstetric crisis storyboards.**
- Emergency caesarean, HPP, eclampsia, difficult obstetric intubation, framed for a provincial hospital with one nurse anaesthetist.
- Claude maps them to the SMAAR/SMAR protocols already in the app.
