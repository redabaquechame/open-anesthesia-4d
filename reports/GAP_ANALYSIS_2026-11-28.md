# Open Anesthésie 4D — gap analysis and engineering plan

28 November 2026. Answers the external audit (ChatGPT) point by point, against commit `500625e` and the live site.
Nothing in the audit is dropped. No code was changed to produce this report.

**How this was checked**
- Source files read, and four measurements run against the real kernels and question bank.
- Live site opened on desktop (1280×800) and phone size (360×800). No console errors on the screens opened.
- Competitor facts come from research agents that opened the linked pages. Several pages were read as extracts:
  re-open a source before turning any of its numbers into an app claim.
- **Not checked:** a real phone, offline use with the network off, the update button between two current builds,
  frame rate, screen readers.

## 1. The audit's findings, verified

| # | Audit finding | Verdict | What the check showed |
|---|---|---|---|
| 1 | M1 worker uses `setInterval`, scales the timestep by speed, ignores the shared `SimClock` | **Confirmed, less severe than "High"** | After 600 simulated seconds at ×0.25, ×1, ×2: FiO₂ and agent identical to 3–4 decimals; EtCO₂ 37.62 / 37.77 / 37.18 mmHg; Vt 535 / 533 / 540 mL. The screen offers only ×0.25 and ×1 (gap 0.15 mmHg, 2 mL). A throttled tab falls behind wall time without saying so. Fix: fixed 20 ms steps with an accumulator. |
| 2 | M8 ventilation and blood gases uncoupled (F09) | **Confirmed** | Known-open test; stated on screen. |
| 3 | M4 EEG synthetic, unseeded, spectrum not derived from the raw trace; TCI heuristic | **Confirmed** | Same inputs twice: 28 of 30 spectrum bins differ. Spectrum and raw trace come from two separate formulas. Both limits are stated on screen. |
| 4 | M5 kinetics hand-tuned | **Confirmed** | Stated on screen. |
| 5 | M6 ultrasound illustrative | **Confirmed** | Stated on screen. |
| 6 | M9 vital signs move toward scripted targets | **Confirmed** | `crisisEngine.ts` `stepRun`: exponential approach to per-scenario targets. |
| 7 | "At most 10 new questions a day" is not enforced | **Confirmed. My bug.** | Three rounds the same day gave 10, 20, then 30 new questions. |
| 8 | Questions have no semester or milestone field | **Confirmed** | Schema has topic, audience, level only. |
| 9 | Clinical review is not a release requirement; the test requires empty reviewer lists | **Confirmed** | 93 sourced claims, 0 with a named reviewer. CI checks that review documents are current, not approved. |
| 10 | LICENSE and THIRD_PARTY_NOTICES exist but need upkeep | **Confirmed. My plan was wrong to say "add" them.** | `ts-fsrs` is missing; the removed Arabic font is still listed. |
| – | Shared patient state is missing | **Confirmed** | M1 (VO₂ 250), M3 (70 kg), M4 (4 avatars), M8 (170 cm) and M9 (case weight) each define their own patient. |
| – | Pages deployment of this commit succeeded | **Confirmed** | Run succeeded; live site opened. |

**One correction to my earlier report.** I said a revision session once showed 18 questions instead of 10.
The screenshot shows « Question 1/10 »: I misread it. The real defect is finding 7.

## 2. What the audit missed

| Found | Why it matters | Fix |
|---|---|---|
| In 52 of 101 questions the right answer is the single longest option (chance ≈ 25 %) | A candidate can score without knowing anaesthesia. This is the most serious flaw in P1. | Rewrite distractors to match length; add a sanity check with a limit. |
| A wrong answer is saved only when « Suivant » is pressed | Leaving the screen loses the miss, including a vital one. | Save at the moment of answering. |
| The bundle budget runs only in the deploy workflow, not on pull requests | An oversized change is caught after merge. I wrongly described it as enforced in CI. | Add `check:bundle` to `ci.yml`. |
| A browser that had visited an older build kept showing it, with the new one waiting | After closing every tab the new version appeared. Likely a one-time effect for builds made before the « Actualiser » button (the old build still loaded the earlier registration script). The button itself is not yet tested between two current builds. | Browser test for the update path; show the version on screen. |
| Phone, M1: 27 of 75 visible controls are under 24 px in one dimension (e.g. « Guidé » 45×21); « Légendes » is cut off | Hard to use on a small phone, the main device we target. | Larger touch targets; wrap that toolbar. |
| M1 limit line reads « Pas encore modélisé : Pas encore : … » | Visible text bug. | Remove the repeated words. |
| 6 claims are still `from-memory`, 43 `illustrative` | These are the first things to give a reviewer. | Review packet. |

