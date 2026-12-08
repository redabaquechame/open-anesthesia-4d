# Open Anesthesia 4D — project rules

Free, zero-login, offline-first PWA that teaches anaesthesia workstation physics, pharmacology, regional
anatomy, and crisis response with Three.js scenes and pure TypeScript kernels. Vite 6 + React 19 +
TypeScript + Tailwind 4 + three.js. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on
every push to `main`.

## Commands
- `npm run dev` — local dev server (add `-- --host` to test on a phone on the same Wi-Fi)
- `npm run typecheck` — strict TypeScript check (`tsc -b`)
- `npm run sanity` — headless physics, dosing, storage, trust, and repo checks (must all PASS)
- `npm run adversarial` — adversarial regression suite (`scripts/adversarial/run.ts`)
- `npm run benchmark` — public model benchmarks (`src/benchmarks/suite.ts` → `src/benchmarks/results.json` & `docs/benchmarks/RESULTS.md`)
- `npm run review:docs` — regenerate clinician review checklists in `docs/clinical-review/`
- `npm run build` — type-check (`tsc -b`) then production build into `dist/`
- `npm run check:bundle` — assert first-load JS/CSS stays under `365 KiB` gzip

## Layout
- `src/physics/circuitLungKernel.ts` — M1/M2 circuit + lung physics. Pure TS, no DOM; runs in `physicsWorker.ts` at 50 Hz snapshots (200 Hz substeps).
- `src/components/MachineStateStrip.tsx` — M1 flat schematic of the bellows or piston, the two valves and the bag; reads snapshots, never computes physics. No 3D machine in M1 (owner's request, 8 Dec 2026).
- `src/components/BedsideMonitorCanvas.tsx` — 2D monitor (Paw / flow / capnogram).
- `src/physics/volatileKineticsKernel.ts` (M3), `src/physics/aivocEegKernel.ts` (M4), `src/physics/cardiovascularKernel.ts` (M6).
- `src/modules/` — all 15 modules (`M1_M2` lives in `App.tsx`, plus lazy-loaded `m3-volatile-eco` through `m16-drugs` via `src/modules/ModuleRouter.tsx` and `MODULES_META` in `App.tsx`). Each 3D/canvas module owns its renderer and must dispose it (plus listeners/`ResizeObserver`) on unmount.
- `src/standards/` — gas colour standards, agents, checklists, UI glossary (`fr-FR`, `fr-CA`, `en-INT`, `ar-MA`), `claimRegistry.ts`, `claimFr.ts`, `allClaims.ts`, `courseClaims/`.
- `src/evidence/evidenceRegistry.ts` — sources shown in the Evidence drawer.
- `src/benchmarks/suite.ts` — benchmark harness comparing M1/M3/M4/M5/M8 against published literature and reference models.
- `src/revision/formats/` — exam formats (QRM, QROC, EDAIC true/false, ordering, progressive cases, FMPC résidanat essay) with official scoring (`sources.ts` cites each rule). `src/revision/flaws.ts` + `flawBaseline.ts`: item-writing flaw scan; the baseline may only shrink.
- `src/utils/lmsAndDebrief.ts` — printable debrief card (Blob URL with CSP) and offline xAPI queue in IndexedDB.

## Clinical content & licensing rules
- This is an educational simulator, not a medical device. Keep the disclaimer banner.
- No logos, brand markings or manufacturer colour schemes on 3D equipment (`THIRD_PARTY_NOTICES.md §4`). M1 no longer shows a 3D machine (owner's request, 8 Dec 2026; the Mindray model of PR 45 was removed). Apache-2.0 (`LICENSE`/`NOTICE`) applies to project code only, while BodyParts3D (CC BY-SA 2.1 JP), fonts (SIL OFL 1.1), and cited clinical texts retain their own terms.
- Every evidence entry needs a real source that was actually opened (PubMed PMID/DOI or the standard itself). Never attach an equation or claim to a paper that does not contain it; label derived formulas "Simulator model".
- Values not yet checked against the primary text carry `unverified: true` or a `VERIFY` comment. Do not remove those markers without checking.
- Every clinical number shown in the UI has an entry in `src/standards/claimRegistry.ts` / `allClaims.ts` (`sourced` / `from-memory` / `illustrative`). Change a status to `sourced` only after opening the source; then run `npm run review:docs`.
- Still unverified (keep the flags; re-checked 2026-11-27): muscle/fat partitions and all enflurane tissue values (`VOLATILE_AGENT_DATA_UNVERIFIED`), Eleveld gamma low/high (paper equation vs Table 3), Eleveld clearance maturation (not implemented; the m4-eleveld claim says so), Schnider and Minto covariate equations and James LBM (abstracts only; secondary sources agree), Marsh ke0 0.26 (Diprifusor), CSA gas colours and vacuum/AGSS pipe colours, current ISO 80601-2-13 limits, PTC/TOF details beyond GCRP 2023, 2 Hz filter illustration, illustrative drug prices. DLT per-lumen IDs and bronchial-limb OD are `illustrative` (manufacturers publish one limiting ID).
- Checked: AR6 and Sulbaek Andersen 2012 GWP, MAC / blood:gas / SVP / density (US labels), brain:blood (Yasuda 1989), MAC at 40 years incl. N₂O 104 % (meta-analysis, `vol-mac40-meta-analysis`), Eleveld (full text; Q2/Q3 maturation included), Marsh PK, Al-Sallami, SFAR checkout values, ASA 2008 (≥ 50 psig), PTC spacing ≥ 2 min, Rüggeberg 2026 fasting. M8 roll shift uses Yoon 2005 (6.3 mm).
- Simulator safeguards and derivations (not from a paper, labelled in code): James LBM held at the peak of its parabola; M3 vapour volume FGF·d/(1 − d); M8 shunt uses the algebra of Berggren + Fick, CaO₂ = Cc′O₂ − s/(1 − s)·V̇O₂/(10·Q̇t).
- After changing any kernel or content registry, run `npm run review:docs`, `npm run benchmark`, `npm run typecheck`, `npm run sanity`, `npm run adversarial`, `npm run build`, and `npm run check:bundle`.
