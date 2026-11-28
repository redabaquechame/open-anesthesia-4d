/**
 * The shared patient (first link).
 *
 * Today each room still owns most of its patient; this file is the single definition that rooms move
 * to one by one, so that two rooms modelling the same thing agree. Design and migration order:
 * docs/architecture/PATIENT_STATE.md.
 *
 * Connected so far: M8 (airway and one-lung ventilation) and, for metabolism, the M1 defaults.
 */
export interface PatientState {
  weightKg: number;
  heightCm: number;
  ageYears: number;
  sex: 'M' | 'F';
  /** Haemoglobin, g/dL. */
  hb: number;
  /** Oxygen consumption and CO2 production, mL/min (anaesthetised adult, Simulator model). */
  vo2MlMin: number;
  vco2MlMin: number;
  cardiacOutputLpm: number;
  /** Anatomical dead space, mL (claim m1-dead-space). */
  deadSpaceMl: number;
}

/** Reference adult used when a room does not let the learner change the patient. */
export const INTEGRATED_PATIENT: PatientState = {
  weightKg: 70,
  heightCm: 170,
  ageYears: 35,
  sex: 'M',
  hb: 13.5,
  vo2MlMin: 250,
  vco2MlMin: 200,
  cardiacOutputLpm: 5,
  deadSpaceMl: 150,
};
