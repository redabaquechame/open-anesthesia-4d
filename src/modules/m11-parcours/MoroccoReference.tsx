import { useState } from 'react';
import { ArrowRight, Download, ExternalLink, Search } from 'lucide-react';
import type { AppModuleId } from '../../standards/programmeTypes';
import { MOROCCO_REFERENCE, PEDAGOGICAL_USE, sourcesFor, templateText } from './referenceTopics';

const searchText = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const actionClass =
  'inline-flex items-center gap-1.5 min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong text-sm text-slate-100 cursor-pointer';

function downloadTemplate(entry: (typeof MOROCCO_REFERENCE)[number]) {
  const url = URL.createObjectURL(new Blob([templateText(entry)], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `anesthesie-maroc-${entry.id}.md`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function MoroccoReference({
  onNavigate,
  onOpenMilestones,
}: {
  onNavigate?: (moduleId: AppModuleId) => void;
  onOpenMilestones: () => void;
}) {
  const [query, setQuery] = useState('');
  const tokens = searchText(query.trim()).split(/\s+/).filter(Boolean);
  const entries = MOROCCO_REFERENCE.filter((entry) => {
    const haystack = searchText([
      entry.title,
      entry.context,
      entry.description,
      ...entry.fields,
      ...entry.modules.map(({ label }) => label),
    ].join(' '));
    return tokens.every((token) => haystack.includes(token));
  });

  return (
    <section aria-labelledby="reference-ma-title" className="flex flex-col gap-4">
      <header className="border border-oa-hairline rounded bg-oa-surface px-4 py-4 sm:p-5">
        <h2 id="reference-ma-title" className="text-2xl font-semibold text-white">Référence Maroc</h2>
        <p className="mt-1 text-sm text-slate-300">Sources marocaines, exercices et fiches à télécharger pour les étudiants IAR et les résidents.</p>
        <p className="mt-2 text-xs text-slate-400">{PEDAGOGICAL_USE}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={actionClass} onClick={onOpenMilestones}>Jalons SMAAR / MBACC <ArrowRight aria-hidden className="w-4 h-4" /></button>
          {onNavigate && <button type="button" className={actionClass} onClick={() => onNavigate('M14')}>Parcours de cours <ArrowRight aria-hidden className="w-4 h-4" /></button>}
        </div>
      </header>

      <div>
        <label htmlFor="reference-ma-search" className="block text-sm font-medium text-slate-200 mb-1.5">Rechercher une fiche</label>
        <div className="flex items-center gap-2 px-3 bg-oa-surface border border-oa-hairline rounded focus-within:border-slate-400">
          <Search aria-hidden className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            id="reference-ma-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="IAR21, aspiration, échographie…"
            className="w-full min-h-11 bg-transparent text-slate-100 outline-none"
          />
        </div>
        <p role="status" className="mt-1.5 text-sm text-slate-400">
          {entries.length === 1 ? '1 fiche' : `${entries.length} fiches`}
        </p>
      </div>

      {entries.length === 0 && (
        <p className="p-4 rounded border border-oa-hairline">Essayez un autre mot ou effacez votre recherche.</p>
      )}
      <div className="grid gap-3 lg:grid-cols-2">
        {entries.map((entry) => (
          <article key={entry.id} className="flex flex-col gap-3 border border-oa-hairline rounded bg-oa-surface p-4">
            <div>
              <p className="text-xs text-emerald-300">{entry.context}</p>
              <h3 className="mt-1 font-semibold text-white">{entry.title}</h3>
              <p className="mt-1 text-sm text-slate-300">{entry.description}</p>
            </div>
            <ul aria-label="Sources" className="text-xs leading-relaxed text-slate-400 space-y-1.5">
              {sourcesFor(entry).map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer" className="text-slate-200 underline underline-offset-2 hover:text-white">
                    {source.label} <ExternalLink aria-hidden className="inline w-3 h-3" />
                  </a>
                  <p>{source.scope}</p>
                </li>
              ))}
            </ul>
            <details className="border-y border-oa-hairline">
              <summary className="py-2 text-sm text-slate-200 cursor-pointer">Aperçu de la fiche</summary>
              <ul className="list-disc ps-5 pb-3 space-y-1 text-sm text-slate-300">
                {entry.fields.map((field) => <li key={field}>{field}</li>)}
              </ul>
            </details>
            <div className="mt-auto flex flex-wrap gap-2">
              <button
                type="button"
                className={actionClass}
                onClick={() => downloadTemplate(entry)}
                aria-label={`Télécharger la fiche : ${entry.title} (Markdown)`}
              >
                <Download aria-hidden className="w-4 h-4" /> Télécharger (.md)
              </button>
              {onNavigate && entry.modules.map(({ id, label }) => (
                <button key={id} type="button" className={actionClass} onClick={() => onNavigate(id)}>{label}</button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

