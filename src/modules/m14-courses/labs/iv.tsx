import { useMemo, useState } from 'react';
import { DOSING_GOAL, DOSING_START, dosingCase, dosingRun, DURATIONS_MIN, halvingAfter } from '../../../courses/iv/labs';
import { fmt } from '../../../courses/helpers';
import { rngFor } from '../../../lesson/roomOfErrors';
import { BTN, BTN_OFF, BTN_ON } from '../../../revision/QuestionCard';
import { ModelLimits } from './ModelLimits';
import { Choice, newSeed, ReadingGrid, Stepper, Verdict, type LabProps } from './shared';

export function DosingLab({ onSuccess }: LabProps) {
  const [s, setS] = useState(newSeed);
  const p = useMemo(() => dosingCase(rngFor(s)), [s]);
  const [bolus, setBolus] = useState(DOSING_START.bolusMgKg);
  const [rate, setRate] = useState(DOSING_START.infusionMgKgH);
  const [out, setOut] = useState<ReturnType<typeof dosingRun> | null>(null);
  const change = (f: (v: number) => void) => (v: number) => { f(v); setOut(null); };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        <span className="text-white font-semibold">{p.label}.</span> Propofol, modèle d’Eleveld. Objectif de l’exercice : concentration au site d’effet entre {fmt(DOSING_GOAL.low, 1)} et {fmt(DOSING_GOAL.high, 1)} fois la CE50 du patient de la 3ᵉ à la 20ᵉ minute, sans jamais dépasser {fmt(DOSING_GOAL.ceiling, 1)} fois. Ce n’est pas une posologie.
      </p>
      <Stepper label="Bolus (poids réel)" value={bolus} set={change(setBolus)} min={0} max={3} step={0.2} unit="mg/kg" digits={1} />
      <Stepper label="Entretien (poids réel)" value={rate} set={change(setRate)} min={0} max={12} step={0.5} unit="mg/kg/h" digits={1} />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { const r = dosingRun(p, bolus, rate); setOut(r); if (r.success) onSuccess(); }}>Simuler 20 minutes</button>
        <button type="button" className={`${BTN} ${BTN_OFF} min-h-11`} onClick={() => { setS(newSeed()); setOut(null); setBolus(0); setRate(0); }}>Autre patient</button>
      </div>
      {out && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono text-slate-200">
              <thead><tr className="text-slate-400 text-left"><th className="font-normal py-1">Temps</th><th className="font-normal">Plasma (µg/mL)</th><th className="font-normal">Site d’effet (µg/mL)</th></tr></thead>
              <tbody>{out.curve.map((c) => <tr key={c.min} className="border-t border-oa-hairline"><td className="py-1">{fmt(c.min)} min</td><td>{fmt(c.cp, 2)}</td><td>{fmt(c.ce, 2)}</td></tr>)}</tbody>
            </table>
          </div>
          <ReadingGrid items={[['CE50 du modèle', `${fmt(out.ce50, 2)} µg/mL`], ['Pic au site d’effet', `${fmt(out.peakX, 2)} × CE50`], ['Dose totale en 20 min', `${fmt(out.totalMg)} mg`]]} />
          <Verdict ok={out.success}>
            {out.success ? 'Dans la bande. Recommencez avec un autre patient : la même dose par kilo ne donne pas la même concentration.' : out.peakX > DOSING_GOAL.ceiling || out.highX > DOSING_GOAL.high ? 'Trop profond. L’âge baisse la CE50, et le poids réel surestime la dose chez la personne obèse.' : 'Trop léger sur la période : le bolus ou le débit d’entretien est insuffisant.'}
          </Verdict>
        </>
      )}
      <ModelLimits ids={['m4-schnider-peak']} />
    </div>
  );
}

export function DurationLab({ onSuccess }: LabProps) {
  const [seen, setSeen] = useState<Record<number, number>>({});
  const [minutes, setMinutes] = useState<number>(DURATIONS_MIN[0]);
  const [answer, setAnswer] = useState<string | null>(null);
  const all = DURATIONS_MIN.every((m) => m in seen);
  const choose = (a: string) => {
    setAnswer(a);
    if (a === 'longer') onSuccess();
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        Une perfusion maintient 3 µg/mL de propofol dans le plasma (homme de 35 ans, 70 kg), puis s’arrête. Mesurez le temps nécessaire pour que la concentration au site d’effet diminue de moitié, après trois durées différentes.
      </p>
      <Choice label="Durée de la perfusion" value={minutes} set={setMinutes} options={DURATIONS_MIN.map((m) => ({ id: m, label: `${m} min` }))} />
      <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => setSeen((x) => ({ ...x, [minutes]: halvingAfter(minutes).halfMin }))}>Arrêter et mesurer</button>
      {Object.keys(seen).length > 0 && <ReadingGrid items={DURATIONS_MIN.filter((m) => m in seen).map((m) => [`Après ${m} min`, `${fmt(seen[m], 1)} min`] as [string, string])} />}
      {all && (
        <div className="space-y-2">
          <p className="text-sm text-white">Que montrent vos trois mesures ?</p>
          {([['same', 'Le délai de décroissance ne dépend pas de la durée de la perfusion'], ['longer', 'Le délai s’allonge quand la perfusion a duré plus longtemps'], ['shorter', 'Le délai se raccourcit quand la perfusion a duré plus longtemps']] as const).map(([id, label]) => (
            <button key={id} type="button" disabled={answer === 'longer'} onClick={() => choose(id)} className={`${BTN} ${answer === id ? (id === 'longer' ? 'bg-emerald-950/50 border-emerald-500 text-emerald-100' : 'bg-rose-950/50 border-rose-500 text-rose-100') : BTN_OFF} w-full text-left min-h-11`}>{label}</button>
          ))}
          {answer && <Verdict ok={answer === 'longer'}>{answer === 'longer' ? 'Juste : les compartiments périphériques se remplissent avec le temps et rendent le médicament à l’arrêt. C’est la demi-vie contextuelle.' : 'Relisez vos trois chiffres.'}</Verdict>}
        </div>
      )}
      <ModelLimits ids={['m4-schnider-peak']} />
    </div>
  );
}
