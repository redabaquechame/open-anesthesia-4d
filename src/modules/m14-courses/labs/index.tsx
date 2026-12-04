import type { ComponentType } from 'react';
import { FlaskConical } from 'lucide-react';
import type { LabId } from '../../../courses/labIds';
import { PANE } from '../../../revision/QuestionCard';
import { FaultLab, LowFlowLab, VentilationLab } from './machine';
import { EconomyLab, WakeLab, WashinLab } from './volatils';
import { DosingLab, DurationLab } from './iv';
import { BloodGasLab } from './rea';
import type { LabProps } from './shared';

/** One entry per lab id: TypeScript refuses a lab without a screen. */
const LABS: Record<LabId, { title: string; Component: ComponentType<LabProps> }> = {
  ventilation: { title: 'Atelier sur la physique du circuit', Component: VentilationLab },
  'low-flow': { title: 'Atelier sur la physique du circuit', Component: LowFlowLab },
  'find-fault': { title: 'Atelier sur la physique du circuit', Component: FaultLab },
  'vol-washin': { title: 'Atelier : monter l’anesthésie', Component: WashinLab },
  'vol-economy': { title: 'Atelier : bas débit et consommation', Component: EconomyLab },
  'vol-wake': { title: 'Atelier : le réveil', Component: WakeLab },
  'iv-dosing': { title: 'Atelier : doser le propofol selon le patient', Component: DosingLab },
  'iv-duration': { title: 'Atelier : la décroissance selon la durée', Component: DurationLab },
  'blood-gas': { title: 'Atelier : lire un gaz du sang devant des bicarbonates bas', Component: BloodGasLab },
};

export function Lab({ id, done, onSuccess }: { id: LabId; done: boolean; onSuccess: () => void }) {
  const { title, Component } = LABS[id];
  return (
    <div className={`${PANE} p-4 space-y-3`}>
      <h4 className="text-sm font-semibold text-white inline-flex items-center gap-1.5">
        <FlaskConical className="w-4 h-4" /> {title} {done && <span className="text-emerald-300">· validé</span>}
      </h4>
      <Component onSuccess={onSuccess} />
    </div>
  );
}
