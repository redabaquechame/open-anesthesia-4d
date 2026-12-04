/**
 * « Ce qu'une étude marocaine a mesuré »: the sentences of one study (claims in courseClaims/maStudies.ts)
 * with the exact quote and the reference behind a disclosure. Used in M13, M15 and M16.
 */
import type { ReactNode } from 'react';
import { ALL_CLAIM_FR, CLAIM_BY_ID } from '../standards/allClaims';

export function StudyBox({ title, ids, children }: { title: string; ids: readonly string[]; children?: ReactNode }) {
  const refs = [...new Set(ids.map((id) => CLAIM_BY_ID.get(id)?.source?.replace(/,\s*(Methods|Table 3.*|abstract|Results.*)$/i, '') ?? ''))].filter(Boolean);
  return (
    <section aria-label={title} className="rounded border border-emerald-400/30 bg-emerald-950/40 p-3 text-sm text-slate-200">
      <h3 className="font-semibold text-emerald-200">{title}</h3>
      <ul className="mt-1.5 space-y-1.5 list-disc ps-5">
        {ids.map((id) => (
          <li key={id}>{ALL_CLAIM_FR[id]?.claim}</li>
        ))}
      </ul>
      {children}
      <details className="mt-2 text-[12px] text-oa-text-muted">
        <summary className="min-h-11 flex items-center cursor-pointer text-slate-300">Texte exact et référence</summary>
        <ul className="space-y-1.5">
          {ids.map((id) => (
            <li key={id}>{ALL_CLAIM_FR[id]?.note}</li>
          ))}
        </ul>
        <ul className="mt-2 space-y-1 break-words">
          {refs.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
