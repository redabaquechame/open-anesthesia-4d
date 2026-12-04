/**
 * « Chercher » : one box that finds a drug, a protocol, a crisis, a lesson or a room from anywhere.
 * Opened from the header, the phone tab bar, Ctrl+K or « / ». Arrow keys move, Entrée opens, Échap closes.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { AppModuleId } from '../../standards/programmeTypes';
import { search, type SearchEntry, type SearchKind } from './searchIndex';

const KIND_STYLE: Record<SearchKind, string> = {
  Médicament: 'text-sky-300 border-sky-400/40',
  Protocole: 'text-emerald-300 border-emerald-400/40',
  Crise: 'text-rose-300 border-rose-400/40',
  Cours: 'text-amber-200 border-amber-400/40',
  Leçon: 'text-amber-200 border-amber-400/40',
  Outil: 'text-violet-300 border-violet-400/40',
  Salle: 'text-slate-300 border-slate-400/40',
};

const SUGGESTIONS = ['propofol', 'anaphylaxie', 'jeûne', 'césarienne', 'sugammadex', 'intubation difficile', 'dose maximale'];

export default function SearchDialog({ onClose, onOpen }: { onClose: () => void; onOpen: (m: AppModuleId, item: string | null) => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const results = useMemo(() => search(q), [q]);

  useEffect(() => {
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);
  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  const choose = (e: SearchEntry) => {
    onClose();
    onOpen(e.module, e.item);
  };

  const onKey = (ev: React.KeyboardEvent) => {
    if (ev.key === 'Escape') onClose();
    else if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (ev.key === 'Enter' && results[sel]) {
      ev.preventDefault();
      choose(results[sel]);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 sm:pt-[10vh]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chercher dans la plateforme"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKey}
        className="w-full sm:max-w-[640px] h-full sm:h-auto sm:max-h-[75vh] flex flex-col bg-oa-surface sm:border border-oa-border-strong sm:rounded-lg shadow-2xl"
      >
        <div className="flex items-center gap-2 px-3 border-b border-oa-hairline">
          <Search className="w-5 h-5 text-oa-text-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Médicament, protocole, crise, leçon…"
            aria-label="Chercher"
            aria-controls="oa-search-results"
            aria-activedescendant={results[sel] ? `oa-search-${sel}` : undefined}
            enterKeyHint="search"
            className="flex-1 min-h-14 bg-transparent text-base text-white outline-none placeholder:text-oa-text-muted"
          />
          <button onClick={onClose} aria-label="Fermer" className="w-11 h-11 -me-2 flex items-center justify-center rounded hover:bg-oa-hover cursor-pointer">
            <X className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {q.trim() === '' ? (
          <div className="p-4 text-sm text-oa-text-dim">
            <p>Cherchez par nom ou par mot : un médicament, une fiche de protocole, une crise, une leçon.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => setQ(s)} className="min-h-9 px-3 rounded-full border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-slate-200 cursor-pointer">
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-4 hidden sm:block text-[12px] text-oa-text-muted">Raccourci : Ctrl + K ou « / » depuis n’importe quel écran.</p>
          </div>
        ) : results.length === 0 ? (
          <p className="p-4 text-sm text-oa-text-dim">Rien ne correspond à « {q} ». Essayez un autre mot, sans abréviation.</p>
        ) : (
          <ul id="oa-search-results" ref={listRef} role="listbox" className="flex-1 overflow-y-auto p-1.5">
            {results.map((e, i) => (
              <li key={`${e.module}:${e.item}:${e.kind}`} id={`oa-search-${i}`} data-i={i} role="option" aria-selected={i === sel}>
                <button
                  onClick={() => choose(e)}
                  onMouseMove={() => setSel(i)}
                  className={`w-full min-h-12 text-start px-3 py-2 rounded flex items-start gap-3 cursor-pointer ${i === sel ? 'bg-oa-hover' : ''}`}
                >
                  <span className={`mt-0.5 shrink-0 w-[86px] text-center text-[11px] border rounded px-1 py-0.5 ${KIND_STYLE[e.kind]}`}>{e.kind}</span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{e.title}</span>
                    <span className="text-[12px] text-oa-text-dim line-clamp-2">{e.sub}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
