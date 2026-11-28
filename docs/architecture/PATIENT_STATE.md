# One patient across the rooms

## Today

| Room | Where its patient lives | What it owns |
|---|---|---|
| M1 machine | `App.tsx` defaults | VO₂, VCO₂ (now from `INTEGRATED_PATIENT`), lung R and C |
| M3 volatiles | module state | weight, ventilation and cardiac output scales, shunt |
| M4 TCI | four avatars in `aivocEegKernel.ts` | age, weight, height, sex |
| M5 relaxants | module state | weight, renal failure |
| M8 airway | `INTEGRATED_PATIENT` + sliders | height; haemoglobin, VO₂, VCO₂, cardiac output, dead space |
| M9 crises | per scenario | case weight and scripted vital signs |

## Target

`src/patient/patientState.ts` holds one `PatientState`. A room reads the fields it needs and never keeps a
second definition of the same quantity. Rooms that teach one mechanism may still let the learner change a field,
but they start from the shared value.

Two layers, kept apart:

1. **Who the patient is** (`PatientState`): size, age, blood, metabolism, baseline heart and lungs.
2. **What is happening to them** (not built yet): drug amounts, ventilation, shunt, circulation, temperature.
   Each kernel will read and write only its own part, at fixed time steps on `SimClock`.

## Migration order

Each step is one pull request with a test that two rooms agree.

| Step | Link | Test |
|---|---|---|
| 1 (done) | Ventilation → PaCO₂ → PaO₂ in M8; M1 metabolism from the shared patient | same VCO₂ in M1 and M8; PaCO₂ follows ventilation |
| 2 | M1 circuit delivers inspired agent and ventilation to M3 | same FA for the same dial and fresh gas |
| 3 | M3 and M4 share weight, age and cardiac output | changing cardiac output moves both |
| 4 | M5 shares weight and renal function | sugammadex rule follows the shared patient |
| 5 | M9 vital signs come from these kernels for one crisis (disconnection), replacing its script | adversarial test: removing the cause restores the signs |

Not planned before step 5: a whole-body engine. Pulse (Apache-2.0) is the reference to compare against.
