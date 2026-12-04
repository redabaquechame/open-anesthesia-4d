/**
 * « Fiche de la page »: the editorial record shown at the end of every lesson, drug card and protocol sheet.
 * Status, writer, reviewer (« en attente » until a claim carries a named reviewer), source dates,
 * applicability, references, the corrections made in this room, and « Signaler une erreur ».
 * All of it comes from the claim registry and the corrections log (src/standards/pageRecord.ts, corrections.ts).
 */
import { useState } from 'react';
import { Flag } from 'lucide-react';
import { PAGE_STATUS, pageRecord } from '../standards/pageRecord';
import { CORRECTIONS } from '../standards/corrections';
import { copyReport, reportMistake } from '../utils/reportIssue';

const BUILD_DATE: string = __BUILD_DATE__;
const fmtDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

interface Props {
  claimIds: string[];
  moduleTab: string;
  /** Page name, sent with an error report. */
  page: string;
  applicability?: string;
}

const DEFAULT_SCOPE = 'Formation uniquement. Avant tout geste, suivez la loi marocaine, le protocole écrit de votre service et la notice du produit utilisé.';

export function EditorialRecord({ claimIds, moduleTab, page, applicability = DEFAULT_SCOPE }: Props) {
  const today = new Date().toISOString().slice(0, 10);
  const r = pageRecord(claimIds, today);
  const s = PAGE_STATUS[r.status];
  const staleBuild = Number.isFinite(Date.parse(BUILD_DATE)) && Date.parse(today) - Date.parse(BUILD_DATE) > 180 * 86400_000;
  const fixes = CORRECTIONS.filter((c) => c.modules.includes(moduleTab));
  const [sent, setSent] = useState<string>('');
  const ctx = { moduleTab, locale: 'fr-FR', page };

  return (
    <aside aria-label="Fiche de la page" className="mt-6 rounded border border-oa-hairline bg-oa-surface p-3 text-[12px] text-oa-text-muted print:border-slate-400">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className={`inline-flex items-center rounded border px-2 py-0.5 font-semibold ${s.tone}`}>{s.label}</span>
        <span>Relecture clinique : {r.reviewers.length ? r.reviewers.join(', ') : 'en attente'}</span>
        <span>Version du {fmtDate(BUILD_DATE)}</span>
      </div>
      <p className="mt-1">{s.detail}</p>
      {staleBuild && (
        <p role="note" className="mt-1.5 rounded border border-amber-400/40 bg-amber-400/10 px-2 py-1 text-amber-200">
          Copie hors ligne ancienne (&gt; 6 mois) : connectez-vous pour vérifier les corrections cliniques.
        </p>
      )}
      <details className="mt-2">
        <summary className="min-h-11 flex items-center cursor-pointer text-slate-200">Fiche de la page : rédaction, sources, corrections</summary>
        <dl className="mt-1 grid gap-x-3 gap-y-1.5 sm:grid-cols-[10rem_1fr]">
          <dt className="font-semibold text-slate-300">Rédaction</dt>
          <dd>Rédigé avec une IA (Claude, Anthropic) à partir des textes cités ; chaque valeur renvoie à sa source.</dd>
          <dt className="font-semibold text-slate-300">Relecture</dt>
          <dd>{r.reviewers.length ? `Relu par ${r.reviewers.join(', ')}.` : 'En attente : aucun clinicien n’a encore relu cette page.'}</dd>
          <dt className="font-semibold text-slate-300">Valeurs</dt>
          <dd>
            {r.total === 0
              ? 'Aucune valeur clinique sur cette page.'
              : `${r.total} : ${r.sourced} sourcée(s), ${r.toVerify} à vérifier, ${r.illustrative} illustrative(s).`}
            {r.oldest && r.newest && (
              <> Sources ouvertes {r.oldest === r.newest ? `le ${fmtDate(r.oldest)}` : `entre le ${fmtDate(r.oldest)} et le ${fmtDate(r.newest)}`}.</>
            )}
          </dd>
          <dt className="font-semibold text-slate-300">Applicabilité</dt>
          <dd>{applicability}</dd>
          {r.sources.length > 0 && (
            <>
              <dt className="font-semibold text-slate-300">Références ({r.sources.length})</dt>
              <dd>
                <ul className="space-y-1 break-words">
                  {r.sources.map((src) => (
                    <li key={src}>{src}</li>
                  ))}
                </ul>
              </dd>
            </>
          )}
          <dt className="font-semibold text-slate-300">Corrections</dt>
          <dd>
            {fixes.length === 0 ? (
              'Aucune correction notée pour cette salle.'
            ) : (
              <ul className="space-y-1">
                {fixes.map((c) => (
                  <li key={c.date + c.what}>
                    <span className="oa-num text-slate-300">{c.date}</span> — {c.what}
                  </li>
                ))}
              </ul>
            )}
            <span className="block mt-1">Toutes les corrections : page d’accueil, rubrique « Méthode, validation, corrections… ».</span>
          </dd>
        </dl>
      </details>
      <div className="mt-2 flex flex-wrap items-center gap-2 print:hidden">
        <button
          type="button"
          onClick={async () => setSent((await reportMistake(ctx)) === 'opened' ? 'Formulaire ouvert sur GitHub.' : 'Signalement copié.')}
          className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Flag className="w-4 h-4" aria-hidden="true" /> Signaler une erreur
        </button>
        <button
          type="button"
          onClick={async () => setSent((await copyReport(ctx)) ? 'Signalement copié : collez-le dans un message.' : 'Copie impossible sur cet appareil.')}
          className="min-h-11 px-3 rounded text-sm text-oa-text-dim hover:text-white cursor-pointer"
        >
          Sans compte GitHub : copier le signalement
        </button>
        {sent && <span role="status" className="text-slate-300">{sent}</span>}
      </div>
    </aside>
  );
}