## 3. Maturity of each module

"Compared with published data" means a check against numbers from a paper or label. **No module has been compared
with an independent simulator, reviewed by a named clinician, or tested for learning.**

| Module | Implemented | Parts illustrative | Maths checked by tests | Compared with published data | Reviewed | Learning tested |
|---|---|---|---|---|---|---|
| M1/M2 machine, ventilation | yes | circuit constants | conservation, wash-out, expiration, step size | label and standard values only | no | no |
| M3 volatiles | yes | tissue values partly unverified | yes | Yasuda 1991 FA/FI | no | no |
| M4 TCI, EEG | yes | EEG, controller | PK | Eleveld reference parameters | no | no |
| M5 neuromuscular | yes | kinetics | timing logic | no | no | no |
| M6 ultrasound, heart | yes | image, plexus, pressure | heart model targets | no (study means are used as inputs) | no | no |
| M7 neuraxial | yes | no tactile feel | geometry | depth shown beside a published median | no | no |
| M8 airway | yes | gas exchange static | geometry, margins | bronchus dimensions | no | no |
| M9 crises | yes | scripted physiology | dose and order logic | no (guideline steps are inputs) | no | no |
| M10 pre-op | yes | fictional cases | scoring | no (published scores are inputs) | no | no |
| M12 revision | yes | exam not calibrated | scheduler | no (questions cite sources) | no | no |

## 4. Benchmarks against established products

