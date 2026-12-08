import { useEffect, useMemo, useState } from 'react';
import { BookMarked, CheckCircle2, Circle, Download, ExternalLink, FileText, GraduationCap, Library, Printer, Scale, Search } from 'lucide-react';
import type { LocaleCode } from '../../standards/clinicalStandards';
import type { AppModuleId, OfficialResource, Programme, ProgrammeItem, RegionId, ResourceKind } from '../../standards/programmeTypes';
import { PROGRAMMES } from '../../standards/programmes';
import { OFFICIAL_RESOURCES } from '../../standards/officialResources';
import { DOMAINS } from '../../standards/curriculum';
import { MoroccoReference } from './MoroccoReference';

const STORAGE_KEY = 'oa4d.parcours.v1';

const REGION_ORDER: { id: RegionId; label: string; flag: string }[] = [
  { id: 'ma', label: 'Maroc', flag: '🇲🇦' },
  { id: 'fr', label: 'France', flag: '🇫🇷' },
  { id: 'ca', label: 'Canada / Québec', flag: '🇨🇦' },
  { id: 'eu', label: 'Europe', flag: '🇪🇺' },
];

const DEFAULT_REGION: Record<LocaleCode, RegionId> = { 'fr-FR': 'ma', 'fr-CA': 'ca', 'en-INT': 'eu' };

const MODULE_LABEL: Record<AppModuleId, string> = {
  M1_M2: 'Poste & ventilation',
  M3: 'Halogénés',
  M4: 'AIVOC & EEG',
  M5: 'Curares',
  M6: 'Écho-ALR & cœur',
  M7: 'Rachis & péridurale',
  M8: 'Fibroscopie & DLT',
  M9: 'Crises',
  M10: 'Consultation',
  M11: 'Parcours',
  M12: 'Révision',
  M13: 'Chambre des erreurs',
  M14: 'Cours',
  M15: 'Protocoles',
  M16: 'Médicaments',
};

const READING_CLS: Record<string, string> = {
  'texte intégral': 'border-emerald-500/50 text-emerald-300',
  résumé: 'border-amber-500/50 text-amber-300',
  synthèse: 'border-amber-500/50 text-amber-300',
  'non ouvert': 'border-rose-500/50 text-rose-300',
};

type Progress = Record<string, string>; // item id → ISO date when ticked
type StatusFilter = 'all' | 'todo' | 'done';

