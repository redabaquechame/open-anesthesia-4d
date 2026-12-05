/**
 * Limits of the local anaesthetic calculator (adult) and its arithmetic.
 * For each agent the limit is the LOWER of two references, and the screen says which one applies:
 *  - the French label's absolute adult limit for the technique (claims rx-*);
 *  - a per-kilogram maximum × the patient's weight (lidocaine: US label 4,5 mg/kg, the more cautious of the
 *    two sources the app holds; bupivacaine and ropivacaine: review Table 1, claim la-review-max-per-kg).
 * Pregnancy halves the lidocaine epidural limit, as the French label says (rx-lidocaine-dose-2).
 * scripts/sanity/drugs.ts checks that every number appears in its claim's French text.
 * The sum of fractions is the tool's method (claim rx-la-calc-method).
 */
export type Technique = 'infiltration' | 'bloc' | 'peridurale';

export const TECHNIQUES: { id: Technique; label: string }[] = [
  { id: 'infiltration', label: 'Infiltration' },
  { id: 'bloc', label: 'Bloc plexique ou tronculaire' },
  { id: 'peridurale', label: 'Péridurale' },
];

export interface LabelLimit {
  mg: number;
  claim: string;
  kind: string;
}

export interface PerKg {
  mgPerKg: number;
  /** Absolute ceiling the same source gives next to the per-kg figure (« en général pas plus de… », « (200 mg) »). */
  maxMg: number;
  claim: string;
  source: string;
}

export const LA_LIMITS: Record<
  'lidocaine' | 'bupivacaine' | 'ropivacaine',
  { name: string; concentrations: number[]; limits: Partial<Record<Technique, LabelLimit>>; perKg: PerKg; elderlyClaim: string }
> = {
  lidocaine: {
    name: 'Lidocaïne sans adrénaline',
    concentrations: [10, 20],
    limits: {
      infiltration: { mg: 200, claim: 'rx-lidocaine-maxDose-1', kind: 'dose maximale du RCP français' },
      bloc: { mg: 400, claim: 'rx-lidocaine-maxDose-2', kind: 'dose maximale du RCP français' },
      peridurale: { mg: 400, claim: 'rx-lidocaine-maxDose-2', kind: 'dose maximale du RCP français' },
    },
    perKg: { mgPerKg: 4.5, maxMg: 300, claim: 'cr-la-label-lidocaine-limits', source: 'notice américaine, adulte sain, en général pas plus de 300 mg ; la revue de 2018 donne 5 mg/kg et 350 mg' },
    elderlyClaim: 'la-label-lidocaine-elderly',
  },
  bupivacaine: {
    name: 'Bupivacaïne',
    concentrations: [2.5, 5],
    limits: {
      infiltration: { mg: 150, claim: 'rx-bupivacaine-maxDose-1', kind: 'première injection, au plus, RCP français' },
      bloc: { mg: 150, claim: 'rx-bupivacaine-maxDose-1', kind: 'première injection, au plus, RCP français' },
      peridurale: { mg: 150, claim: 'rx-bupivacaine-maxDose-1', kind: 'première injection, au plus, RCP français' },
    },
    perKg: { mgPerKg: 2, maxMg: 175, claim: 'la-review-max-per-kg', source: 'revue de 2018, tableau 1, au plus 175 mg' },
    elderlyClaim: 'la-label-bupivacaine-elderly',
  },
  ropivacaine: {
    name: 'Ropivacaïne',
    concentrations: [2, 7.5, 10],
    limits: {
      infiltration: { mg: 200, claim: 'la-review-max-per-kg', kind: 'plafond proposé sans adrénaline (revue de 2018, tableau 1)' },
      bloc: { mg: 300, claim: 'rx-ropivacaine-dose-2', kind: 'dose unique bien tolérée en bloc du plexus brachial selon le RCP français, pas un maximum' },
      peridurale: { mg: 250, claim: 'rx-ropivacaine-dose-1', kind: 'dose unique bien tolérée selon le RCP français, pas un maximum' },
    },
    perKg: { mgPerKg: 3, maxMg: 200, claim: 'la-review-max-per-kg', source: 'revue de 2018, tableau 1, au plus 200 mg' },
    elderlyClaim: 'la-review-elderly',
  },
};

export type AgentId = keyof typeof LA_LIMITS;
export const LA_AGENTS = Object.keys(LA_LIMITS) as AgentId[];

/** Adult tool: below this weight the screen sends the user elsewhere. */
export const MIN_WEIGHT_KG = 30;
export const MAX_WEIGHT_KG = 200;

export interface Patient {
  weightKg: number;
  pregnant: boolean;
}

export interface AppliedLimit {
  mg: number;
  /** Which reference is the lower one. */
  by: 'label' | 'weight';
  label?: LabelLimit & { halved: boolean };
  weightMg: number;
  /** Per-kg × weight before the source's absolute ceiling. */
  rawWeightMg: number;
  /** True when the absolute ceiling, not the per-kg product, set weightMg (audit 2026-12-04: ropivacaine 300 mg at 100 kg). */
  weightCapped: boolean;
}

/** The limit that applies to one agent for this technique and patient: the lower of label and weight. */
export function appliedLimit(id: AgentId, technique: Technique, p: Patient): AppliedLimit {
  const a = LA_LIMITS[id];
  const base = a.limits[technique];
  // French label: « En obstétrique, pour l’anesthésie péridurale il est recommandé de diminuer la dose de moitié. »
  const halved = !!base && p.pregnant && id === 'lidocaine' && technique === 'peridurale';
  const label = base ? { ...base, mg: halved ? base.mg / 2 : base.mg, claim: halved ? 'rx-lidocaine-dose-2' : base.claim, halved } : undefined;
  const rawWeightMg = Math.max(0, a.perKg.mgPerKg * (Number.isFinite(p.weightKg) ? p.weightKg : 0));
  const weightCapped = rawWeightMg > a.perKg.maxMg;
  const weightMg = weightCapped ? a.perKg.maxMg : rawWeightMg;
  if (label && label.mg <= weightMg) return { mg: label.mg, by: 'label', label, weightMg, rawWeightMg, weightCapped };
  return { mg: weightMg, by: 'weight', label, weightMg, rawWeightMg, weightCapped };
}

/** mg of each agent and its fraction of the limit that applies; the fractions are added (rx-la-calc-method). */
export function laFractions(technique: Technique, doses: Record<AgentId, { mgPerMl: number; ml: number }>, p: Patient) {
  const parts = LA_AGENTS.map((id) => {
    const mg = Math.max(0, doses[id].ml) * doses[id].mgPerMl;
    const limit = appliedLimit(id, technique, p);
    const fraction = mg > 0 && Number.isFinite(limit.mg) && limit.mg > 0 ? mg / limit.mg : 0;
    return { id, mg, limit, fraction };
  });
  return { parts, total: parts.reduce((t, x) => t + x.fraction, 0) };
}

/** Every claim the calculator shows or uses (for the sanity checks). */
export const LA_CALC_CLAIMS = [
  'rx-la-calc-method',
  'rx-lidocaine-dose-2',
  'la-review-low-weight',
  'la-review-lean-weight',
  'la-review-pregnancy',
  'la-review-elderly',
  ...LA_AGENTS.flatMap((id) => [...Object.values(LA_LIMITS[id].limits).map((l) => l!.claim), LA_LIMITS[id].perKg.claim, LA_LIMITS[id].elderlyClaim]),
];
