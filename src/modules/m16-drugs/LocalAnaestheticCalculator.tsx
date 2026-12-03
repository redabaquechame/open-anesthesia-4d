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
    <section className="mt-4 bg-oa-surface border border-oa-hairline rounded p-4">
      <h2 className="text-lg font-semibold text-white">Calculateur : dose maximale d’anesthésiques locaux (adulte)</h2>
      <p className="mt-1 text-[12px] text-oa-text-muted">
        Repères des RCP français pour l’adulte. Les effets toxiques des anesthésiques locaux s’additionnent (RCP bupivacaïne et ropivacaïne, § 4.5) : l’outil additionne la part de chaque repère utilisée. Méthode de l’outil, pas une formule publiée ; le RCP demande toujours d’adapter la dose au patient.
      </p>
      <label className="mt-3 block text-sm">
        <span className="text-oa-text-dim">Technique</span>
        <select value={technique} onChange={(e) => setTechnique(e.target.value as Technique)} className="ms-2 min-h-9 rounded border border-oa-hairline bg-oa-raised px-2 text-sm">
          {TECHNIQUES.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
      </label>
      <table className="mt-3 w-full text-sm">
        <thead>
          <tr className="text-start text-[12px] text-oa-text-muted">
            <th className="text-start font-normal pb-1">Produit</th>
            <th className="text-start font-normal pb-1">Concentration</th>
            <th className="text-start font-normal pb-1">Volume (ml)</th>
            <th className="text-start font-normal pb-1">Dose</th>
            <th className="text-start font-normal pb-1">Repère du RCP</th>
          </tr>
        </thead>
        <tbody>
          {parts.map((p) => {
            const a = LA_LIMITS[p.id];
            return (
              <tr key={p.id} className="border-t border-oa-hairline align-top">
                <td className="py-2 pe-2 font-medium text-white">{a.name}</td>
                <td className="py-2 pe-2">
                  <select
                    aria-label={`Concentration de ${a.name}`}
                    value={rows[p.id].conc}
                    onChange={(e) => setRows({ ...rows, [p.id]: { ...rows[p.id], conc: Number(e.target.value) } })}
                    className="min-h-9 rounded border border-oa-hairline bg-oa-raised px-1 text-sm"
                  >
                    {a.concentrations.map((c) => (
                      <option key={c} value={c}>{fmt(c)} mg/ml</option>
                    ))}
                  </select>
                </td>
                <td className="py-2 pe-2">
                  <input
                    aria-label={`Volume de ${a.name} en ml`}
                    inputMode="decimal"
                    value={rows[p.id].ml}
                    onChange={(e) => setRows({ ...rows, [p.id]: { ...rows[p.id], ml: e.target.value } })}
                    placeholder="0"
                    className="w-20 min-h-9 rounded border border-oa-hairline bg-oa-raised px-2 text-sm oa-num"
                  />
                </td>
                <td className="py-2 pe-2 oa-num whitespace-nowrap">{fmt(p.mg)} mg</td>
                <td className="py-2 text-[12px] text-oa-text-dim">
                  {p.limit ? (
                    <>
                      <span className="oa-num text-slate-200">{fmt(p.limit.mg)} mg</span> ({p.limit.kind})
                      {p.mg > 0 && <span className="block oa-num">{Math.round(p.fraction * 100)} % du repère</span>}
                    </>
                  ) : (
                    'Pas de repère pour cette technique dans le RCP lu'
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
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
