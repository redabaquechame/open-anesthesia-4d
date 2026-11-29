import { useMemo, useState } from 'react';
import { CheckCircle2, FlaskConical, XCircle } from 'lucide-react';
import {
  DIAGNOSES, FAULT_FLOWS, faultCase, faultReading, LOW_FLOW_FIO2_GOAL, LOW_FLOW_LIMIT, lowFlowRun, ventilationCase, ventilationRun, VENTILATION_START,
  type Diagnosis, type Reading,
} from '../../courses/labs';
import { fmt } from '../../courses/exercises';
import { rngFor } from '../../lesson/roomOfErrors';
import { BTN, BTN_OFF, BTN_ON, PANE } from '../../revision/QuestionCard';
import type { LabId } from '../../courses/machine';

const seed = () => 1 + Math.floor(Math.random() * 1e6);

function Stepper({ label, value, set, min, max, step, unit, digits = 0 }: { label: string; value: number; set: (v: number) => void; min: number; max: number; step: number; unit: string; digits?: number }) {
  const clamp = (v: number) => Math.round(Math.min(max, Math.max(min, v)) / step) * step;
  return (
    <div className="flex items-center justify-between gap-2 text-sm">
      <span className="text-slate-300">{label}</span>
      <span className="inline-flex items-center gap-1">
        <button type="button" aria-label={`Diminuer : ${label}`} className={`${BTN} ${BTN_OFF} min-w-11 min-h-11`} onClick={() => set(clamp(value - step))}>−</button>
        <span className="font-mono text-white w-24 text-center">{fmt(value, digits)} {unit}</span>
        <button type="button" aria-label={`Augmenter : ${label}`} className={`${BTN} ${BTN_OFF} min-w-11 min-h-11`} onClick={() => set(clamp(value + step))}>+</button>
      </span>
    </div>
  );
}

function Readings({ r, show }: { r: Reading; show: (keyof Reading)[] }) {
  const all: Record<keyof Reading, [string, string]> = {
    vtMl: ['Vt délivré', `${r.vtMl} mL`],
    peak: ['Pression de crête', `${fmt(r.peak, 1)} cmH₂O`],
    endExp: ['Pression en fin d’expiration', `${fmt(r.endExp, 1)} cmH₂O`],
    etco2: ['EtCO₂', `${fmt(r.etco2)} mmHg`],
    fico2: ['CO₂ inspiré', `${fmt(r.fico2)} mmHg`],
    fio2: ['FiO₂ du circuit', `${fmt(r.fio2)} %`],
  };
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-2" aria-live="polite">
      {show.map((k) => (
        <div key={k} className="bg-oa-raised border border-oa-hairline rounded px-2 py-1.5">
          <dt className="text-[11px] text-slate-400">{all[k][0]}</dt>
          <dd className="font-mono text-white">{all[k][1]}</dd>
        </div>
      ))}
    </dl>
  );
}

function Verdict({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <p className={`text-sm flex gap-1.5 ${ok ? 'text-emerald-300' : 'text-amber-200'}`} aria-live="polite">
      {ok ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" /> : <XCircle className="w-4 h-4 mt-0.5 shrink-0" />} <span>{children}</span>
    </p>
  );
}

function VentilationLab({ onSuccess }: { onSuccess: () => void }) {
  const [s, setS] = useState(seed);
  const c = useMemo(() => ventilationCase(rngFor(s)), [s]);
  const [vt, setVt] = useState(VENTILATION_START.vtMl);
  const [rr, setRr] = useState(VENTILATION_START.rrBpm);
  const [fgf, setFgf] = useState(VENTILATION_START.fgfLpm);
  const [out, setOut] = useState<ReturnType<typeof ventilationRun> | null>(null);
  const change = (f: (v: number) => void) => (v: number) => { f(v); setOut(null); };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">Adulte ventilé en volume avec un soufflet. Sa production de CO₂ est inconnue. Réglez la machine pour obtenir une EtCO₂ entre 35 et 45 mmHg après 10 minutes.</p>
      <Stepper label="Volume réglé" value={vt} set={change(setVt)} min={300} max={700} step={50} unit="mL" />
      <Stepper label="Fréquence" value={rr} set={change(setRr)} min={6} max={24} step={1} unit="/min" />
      <Stepper label="Gaz frais" value={fgf} set={change(setFgf)} min={1} max={8} step={1} unit="L/min" />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { const res = ventilationRun(c, vt, rr, fgf); setOut(res); if (res.success) onSuccess(); }}>Observer après 10 min simulées</button>
        <button type="button" className={`${BTN} ${BTN_OFF} min-h-11`} onClick={() => { setS(seed()); setOut(null); setVt(VENTILATION_START.vtMl); setRr(VENTILATION_START.rrBpm); setFgf(VENTILATION_START.fgfLpm); }}>Autre patient</button>
      </div>
      {out && (
        <>
          <Readings r={out.reading} show={['vtMl', 'etco2', 'peak', 'fio2']} />
          <Verdict ok={out.success}>
            {out.success ? `EtCO₂ dans la cible. Remarquez le volume délivré (${out.reading.vtMl} mL) face au réglage (${vt} mL) : le gaz frais s’y ajoute.` : Math.round(out.reading.etco2) < 35 ? 'EtCO₂ trop basse : le patient est hyperventilé. Que réduisez-vous ?' : 'EtCO₂ trop haute : la ventilation alvéolaire est insuffisante.'}
          </Verdict>
        </>
      )}
    </div>
  );
}

