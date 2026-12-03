/**
 * « Si un médicament ou un matériel manque » block of a crisis, shared by the Protocoles sheet (M15)
 * and the crisis room (M9). Text comes from shortages.ts; facts resolve to sourced key points or claims.
 */
import { resolveLine } from '../../standards/sheetLine';
import type { CrisisProtocol } from './crisisTypes';

export function ShortageList({ p, compact = false }: { p: CrisisProtocol; compact?: boolean }) {
  if (!p.shortages?.length) return null;
  const label = (id: string) => p.actions.find((a) => a.id === id)?.label.fr;
  return (
    <ul className={compact ? 'mt-1 space-y-2' : 'mt-2 space-y-3'}>
      {p.shortages.map((s) => {
        const facts = s.facts.map(resolveLine).filter((r) => r !== null);
        const sources = new Map(facts.map((r) => [r.source, r.url]));
        const steps = (s.steps ?? []).map(label).filter(Boolean);
        return (
          <li key={s.item} className={compact ? 'border-s-2 border-amber-400/70 ps-2' : 'bg-oa-surface border border-amber-400/40 rounded p-3'}>
            <h3 className={compact ? 'font-semibold text-amber-100' : 'text-sm font-semibold text-amber-100'}>{s.item}</h3>
            <ul className={compact ? 'mt-0.5 space-y-0.5 text-slate-300' : 'mt-1.5 space-y-1 text-[13px] text-oa-text-dim list-disc ps-5'}>
              {facts.map((r) => (
                <li key={r.text}>
                  {r.text}
                  {!r.sourced && <span className="ms-1 text-amber-300">(à vérifier)</span>}
                </li>
              ))}
            </ul>
            <p className={compact ? 'mt-1 text-slate-100' : 'mt-2 text-sm text-slate-100'}>
              <span className="font-semibold">Que faire : </span>
              {s.instead}
            </p>
            {steps.length > 0 && (
              <p className={compact ? 'mt-0.5 text-slate-400' : 'mt-1 text-[12px] text-oa-text-muted'}>
                Gestes de la fiche qui restent : {steps.join(' · ')}
              </p>
            )}
            {!compact && (
              <p className="mt-1 text-[11px] text-oa-text-muted">
                Sources :{' '}
                {[...sources].map(([src, url], i) => (
                  <span key={src}>
                    {i > 0 && ' ; '}
                    {url ? (
                      <a href={url} target="_blank" rel="noreferrer" className="underline">{src}</a>
                    ) : (
                      src
                    )}
                  </span>
                ))}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
