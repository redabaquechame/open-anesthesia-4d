/**
 * What the model behind a lab gets wrong, read from the public benchmark results so that it can never
 * drift from them. A lab must not teach a known miss without saying so.
 */
import { AlertTriangle } from 'lucide-react';
import results from '../../../benchmarks/results.json';
import type { Benchmark } from '../../../benchmarks/suite';
import { fmtNumber, missedPoints } from '../../../courses/limits';

export function ModelLimits({ ids }: { ids: string[] }) {
  const missed = missedPoints(results as Benchmark[], ids);
  if (!missed.length) return null;
  return (
    <details className="text-xs border border-amber-900/60 bg-amber-950/20 rounded px-3 py-2">
      <summary className="cursor-pointer text-amber-200 min-h-8 inline-flex items-center gap-1.5">
        <AlertTriangle className="w-3.5 h-3.5" /> Limites connues de ce modèle : {missed.length} écart(s) au banc d’essai public
      </summary>
      <ul className="mt-1 space-y-1 text-slate-300">
        {missed.map((m) => (
          <li key={`${m.title}-${m.label}`}>
            {m.label} : attendu {fmtNumber(m.expected)} {m.unit}, simulateur {m.got === null ? 'jamais atteint' : `${fmtNumber(m.got)} ${m.unit}`}.
          </li>
        ))}
      </ul>
      <p className="mt-1 text-slate-400">N’appuyez aucune décision clinique sur ces valeurs.</p>
    </details>
  );
}
