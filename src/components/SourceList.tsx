/**
 * The sources behind a block of teaching, each with: trust status, country or body of the text,
 * and the date it was last opened (or « date non notée »). Used by lessons, the crisis room and the
 * room of errors so that every screen answers « d'où ça vient, et c'est à jour ? ».
 */
import type { ClinicalClaim, ClaimStatus } from '../standards/claimRegistry';
import { EVIDENCE_REGISTRY } from '../evidence/evidenceRegistry';
import { checkedOnOf, frDate, ORIGIN_LABEL, originOf, LOCAL_ORIGINS } from '../standards/provenance';

const STATUS: Record<ClaimStatus, { label: string; cls: string }> = {
  sourced: { label: 'Sourcé', cls: 'text-emerald-300 border-emerald-500/40' },
  'from-memory': { label: 'À vérifier', cls: 'text-amber-300 border-amber-500/40' },
  illustrative: { label: 'Illustratif', cls: 'text-sky-300 border-sky-500/40' },
};

function citation(c: ClinicalClaim): string | undefined {
  if (!c.source) return c.note;
  const ev = c.evidenceId ? EVIDENCE_REGISTRY.find((e) => e.id === c.evidenceId) : undefined;
  return /as above/i.test(c.source) && ev ? ev.sourceCitation : c.source;
}

export function SourceList({ claims }: { claims: (ClinicalClaim | undefined)[] }) {
  const seen = new Set<string>();
  const rows = claims.filter((c): c is ClinicalClaim => !!c).filter((c) => {
    const key = citation(c) ?? c.id;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  if (rows.length === 0) return null;
  return (
    <ul className="space-y-1">
      {rows.map((c) => {
        const origin = originOf(c);
        const date = checkedOnOf(c);
        const s = STATUS[c.status];
        return (
          <li key={c.id} className="text-[11px] text-slate-400 break-words">
            <span className="inline-flex flex-wrap items-center gap-1 me-1 align-middle">
              <span className={`px-1 rounded border ${s.cls}`}>{s.label}</span>
              <span className={`px-1 rounded border ${LOCAL_ORIGINS.includes(origin) ? 'text-emerald-200 border-emerald-500/30' : 'text-slate-300 border-slate-600'}`}>{ORIGIN_LABEL[origin]}</span>
              <span className="text-slate-500">{date ? `ouvert le ${frDate(date)}` : 'date d’ouverture non notée'}</span>
            </span>
            {citation(c)}
          </li>
        );
      })}
    </ul>
  );
}
