# Clinical review pack

Generated 2026-12-09. One checklist per module; each takes about an hour.

## What the statuses mean

- **SOURCED** — checked against a primary source that was actually opened (paper, label, standard).
- **TO VERIFY** — standard textbook or label knowledge, entered without opening the source. Probably
  right, but it has not been checked. Dosing lines in this group matter most.
- **ILLUSTRATIVE** — a shape or number chosen by the simulator to make a mechanism visible. It should
  teach the idea correctly, but it is not measured data.

## Modules

| Checklist | Claims | Sourced | To verify | Illustrative |
|---|---|---|---|---|
| [M1 + M2 — Anaesthesia workstation, ventilation & capnography](M1-M2.md) | 28 | 20 | 2 | 6 |
| [M3 — Volatile agents, low flow & climate](M3.md) | 16 | 10 | 1 | 5 |
| [M4 — Propofol / remifentanil TCI, EEG & BIS](M4.md) | 15 | 7 | 4 | 4 |
| [M5 — Neuromuscular monitoring & reversal](M5.md) | 15 | 13 | 0 | 2 |
| [M6 — Ultrasound-guided block, LAST & cardiac loops](M6.md) | 21 | 14 | 0 | 7 |
| [M7 — Thoracic & lumbar epidural](M7.md) | 13 | 10 | 0 | 3 |
| [M8 — Bronchoscopy & double-lumen tube](M8.md) | 17 | 10 | 0 | 7 |
| [M9 — Crisis management](M9.md) | 46 | 39 | 0 | 7 |
| [M10 — Pre-operative assessment](M10.md) | 52 | 51 | 0 | 1 |
| [M11 — Official curriculum & library](M11.md) | 80 | 80 | 0 | 0 |
| [Cours — Les halogénés et le protoxyde d’azote](cours-volatils.md) | 55 | 55 | 0 | 0 |
| [Cours — L’anesthésie intraveineuse](cours-iv.md) | 48 | 48 | 0 | 0 |
| [Cours — Conduire une anesthésie générale](cours-deroulement.md) | 56 | 56 | 0 | 0 |
| [Cours — Les voies aériennes de l’adulte](cours-airway.md) | 53 | 53 | 0 | 0 |
| [Cours — Les crises au bloc opératoire](cours-crises.md) | 63 | 63 | 0 | 0 |
| [Cours — Fiches médicaments (RCP)](cours-medicaments.md) | 301 | 300 | 0 | 1 |
| [Cours — Dose maximale d’anesthésiques locaux (poids et terrain)](cours-medicaments-al.md) | 7 | 7 | 0 | 0 |
| [Cours — Études marocaines utilisées dans l’enseignement](cours-etudes-maroc.md) | 8 | 8 | 0 | 0 |
| [Cours — Réanimation : gaz du sang, choc, sepsis, SDRA, intoxications](cours-rea.md) | 73 | 73 | 0 | 0 |
| [Cours — Soins infirmiers en réanimation : box, voies aériennes, drains, pousse-seringues](cours-soins-rea.md) | 24 | 24 | 0 | 0 |
| [Cours — Liquides, électrolytes et équilibre acide-base : solutés, remplissage et électrolytes](cours-liquides.md) | 41 | 41 | 0 | 0 |
| [Cours — Anesthésie selon le terrain et chez l’enfant](cours-terrain.md) | 52 | 52 | 0 | 0 |
| [Cours — Évaluer et traiter la douleur](cours-douleur.md) | 61 | 61 | 0 | 0 |
| [Cours — Pathologies médicales, infectieuses et chirurgicales](cours-pathologies.md) | 49 | 49 | 0 | 0 |
| [Cours — Qualité, sécurité et situations d’exception](cours-qualite.md) | 45 | 45 | 0 | 0 |

## How corrections flow back

1. Reviewer fills the checklist (print, PDF or reply by message), or uses **Report a mistake** in the app.
2. The maintainer updates `src/standards/claimRegistry.ts` (status, source, `reviewedBy`) and the value in code.
3. `npm run review:docs` regenerates these files.
