/** Every practice lab used by a lesson. The screen components are keyed on this list. */
export const LAB_IDS = ['ventilation', 'low-flow', 'find-fault'] as const;
export type LabId = (typeof LAB_IDS)[number];
