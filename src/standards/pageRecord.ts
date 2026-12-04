/**
 * Editorial record of one page (lesson, drug card, protocol sheet): who wrote it, who reviewed it, how
 * old its sources are, and one of five statuses. Everything is computed from the claim registry, so the
 * record cannot say more than the registry does. No reviewer name is ever written here by hand: a name
 * appears only once a claim carries `reviewedBy`.
 * Import from lazy screens only (pulls every claim).
 */
import { CLAIM_BY_ID } from './allClaims';
import { checkedOnOf } from './provenance';

export type PageStatus = 'brouillon' | 'source-ia' | 'relu' | 'revision' | 'retire';

export const PAGE_STATUS: Record<PageStatus, { label: string; detail: string; tone: string }> = {
  brouillon: {
    label: 'Brouillon',
    detail: 'Des valeurs de cette page restent à vérifier sur le texte source.',
    tone: 'border-amber-400/50 text-amber-200',
  },
  'source-ia': {
    label: 'Sources vérifiées par l’IA, non relues',
    detail: 'Chaque valeur a été comparée par l’IA au texte source ouvert. Aucun clinicien n’a encore relu cette page.',
    tone: 'border-sky-400/50 text-sky-200',
  },
  relu: {
    label: 'Relu par un clinicien',
    detail: 'Chaque valeur de cette page a été relue par un clinicien nommé.',
    tone: 'border-emerald-400/50 text-emerald-200',
  },
  revision: {
    label: 'Révision nécessaire',
    detail: 'Au moins une source a été ouverte il y a plus de 12 mois : elle a pu changer depuis.',
    tone: 'border-rose-400/50 text-rose-200',
  },
  retire: {
    label: 'Retiré',
    detail: 'Ce contenu n’est plus enseigné ; il reste visible pour l’historique.',
    tone: 'border-slate-500 text-slate-400',
  },
};

/** A source opened longer ago than this asks for a new check (same rule as the sanity check). */
export const STALE_DAYS = 365;

export interface PageRecord {
  status: PageStatus;
  total: number;
  sourced: number;
  toVerify: number;
  illustrative: number;
  reviewers: string[];
  oldest?: string;
  newest?: string;
  sources: string[];
}

/** One reference per document: drop the label section (« RCP § 4.2 ») and the opening date, so the
 *  same label read in four sections is listed once. */
const docOf = (s: string) =>
  s
    .replace(/,?\s*(RCP\s*)?§\s*[\d.]+/g, '')
    .replace(/\s*\((opened|ouvert)[^)]*\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

const days = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / 86_400_000;

export function pageRecord(claimIds: string[], today: string, opts: { retired?: boolean } = {}): PageRecord {
  const claims = [...new Set(claimIds)].map((id) => CLAIM_BY_ID.get(id)).filter((c) => c !== undefined);
  const dates = claims.map((c) => checkedOnOf(c)).filter((d): d is string => !!d).sort();
  const reviewers = [...new Set(claims.map((c) => c.reviewedBy).filter((r): r is string => !!r))];
  const sources = [...new Set(claims.map((c) => c.source).filter((s): s is string => !!s).map(docOf))];
  const toVerify = claims.filter((c) => c.status === 'from-memory').length;
  const rec: PageRecord = {
    status: 'source-ia',
    total: claims.length,
    sourced: claims.filter((c) => c.status === 'sourced').length,
    toVerify,
    illustrative: claims.filter((c) => c.status === 'illustrative').length,
    reviewers,
    oldest: dates[0],
    newest: dates[dates.length - 1],
    sources,
  };
  if (opts.retired) rec.status = 'retire';
  else if (toVerify > 0) rec.status = 'brouillon';
  else if (rec.oldest && days(rec.oldest, today) > STALE_DAYS) rec.status = 'revision';
  else if (claims.length > 0 && claims.every((c) => c.status !== 'sourced' || c.reviewedBy)) rec.status = reviewers.length ? 'relu' : 'source-ia';
  return rec;
}