function LowFlowLab({ onSuccess }: { onSuccess: () => void }) {
  const [o2, setO2] = useState(0.2);
  const [air, setAir] = useState(0.8);
  const [out, setOut] = useState<ReturnType<typeof lowFlowRun> | null>(null);
  const change = (f: (v: number) => void) => (v: number) => { f(v); setOut(null); };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">Passez en bas débit : au plus {LOW_FLOW_LIMIT} L/min au total, avec une FiO₂ du circuit d’au moins {LOW_FLOW_FIO2_GOAL} % après 15 minutes (objectif de l’exercice, pas un seuil clinique).</p>
      <Stepper label="Débit d’O₂" value={o2} set={change(setO2)} min={0} max={4} step={0.1} unit="L/min" digits={1} />
      <Stepper label="Débit d’air" value={air} set={change(setAir)} min={0} max={4} step={0.1} unit="L/min" digits={1} />
      <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { const res = lowFlowRun(o2, air); setOut(res); if (res.success) onSuccess(); }}>Observer après 15 min simulées</button>
      {out && (
        <>
          <Readings r={out.reading} show={['fio2', 'etco2', 'vtMl']} />
          <Verdict ok={out.success}>
            {out.success ? `Objectif atteint avec ${fmt(o2 + air, 1)} L/min. La FiO₂ mesurée (${fmt(out.reading.fio2)} %) n’est pas celle du gaz frais (${fmt((100 * (o2 + 0.21 * air)) / (o2 + air))} %).` : !out.lowEnough ? `Débit total de ${fmt(o2 + air, 1)} L/min : ce n’est plus du bas débit.` : `FiO₂ de ${fmt(out.reading.fio2)} % : le patient consomme l’oxygène plus vite que vous n’en apportez.`}
          </Verdict>
        </>
      )}
    </div>
  );
}

const ROUNDS_NEEDED = 3;

function FaultLab({ onSuccess }: { onSuccess: () => void }) {
  const [s, setS] = useState(seed);
  const c = useMemo(() => faultCase(rngFor(s)), [s]);
  const [shown, setShown] = useState<number[]>([]);
  const [answer, setAnswer] = useState<Diagnosis | null>(null);
  const [streak, setStreak] = useState(0);
  const right = answer === c.diagnosis;
  const look = (g: number) => setShown((x) => (x.includes(g) ? x : [...x, g].sort((a, b) => a - b)));
  const choose = (d: Diagnosis) => {
    if (answer) return;
    setAnswer(d);
    const next = d === c.diagnosis ? streak + 1 : 0;
    setStreak(next);
    if (next >= ROUNDS_NEEDED) onSuccess();
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        La machine a peut-être une panne. Poumon : 500 mL réglés, PEP 5. Observez-la à bas puis à haut débit de gaz frais, et posez votre diagnostic. Trois diagnostics justes de suite valident l’atelier ({streak}/{ROUNDS_NEEDED}).
      </p>
      <div className="flex flex-wrap gap-2">
        {FAULT_FLOWS.map((g) => (
          <button key={g} type="button" className={`${BTN} ${shown.includes(g) ? BTN_ON : BTN_OFF} min-h-11`} onClick={() => look(g)}>Observer à {g} L/min</button>
        ))}
      </div>
      {shown.map((g) => (
        <div key={g} className="space-y-1">
          <p className="text-xs text-slate-400">Gaz frais {g} L/min, après 5 minutes</p>
          <Readings r={faultReading(c.fault, g)} show={['vtMl', 'peak', 'endExp', 'fico2', 'etco2']} />
        </div>
      ))}
      {shown.length > 0 && (
        <fieldset className="space-y-1.5">
          <legend className="text-sm text-white mb-1">Votre diagnostic</legend>
          {DIAGNOSES.map((d) => (
            <button key={d.id} type="button" disabled={!!answer} onClick={() => choose(d.id)} className={`${BTN} w-full text-left min-h-11 ${answer && d.id === c.diagnosis ? 'bg-emerald-950/50 border-emerald-500 text-emerald-100' : answer === d.id ? 'bg-rose-950/50 border-rose-500 text-rose-100' : BTN_OFF}`}>
              {d.label}
            </button>
          ))}
        </fieldset>
      )}
      {answer && (
        <>
          <Verdict ok={right}>{right ? 'Juste. ' : 'Pas cette fois. '}{DIAGNOSES.find((d) => d.id === c.diagnosis)!.why}</Verdict>
          <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { setS(seed()); setShown([]); setAnswer(null); }}>Cas suivant</button>
        </>
      )}
    </div>
  );
}

export function Lab({ id, done, onSuccess }: { id: LabId; done: boolean; onSuccess: () => void }) {
  return (
    <div className={`${PANE} p-4 space-y-3`}>
      <h4 className="text-sm font-semibold text-white inline-flex items-center gap-1.5">
        <FlaskConical className="w-4 h-4" /> Atelier sur la physique du circuit {done && <span className="text-emerald-300">· validé</span>}
      </h4>
      {id === 'ventilation' && <VentilationLab onSuccess={onSuccess} />}
      {id === 'low-flow' && <LowFlowLab onSuccess={onSuccess} />}
      {id === 'find-fault' && <FaultLab onSuccess={onSuccess} />}
    </div>
  );
}
