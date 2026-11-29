import { useMemo, useState } from 'react';
import { DOSE_CHOICES, EXPECTED, monitorView, reversalCase, reverse, WHY, type DoseChoice } from '../../../courses/curares/labs';
import { fmt } from '../../../courses/helpers';
import { rngFor } from '../../../lesson/roomOfErrors';
import { BTN, BTN_OFF, BTN_ON } from '../../../revision/QuestionCard';
import { ModelLimits } from './ModelLimits';
import { newSeed, ReadingGrid, Verdict, type LabProps } from './shared';

const NEEDED = 3;

export function ReversalLab({ onSuccess }: LabProps) {
  const [s, setS] = useState(newSeed);
  const c = useMemo(() => reversalCase(rngFor(s)), [s]);
  const view = monitorView(c);
  const [choice, setChoice] = useState<DoseChoice | null>(null);
  const [out, setOut] = useState<ReturnType<typeof reverse> | null>(null);
  const [streak, setStreak] = useState(0);
  const decide = (d: DoseChoice) => {
    if (choice !== null) return;
    setChoice(d);
    const r = reverse(c, d);
    setOut(r);
    const next = r.correct ? streak + 1 : 0;
    setStreak(next);
    if (next >= NEEDED) onSuccess();
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        Adulte de {c.sim.patient.weightKg} kg, rocuronium {String(c.doseMgKg).replace('.', ',')} mg/kg il y a {c.minutes} minutes.{' '}
        {c.depth === 'immediate' ? 'Intubation et ventilation impossibles : il faut lever le bloc immédiatement.' : 'La chirurgie se termine.'} Trois décisions justes de suite valident l’atelier ({streak}/{NEEDED}).
      </p>
      <ReadingGrid items={[
        ['Réponses au train de quatre', `${view.count}/4`],
        ['Rapport T4/T1', view.ratio === null ? 'non mesurable' : fmt(view.ratio, 2)],
        ['Compte post-tétanique', view.ptc === null ? 'non indiqué' : String(view.ptc)],
      ]} />
      <p className="text-[11px] text-slate-500">Adducteur du pouce. Le compte de réponses et le compte post-tétanique sont des règles illustratives du simulateur.</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Dose de sugammadex">
        {DOSE_CHOICES.map((d) => (
          <button key={d} type="button" disabled={choice !== null} onClick={() => decide(d)} className={`${BTN} min-h-11 ${choice !== null && d === EXPECTED[c.depth] ? 'bg-emerald-950/50 border-emerald-500 text-emerald-100' : choice === d ? 'bg-rose-950/50 border-rose-500 text-rose-100' : BTN_OFF}`}>
            {d === 0 ? 'Pas de sugammadex' : `Sugammadex ${d} mg/kg`}
          </button>
        ))}
      </div>
      {out && (
        <>
          <Verdict ok={out.correct}>
            {out.correct ? 'Juste. ' : 'Pas cette dose. '}{WHY[c.depth]}{' '}
            {out.minutesTo09 === null ? 'Dans le modèle, le rapport n’atteint pas 0,9 en 30 minutes avec votre choix.' : out.minutesTo09 > 0.05 ? `Dans le modèle, avec votre choix, le rapport atteint 0,9 en ${fmt(out.minutesTo09, 1)} min.` : ''}
          </Verdict>
          <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { setS(newSeed()); setChoice(null); setOut(null); }}>Cas suivant</button>
        </>
      )}
      <ModelLimits ids={['m5-rocuronium', 'm5-kleijn-reversal']} />
    </div>
  );
}
