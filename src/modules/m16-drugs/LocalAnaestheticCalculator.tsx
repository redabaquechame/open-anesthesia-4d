/**
 * Local anaesthetic maximum-dose calculator, adult, several agents at once, weight required.
 * For each agent the limit is the lower of the French label's absolute limit for the technique and a
 * per-kilogram maximum × weight (laLimits.ts says which source gives which number); the screen shows both
 * and which one applies. The toxic effects add up (bupivacaine and ropivacaine labels, § 4.5), so the tool
 * adds each agent's fraction of its limit (claim rx-la-calc-method, simulator model).
 * Patient factors that have no agreed number (older patient) are shown as the sources' sentences, not applied.
 */
import { useState } from 'react';
import { EditorialRecord } from '../../components/EditorialRecord';
import { ALL_CLAIM_FR, CLAIM_BY_ID } from '../../standards/allClaims';
import { LA_CALC_CLAIMS, LA_LIMITS, MAX_WEIGHT_KG, MIN_WEIGHT_KG, TECHNIQUES, laFractions, type AgentId, type Technique } from './laLimits';

const fmt = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 });
const say = (id: string) => ALL_CLAIM_FR[id]?.claim ?? '';
const num = (s: string) => Number(s.replace(',', '.').trim());

export function LocalAnaestheticCalculator() {
  const [technique, setTechnique] = useState<Technique>('bloc');
  const [weight, setWeight] = useState('');
  const [pregnant, setPregnant] = useState(false);
  const [elderly, setElderly] = useState(false);
  const [rows, setRows] = useState<Record<AgentId, { conc: number; ml: string }>>({
    lidocaine: { conc: 20, ml: '' },
    bupivacaine: { conc: 5, ml: '' },
    ropivacaine: { conc: 7.5, ml: '' },
  });

  const w = num(weight);
  const weightOk = weight.trim() !== '' && Number.isFinite(w) && w >= MIN_WEIGHT_KG && w <= MAX_WEIGHT_KG;
  const { parts, total } = laFractions(
    technique,
    Object.fromEntries(Object.entries(rows).map(([id, r]) => [id, { mgPerMl: r.conc, ml: num(r.ml) || 0 }])) as Record<AgentId, { mgPerMl: number; ml: number }>,
    { weightKg: weightOk ? w : 0, pregnant }
  );
  const pct = Math.round(total * 100);
  const tone = pct >= 100 ? 'bg-rose-500' : pct >= 75 ? 'bg-amber-400' : 'bg-emerald-500';
  const anyDose = parts.some((p) => p.mg > 0);

  const box = 'mt-1 block w-full min-h-11 rounded border border-oa-hairline bg-oa-raised px-2 text-white';
  const check = 'flex items-center gap-2 min-h-11 text-sm text-slate-200 cursor-pointer';

  return (
    <section className="mt-4 bg-oa-surface border border-oa-hairline rounded p-3 sm:p-4">
      <h2 className="text-lg font-semibold text-white">Calculateur : dose maximale d’anesthésiques locaux (adulte)</h2>
      <p role="note" className="mt-2 rounded border border-amber-400/50 bg-amber-400/10 px-2.5 py-1.5 text-[12px] font-medium text-amber-100">
        Outil pédagogique non relu par un clinicien (brouillon IA) — ne pas utiliser seul pour prescrire au lit du patient.
      </p>
      <p className="mt-2 text-[12px] text-oa-text-muted">
        Pour chaque produit, l’outil retient la plus basse de deux limites : la dose du RCP français pour la technique, et la dose au kilo × le poids. Les effets toxiques des anesthésiques locaux s’additionnent (RCP bupivacaïne et ropivacaïne, § 4.5) : l’outil additionne la part de chaque limite utilisée. C’est la méthode de l’outil, pas une formule publiée ; la dose reste à adapter au patient.
      </p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-oa-text-dim">Poids du patient (kg)</span>
          <input
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="ex. 70"
            aria-invalid={weight.trim() !== '' && !weightOk}
            className={`${box} text-base oa-num`}
          />
        </label>
        <label className="block text-sm">
          <span className="text-oa-text-dim">Technique</span>
          <select value={technique} onChange={(e) => setTechnique(e.target.value as Technique)} className={`${box} text-sm`}>
            {TECHNIQUES.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </label>
      </div>
      {weight.trim() === '' && <p className="mt-2 text-sm text-amber-200">Saisissez le poids : sans lui, la dose maximale ne peut pas être calculée.</p>}
      {weight.trim() !== '' && !weightOk && (
        <p className="mt-2 text-sm text-amber-200">
          Poids hors de l’outil ({MIN_WEIGHT_KG} à {MAX_WEIGHT_KG} kg). Cet outil est réservé à l’adulte ; chez l’enfant, suivez le protocole pédiatrique de votre service.
        </p>
      )}
      <div className="mt-2 flex flex-wrap gap-x-6">
        <label className={check}>
          <input type="checkbox" checked={pregnant} onChange={(e) => setPregnant(e.target.checked)} className="size-5 accent-sky-400" />
          Grossesse
        </label>
        <label className={check}>
          <input type="checkbox" checked={elderly} onChange={(e) => setElderly(e.target.checked)} className="size-5 accent-sky-400" />
          Sujet âgé ou fragile
        </label>
      </div>

      {/* One block per product (not a table): reads the same on a 360 px phone and on a desktop. */}
      <ul className="mt-3 divide-y divide-oa-hairline border-y border-oa-hairline">
        {parts.map((p) => {
          const a = LA_LIMITS[p.id];
          const L = p.limit;
          return (
            <li key={p.id} className="py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-sm font-semibold text-white">{a.name}</span>
                {weightOk && (
                  <span className="text-[12px] text-oa-text-dim">
                    Limite retenue : <span className="oa-num font-semibold text-slate-100">{fmt(L.mg)} mg</span>
                  </span>
                )}
              </div>
              {weightOk && (
                <ul className="mt-1 text-[12px] text-oa-text-muted space-y-0.5">
                  <li className={L.by === 'label' ? 'text-slate-200' : ''}>
                    {L.by === 'label' ? '▸ ' : ''}RCP :{' '}
                    {L.label ? (
                      <>
                        <span className="oa-num">{fmt(L.label.mg)} mg</span> ({L.label.halved ? 'péridurale chez la femme enceinte : dose diminuée de moitié' : L.label.kind})
                      </>
                    ) : (
                      'pas de dose pour cette technique dans le RCP lu'
                    )}
                  </li>
                  <li className={L.by === 'weight' ? 'text-slate-200' : ''}>
                    {L.by === 'weight' ? '▸ ' : ''}Poids : <span className="oa-num">{fmt(a.perKg.mgPerKg)} mg/kg × {fmt(w)} kg = {fmt(L.rawWeightMg)} mg{L.weightCapped ? `, plafonné à ${fmt(L.weightMg)} mg` : ''}</span> ({a.perKg.source})
                  </li>
                </ul>
              )}
                {pregnant && p.id !== 'lidocaine' && (
                  <p className="mt-1 text-[11px] font-medium text-amber-200">
                    Grossesse : {say('la-review-pregnancy').replace(/^L/, 'l')} La revue ne donne pas de chiffre : aucune réduction n’est appliquée ici.
                  </p>
                )}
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
                  {weightOk && p.mg > 0 && <span className="oa-num text-[11px] text-oa-text-dim whitespace-nowrap">{Math.round(p.fraction * 100)} %</span>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {weightOk && (
        <div className="mt-3">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold text-white">Total cumulé</span>
            <span className="oa-num text-white">{pct} % des limites</span>
          </div>
          <div className="mt-1 h-2 rounded bg-oa-raised overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Part cumulée des limites">
            <div className={`h-full ${tone}`} style={{ width: `${Math.min(100, pct)}%` }} />
          </div>
          {pct >= 100 && <p className="mt-2 text-sm text-rose-200">Au-delà de la limite cumulée pour ce poids et cette technique.</p>}
          {pct >= 75 && pct < 100 && <p className="mt-2 text-sm text-amber-200">Proche de la limite cumulée.</p>}
          {elderly && anyDose && <p className="mt-2 text-[12px] text-amber-200">{say('la-review-elderly')} L’outil ne l’applique pas automatiquement.</p>}
          {!anyDose && <p className="mt-2 text-[12px] text-oa-text-muted">Saisissez les volumes prévus ou injectés.</p>}
        </div>
      )}

      <div className="mt-4 space-y-2 text-[12px] text-oa-text-muted">
        {pregnant && (
          <div className="rounded border border-amber-400/30 bg-amber-400/5 p-2 text-amber-100">
            <p className="font-semibold">Grossesse</p>
            <p>{say('rx-lidocaine-dose-2')} L’outil applique cette division pour la lidocaïne en péridurale.</p>
            <p className="mt-1">{say('la-review-pregnancy')} La revue ne donne pas de chiffre : l’outil n’applique pas d’autre réduction.</p>
          </div>
        )}
        {elderly && (
          <div className="rounded border border-amber-400/30 bg-amber-400/5 p-2 text-amber-100">
            <p className="font-semibold">Sujet âgé ou fragile : les sources ne disent pas la même chose</p>
            <p>{say('la-label-lidocaine-elderly')}</p>
            <p className="mt-1">{say('la-label-bupivacaine-elderly')}</p>
            <p className="mt-1">{say('la-review-elderly')}</p>
            <p className="mt-1">L’outil n’applique aucune réduction automatique : décidez selon le patient et le protocole de votre service.</p>
          </div>
        )}
        <p>{say('la-review-low-weight')}</p>
        <p>Patient obèse : {say('la-review-lean-weight').replace(/^L/, 'l')} Saisissez alors le poids maigre.</p>
        <details className="rounded border border-oa-hairline p-2">
          <summary className="cursor-pointer min-h-11 flex items-center text-slate-200">Texte exact des sources de ce calculateur</summary>
          <ul className="mt-2 space-y-2">
            {[...new Set(LA_CALC_CLAIMS)].map((id) => (
              <li key={id}>
                <p className="text-slate-200">{say(id)}</p>
                {ALL_CLAIM_FR[id]?.note && <p className="mt-0.5">{ALL_CLAIM_FR[id]!.note}</p>}
                <p className="mt-0.5 text-oa-text-dim break-words">{CLAIM_BY_ID.get(id)?.source}</p>
              </li>
            ))}
          </ul>
        </details>
      </div>
      <EditorialRecord claimIds={[...new Set(LA_CALC_CLAIMS)]} moduleTab="M16" page="Calculateur d’anesthésiques locaux" />
    </section>
  );
}
