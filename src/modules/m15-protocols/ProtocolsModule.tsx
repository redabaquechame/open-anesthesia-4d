/**
 * Protocoles: one sheet per situation, as the theatre works ("tout se fait par protocole").
 * The sheets are built from the same data as the crisis room (src/modules/m9-crisis), so every step,
 * dose and local note keeps its claim and source; nothing clinical is written here.
 * « Dans mon service »: the learner's unit protocol, stored on the device only.
 */
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Dumbbell, Printer, Search } from 'lucide-react';
import type { LocaleCode } from '../../standards/clinicalStandards';
import type { AppModuleId } from '../../standards/programmeTypes';
import { EVIDENCE_REGISTRY } from '../../evidence/evidenceRegistry';
import { EVIDENCE_FR } from '../../evidence/evidenceFr';
import { CRISES } from '../m9-crisis/crisisProtocols';
import type { CrisisAction, CrisisProtocol, LocalNote } from '../m9-crisis/crisisTypes';
import { protocolStages } from './protocolStages';
import { ROUTINE_GROUPS, ROUTINE_SHEETS, resolveLine, type RoutineSheet } from './routineSheets';
import { formatDose } from '../m9-crisis/crisisEngine';
import { ShortageList } from '../m9-crisis/ShortageList';
import { requestCrisis } from '../../utils/practiceLog';
import { useRouteItem } from '../../utils/hashRoute';
import { EditorialRecord } from '../../components/EditorialRecord';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { StudyBox } from '../../components/StudyBox';
import { STUDY_BOXES } from '../../standards/courseClaims/maStudies';

const MY_KEY = (id: string) => `oa.myProtocol.${id}`;
const REGION_ORDER: LocalNote['region'][] = ['ma', 'fr', 'eu', 'ca'];
const REGION_LABEL: Record<LocalNote['region'], string> = { ma: 'Maroc', fr: 'France', eu: 'Europe', ca: 'Canada' };

function readMine(id: string): string {
  try {
    return localStorage.getItem(MY_KEY(id)) ?? '';
  } catch {
    return '';
  }
}

