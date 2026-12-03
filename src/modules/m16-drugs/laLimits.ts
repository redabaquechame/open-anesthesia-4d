/**
 * Limits of the local anaesthetic calculator (adult, French product labels) and its arithmetic.
 * Each limit names the claim that states it; scripts/sanity/drugs.ts checks that the number appears in
 * the claim's French text. The sum of fractions is the tool's method (claim rx-la-calc-method).
 */
export type Technique = 'infiltration' | 'bloc' | 'peridurale';

export const TECHNIQUES: { id: Technique; label: string }[] = [
  { id: 'infiltration', label: 'Infiltration' },
  { id: 'bloc', label: 'Bloc plexique ou tronculaire' },
  { id: 'peridurale', label: 'Péridurale' },
];

/** Limit in mg per agent and technique, with the claim that states it and how the label words it. */
export const LA_LIMITS: Record<
  'lidocaine' | 'bupivacaine' | 'ropivacaine',
  { name: string; concentrations: number[]; limits: Partial<Record<Technique, { mg: number; claim: string; kind: string }>> }
> = {
  lidocaine: {
    name: 'Lidocaïne sans adrénaline',
    concentrations: [10, 20],
    limits: {
      infiltration: { mg: 200, claim: 'rx-lidocaine-maxDose-1', kind: 'dose maximale' },
      bloc: { mg: 400, claim: 'rx-lidocaine-maxDose-2', kind: 'dose maximale' },
      peridurale: { mg: 400, claim: 'rx-lidocaine-maxDose-2', kind: 'dose maximale' },
    },
  },
  bupivacaine: {
    name: 'Bupivacaïne',
    concentrations: [2.5, 5],
    limits: {
      infiltration: { mg: 150, claim: 'rx-bupivacaine-maxDose-1', kind: 'première injection, au plus' },
      bloc: { mg: 150, claim: 'rx-bupivacaine-maxDose-1', kind: 'première injection, au plus' },
      peridurale: { mg: 150, claim: 'rx-bupivacaine-maxDose-1', kind: 'première injection, au plus' },
    },
  },
  ropivacaine: {
    name: 'Ropivacaïne',
    concentrations: [2, 7.5, 10],
    limits: {
      bloc: { mg: 300, claim: 'rx-ropivacaine-dose-2', kind: 'dose unique bien tolérée (plexus brachial), pas un maximum' },
      peridurale: { mg: 250, claim: 'rx-ropivacaine-dose-1', kind: 'dose unique bien tolérée, pas un maximum' },
    },
  },
};

export type AgentId = keyof typeof LA_LIMITS;
export const LA_AGENTS = Object.keys(LA_LIMITS) as AgentId[];

/** mg of each agent and its fraction of the limit for the technique; agents without a limit count 0. */
export function laFractions(technique: Technique, doses: Record<AgentId, { mgPerMl: number; ml: number }>) {
  const parts = LA_AGENTS.map((id) => {
    const mg = Math.max(0, doses[id].ml) * doses[id].mgPerMl;
    const limit = LA_LIMITS[id].limits[technique];
    return { id, mg, limit, fraction: limit && mg > 0 ? mg / limit.mg : 0 };
  });
  return { parts, total: parts.reduce((t, p) => t + p.fraction, 0) };
}