| Product | What it has that we lack | Evidence found | Test we can run on ourselves |
|---|---|---|---|
| [Gas Man](https://www.gasmanweb.com/) | Validated uptake model | Sevoflurane error 6–7 % in 28 patients, worse during wash-in ([PMID 35318567](https://doi.org/10.1007/s10877-022-00842-0)); isoflurane 9.4 % ([PMID 26386708](https://doi.org/10.1007/s10877-015-9776-6)). No controlled learning study found. | Wash-in and decrement times with the published settings ([Weber](https://doi.org/10.1007/s10877-020-00477-z)), limit ±10 % |
| [Virtual Anesthesia Machine](https://vam.anest.ufl.edu/) | ≥ 14 faults and a hidden "mystery" fault | 74 students: see-through view beat photorealistic one the next day ([PMID 19088639](https://doi.org/10.1097/SIH.0b013e31816366d3)). Its portfolio relies on Shockwave, which most browsers no longer run. | We have 9 fault switches. Reach 14 + hidden fault; repeat the next-day test |
| [Anesthesia SimSTAT](https://www.asahq.org/simstat) | Automated domain scores, CME credit | Feasibility only, 12 students ([PMID 34471396](https://doi.org/10.2147/AMEP.S323569)); no learning gain shown | Timed, domain-level debrief on one crisis |
| [SimMan 3G PLUS](https://laerdal.com/us/SimMan3G/) | Hands-on manikin, replayable logs | No physiology validation found | Replayable event log for three airway crises |
| [ASL 5000](https://www.ingmarmed.com/product/asl-5000-breathing-simulator/) | Physical lung, stated accuracy R ±10 %, C ±5 % | No independent accuracy paper found | Recover C within 5 % and R within 10 % from our own waveforms |
| [NeedleTrainer](https://surgicalscience.com/simulators/needletrainer/) | Real image, physical needle | Small studies, mixed ([PMID 37621802](https://doi.org/10.7759/cureus.42346), [PMID 37431346](https://doi.org/10.7759/cureus.40197)) | Share of time the needle tip stays visible separates novices from experts |
| [HeartWorks](https://surgicalscience.com/simulators/heartworks/) | 20 TTE / 28 TEE views, ~30 pathologies | Trial of 25 trainees: not significantly better than theatre teaching ([PMID 25986492](https://doi.org/10.1016/j.jtcvs.2015.04.032)) | 20-item view-recognition test, before and after |
| [ScanTrainer](https://surgicalscience.com/simulators/scantrainer/), [BodyWorks](https://surgicalscience.com/simulators/bodyworks/) | Haptics, case libraries | Score separation only; low relevance (ScanTrainer is mainly gynaecological) | — |

Ownership has changed: the four ultrasound products belong to Surgical Science since February 2025, and CAE
Healthcare is now Elevate Healthcare. Prices for most products were not published.

**What this means.** The learning evidence behind several paid products is thin: small, uncontrolled or
non-significant studies. A properly run pre/post study in Morocco would be a real contribution, and it is the only
way we may ever claim to teach better.

## 5. Reference engines and data we can use

| Tool | Licence | Allowed use for us | First comparison |
|---|---|---|---|
| [stanpumpR](https://github.com/StevenLShafer/stanpumpR) | MIT | Reuse with notice, or offline | Sevoflurane wash-in; it publishes its own [comparison with Gas Man](https://raw.githubusercontent.com/StevenLShafer/stanpumpR/master/inst/validation/VALIDATION.md) (0.64–2.9 % of peak) |
| [SimTIVA](https://github.com/luktinghin/simtiva) | GPL-3.0 | Offline reference only, no code | Effect-site TCI: effect-site concentration and infusion rate |
| [Pulse](https://pulse.kitware.com/_about_pulse.html) | Apache-2.0 | Reuse with notice, or offline; no supported browser build found | Disconnection: Vt, pressure, EtCO₂, SpO₂ |
| [AReS](https://github.com/ManuMerlo/AReS-Anesthesia-Response-Simulator) | MIT | Offline; check where parameters come from | Propofol + remifentanil: effect site, BIS |
| [AnestheSIM](https://github.com/izabirs/AnestheSIM) | MIT, data under VitalDB terms | Offline; no peer-reviewed results seen | Same VitalDB case: BIS error |
| [BioGears](https://github.com/BioGearsEngine/core) | Apache-2.0 | Offline | Propofol bolus: concentration, arterial pressure |
| [VitalDB](https://vitaldb.net/dataset/) | CC BY 4.0 plus a use agreement | Offline comparison; legal check before shipping clips | Inspired and expired sevoflurane in real cases |
| [SUNDIALS](https://sundials.readthedocs.io/en/latest/index.html) | BSD-3 | Reference solver | Tight-tolerance solution of our drug equations |
| [k-Wave](https://github.com/ucl-bug/k-wave) (LGPL-3.0), [MUST/SIMUS](https://www.biomecardio.com/MUST/) (LGPL), [Field II](https://field-ii.dk/) (restricted) | as listed | Offline production only | Echo from point and layered targets |
| [3D Slicer](https://download.slicer.org/), ITK, VTK, vtk.js | permissive | Offline or reuse | Anatomical depths |
| [OpenModelica](https://openmodelica.org/) | AGPL-3.0 or other modes | Offline | Circuit–lung model |

## 6. Free competitors and learning evidence

From each project's own README or site; none was run here, so features and validation are the authors' claims.

| Project | What it is | Licence | Validation they state | What it means for us |
|---|---|---|---|---|
| [Open Sim Lab](https://opensimlab.com/) | 256 scenarios (39 anaesthesia), no account, offline | MIT | Says no model validated against data; 0 of 3 clinician reviewers | Likely the closest rival for crises. We have far fewer scenarios. |
| [AnaSim](https://github.com/robchiral/AnaSim) | Adult anaesthesia: drugs, machine, ventilation, monitoring | Non-commercial | Comparison scripts on VitalDB and MOVER data (also used for calibration) | Ahead of us on drug breadth and real-data comparison. |
| [Open Vent Sim](https://github.com/fedebarra/open-vent-sim) | Anaesthesia machine and ICU ventilator, instructor console | MIT | Paper with resident feedback ([PMID 42458589](https://doi.org/10.1186/s41077-026-00467-2)); agreement with another simulator | Benchmark for teacher mode. |
| [Patient Monitor Engine](https://github.com/samhv-dev/patient-monitor-engine) | Physiology-linked monitor, scenarios, debrief | MIT | Publishes green, yellow and [red results](https://github.com/samhv-dev/patient-monitor-engine/blob/main/docs/guides/validation-summary.md) (96 / 33 / 27) | The reporting standard we should match. |
| [CAPNO Studio](https://capno.app) | Faculty-run monitor, 12 scenarios, debrief, offline | Apache-2.0 core | None shown | Benchmark for classroom use. |
| [Anesthesia Playground](https://anesthesia.guide/) | Drugs, ventilator, AI coaching, instructor dashboard | None detected | None found | Same space, English. |
| [Open Anesthesia Sim](https://github.com/stuthedew/open-anesthesia-sim) | Volatile uptake | Apache-2.0 | One test against Yasuda; documents a disagreement | Second reference for M3. |
| [SimTIVA](https://simtiva.app) | TCI/TIVA, offline, has a French manual file | GPL-3.0 | None stated | Ahead of our M4. |
| [Vitalis](https://github.com/pafolol/vitalis) | 3D emergency patient | None detected | Says not validated | Emergency medicine, not anaesthesia. |

- « Anesthesia Sub-I Simulation Lab », named in the audit, was **not found** under that name.
  « Interactive Anesthesia Education » is the page title of Anesthesia Playground.
- A few searches found no established free French anaesthesia simulator. That is not proof; do not claim to be the only one.

**What the education research says** (abstracts only):

| Finding | Source |
|---|---|
| Simulation against no teaching: large gains in knowledge (effect 1.20) and skills (about 1.1) | 609 studies, [PMID 21900138](https://doi.org/10.1001/jama.2011.1234) |
| What goes with better skills: range of difficulty (0.68), repeated practice (0.68, borderline), spread-out practice (0.66), interactivity (0.65), feedback (0.44) | 289 studies, [PMID 22938677](https://doi.org/10.3109/0142159X.2012.714886) |
| Mastery learning helps, evidence limited, takes more time | [PMID 23807104](https://doi.org/10.1097/ACM.0b013e31829a365d) |
| In anaesthesia, against other teaching: better behaviours (1.77) and skills (0.42), small effects on knowledge and patients | 77 studies, [PMID 24368556](https://doi.org/10.1093/bja/aet414) |
| High fidelity usually adds little (24 studies); a 2025 review of resuscitation manikins found a gain in scenario performance | [PMID 22616789](https://doi.org/10.1111/j.1365-2923.2012.04243.x), [PMID 40235928](https://doi.org/10.1016/j.resplu.2025.100940) |
| Spaced repetition improves test results (0.78) | 13 studies, [PMID 41601436](https://doi.org/10.1111/tct.70353) |

So for P2: graded difficulty, repetition, spacing, feedback and a mastery threshold come before more visual realism.

## 7. Where this changes the current plan

| Current plan | Audit proposes | Recommendation |
|---|---|---|
| P0 step 2 includes "add LICENSE and notices" | They exist | Accept: update them. |
| One shared patient arrives in P8, last | Start much earlier | Accept in two parts: design the shared state now; connect one thing first (M8 ventilation → gas exchange, closes F09). No rewrite; the single-topic rooms stay. |
| Next: P0 step 2, or P2 | A short stabilisation, then a stronger P2 | Accept. |
| Tests are internal | Add independent references (a third "verification factory") | Accept: it is the biggest gap. |
| Reviewers recruited alongside | Make it immediate | Accept. Only you can contact people. |
| Keep every Gemini item | Keep them, build only what has evidence | Both hold: nothing is removed; evidence decides the order. |

## 8. Plan: smallest sequence that raises quality

Each step is its own pull request, merged only with your yes.

| Step | Content | Done when |
|---|---|---|
| **1. Fix what is wrong** | Daily limit; save misses at once; balance answer lengths; reviewer record (name, role, date, question version; badge needs two) and milestone field; M1 fixed time step; notices; bundle check on pull requests; the two screen text/layout bugs; touch targets; finish French clean-up | A test fails for each defect before its fix and passes after |
| **2. Prove the numbers** | `npm run benchmark`: reference files with source, tolerance and result, failures shown, not hidden. M3 against published Gas Man settings and stanpumpR; M4 against SimTIVA traces; M1 compliance/resistance recovery. Browser tests for every room, desktop and phone, including update and offline | A public results table, with misses listed |
| **3. One patient, first link** | Short design note; shared patient state; M8 ventilation changes PaO₂ and PaCO₂ | F09 passes |
| **4. Flagship machine (P2)** | Three depth levels; 14 faults plus a hidden one; room of errors; predict → practise → blind case → debrief; teacher mode | Credibility file filled; two reviewers; pilot protocol ready |
| **Alongside** | Recruit two anaesthetists and one ISPITS teacher; get their real machine models | Names in the claim registry |

No claim of being better than any product until step 4 is reviewed and a study shows it.

## 9. What only you can do

- Ask two Moroccan anaesthetists and one ISPITS teacher to review. Their time is the one thing code cannot replace.
- Find out which anaesthesia machines the training hospitals use.
- Decide whether you accept registering to VitalDB's use agreement when we reach it.
