# Open Anesthesia 4D — Transparent Reality Lab

Free, zero-login, offline-capable web simulator for anaesthesia teaching and residency training:
a see-through 3D workstation (layout of a machine used in Moroccan hospitals, no logos) with six ventilator drive types, a circle breathing
system with live gas particles, two-compartment lungs, and a 50 Hz bedside monitor (airway
pressure, flow, capnography), alongside 14 additional clinical, procedural, and revision rooms.

> Educational simulator only. Not a medical device. Not for patient care decisions.
> Clinical claims have AI-assisted source comparison only (`0 / 830` clinician-reviewed to date).

## Run it

```bash
npm install
npm run dev
```

## Publish it free on GitHub Pages

1. Create a repository on GitHub and push to its `main` branch.
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs all verification gates and publishes `./dist` automatically.

## What is live (15 modules across 5 rooms)

- **M1 + M2** (`m1-workstation`) — 3D workstation laid out after the Mindray WATO EX-65 manual (no logos), ventilation, capnography, 10 injectable faults, blind "mystery fault" mode, SFAR / ASA 2008 checkouts, and the Mapleson A–F table
- **M3** (`m3-volatile-eco`) — volatile uptake & distribution (multi-compartment simulator model), `D/(1−D)` vapor consumption, N₂O MAC additivity, vaporizer misfill, low-flow O₂/argon balance on a concentrator, and CO₂e counter (IPCC AR6 & Sulbaek Andersen GWP values)
- **M4** (`m4-aivoc-eeg`) — propofol TCI (Marsh, Schnider with James LBM held at its peak, Eleveld with Q2/Q3 maturation) + Minto remifentanil, simulated EEG/DSA, and smoothed BIS
- **M5** (`m5-nmj-tof`) — TOF / PTC at corrugator vs adductor pollicis, rocuronium, and sugammadex
- **M6** (`m6-ultrasound-cardiac`) — 3D→2D supraclavicular ultrasound slicer with depth/bone beam attenuation on the needle, LAST checklist, and valvular P–V loops
- **M7** (`m7-neuraxial-spine`) — thoracic vs lumbar epidural on digitised human anatomy with loss of resistance and virtual C-arm
- **M8** (`m8-bronchoscopy-dlt`) — bronchoscope view and left double-lumen tube positioning with steady-state alveolar/Berggren shunt gas exchange
- **M9** (`m9-crisis`) — acute crisis drills (MH, LAST, anaphylaxis, arrest, PPH, eclampsia, CICO) and medication shortage substitutions
- **M10** (`m10-preop`) — preoperative risk scores, midnight-safe fasting calculator, and air-test cases
- **M11** (`m11-parcours`) — Morocco curriculum & competency portfolio (ISPITS, SMAAR / MBACC) plus international programme links
- **M12** (`m12-revision`) — FSRS-6 spaced repetition and mock residency exams
- **M13** (`m13-room`) — Room of Errors workstation safety hunt
- **M14** (`m14-courses`) — guided interactive courses with diagnostic pre-tests, calculations, and labs
- **M15** (`m15-protocols`) — routine OR checklists and local unit notes
- **M16** (`m16-drugs`) — Moroccan AMMPS-linked drug cards, Drug Comparison notes, and Local Anaesthetic cumulative toxicity calculator
- Evidence drawer (peer-reviewed sources with DOIs), printable debrief cards, offline xAPI queue (IndexedDB), QR / link sharing, 4 interface locales (`fr-FR`, `fr-CA`, `en-INT`, `ar-MA`), 3 regional gas colour standards

Moodle LTI 1.3 is **not** supported: an LTI 1.3 tool needs a server for its OIDC/JWT launch,
and this is a static site.

## Verification & Quality Gates

- `npm run typecheck` — strict TypeScript check (`tsc -b`)
- `npm run sanity` — headless physics, clinical formula, storage, trust, and repo hygiene checks
- `npm run adversarial` — regression tests for previously reproduced clinical/physics/audit defects
- `npm run benchmark` — model benchmarks (`src/benchmarks/results.json` & `docs/benchmarks/RESULTS.md`, published with misses intact)
- `npm run review:docs` — regenerates clinician review checklists in `docs/clinical-review/` from `allClaims`
- `npm run build` — production Vite build + PWA precache generation
- `npm run check:bundle` — verifies first-load bundle stays under the `365 KiB` gzip budget

## License

Apache-2.0 for application source code written for this project (`LICENSE` and `NOTICE`).
3D anatomy models (`public/models/anatomy/`, BodyParts3D CC BY-SA 2.1 JP), bundled IBM Plex fonts
(SIL OFL 1.1), and cited clinical guidelines/labels keep their own licences and terms: see `NOTICE`
and `THIRD_PARTY_NOTICES.md`.
