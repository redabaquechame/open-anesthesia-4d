# Benchmark: Anaesth-AI (anaesthesia-ai.com), checked 3 Dec 2026

The owner's brother praises this platform. The goal is to be **better for our users** (ISPITS anaesthesia students, residents, Moroccan theatres working by protocol), not to copy it.

## What it is
- Author: Dr Ahmed Elsonbaty, consultant cardiac anaesthetist (Jeddah), assistant professor (Cairo). English only, UK/US sources.
- Gate: "for licensed anaesthesia professionals only"; not intended for "students without supervision".
- Content is fixed rule-based text (the about page says « LLM-assisted synthesis »). The only live AI part is optional image reading with the user's own Groq key.
- Breadth: plan generator for 360 operations and 191 procedures outside theatre, 38 crisis cards, calculators (blood gas, ROTEM/TEG, PCA, local anaesthetic maximum dose), 7 risk scores, logbook, PDF, WHO checklist. Google Analytics and Clarity tracking.

## Test case run on 3 Dec 2026
Woman, 32 years, 70 kg, 160 cm, ASA II, laparoscopic cholecystectomy, no labs.
- Good: one-screen plan (problems first, technique, doses for this weight, reversal by depth, extubation criteria); clear pneumoperitoneum summary.
- Neostigmine: card says "maximum 0.07 mg/kg or 5 mg", the bullet below says "cap at 3 mg total" and "use for atracurium/cisatracurium" while the plan uses rocuronium. The French label (our card) says 0.04–0.05 mg/kg, never above 0.06 mg/kg.
- Glycopyrrolate IV proposed with neostigmine. The AMMPS list (searched 3 Dec 2026) has glycopyrronium only as inhalers: no injectable form. Moroccan theatres use atropine.
- Propofol 84–105 mg dosed on lean body weight (42 kg) for a BMI-27 patient; the French label gives 1.5–2.5 mg/kg for adults under 55.
- MH card uses IV dantrolene; AMMPS lists dantrolene only as 25 mg capsules (our « si un médicament manque » block already says so).

## Where it is ahead of us
1. A named anaesthetist stands behind it. We have no named reviewer.
2. 38 crisis cards (we have 8 drills).
3. Patient-specific plan per operation.
4. Blood gas, ROTEM/TEG, children's doses, 7 risk scores.
5. Product polish: logbook, PDF, install prompt, user feedback loop.

## Where we are ahead, for our users
1. French, Morocco first: AMMPS availability, Fès CHU sheets, SMAAR, « si un médicament manque ». It proposes drugs not sold in Morocco.
2. Exams: ISPITS modules, résidanat, courses, 330 questions, mastery tests. It has no questions.
3. Simulators: machine and circuit, curares/TOF, TCI, ultrasound block, crisis drills with consequences.
4. Every number points to an opened source with the exact sentence, and automatic checks test them. It names guidelines; contradictions like the neostigmine one would fail our checks.
5. No gate, no tracking, offline.

## What we do to be better (folded into PLAN_FINALISATION.md)
1. Trust without depending on a reviewer: every line already shows the exact sentence of the official text; extend this to every room, and publish the automatic checks (numbers against sources, no contradictions) as a public page. Keep « 0 relue par un clinicien » honest.
2. Crises: from 8 towards the full SFAR aides-cognitives set, each with a drill and the Moroccan shortage block (step 3).
3. « Préparer mon patient »: a sourced pre-op to induction sheet for the common Moroccan operations (caesarean, cholecystectomy, hernia, fracture, thyroid, TURP…), French doses, Moroccan drugs, as a teaching case with questions (step 5).
4. Calculators: blood gas, then ROTEM/TEG, children's doses, more risk scores (steps 3, 5, 11).
5. Logbook and printable sheet for stages (step 11).
