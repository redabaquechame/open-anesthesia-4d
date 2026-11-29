import { CheckCircle2, XCircle } from 'lucide-react';
import { fmt } from '../../../courses/helpers';
import { BTN, BTN_OFF, BTN_ON } from '../../../revision/QuestionCard';

export interface LabProps {
  onSuccess: () => void;
}

export const newSeed = () => 1 + Math.floor(Math.random() * 1e6);

export function Stepper({ label, value, set, min, max, step, unit, digits = 0 }: { label: string; value: number; set: (v: number) => void; min: number; max: number; step: number; unit: string; digits?: number }) {
  const clamp = (v: number) => Number((Math.round(Math.min(max, Math.max(min, v)) / step) * step).toFixed(4));
  return (
    <div className="flex items-center justify-between gap-2 text-sm flex-wrap">
      <span className="text-slate-300">{label}</span>
      <span className="inline-flex items-center gap-1">
        <button type="button" aria-label={`Diminuer : ${label}`} className={`${BTN} ${BTN_OFF} min-w-11 min-h-11`} onClick={() => set(clamp(value - step))}>−</button>
        <span className="font-mono text-white min-w-24 text-center">{fmt(value, digits)} {unit}</span>
        <button type="button" aria-label={`Augmenter : ${label}`} className={`${BTN} ${BTN_OFF} min-w-11 min-h-11`} onClick={() => set(clamp(value + step))}>+</button>
      </span>
    </div>
  );
}

/** A row of mutually exclusive choices. */
export function Choice<T extends string | number>({ label, value, set, options }: { label: string; value: T; set: (v: T) => void; options: { id: T; label: string }[] }) {
  return (
    <div className="flex items-center gap-2 flex-wrap text-sm" role="group" aria-label={label}>
      <span className="text-slate-300">{label}</span>
      {options.map((o) => (
        <button key={String(o.id)} type="button" aria-pressed={value === o.id} className={`${BTN} ${value === o.id ? BTN_ON : BTN_OFF} min-h-11`} onClick={() => set(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}

export function ReadingGrid({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-2" aria-live="polite">
      {items.map(([label, value]) => (
        <div key={label} className="bg-oa-raised border border-oa-hairline rounded px-2 py-1.5">
          <dt className="text-[11px] text-slate-400">{label}</dt>
          <dd className="font-mono text-white">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Verdict({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <p className={`text-sm flex gap-1.5 ${ok ? 'text-emerald-300' : 'text-amber-200'}`} aria-live="polite">
      {ok ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" /> : <XCircle className="w-4 h-4 mt-0.5 shrink-0" />} <span>{children}</span>
    </p>
  );
}