function loadProgress(): Progress {
  try {
    const p: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (!p || typeof p !== 'object' || Array.isArray(p)) return {};
    return Object.fromEntries(Object.entries(p).filter(([, v]) => typeof v === 'string')) as Progress;
  } catch {
    return {};
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

function printPortfolio(p: Programme, progress: Progress) {
  const total = p.stages.reduce((n, s) => n + s.items.length, 0);
  const done = p.stages.reduce((n, s) => n + s.items.filter((i) => progress[i.id]).length, 0);
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';"><title>Portfolio — ${esc(p.label)}</title>
<style>body{font:13px/1.45 system-ui,sans-serif;max-width:820px;margin:24px auto;color:#111}h1{font-size:20px}h2{font-size:15px;margin-top:20px;border-bottom:1px solid #ccc}
li{margin:3px 0}.ok{color:#0a7a3a}.no{color:#999}small{color:#555}</style></head><body>
<h1>Portfolio de compétences — ${esc(p.label)}</h1>
<p><small>${esc(p.officialTitle)} · ${esc(p.body)} · ${esc(p.version)}<br>Progression auto-déclarée : ${done}/${total} · imprimé le ${new Date().toLocaleDateString('fr-FR')}<br>
Outil pédagogique (Open Anesthesia 4D) — ne remplace pas le portfolio ni l’évaluation officiels.</small></p>
${p.stages
  .map(
    (s) => `<h2>${esc(s.title)}${s.duration ? ` <small>(${esc(s.duration)})</small>` : ''}</h2><ul>${s.items
      .map((i) => `<li class="${progress[i.id] ? 'ok' : 'no'}">${progress[i.id] ? '☑' : '☐'} ${esc(i.text)}${progress[i.id] ? ` <small>— ${new Date(progress[i.id]).toLocaleDateString('fr-FR')}</small>` : ''}</li>`)
      .join('')}</ul>`
  )
  .join('')}
<p><small>Source : ${esc(p.url)}</small></p></body></html>`;
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  window.open(url, '_blank', 'noopener');
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function exportProgress(progress: Progress) {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'open-anesthesia-4d', version: 1, progress }, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'parcours-anesthesie.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function ResourceCard({ r, onNavigate }: { r: OfficialResource; onNavigate?: (m: AppModuleId) => void }) {
  return (
    <div id={`res-${r.id}`} className="border border-oa-hairline rounded p-2.5 bg-oa-surface text-xs scroll-mt-24">
      <div className="flex items-start justify-between gap-2">
        <a href={r.url} target="_blank" rel="noreferrer" className="font-semibold text-slate-100 hover:text-white hover:underline">
          {r.title} <ExternalLink className="inline w-3 h-3" />
        </a>
        <span className="shrink-0 oa-num text-xs text-slate-400">{r.year}</span>
      </div>
      {r.originalTitle && <div className="text-xs italic text-slate-500">{r.originalTitle}</div>}
      <div className="text-xs text-slate-400 mt-0.5">
        {r.body}
        {r.citation && <> · {r.citation}</>}
      </div>
      <div className="flex flex-wrap gap-1 mt-1 text-xs">
        <span className="px-1.5 rounded border border-slate-700 text-slate-300">{r.kind}</span>
        <span className={`px-1.5 rounded border ${READING_CLS[r.reading]}`}>lu : {r.reading}</span>
        <span className="px-1.5 rounded border border-slate-700 text-slate-400">accès : {r.access}</span>
        {r.licence && <span className="px-1.5 rounded border border-slate-700 text-slate-400">{r.licence}</span>}
      </div>
      {r.keyPoints && r.keyPoints.length > 0 && (
        <ul className="list-disc ps-4 mt-1.5 space-y-0.5 text-slate-300">
          {r.keyPoints.map((k, i) => (
            <li key={i}>{k}</li>
          ))}
        </ul>
      )}
      {r.modules && r.modules.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1.5">
          {r.modules.map((m) => (
            <button key={m} onClick={() => onNavigate?.(m)} className="px-1.5 py-0.5 rounded bg-oa-raised border border-oa-border-strong text-slate-200 text-xs hover:bg-oa-hover cursor-pointer">
              ▶ {MODULE_LABEL[m]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ParcoursModule({ locale, onNavigate }: { locale: LocaleCode; onNavigate?: (m: AppModuleId) => void }) {
  const [view, setView] = useState<'morocco' | 'programme' | 'library'>(locale === 'fr-FR' ? 'morocco' : 'programme');
  const [region, setRegion] = useState<RegionId>(DEFAULT_REGION[locale] ?? 'fr');
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<ResourceKind | 'all'>('all');
  const [libRegion, setLibRegion] = useState<string>('all');
  const [domain, setDomain] = useState<string>('all');
  const [mq, setMq] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* private mode: progress lives for this session only */
    }
  }, [progress]);

  const programmes = PROGRAMMES.filter((p) => p.region === region);
  const [pid, setPid] = useState<string | undefined>(programmes[0]?.id);
  const programme = programmes.find((p) => p.id === pid) ?? programmes[0];

  const toggle = (id: string) =>
    setProgress((pr) => {
      const n = { ...pr };
      if (n[id]) delete n[id];
      else n[id] = new Date().toISOString();
      return n;
    });

  const resourcesById = useMemo(() => new Map(OFFICIAL_RESOURCES.map((r) => [r.id, r])), []);
  const domainName = (id?: string) => DOMAINS.find((d) => d.id === id)?.name.fr;

  const library = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return OFFICIAL_RESOURCES.filter(
      (r) =>
        (kind === 'all' || r.kind === kind) &&
        (libRegion === 'all' || r.region === libRegion) &&
        (domain === 'all' || r.domains.includes(domain)) &&
        (!needle || `${r.title} ${r.originalTitle ?? ''} ${r.body} ${r.citation ?? ''} ${(r.keyPoints ?? []).join(' ')}`.toLowerCase().includes(needle))
    ).sort((a, b) => b.year - a.year);
  }, [q, kind, libRegion, domain]);

  const openResource = (id: string) => {
    setView('library');
    setQ('');
    setKind('all');
    setLibRegion('all');
    setDomain('all');
    setTimeout(() => document.getElementById(`res-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const total = programme ? programme.stages.reduce((n, s) => n + s.items.length, 0) : 0;
  const done = programme ? programme.stages.reduce((n, s) => n + s.items.filter((i) => progress[i.id]).length, 0) : 0;

  const en = locale === 'en-INT';
  const STATUS_CHIPS: { id: StatusFilter; label: string }[] = [
    { id: 'all', label: en ? 'All' : 'Tous' },
    { id: 'todo', label: en ? 'To do' : 'À faire' },
    { id: 'done', label: en ? 'Done' : 'Validés' },
  ];
  const needle = mq.trim().toLowerCase();
  const matches = (i: ProgrammeItem) =>
    (status === 'all' || (status === 'done') === !!progress[i.id]) && (!needle || i.text.toLowerCase().includes(needle));
  const filtering = status !== 'all' || !!needle;
  const visibleStages = programme ? programme.stages.map((s) => ({ s, items: s.items.filter(matches) })).filter((x) => !filtering || x.items.length > 0) : [];

  const chipCls = (on: boolean) =>
    `px-2 min-h-7 rounded border cursor-pointer flex items-center gap-1 ${on ? 'bg-oa-hover border-slate-400 text-white' : 'bg-oa-raised border-oa-hairline text-slate-300 hover:border-oa-border-strong'}`;
  const toolBtn = 'px-2 min-h-7 rounded border border-oa-border-strong bg-oa-raised hover:bg-oa-hover cursor-pointer flex items-center gap-1 text-slate-200';

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto p-3 flex flex-col gap-3 text-slate-200">
      <section className="bg-oa-surface border border-oa-hairline rounded p-3 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-slate-400" /> Références en anesthésie-réanimation
          </h2>
          <div className="flex flex-wrap gap-1.5 text-xs" role="group" aria-label="Vues des références">
            <button onClick={() => setView('morocco')} className={chipCls(view === 'morocco')} aria-pressed={view === 'morocco'}>
              Référence Maroc
            </button>
            <button onClick={() => setView('programme')} className={chipCls(view === 'programme')} aria-pressed={view === 'programme'}>
              <BookMarked className="w-3.5 h-3.5" /> Programmes
            </button>
            <button onClick={() => setView('library')} className={chipCls(view === 'library')} aria-pressed={view === 'library'}>
              <Library className="w-3.5 h-3.5" /> Bibliothèque officielle (<span className="oa-num">{OFFICIAL_RESOURCES.length}</span>)
            </button>
          </div>
        </div>
      </section>

      {view === 'morocco' && (
        <MoroccoReference
          onNavigate={onNavigate}
          onOpenMilestones={() => {
            setRegion('ma');
            setPid(PROGRAMMES.find((p) => p.region === 'ma')?.id);
            setView('programme');
          }}
        />
      )}

      {view === 'programme' && (
        <>
          <section className="md:sticky md:top-11 md:z-20 bg-oa-surface border border-oa-hairline rounded text-xs flex flex-col">
            <div className="flex flex-wrap items-center gap-1.5 px-3 py-2">
              {REGION_ORDER.map((r) => {
                const n = PROGRAMMES.filter((p) => p.region === r.id).length;
                return (
                  <button
                    key={r.id}
                    onClick={() => {
                      setRegion(r.id);
                      setPid(PROGRAMMES.find((p) => p.region === r.id)?.id);
                    }}
                    className={chipCls(region === r.id)}
                  >
                    {r.flag} {r.label} <span className="oa-num text-xs text-slate-400">({n})</span>
                  </button>
                );
              })}
              {programmes.length > 1 && (
                <>
                  <span className="w-px self-stretch bg-oa-hairline mx-1" aria-hidden />
                  {programmes.map((p) => (
                    <button key={p.id} onClick={() => setPid(p.id)} className={chipCls(programme?.id === p.id)}>
                      {p.label}
                    </button>
                  ))}
                </>
              )}
              {programme && (
                <div className="ms-auto flex gap-1.5">
                  <button onClick={() => printPortfolio(programme, progress)} className={toolBtn}>
                    <Printer className="w-3.5 h-3.5" /> Imprimer mon portfolio
                  </button>
                  <button onClick={() => exportProgress(progress)} className={toolBtn}>
                    <Download className="w-3.5 h-3.5" /> Exporter
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 px-3 py-2 border-t border-oa-hairline">
              <div className="flex items-center gap-2 flex-1 min-w-[180px]">
                <div className="flex-1 h-1.5 rounded-sm bg-oa-raised overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: `${total ? (100 * done) / total : 0}%` }} />
                </div>
                <span className="oa-num text-slate-200 shrink-0">
                  {done} / {total}
                </span>
              </div>
              <label className="flex items-center gap-1.5 flex-1 min-w-[180px] min-h-7 bg-oa-canvas border border-oa-hairline rounded px-2 focus-within:border-oa-border-strong">
                <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <input
                  type="search"
                  value={mq}
                  onChange={(e) => setMq(e.target.value)}
                  placeholder={en ? 'Search milestones…' : 'Rechercher une compétence…'}
                  aria-label={en ? 'Search milestones' : 'Rechercher une compétence'}
                  className="bg-transparent outline-none flex-1 min-w-0 text-slate-200"
                />
              </label>
              <div className="flex gap-1" role="group">
                {STATUS_CHIPS.map((c) => (
                  <button key={c.id} onClick={() => setStatus(c.id)} aria-pressed={status === c.id} className={chipCls(status === c.id)}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {!programme && <div className="text-sm text-slate-400 p-4">Programme en cours de constitution pour cette région.</div>}

          {programme && (
            <>
              <section className="bg-oa-surface border border-oa-hairline rounded p-3 text-xs flex flex-col gap-1.5">
                <a href={programme.url} target="_blank" rel="noreferrer" className="font-semibold text-sm text-white hover:underline">
                  {programme.flag} {programme.officialTitle} <ExternalLink className="inline w-3.5 h-3.5" />
                </a>
                <div className="text-slate-400">
                  {programme.body} · {programme.version} · <span className="text-slate-200">durée : {programme.duration}</span> ·{' '}
                  <span className={`px-1 rounded border ${READING_CLS[programme.reading]}`}>lu : {programme.reading}</span>
                </div>
                <p className="text-slate-300">{programme.structure}</p>
                {programme.assessment && (
                  <p className="text-slate-300">
                    <span className="font-semibold text-slate-100">Évaluation : </span>
                    {programme.assessment}
                  </p>
                )}
                {programme.legal && programme.legal.length > 0 && (
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-slate-100 flex items-center gap-1">
                      <Scale className="w-3.5 h-3.5" /> Textes officiels
                    </span>
                    {programme.legal.map((l) => (
                      <a key={l.url + l.title} href={l.url} target="_blank" rel="noreferrer" className="text-slate-300 underline decoration-oa-border-strong hover:text-white">
                        {l.title}
                      </a>
                    ))}
                  </div>
                )}
                {programme.caveats && programme.caveats.length > 0 && (
                  <ul className="text-amber-300/90 list-disc ps-4">
                    {programme.caveats.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                )}
                <div className="text-xs text-slate-500">Droits : {programme.reuse}</div>
              </section>

              <section className="bg-oa-surface border border-oa-hairline rounded text-xs">
                {visibleStages.length === 0 && (
                  <div className="px-3 py-4 text-slate-400">{en ? 'No milestone matches.' : 'Aucune compétence ne correspond.'}</div>
                )}
                {visibleStages.map(({ s, items }, si) => {
                  const sd = s.items.filter((i) => progress[i.id]).length;
                  return (
                    <div key={s.id} className={si > 0 ? 'border-t border-oa-border-strong' : ''}>
                      <div className="px-3 pt-3 pb-2 flex flex-col gap-1 bg-oa-raised/40">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-semibold text-slate-100 text-sm">
                            {s.title} {s.duration && <span className="text-xs font-normal text-slate-400">· {s.duration}</span>}
                          </h3>
                          <span className="oa-num text-xs text-slate-400">
                            {sd} / {s.items.length}
                          </span>
                        </div>
                        {s.summary && <p className="text-slate-400">{s.summary}</p>}
                        {s.placements && s.placements.length > 0 && (
                          <div className="text-slate-300">
                            <span className="font-semibold text-slate-100">Stages : </span>
                            {s.placements.join(' · ')}
                          </div>
                        )}
                      </div>
                      <ul>
                        {items.map((i) => {
                          const ok = !!progress[i.id];
                          return (
                            <li key={i.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 min-h-8 px-3 py-1.5 border-t border-oa-hairline hover:bg-oa-hover">
                              <button
                                onClick={() => toggle(i.id)}
                                role="checkbox"
                                aria-checked={ok}
                                title={ok ? 'Décocher' : 'Cocher'}
                                className="flex-1 min-w-[220px] flex items-start gap-2 text-start cursor-pointer"
                              >
                                {ok ? <CheckCircle2 className="w-4 h-4 mt-px shrink-0 text-emerald-400" /> : <Circle className="w-4 h-4 mt-px shrink-0 text-slate-500" />}
                                <span className="flex flex-col">
                                  <span className={ok ? 'text-slate-400 line-through decoration-slate-600' : 'text-slate-200'}>{i.text}</span>
                                  {i.domain && <span className="text-xs text-slate-500">{domainName(i.domain)}</span>}
                                </span>
                              </button>
                              {((i.resources ?? []).length > 0 || (i.modules ?? []).length > 0) && (
                                <div className="flex flex-wrap items-center gap-1 ms-auto">
                                  {(i.resources ?? []).map((rid) => {
                                    const r = resourcesById.get(rid);
                                    return r ? (
                                      <button key={rid} onClick={() => openResource(rid)} className="px-1.5 min-h-6 rounded border border-oa-hairline text-slate-400 text-xs hover:text-slate-200 hover:border-oa-border-strong cursor-pointer flex items-center gap-0.5">
                                        <FileText className="w-3 h-3" /> {r.body.split(/[ (/]/)[0]} <span className="oa-num">{r.year}</span>
                                      </button>
                                    ) : null;
                                  })}
                                  {(i.modules ?? []).map((m) => (
                                    <button
                                      key={m}
                                      onClick={() => onNavigate?.(m)}
                                      title={MODULE_LABEL[m]}
                                      aria-label={`${en ? 'Simulate' : 'Simuler'} : ${MODULE_LABEL[m]}`}
                                      className="px-2 min-h-6 rounded border border-oa-border-strong bg-oa-raised text-slate-100 text-xs hover:bg-oa-hover hover:border-slate-400 cursor-pointer flex items-center gap-1.5"
                                    >
                                      <span className="oa-num text-xs text-slate-400">{MODULE_LABEL[m].split(' ')[0]}</span>
                                      {en ? 'Simulate →' : 'Simuler →'}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </section>
            </>
          )}
        </>
      )}

      {view === 'library' && (
        <>
          <section className="bg-oa-surface border border-oa-hairline rounded p-3 flex flex-wrap gap-2 text-xs items-center">
            <label className="flex items-center gap-1 flex-1 min-w-[200px] bg-oa-canvas border border-oa-hairline rounded px-2 py-1">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher (titre, société, dose, mot-clé)…" className="bg-transparent outline-none flex-1 text-slate-200" />
            </label>
            <select aria-label="Région" value={libRegion} onChange={(e) => setLibRegion(e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1">
              <option value="all">Toutes les régions</option>
              <option value="ma">Maroc</option>
              <option value="fr">France</option>
              <option value="ca">Canada / Québec</option>
              <option value="eu">Europe</option>
              <option value="int">International</option>
              <option value="uk">Royaume-Uni</option>
              <option value="us">États-Unis</option>
              <option value="sn">Sénégal</option>
            </select>
            <select aria-label="Type de document" value={kind} onChange={(e) => setKind(e.target.value as ResourceKind | 'all')} className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1">
              <option value="all">Tous les types</option>
              {(['programme', 'texte officiel', 'recommandation', 'protocole', 'examen', 'norme', 'jeu de données', 'logiciel libre'] as ResourceKind[]).map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <select aria-label="Domaine" value={domain} onChange={(e) => setDomain(e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 max-w-[220px]">
              <option value="all">Tous les domaines</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name.fr}
                </option>
              ))}
            </select>
            <span className="text-slate-400 oa-num">{library.length}</span>
          </section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {library.map((r) => (
              <ResourceCard key={r.id} r={r} onNavigate={onNavigate} />
            ))}
          </div>
          {library.length === 0 && <div className="text-slate-400 text-xs p-4">Aucun document ne correspond.</div>}
        </>
      )}

      <p className="text-xs text-slate-500 px-1">
        Outil pédagogique libre : ne remplace ni les textes officiels, ni le portfolio, ni l’évaluation de votre faculté ou de votre collège. Les intitulés sont reformulés ; reportez-vous toujours au document original.
      </p>
    </main>
  );
}
