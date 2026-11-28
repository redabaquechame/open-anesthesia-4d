/**
 * Public benchmark results, as written by `npm run benchmark` (CI fails if they are out of date).
 * Misses are shown first: a learner must know where a model is wrong.
 */
import { CheckCircle2, ExternalLink, XCircle } from 'lucide-react';
import results from '../benchmarks/results.json';
import type { Benchmark } from '../benchmarks/suite';

const DATA = results as Benchmark[];
const num = (v: number) => String(v).replace('.', ',');

export function BenchmarkPanel() {
  const points = DATA.flatMap((b) => b.points);
  const passed = points.filter((p) => p.pass).length;
  const ordered = [...DATA].sort((a, b) => b.points.filter((p) => !p.pass).length / b.points.length - a.points.filter((p) => !p.pass).length / a.points.length);
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        <span className="font-semibold text-white">
          {passed} mesures sur {points.length} dans la tolérance.
        </span>{' '}
        Les écarts sont publiés tels quels. Un accord avec un autre modèle n’est pas une validation sur des patients.
      </p>
      <ul className="space-y-2">
        {ordered.map((b) => {
          const ok = b.points.filter((p) => p.pass).length;
          const all = ok === b.points.length;
          return (
            <li key={b.id} className="border border-oa-hairline rounded bg-oa-surface">
              <details>
                <summary className="cursor-pointer px-3 py-2 flex items-start gap-2 text-sm text-slate-100 min-h-11">
                  {all ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-300" /> : <XCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-300" />}
                  <span className="flex-1">
                    {b.title}
                    <span className="block text-[11px] text-slate-500">
                      {b.module.replace('M', 'Module ')} · comparaison : {b.kind}
                    </span>
                  </span>
                  <span className={`font-mono text-xs shrink-0 ${all ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {ok}/{b.points.length}
                  </span>
                </summary>
                <div className="px-3 pb-3 space-y-2 text-xs text-slate-300">
                  <p>
                    <a href={b.source.url} target="_blank" rel="noopener noreferrer" className="underline inline-flex items-center gap-1">
                      {b.source.label} <ExternalLink className="w-3 h-3" />
                    </a>
                  </p>
                  <p>Conditions : {b.settings}. Tolérance : {b.tolerance}.</p>
                  <p className="text-slate-500">Hypothèses ajoutées : {b.assumptions.join(' ; ')}.</p>
                  <ul className="divide-y divide-oa-hairline">
                    {[...b.points].sort((x, y) => Number(x.pass) - Number(y.pass)).map((p) => (
                      <li key={p.label} className="py-1.5 flex flex-wrap gap-x-3 gap-y-0.5">
                        <span className={`font-semibold ${p.pass ? 'text-emerald-300' : 'text-rose-300'}`}>{p.pass ? 'OK' : 'Écart'}</span>
                        <span className="flex-1 min-w-[12rem]">{p.label}</span>
                        <span className="font-mono">
                          référence {num(p.expected)} {p.unit} · simulateur : {p.got === null ? 'jamais atteint' : `${num(p.got)} ${p.unit}`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