export function ProtocolsModule({ locale, onNavigate }: { locale: LocaleCode; onNavigate?: (m: AppModuleId) => void }) {
  void locale; // the interface is French only (owner's decision, 28 Nov 2026)
  const [openId, setOpenId] = useRouteItem('M15');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = useMemo(
    () =>
      CRISES.filter(
        (c) =>
          !q ||
          c.title.fr.toLowerCase().includes(q) ||
          c.recognition.some((r) => r.fr.toLowerCase().includes(q)) ||
          (c.shortages ?? []).some((s) => `${s.item} ${s.instead}`.toLowerCase().includes(q))
      ),
    [q]
  );
  const routine = useMemo(
    () =>
      ROUTINE_SHEETS.filter(
        (s) =>
          !q ||
          `${s.title} ${s.when}`.toLowerCase().includes(q) ||
          s.sections.some((sec) => sec.lines.some((l) => resolveLine(l)?.text.toLowerCase().includes(q)))
      ),
    [q]
  );
  const open = CRISES.find((c) => c.id === openId);
  const openRoutine = ROUTINE_SHEETS.find((s) => s.id === openId);

  return (
    <main className="flex-1 w-full max-w-[900px] mx-auto px-4 py-6 text-slate-200">
      {openRoutine ? (
        <RoutineSheetView
          key={openRoutine.id}
          s={openRoutine}
          onBack={() => setOpenId(null)}
          onPractice={(m) => {
            if (openRoutine.practice?.crisis) requestCrisis(openRoutine.practice.crisis);
            onNavigate?.(m);
          }}
        />
      ) : !open ? (
        <>
          <h1 className="text-2xl font-semibold text-white">Protocoles</h1>
          <p className="mt-2 text-sm text-oa-text-dim">
            Au bloc, chaque situation suit un protocole écrit : texte marocain d’abord, puis la recommandation française. Chaque fiche donne la conduite à tenir étape par étape, les doses, les pièges et la source, avec un exercice pour s’entraîner. Ajoutez le protocole de votre service dans « Dans mon service ».
          </p>
          <label className="mt-4 flex items-center gap-2 bg-oa-surface border border-oa-hairline rounded px-3 min-h-11">
            <Search className="w-4 h-4 text-oa-text-muted" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Chercher une situation, un signe ou un médicament (ex. céfalotine, convulsions)"
              className="flex-1 min-h-9 bg-transparent text-sm text-white outline-none"
            />
          </label>
          {ROUTINE_GROUPS.map((g) => {
            const sheets = routine.filter((s) => g.ids.includes(s.id));
            if (sheets.length === 0) return null;
            return (
              <section key={g.title}>
                <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-oa-text-muted">Protocoles courants · {g.title}</h2>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {sheets.map((s) => (
                    <li key={s.id}>
                      <button
                        onClick={() => setOpenId(s.id)}
                        className="w-full min-h-11 text-start px-3 py-2 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong cursor-pointer"
                      >
                        <span className="block text-sm font-semibold text-white">{s.title}</span>
                        <span className="block text-[12px] text-oa-text-dim">
                          {s.sections.some((sec) => sec.title.startsWith('Au Maroc')) ? 'Texte marocain · ' : ''}
                          {s.when}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          {list.length > 0 && <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-oa-text-muted">Urgences du bloc</h2>}
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {list.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => setOpenId(c.id)}
                  className="w-full min-h-11 text-start px-3 py-2 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong cursor-pointer"
                >
                  <span className="block text-sm font-semibold text-white">{c.title.fr}</span>
                  <span className="block text-[12px] text-oa-text-dim">
                    {c.localNotes?.some((n) => n.region === 'ma') ? 'Notes marocaines · ' : ''}
                    {c.shortages?.length ? 'Si un médicament manque · ' : ''}
                    {protocolStages(c).length} étapes · exercice disponible
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {list.length === 0 && routine.length === 0 && <p className="mt-3 text-sm text-oa-text-dim">Aucune fiche ne correspond.</p>}
          {!query.trim() && (
            <div className="mt-6">
              <StudyBox title="Ce qu’une étude a mesuré dans un CHU marocain" ids={STUDY_BOXES.protocols}>
                <p className="mt-2">La fiche « Check-list » de cette salle détaille ses trois temps. La consultation pré-anesthésique, la salle de réveil et le monitorage n’ont pas encore de fiche ici.</p>
              </StudyBox>
            </div>
          )}
          <p className="mt-6 text-[12px] text-oa-text-muted">
            Les fiches suivent les textes marocains ouverts (SMAAR, CHU Hassan II de Fès, AMMPS), puis français et internationaux. Une fiche manque ? Notez le protocole de votre service dans « Dans mon service ».
          </p>
        </>
      ) : (
        <Sheet key={open.id} p={open} onBack={() => setOpenId(null)} onDrill={() => { requestCrisis(open.id); onNavigate?.('M9'); }} />
      )}
    </main>
  );
}

function MyUnitNote({ id }: { id: string }) {
  const [mine, setMine] = useState(() => readMine(id));
  const [saveError, setSaveError] = useState(false);
  useEffect(() => {
    setMine(readMine(id));
    setSaveError(false);
  }, [id]);
  const save = (v: string) => {
    setMine(v);
    try {
      localStorage.setItem(MY_KEY(id), v);
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  };
  return (
    <section className="mt-5">
      <h2 className="text-lg font-semibold text-white">Dans mon service</h2>
      <p className="text-[12px] text-oa-text-muted print:hidden">Recopiez ici ce que dit le protocole de votre service (où est le matériel, qui appeler, ce qui diffère). Enregistré sur cet appareil seulement.</p>
      <textarea
        value={mine}
        onChange={(e) => save(e.target.value)}
        rows={4}
        className="mt-2 w-full bg-oa-surface border border-oa-hairline rounded p-2 text-sm text-white print:hidden"
        placeholder="Ex. : chariot d’urgence en salle 3 ; appeler le 1234 ; notre fiche utilise…"
      />
      <div className="hidden print:block mt-2 whitespace-pre-wrap text-sm border border-slate-400 rounded p-2">
        {mine || 'Aucune note locale enregistrée.'}
      </div>
      {saveError && (
        <p role="status" className="mt-1.5 text-[12px] text-amber-200 print:hidden">
          Stockage local indisponible (navigation privée ou quota plein) : cette note ne sera pas conservée après fermeture.
        </p>
      )}
    </section>
  );
}

function RoutineSheetView({ s, onBack, onPractice }: { s: RoutineSheet; onBack: () => void; onPractice: (m: AppModuleId) => void }) {
  const sources = new Map<string, string | undefined>();
  return (
    <article className="oa-protocol-sheet">
      <Breadcrumbs trail={[{ label: 'Protocoles', onClick: onBack }]} page={{ module: 'M15', item: s.id, label: s.title, kind: 'Fiche' }} />
      <div className="mt-1 flex flex-wrap items-center gap-2 print:hidden">
        <button onClick={onBack} className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm flex items-center gap-1.5 cursor-pointer">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Toutes les fiches
        </button>
        {s.practice && (
          <button onClick={() => onPractice(s.practice!.module)} className="min-h-11 px-3 rounded bg-white hover:bg-slate-100 text-oa-canvas text-sm font-semibold flex items-center gap-1.5 cursor-pointer">
            <Dumbbell className="w-4 h-4" aria-hidden="true" /> {s.practice.label}
          </button>
        )}
        <button onClick={() => window.print()} className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm flex items-center gap-1.5 cursor-pointer">
          <Printer className="w-4 h-4" aria-hidden="true" /> Imprimer
        </button>
      </div>
      <h1 className="mt-4 text-2xl font-semibold text-white">{s.title}</h1>
      <p className="mt-1 text-sm text-oa-text-dim">{s.when}</p>
      <p role="note" className="mt-3 rounded border border-amber-400/50 bg-amber-400/10 px-2.5 py-1.5 text-[12px] font-medium text-amber-100">
        Brouillon IA · 0 relecture clinique · Suivez toujours le protocole écrit et validé de votre service.
      </p>
      {s.sections.map((sec) => (
        <section key={sec.title} className="mt-5">
          <h2 className={`text-lg font-semibold ${sec.title.startsWith('Au Maroc') ? 'text-amber-200' : 'text-white'}`}>{sec.title}</h2>
          <ul className="mt-2 space-y-2">
            {sec.lines.map((l, i) => {
              const r = resolveLine(l);
              if (!r) return null;
              sources.set(r.source, r.url);
              return (
                <li key={i} className={`text-sm ${sec.title.startsWith('Au Maroc') ? 'border-s-2 border-amber-400/70 ps-3' : 'border-s-2 border-oa-hairline ps-3'}`}>
                  {r.text}
                  {!r.sourced && <span className="ms-1 text-xs text-amber-300">(à vérifier)</span>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {s.compare && (
        <section className="mt-5 bg-oa-surface border border-oa-hairline rounded p-3 text-sm">
          <h2 className="text-sm font-semibold text-white">À retenir pour l’examen</h2>
          <p className="mt-1">{s.compare}</p>
        </section>
      )}
      <MyUnitNote id={`routine-${s.id}`} />
      <footer className="mt-5 text-[12px] text-oa-text-muted">
        <span className="font-semibold text-slate-300">Sources : </span>
        <ul className="mt-1 space-y-1">
          {[...sources].map(([src, url]) => (
            <li key={src}>
              {src}
              {url && (
                <>
                  {' '}
                  <a href={url} target="_blank" rel="noreferrer" className="underline">Ouvrir</a>
                </>
              )}
            </li>
          ))}
        </ul>
        <span className="block mt-1">Outil pédagogique : suivez toujours le protocole de votre établissement. Fiche non relue par un clinicien.</span>
      </footer>
      <EditorialRecord
        moduleTab="M15"
        page={`Fiche : ${s.title}`}
        claimIds={s.sections.flatMap((x) => x.lines.flatMap((l) => ('claim' in l ? [l.claim] : [])))}
      />
    </article>
  );
}

function Sheet({ p, onBack, onDrill }: { p: CrisisProtocol; onBack: () => void; onDrill: () => void }) {
  const ev = EVIDENCE_REGISTRY.find((e) => e.id === p.evidenceId);
  const evFr = ev ? EVIDENCE_FR[ev.id] : undefined;
  const notes = [...(p.localNotes ?? [])].sort((a, b) => REGION_ORDER.indexOf(a.region) - REGION_ORDER.indexOf(b.region));
  return (
    <article className="oa-protocol-sheet">
      <Breadcrumbs trail={[{ label: 'Protocoles', onClick: onBack }]} page={{ module: 'M15', item: p.id, label: p.title.fr, kind: 'Fiche de crise' }} />
      <div className="mt-1 flex flex-wrap items-center gap-2 print:hidden">
        <button onClick={onBack} className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm flex items-center gap-1.5 cursor-pointer">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Toutes les fiches
        </button>
        <button onClick={onDrill} className="min-h-11 px-3 rounded bg-white hover:bg-slate-100 text-oa-canvas text-sm font-semibold flex items-center gap-1.5 cursor-pointer">
          <Dumbbell className="w-4 h-4" aria-hidden="true" /> S’entraîner sur ce protocole
        </button>
        <button onClick={() => window.print()} className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm flex items-center gap-1.5 cursor-pointer">
          <Printer className="w-4 h-4" aria-hidden="true" /> Imprimer
        </button>
      </div>

      <h1 className="mt-4 text-2xl font-semibold text-white">{p.title.fr}</h1>
      <p role="note" className="mt-3 rounded border border-amber-400/50 bg-amber-400/10 px-2.5 py-1.5 text-[12px] font-medium text-amber-100">
        Brouillon IA · 0 relecture clinique · Suivez toujours le protocole écrit et validé de votre service.
      </p>

      {notes.length > 0 && (
        <section className="mt-4 space-y-2">
          {notes.map((n, i) => (
            <p key={i} className="text-sm border-s-2 border-amber-400/70 ps-3">
              {n.text.fr.startsWith(REGION_LABEL[n.region]) ? n.text.fr : `${REGION_LABEL[n.region]} : ${n.text.fr}`}
            </p>
          ))}
        </section>
      )}

      <section className="mt-5">
        <h2 className="text-lg font-semibold text-white">Reconnaître</h2>
        <ul className="mt-2 list-disc ps-5 space-y-1 text-sm">
          {p.recognition.map((r, i) => (
            <li key={i}>{r.fr}</li>
          ))}
        </ul>
      </section>

      <section className="mt-5">
        <h2 className="text-lg font-semibold text-white">Conduite à tenir</h2>
        <p className="text-[12px] text-oa-text-muted">Les gestes d’une même étape se font ensemble. Doses calculées pour le patient de la fiche ({p.caseWeightKg} kg).</p>
        <ol className="mt-2 space-y-3">
          {protocolStages(p).map((s) => (
            <li key={s.title} className="bg-oa-surface border border-oa-hairline rounded p-3">
              <h3 className="text-sm font-semibold text-slate-100">{s.title}</h3>
              <ul className="mt-1.5 space-y-1.5">
                {s.actions.map((a) => {
                  const dose = formatDose(a.dose, p.caseWeightKg, (t) => t.fr);
                  return (
                    <li key={a.id} className="text-sm">
                      <span className="font-medium text-white">{a.label.fr}</span>
                      {!a.critical && <span className="ms-1 text-xs text-oa-text-muted">(si indiqué)</span>}
                      {dose && <span className="ms-2 oa-num text-[12px] text-cyan-200">{dose}</span>}
                      {a.detail && <span className="block text-[13px] text-oa-text-dim">{a.detail.fr}</span>}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {(p.shortages?.length ?? 0) > 0 && (
        <section className="mt-5">
          <h2 className="text-lg font-semibold text-amber-200">Si un médicament ou un matériel manque</h2>
          <p className="text-[12px] text-oa-text-muted">
            Au CHU comme à l’hôpital régional (CHR) ou provincial (CHP) : ce que disent la liste officielle des médicaments et les normes marocaines, et ce que la fiche garde sans lui.
          </p>
          <ShortageList p={p} />
        </section>
      )}

      {p.distractors.length > 0 && (
        <section className="mt-5">
          <h2 className="text-lg font-semibold text-white">Pièges</h2>
          <ul className="mt-2 space-y-1.5 text-sm">
            {p.distractors.map((d) => (
              <li key={d.id}>
                <span className="font-medium text-rose-200">{d.label.fr}</span>
                <span className="block text-[13px] text-oa-text-dim">{d.why.fr}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <MyUnitNote id={p.id} />

      {ev && (
        <footer className="mt-5 text-[12px] text-oa-text-muted">
          <span className="font-semibold text-slate-300">Source : </span>
          {evFr?.title ?? ev.title}. {ev.sourceCitation}.{' '}
          <a href={ev.sourceUrl} target="_blank" rel="noreferrer" className="underline">
            Ouvrir le texte
          </a>
          <span className="block mt-1">Outil pédagogique : suivez toujours le protocole de votre établissement. Fiche non relue par un clinicien.</span>
        </footer>
      )}
      <EditorialRecord moduleTab="M15" page={`Fiche de crise : ${p.title.fr}`} claimIds={[...p.claimIds, ...p.actions.map((a) => a.claimId)]} />
    </article>
  );
}
