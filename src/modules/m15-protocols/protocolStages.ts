/** Pure helper for the Protocoles room (no DOM), checked by scripts/sanity. */
import type { CrisisAction, CrisisProtocol } from '../m9-crisis/crisisTypes';

/** Stages from the actions' phases; actions without a phase go to « à tout moment » (critical) or « selon la situation ». */
export function protocolStages(p: CrisisProtocol): { title: string; actions: CrisisAction[] }[] {
  const phased = p.actions.filter((a) => a.phase !== undefined);
  const phases = [...new Set(phased.map((a) => a.phase as number))].sort((a, b) => a - b);
  const stages = phases.map((ph, i) => ({ title: `Étape ${i + 1}`, actions: phased.filter((a) => a.phase === ph) }));
  const anytime = p.actions.filter((a) => a.phase === undefined && a.critical);
  const optional = p.actions.filter((a) => a.phase === undefined && !a.critical);
  if (anytime.length) stages.push({ title: 'À tout moment, dès que c’est indiqué', actions: anytime });
  if (optional.length) stages.push({ title: 'Selon la situation', actions: optional });
  return stages;
}
