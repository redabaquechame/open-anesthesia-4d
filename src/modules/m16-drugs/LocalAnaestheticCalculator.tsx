/**
 * Local anaesthetic maximum-dose calculator, adult, several agents at once.
 * Limits are those of the French product labels (claims rx-*), for the technique chosen; the toxic effects
 * add up (bupivacaine and ropivacaine labels, § 4.5), so the tool adds each agent's fraction of its limit
 * (claim rx-la-calc-method, simulator model). scripts/sanity checks that each limit appears in its claim.
 */
import { useState } from 'react';
import { LA_LIMITS, TECHNIQUES, laFractions, type AgentId, type Technique } from './laLimits';

const fmt = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 });

export function LocalAnaestheticCalculator() {
  const [technique, setTechnique] = useState<Technique>('bloc');
  const [rows, setRows] = useState<Record<AgentId, { conc: number; ml: string }>>({
    lidocaine: { conc: 20, ml: '' },
    bupivacaine: { conc: 5, ml: '' },
    ropivacaine: { conc: 7.5, ml: '' },
  });

  const { parts, total } = laFractions(
    technique,
    Object.fromEntries(
      Object.entries(rows).map(([id, r]) => [id, { mgPerMl: r.conc, ml: Number(r.ml.replace(',', '.')) || 0 }])
    ) as Record<AgentId, { mgPerMl: number; ml: number }>
  );
  const noLimit = parts.filter((p) => p.mg > 0 && !p.limit);
  const pct = Math.round(total * 100);
  const tone = pct >= 100 ? 'bg-rose-500' : pct >= 75 ? 'bg-amber-400' : 'bg-emerald-500';

  return (
    <section className="mt-4 bg-oa-surface border border-oa-hairline rounded p-3 sm:p-4">
      <h2 className="text-lg font-semibold text-white">Calculateur : dose maximale d’anesthésiques locaux (adulte)</h2>
      <p className="mt-1 text-[12px] text-oa-text-muted">
        Repères des RCP français pour l’adulte. Les effets toxiques des anesthésiques locaux s’additionnent (RCP bupivacaïne et ropivacaïne, § 4.5) : l’outil additionne la part de chaque repère utilisée. Méthode de l’outil, pas une formule publiée ; le RCP demande toujours d’adapter la dose au patient.
      </p>
      <label className="mt-3 block text-sm">
        <span className="text-oa-text-dim">Technique</span>
        <select value={technique} onChange={(e) => setTechnique(e.target.value as Technique)} className="mt-1 block w-full sm:w-auto min-h-11 rounded border border-oa-hairline bg-oa-raised px-2 text-sm text-white">
          {TECHNIQUES.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
      </label>
      {/* One block per product (not a table): reads the same on a 360 px phone and on a desktop. */}
      <ul className="mt-3 divide-y divide-oa-hairline border-y border-oa-hairline">
        {parts.map((p) => {
          const a = LA_LIMITS[p.id];
          return (
            <li key={p.id} className="py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-sm font-semibold text-white">{a.name}</span>
                <span className="text-[12px] text-oa-text-dim">
                  {p.limit ? (
                    <>
                      Repère du RCP : <span className="oa-num text-slate-200">{fmt(p.limit.mg)} mg</span> ({p.limit.kind})
                    </>
                  ) : (
                    'Pas de repère pour cette technique dans le RCP lu'
                  )}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-[1fr_1fr_auto] items-end gap-2">
                <label className="text-[12px] text-oa-text-muted">
                  Concentration
                  <select
                    aria-label={`Concentration de ${a.name}`}
                    value={rows[p.id].conc}
                    onChange={(e) => setRows({ ...rows, [p.id]: { ...rows[p.id], conc: Number(e.target.value) } })}
                    className="mt-0.5 block w-full h-11 rounded border border-oa-hairline bg-oa-raised px-2 text-sm text-white"
                  >
                    {a.concentrations.map((c) => (
                      <option key={c} value={c}>{fmt(c)} mg/ml</option>
                    ))}
                  </select>
                </label>
                <label className="text-[12px] text-oa-text-muted">
                  Volume (ml)
                  <input
                    aria-label={`Volume de ${a.name} en ml`}
                    inputMode="decimal"
                    value={rows[p.id].ml}
                    onChange={(e) => setRows({ ...rows, [p.id]: { ...rows[p.id], ml: e.target.value } })}
                    placeholder="0"
                    className="mt-0.5 block w-full h-11 rounded border border-oa-hairline bg-oa-raised px-2 text-base text-white oa-num"
                  />
                </label>
                <div className="min-h-11 flex flex-col justify-center text-end">
                  <span className="oa-num text-sm text-white whitespace-nowrap">{fmt(p.mg)} mg</span>
                  {p.limit && p.mg > 0 && <span className="oa-num text-[11px] text-oa-text-dim whitespace-nowrap">{Math.round(p.fraction * 100)} % du repère</span>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-3">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold text-white">Total cumulé</span>
          <span className="oa-num text-white">{pct} % des repères</span>
        </div>
        <div className="mt-1 h-2 rounded bg-oa-raised overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Part cumulée des repères">
          <div className={`h-full ${tone}`} style={{ width: `${Math.min(100, pct)}%` }} />
        </div>
        {pct >= 100 && <p className="mt-2 text-sm text-rose-200">Au-delà du repère cumulé des RCP pour cette technique.</p>}
        {noLimit.length > 0 && (
          <p className="mt-2 text-sm text-amber-200">
            {noLimit.map((p) => LA_LIMITS[p.id].name).join(', ')} : aucun repère pour cette technique, la dose n’est pas comptée dans le total.
          </p>
        )}
      </div>
    </section>
  );
}
