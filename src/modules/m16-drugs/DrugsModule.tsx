/**
 * « Médicaments » (M16): one card per drug used every day in a Moroccan theatre, and a calculator of
 * local anaesthetic maximum doses. Moroccan lines first (AMMPS list, CHU sheets), then the French product
 * label (RCP) by section, each line with its source and the label text it was taken from.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Calculator, Dumbbell, Printer, Search } from 'lucide-react';
import type { LocaleCode } from '../../standards/clinicalStandards';
import type { AppModuleId } from '../../standards/programmeTypes';
import { ALL_CLAIM_FR } from '../../standards/allClaims';
import { frDate } from '../../standards/provenance';
import { resolveLine } from '../../standards/sheetLine';
import { DRUG_CARDS, DRUG_GROUPS, rcpLines, type DrugCard } from './drugCards';
import { LocalAnaestheticCalculator } from './LocalAnaestheticCalculator';
import { useRouteItem } from '../../utils/hashRoute';
import { EditorialRecord } from '../../components/EditorialRecord';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { StudyBox } from '../../components/StudyBox';
import { STUDY_BOXES } from '../../standards/courseClaims/maStudies';
import type { SheetLine } from '../../standards/sheetLine';

const claimsOf = (lines: SheetLine[]) => lines.flatMap((l) => ('claim' in l ? [l.claim] : []));

const URL_RE = /https?:\/\/[^\s)]+/;

function cardText(d: DrugCard): string {
  const lines = [...d.ma, ...rcpLines(d.id).flatMap((s) => s.lines)];
  return `${d.name} ${d.iso?.nameFr ?? ''} ${lines.map((l) => resolveLine(l)?.text ?? '').join(' ')}`.toLowerCase();
}

function IsoStrip({ d }: { d: DrugCard }) {
  if (!d.iso) {
    return <p className="mt-1 text-[12px] text-oa-text-muted">Classe d’étiquette de seringue : aucune dans les sources lues (ISO 26825, tableau AAGBI).</p>;
  }
  const cls = d.iso.pattern === 'stripes' ? 'oa-drug-antagonist' : d.iso.pattern === 'blackbar' ? 'oa-drug-blackbar' : '';
  return (
    <p
      className={`mt-2 inline-block oa-drug ${cls} rounded border border-oa-hairline bg-oa-raised px-3 py-1 text-[12px] text-slate-200 overflow-hidden`}
      style={d.iso.colour ? ({ '--oa-drug-colour': d.iso.colour } as React.CSSProperties) : undefined}
    >
      Étiquette de seringue : {d.iso.nameFr}
    </p>
  );
}

export function DrugsModule({ locale, onNavigate }: { locale: LocaleCode; onNavigate?: (m: AppModuleId) => void }) {
  void locale; // the interface is French only (owner's decision, 28 Nov 2026)
  const [openId, setOpenId] = useRouteItem('M16');
  const [showCalc, setShowCalc] = useState(openId === 'calculateur');
  const calcRef = useRef<HTMLDivElement | null>(null);
  // « #M16:calculateur » (from the search) opens the calculator and brings it into view.
  useEffect(() => {
    if (openId !== 'calculateur') return;
    setShowCalc(true);
    requestAnimationFrame(() => calcRef.current?.scrollIntoView({ block: 'start' }));
  }, [openId]);
  const [query, setQuery] = useState('');
  const index = useMemo(() => new Map(DRUG_CARDS.map((d) => [d.id, cardText(d)])), []);
  const q = query.trim().toLowerCase();
  const open = DRUG_CARDS.find((d) => d.id === openId);

  return (
    <main className="flex-1 w-full max-w-[900px] mx-auto px-4 py-6 text-slate-200">
      {open ? (
        <CardView key={open.id} d={open} onBack={() => setOpenId(null)} onPractice={(m) => onNavigate?.(m)} />
      ) : (
        <>
          <h1 className="text-2xl font-semibold text-white">Médicaments</h1>
          <p className="mt-2 text-sm text-oa-text-dim">
            Les médicaments du bloc de tous les jours. Pour chacun : ce qui est commercialisé au Maroc (liste officielle AMMPS) et ce que disent les fiches du CHU, puis le résumé des caractéristiques du produit (RCP) français : présentation, posologie, délai, dilution, dose maximale, contre-indications. Chaque ligne garde sa source et le texte exact du RCP.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <label className="flex-1 min-w-[240px] flex items-center gap-2 bg-oa-surface border border-oa-hairline rounded px-3 min-h-11">
              <Search className="w-4 h-4 text-oa-text-muted" aria-hidden="true" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chercher un médicament ou un mot (ex. asthme, dilution)"
                className="flex-1 bg-transparent text-sm text-white outline-none"
              />
            </label>
            <button
              onClick={() => setShowCalc((v) => !v)}
              aria-expanded={showCalc}
              className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" /> Dose maximale d’anesthésiques locaux
            </button>
          </div>
          <div ref={calcRef} className="scroll-mt-14">{showCalc && <LocalAnaestheticCalculator />}</div>
          {DRUG_GROUPS.map((g) => {
            const cards = g.ids.map((id) => DRUG_CARDS.find((d) => d.id === id)!).filter((d) => !q || index.get(d.id)!.includes(q));
            if (cards.length === 0) return null;
            return (
              <section key={g.title}>
                <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-oa-text-muted">{g.title}</h2>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {cards.map((d) => (
                    <li key={d.id}>
                      <button
                        onClick={() => setOpenId(d.id)}
                        style={d.iso?.colour ? ({ '--oa-drug-colour': d.iso.colour } as React.CSSProperties) : undefined}
                        className={`w-full min-h-11 text-start px-3 py-2 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong cursor-pointer overflow-hidden ${d.iso ? `oa-drug ${d.iso.pattern === 'stripes' ? 'oa-drug-antagonist' : d.iso.pattern === 'blackbar' ? 'oa-drug-blackbar' : ''}` : ''}`}
                      >
                        <span className="block text-sm font-semibold text-white">{d.name}</span>
                        <span className="block text-[12px] text-oa-text-dim">{d.iso?.nameFr ?? 'Pas de classe d’étiquette dans les sources lues'}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          {q && DRUG_CARDS.every((d) => !index.get(d.id)!.includes(q)) && <p className="mt-3 text-sm text-oa-text-dim">Aucune fiche ne correspond.</p>}
          {!q && (
            <div className="mt-6">
              <StudyBox title="Pourquoi l’étiquette de la seringue compte : une enquête dans les CHU marocains" ids={STUDY_BOXES.drugs}>
                <p className="mt-2">
                  Chaque fiche montre la classe d’étiquette de seringue (ISO 26825) du médicament : une couleur par classe, pour qu’un hypnotique ne soit pas pris pour un autre produit.
                </p>
              </StudyBox>
            </div>
          )}
          <p className="mt-6 text-[12px] text-oa-text-muted">
            Les RCP sont ceux de la base publique française (ANSM) ; le produit marocain peut différer (laboratoire, présentation) : vérifiez la notice de la boîte utilisée dans votre service.
          </p>
        </>
      )}
    </main>
  );
}

function CardView({ d, onBack, onPractice }: { d: DrugCard; onBack: () => void; onPractice: (m: AppModuleId) => void }) {
  const sources = new Map<string, string | undefined>();
  const ma = d.ma.map((l) => resolveLine(l)).filter((r) => r !== null);
  ma.forEach((r) => sources.set(r.source, r.url));
  return (
    <article className="oa-protocol-sheet">
      <Breadcrumbs trail={[{ label: 'Médicaments', onClick: onBack }]} page={{ module: 'M16', item: d.id, label: d.name, kind: 'Médicament' }} />
      <div className="mt-1 flex flex-wrap items-center gap-2 print:hidden">
        <button onClick={onBack} className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm flex items-center gap-1.5 cursor-pointer">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Tous les médicaments
        </button>
        {d.practice && (
          <button onClick={() => onPractice(d.practice!.module)} className="min-h-11 px-3 rounded bg-white hover:bg-slate-100 text-oa-canvas text-sm font-semibold flex items-center gap-1.5 cursor-pointer">
            <Dumbbell className="w-4 h-4" aria-hidden="true" /> {d.practice.label}
          </button>
        )}
        <button onClick={() => window.print()} className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm flex items-center gap-1.5 cursor-pointer">
          <Printer className="w-4 h-4" aria-hidden="true" /> Imprimer
        </button>
      </div>
      <h1 className="mt-4 text-2xl font-semibold text-white">{d.name}</h1>
      <IsoStrip d={d} />
      <p role="note" className="mt-3 rounded border border-amber-400/50 bg-amber-400/10 px-2.5 py-1.5 text-[12px] font-medium text-amber-100">
        Brouillon IA · 0 relecture clinique · Vérifier le poids de référence (poids réel, idéal ou maigre selon la molécule) et la notice du flacon avant toute administration.
      </p>

      <section className="mt-5">
        <h2 className="text-lg font-semibold text-amber-200">Au Maroc</h2>
        <ul className="mt-2 space-y-2">
          {ma.map((r, i) => (
            <li key={i} className="text-sm border-s-2 border-amber-400/70 ps-3">
              {r.text}
              {!r.sourced && <span className="ms-1 text-xs text-amber-300">(à vérifier)</span>}
            </li>
          ))}
        </ul>
      </section>

      {rcpLines(d.id).map((s) => (
        <section key={s.cat} className="mt-5">
          <h2 className="text-lg font-semibold text-white">{s.title}</h2>
          <ul className="mt-2 space-y-2">
            {s.lines.map((l) => {
              const r = resolveLine(l);
              if (!r) return null;
              const id = 'claim' in l ? l.claim : '';
              const quote = ALL_CLAIM_FR[id]?.note;
              const url = r.source.match(URL_RE)?.[0];
              // One source line per label: the section is already in the quote.
              const label = r.source
                .replace(URL_RE, '')
                .replace(/RCP § [\d.]+/, 'RCP')
                .replace(/, § [\d.]+/, '')
                .replace(/,\s*\(opened\s+(\d{4}-\d{2}-\d{2})\)/, (_m, dt: string) => ` (consulté le ${frDate(dt)})`)
                .trim();
              sources.set(label, url);
              return (
                <li key={id} className="text-sm border-s-2 border-oa-hairline ps-3">
                  {r.text}
                  {!r.sourced && <span className="ms-1 text-xs text-amber-300">(à vérifier)</span>}
                  {quote && (
                    <details className="mt-1 text-[12px] text-oa-text-dim">
                      <summary className="cursor-pointer text-oa-text-muted">Texte du RCP</summary>
                      <p className="mt-1">{quote}</p>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {d.compare && (
        <section className="mt-5 rounded border border-amber-400/40 bg-amber-400/5 p-3 text-sm">
          <h2 className="text-base font-semibold text-amber-200">Les sources ne disent pas la même chose</h2>
          <p className="mt-1">{d.compare.text}</p>
          {(d.compare.lines ?? []).map((l, i) => {
            const r = resolveLine(l);
            if (!r) return null;
            sources.set(r.source.replace(URL_RE, '').trim(), r.url ?? r.source.match(URL_RE)?.[0]);
            return (
              <p key={i} className="mt-2 text-[13px] border-s-2 border-amber-400/70 ps-3 text-slate-200">{r.text}</p>
            );
          })}
        </section>
      )}

      <footer className="mt-5 text-[12px] text-oa-text-muted">
        <span className="font-semibold text-slate-300">Sources : </span>
        <ul className="mt-1 space-y-1">
          {[...sources].map(([src, url]) => (
            <li key={src}>
              {src}
              {url && (
                <>
                  {' '}
                  <a href={url} target="_blank" rel="noreferrer" className="underline inline-flex items-center min-h-8 px-1">Ouvrir la source</a>
                </>
              )}
            </li>
          ))}
        </ul>
        <span className="block mt-1">Outil pédagogique : suivez toujours le protocole de votre établissement et la notice du produit utilisé. Fiche non relue par un clinicien.</span>
      </footer>
      <EditorialRecord
        moduleTab="M16"
        page={`Médicament : ${d.name}`}
        claimIds={claimsOf([...d.ma, ...rcpLines(d.id).flatMap((s) => s.lines), ...(d.compare?.lines ?? [])])}
        applicability="Adulte, sauf mention contraire. RCP français et liste AMMPS : vérifiez la présentation disponible dans votre établissement. Formation uniquement ; suivez le protocole écrit de votre service."
      />
    </article>
  );
}
