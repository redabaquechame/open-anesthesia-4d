import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, BookOpen, CheckCircle2, ClipboardList, FileText, ListOrdered, PenLine, Timer, XCircle } from 'lucide-react';
import { BTN, BTN_OFF, BTN_ON, PANE, sourcesOf } from '../QuestionCard';
import { TOPIC_LABEL } from '../questionBank';
import { ESSAY_EXAM_MINUTES, ESSAY_EXAM_QUESTIONS, ESSAY_MINUTES_EACH, ESSAY_SUBJECTS, FMPC_PLAN_URGENCE, FMPC_WRITING_RULES, type EssaySubject } from './essays';
import { FORMAT_ITEMS, PROGRESSIVE_CASES } from './items';
import { scoreCase, scoreMtf, scoreOrdering, scoreQrm, scoreQroc, scoreQru, QROC_MAX_WORDS, wordCount } from './scoring';
import { FORMAT_SOURCES, type FormatSource } from './sources';
import type { CaseStep, Mtf, Ordering, ProgressiveCase, Qrm, Qroc, Qru } from './types';

type Kind = 'qrm' | 'qroc' | 'mtf' | 'ordre' | 'dp' | 'essai';

const KINDS: { kind: Kind; title: string; exam: string; what: string; source: FormatSource; icon: typeof ClipboardList }[] = [
  { kind: 'qrm', title: 'QRM', exam: 'EDN, DESAR, facultés', what: 'Une ou plusieurs bonnes réponses parmi 4 ou 5. Barème EDN : 1 ; 0,5 ; 0,2 ou 0 point selon le nombre d’erreurs.', source: FORMAT_SOURCES.cngScoring, icon: ClipboardList },
  { kind: 'qroc', title: 'QROC', exam: 'EDN', what: 'Réponse libre en 5 mots au plus, souvent un chiffre.', source: FORMAT_SOURCES.cngScoring, icon: PenLine },
  { kind: 'mtf', title: 'Vrai / faux (EDAIC)', exam: 'Diplôme européen, partie I', what: 'Un énoncé, cinq propositions vraies ou fausses ; un point par bonne réponse, pas de point négatif.', source: FORMAT_SOURCES.esaicGuide, icon: CheckCircle2 },
  { kind: 'dp', title: 'Dossiers progressifs', exam: 'EDN, DESAR', what: 'Un cas en 3 à 8 questions ; l’information arrive au fil des réponses, qu’on ne peut plus modifier.', source: FORMAT_SOURCES.ednMemento, icon: FileText },
  { kind: 'ordre', title: 'Remise en ordre', exam: 'Entraînement', what: 'Remettre les étapes d’un algorithme dans l’ordre. Barème de l’application : part des étapes bien placées.', source: FORMAT_SOURCES.cngScoring, icon: ListOrdered },
  { kind: 'essai', title: 'Rédaction (résidanat)', exam: 'Concours de résidanat, FMPC', what: `Questions rédactionnelles : ${ESSAY_EXAM_QUESTIONS} questions tirées au sort en ${ESSAY_EXAM_MINUTES / 60} h, plan officiel de la faculté.`, source: FORMAT_SOURCES.fmpcGuide, icon: PenLine },
];

const fmt = (x: number) => (Math.round(x * 100) / 100).toLocaleString('fr-FR');

function shuffle<T>(a: readonly T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function Sources({ claimIds }: { claimIds: string[] }) {
  return (
    <div className="text-xs text-slate-500 space-y-0.5">
      {sourcesOf({ claimIds }).map((s) => (
        <p key={s} className="flex gap-1">
          <BookOpen className="w-3 h-3 shrink-0 mt-0.5" /> {s}
        </p>
      ))}
    </div>
  );
}

function Verdict({ score, label }: { score: number; label?: string }) {
  const tone = score >= 1 ? 'text-emerald-300' : score > 0 ? 'text-amber-300' : 'text-rose-300';
  return (
    <p className={`text-sm font-medium inline-flex items-center gap-1.5 ${tone}`}>
      {score >= 1 ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
      {fmt(score)} point{score > 1 ? 's' : ''}{label ? ` · ${label}` : ''}
    </p>
  );
}

function Feedback({ score, label, why, claimIds }: { score: number; label?: string; why: string; claimIds: string[] }) {
  return (
    <div className="space-y-2 border-t border-oa-hairline pt-3" aria-live="polite">
      <Verdict score={score} label={label} />
      <p className="text-sm text-slate-200 leading-relaxed">{why}</p>
      <Sources claimIds={claimIds} />
    </div>
  );
}

const MARK_LABEL = { vrai: 'Vrai', faux: 'Faux', indispensable: 'Vrai, indispensable', inacceptable: 'Faux, inacceptable' } as const;

function QrmView({ q, onScore }: { q: Qrm; onScore: (s: number) => void }) {
  const order = useMemo(() => shuffle(q.props.map((_, i) => i)), [q]);
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [score, setScore] = useState<number | null>(null);
  const toggle = (i: number) => setTicked((t) => { const n = new Set(t); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const validate = () => { const s = scoreQrm(q, ticked); setScore(s); onScore(s); };
  const discord = score === null ? 0 : q.props.filter((p, i) => ticked.has(i) !== (p.mark === 'vrai' || p.mark === 'indispensable')).length;
  return (
    <div className="space-y-3">
      <p className="text-base text-white leading-snug">{q.stem}</p>
      <p className="text-xs text-slate-400">Cochez toutes les propositions exactes.</p>
      <ul className="space-y-2">
        {order.map((i) => {
          const p = q.props[i];
          const right = p.mark === 'vrai' || p.mark === 'indispensable';
          const tone = score === null ? (ticked.has(i) ? BTN_ON : BTN_OFF)
            : right ? 'bg-emerald-950/40 border-emerald-600 text-emerald-100' : ticked.has(i) ? 'bg-rose-950/50 border-rose-500 text-rose-100' : 'bg-oa-raised border-oa-hairline text-slate-400';
          return (
            <li key={i}>
              <label className={`${BTN} ${tone} w-full flex items-start gap-2 min-h-11 cursor-pointer`}>
                <input type="checkbox" className="mt-1" checked={ticked.has(i)} disabled={score !== null} onChange={() => toggle(i)} />
                <span className="flex-1">{p.text}</span>
                {score !== null && <span className="text-xs shrink-0">{MARK_LABEL[p.mark]}</span>}
              </label>
            </li>
          );
        })}
      </ul>
      {score === null ? (
        <button type="button" className={`${BTN} ${BTN_ON}`} onClick={validate}>Valider</button>
      ) : (
        <Feedback score={score} label={score === 0 && discord < 3 ? 'une réponse indispensable oubliée ou inacceptable cochée' : `${discord} discordance${discord > 1 ? 's' : ''}`} why={q.why} claimIds={q.claimIds} />
      )}
    </div>
  );
}

function QrocView({ q, onScore }: { q: Qroc; onScore: (s: number) => void }) {
  const [text, setText] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const tooLong = wordCount(text) > QROC_MAX_WORDS;
  const validate = () => { const s = scoreQroc(q, text); setScore(s); onScore(s); };
  return (
    <div className="space-y-3">
      <p className="text-base text-white leading-snug">{q.stem}</p>
      <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); if (score === null && text.trim() && !tooLong) validate(); }}>
        <input
          aria-label="Votre réponse (5 mots au plus)"
          value={text}
          disabled={score !== null}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 min-w-[12rem] bg-oa-raised border border-oa-hairline rounded px-2 py-2 text-sm text-white"
          autoComplete="off"
        />
        {q.unit && <span className="text-xs text-slate-400">{q.unit}</span>}
        {score === null && <button type="submit" className={`${BTN} ${BTN_ON} disabled:opacity-40`} disabled={!text.trim() || tooLong}>Valider</button>}
      </form>
      {tooLong && <p className="text-xs text-amber-300">5 mots au plus.</p>}
      {score !== null && (
        <>
          <p className="text-xs text-slate-300">Réponse attendue : {q.accept[0].replace(/(\d)\.(\d)/g, '$1,$2')}{q.unit && !q.accept[0].includes(q.unit) ? ` ${q.unit}` : ''}</p>
          <Feedback score={score} why={q.why} claimIds={q.claimIds} />
        </>
      )}
    </div>
  );
}

function MtfView({ q, onScore }: { q: Mtf; onScore: (s: number) => void }) {
  const [ans, setAns] = useState<(boolean | null)[]>(q.statements.map(() => null));
  const [res, setRes] = useState<{ marks: number; score: number } | null>(null);
  const validate = () => { const r = scoreMtf(q, ans); setRes(r); onScore(r.score); };
  return (
    <div className="space-y-3">
      <p className="text-base text-white leading-snug">{q.stem}</p>
      <ol className="space-y-2">
        {q.statements.map((s, i) => (
          <li key={i} className={`${PANE} p-2 flex flex-wrap items-center gap-2`}>
            <span className="flex-1 min-w-[12rem] text-sm text-slate-200">{String.fromCharCode(65 + i)}. {s.text}</span>
            <span className="flex gap-1" role="group" aria-label={`Proposition ${String.fromCharCode(65 + i)}`}>
              {[true, false].map((v) => {
                const chosen = ans[i] === v;
                const tone = res === null ? (chosen ? BTN_ON : BTN_OFF)
                  : s.true === v ? 'bg-emerald-950/40 border-emerald-600 text-emerald-100' : chosen ? 'bg-rose-950/50 border-rose-500 text-rose-100' : BTN_OFF;
                return (
                  <button key={String(v)} type="button" aria-pressed={chosen} disabled={res !== null}
                    onClick={() => setAns((a) => a.map((x, j) => (j === i ? v : x)))} className={`${BTN} ${tone} min-w-16`}>
                    {v ? 'Vrai' : 'Faux'}
                  </button>
                );
              })}
            </span>
          </li>
        ))}
      </ol>
      {res === null ? (
        <button type="button" className={`${BTN} ${BTN_ON}`} onClick={validate}>Valider</button>
      ) : (
        <Feedback score={res.score} label={`${res.marks}/5 propositions justes`} why={q.why} claimIds={q.claimIds} />
      )}
    </div>
  );
}

function OrderView({ q, onScore }: { q: Ordering; onScore: (s: number) => void }) {
  const [order, setOrder] = useState<string[]>(() => {
    let o = shuffle(q.steps);
    while (o.every((s, i) => s === q.steps[i])) o = shuffle(q.steps);
    return o;
  });
  const [score, setScore] = useState<number | null>(null);
  const move = (i: number, d: -1 | 1) => setOrder((o) => { const n = [...o]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });
  const validate = () => { const s = scoreOrdering(q, order); setScore(s); onScore(s); };
  return (
    <div className="space-y-3">
      <p className="text-base text-white leading-snug">{q.stem}</p>
      <ol className="space-y-2">
        {order.map((s, i) => {
          const tone = score === null ? BTN_OFF : s === q.steps[i] ? 'bg-emerald-950/40 border-emerald-600 text-emerald-100' : 'bg-rose-950/50 border-rose-500 text-rose-100';
          return (
            <li key={s} className={`${BTN} ${tone} flex items-center gap-2`}>
              <span className="font-mono text-slate-500">{i + 1}.</span>
              <span className="flex-1">{s}</span>
              {score === null && (
                <span className="flex gap-1">
                  <button type="button" aria-label={`Monter « ${s} »`} disabled={i === 0} onClick={() => move(i, -1)} className="h-9 w-9 flex items-center justify-center rounded border border-oa-hairline disabled:opacity-30"><ArrowUp className="w-4 h-4" /></button>
                  <button type="button" aria-label={`Descendre « ${s} »`} disabled={i === order.length - 1} onClick={() => move(i, 1)} className="h-9 w-9 flex items-center justify-center rounded border border-oa-hairline disabled:opacity-30"><ArrowDown className="w-4 h-4" /></button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {score === null ? (
        <button type="button" className={`${BTN} ${BTN_ON}`} onClick={validate}>Valider</button>
      ) : (
        <>
          {score < 1 && (
            <ol className="text-xs text-emerald-200 list-decimal ps-5 space-y-0.5">
              {q.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          )}
          <Feedback score={score} label="part des étapes bien placées" why={q.why} claimIds={q.claimIds} />
        </>
      )}
    </div>
  );
}

function QruView({ q, onScore }: { q: Qru; onScore: (s: number) => void }) {
  const opts = useMemo(() => shuffle(q.options.map((text, i) => ({ text, right: i === q.answer }))), [q]);
  const [picked, setPicked] = useState<number | null>(null);
  const pick = (i: number) => { if (picked !== null) return; setPicked(i); onScore(scoreQru(opts[i].right)); };
  return (
    <div className="space-y-3">
      <p className="text-base text-white leading-snug">{q.stem}</p>
      <ol className="space-y-2">
        {opts.map((o, i) => {
          const tone = picked === null ? BTN_OFF : o.right ? 'bg-emerald-950/50 border-emerald-500 text-emerald-100' : i === picked ? 'bg-rose-950/50 border-rose-500 text-rose-100' : 'bg-oa-raised border-oa-hairline text-slate-500';
          return (
            <li key={o.text}>
              <button type="button" disabled={picked !== null} onClick={() => pick(i)} className={`${BTN} ${tone} w-full text-left min-h-11`}>{o.text}</button>
            </li>
          );
        })}
      </ol>
      {picked !== null && <Feedback score={scoreQru(opts[picked].right)} why={q.why} claimIds={q.claimIds} />}
    </div>
  );
}

function StepView({ q, onScore }: { q: CaseStep; onScore: (s: number) => void }) {
  if (q.kind === 'qrm') return <QrmView q={q} onScore={onScore} />;
  if (q.kind === 'qroc') return <QrocView q={q} onScore={onScore} />;
  return <QruView q={q} onScore={onScore} />;
}

function CaseView({ c, onDone }: { c: ProgressiveCase; onDone: (s: number) => void }) {
  const [scores, setScores] = useState<number[]>([]);
  const [shown, setShown] = useState(1);
  const answered = scores.length;
  const finished = answered === c.steps.length;
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-200 leading-relaxed">{c.intro}</p>
      {c.steps.slice(0, shown).map((st, i) => (
        <div key={st.q.id} className={`${PANE} p-3 space-y-2`}>
          {st.reveal && <p className="text-sm text-cyan-200">{st.reveal}</p>}
          <p className="text-xs text-slate-400 font-mono">Question {i + 1}/{c.steps.length}</p>
          <StepView q={st.q} onScore={(s) => setScores((a) => (a.length === i ? [...a, s] : a))} />
        </div>
      ))}
      {!finished && answered === shown && (
        <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => setShown((n) => n + 1)}>Question suivante</button>
      )}
      {finished && (
        <div className={`${PANE} p-3 space-y-2`}>
          <Verdict score={scoreCase(scores)} label={`moyenne sur ${c.steps.length} questions`} />
          <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => onDone(scoreCase(scores))}>Dossier suivant</button>
        </div>
      )}
    </div>
  );
}

function EssayView({ subjects, minutes }: { subjects: EssaySubject[]; minutes: number }) {
  const [idx, setIdx] = useState(0);
  const [drafts, setDrafts] = useState<string[]>(() => subjects.map(() => ''));
  const [revealed, setRevealed] = useState(false);
  const [had, setHad] = useState<Set<string>>(new Set());
  const [end] = useState(() => Date.now() + minutes * 60_000);
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => {
    const t = window.setInterval(() => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000))), 1000);
    return () => window.clearInterval(t);
  }, [end]);
  const timeUp = left === 0;
  const subject = subjects[idx];
  const points = subjects.flatMap((s) => s.sections.flatMap((sec) => sec.points.map((p, k) => `${s.id}|${sec.heading}|${k}`)));
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={`text-sm font-mono inline-flex items-center gap-1 ${left < 300 ? 'text-rose-300' : 'text-slate-300'}`}>
          <Timer className="w-4 h-4" /> {Math.floor(left / 60)} min {String(left % 60).padStart(2, '0')} s {timeUp ? '· temps écoulé' : ''}
        </p>
        {subjects.length > 1 && (
          <div className="flex flex-wrap gap-1" role="group" aria-label="Sujets tirés">
            {subjects.map((s, i) => (
              <button key={s.id} type="button" onClick={() => setIdx(i)} className={`${BTN} ${i === idx ? BTN_ON : BTN_OFF}`}>Question {i + 1}</button>
            ))}
          </div>
        )}
      </div>
      <div className={`${PANE} p-3`}>
        <p className="text-xs text-slate-400">{subject.listRef} (programme d’admission FMPC)</p>
        <p className="text-base text-white">{subject.title}</p>
      </div>
      <textarea
        aria-label="Votre plan et vos mots clés"
        value={drafts[idx]}
        onChange={(e) => setDrafts((d) => d.map((x, i) => (i === idx ? e.target.value : x)))}
        rows={10}
        placeholder="Écrivez d’abord votre plan et les mots clés, puis rédigez."
        className="w-full bg-oa-raised border border-oa-hairline rounded p-2 text-sm text-white"
      />
      <details className="text-xs text-slate-400">
        <summary className="cursor-pointer">Conseils de rédaction de la faculté</summary>
        <ul className="list-disc ps-5 mt-1 space-y-0.5">{FMPC_WRITING_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
      </details>
      {!revealed ? (
        <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => setRevealed(true)}>
          {timeUp ? 'Comparer avec le plan et les éléments de réponse' : 'J’ai fini : comparer'}
        </button>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-slate-400">
            Plan type « questions d’urgence et de CAT » de la faculté, puis les éléments que l’application peut sourcer. Cochez ceux que vous aviez écrits.
          </p>
          {FMPC_PLAN_URGENCE.map((h) => {
            const sec = subject.sections.find((s) => s.heading === h);
            return (
              <div key={h} className={`${PANE} p-3 space-y-1.5`}>
                <p className="text-sm font-semibold text-white">{h}</p>
                {!sec?.points.length && <p className="text-xs text-slate-500">Rien de sourcé dans l’application pour cette partie : à construire depuis votre cours.</p>}
                {sec?.points.map((p, k) => {
                  const key = `${subject.id}|${h}|${k}`;
                  return (
                    <div key={key} className="space-y-0.5">
                      <label className="flex items-start gap-2 text-sm text-slate-200 cursor-pointer">
                        <input type="checkbox" className="mt-1" checked={had.has(key)} onChange={() => setHad((s) => { const n = new Set(s); if (n.has(key)) n.delete(key); else n.add(key); return n; })} />
                        <span>{p.text}</span>
                      </label>
                      <div className="ps-6"><Sources claimIds={p.claimIds} /></div>
                    </div>
                  );
                })}
              </div>
            );
          })}
          <p className="text-sm text-slate-300">
            Éléments retrouvés : {[...had].filter((k) => k.startsWith(`${subject.id}|`)).length}/{points.filter((k) => k.startsWith(`${subject.id}|`)).length}.
            Ce n’est pas une note de jury : la copie est notée sur 20 par des correcteurs, sur le fond et la forme.
          </p>
        </div>
      )}
    </div>
  );
}

export function Epreuves({ onExit }: { onExit: () => void }) {
  const [kind, setKind] = useState<Kind | null>(null);
  const [queue, setQueue] = useState<(typeof FORMAT_ITEMS)[number][] | ProgressiveCase[] | null>(null);
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const [essay, setEssay] = useState<{ subjects: EssaySubject[]; minutes: number } | null>(null);

  const start = (k: Kind) => {
    setKind(k); setIndex(0); setScores([]); setCurrent(null); setEssay(null);
    if (k === 'essai') { setQueue(null); return; }
    setQueue(k === 'dp' ? shuffle(PROGRESSIVE_CASES) : shuffle(FORMAT_ITEMS.filter((q) => q.kind === k)));
  };
  const next = (s?: number) => {
    const all = [...scores, s ?? current ?? 0];
    setScores(all); setCurrent(null); setIndex((i) => i + 1);
  };
  const meta = KINDS.find((k) => k.kind === kind);

  if (!kind || !meta) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-slate-300 leading-relaxed">
          Les formats des vrais examens, notés comme le font leurs textes officiels. Chaque question repose sur une source ouverte et citée.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {KINDS.map((k) => {
            const n = k.kind === 'dp' ? PROGRESSIVE_CASES.length : k.kind === 'essai' ? ESSAY_SUBJECTS.length : FORMAT_ITEMS.filter((q) => q.kind === k.kind).length;
            const Icon = k.icon;
            return (
              <div key={k.kind} className={`${PANE} p-4 space-y-2`}>
                <h3 className="text-sm font-semibold text-white inline-flex items-center gap-1.5"><Icon className="w-4 h-4" /> {k.title}</h3>
                <p className="text-xs text-slate-500">{k.exam}</p>
                <p className="text-xs text-slate-400">{k.what}</p>
                <button type="button" onClick={() => start(k.kind)} className={`${BTN} ${BTN_ON} w-full`}>
                  Commencer ({n} {k.kind === 'dp' ? 'dossiers' : k.kind === 'essai' ? 'sujets' : 'questions'})
                </button>
              </div>
            );
          })}
        </div>
        <div className={`${PANE} p-3 text-xs text-slate-400 space-y-1`}>
          <p>
            Tests de concordance de script (TCS) : leur note officielle se calcule sur les réponses d’un panel d’anesthésistes. Tant que ce panel
            n’existe pas, l’application n’en propose pas plutôt que d’inventer une clé.
          </p>
          <p>Zones à pointer sur image : prévues avec l’arrivée des figures dans les leçons.</p>
        </div>
        <div className="text-xs text-slate-500 space-y-0.5">
          {Object.values(FORMAT_SOURCES).map((s) => (
            <p key={s.id} className="flex gap-1"><BookOpen className="w-3 h-3 shrink-0 mt-0.5" /> <a className="underline" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></p>
          ))}
        </div>
        <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={onExit}>Retour</button>
      </div>
    );
  }

  const back = (
    <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => setKind(null)}>Changer de format</button>
  );

  if (kind === 'essai') {
    if (!essay) {
      return (
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-white">{meta.title}</h3>
          <p className="text-xs text-slate-400">{meta.source.used}</p>
          <button type="button" className={`${BTN} ${BTN_ON} w-full`} onClick={() => setEssay({ subjects: shuffle(ESSAY_SUBJECTS).slice(0, ESSAY_EXAM_QUESTIONS), minutes: ESSAY_EXAM_MINUTES })}>
            Épreuve complète : {ESSAY_EXAM_QUESTIONS} sujets tirés au sort, {ESSAY_EXAM_MINUTES / 60} h
          </button>
          <p className="text-xs text-slate-400">Ou un seul sujet, {ESSAY_MINUTES_EACH} min (2 h pour 4 questions, soit 30 min en moyenne : calcul de l’application) :</p>
          <ul className="space-y-2">
            {ESSAY_SUBJECTS.map((s) => (
              <li key={s.id}>
                <button type="button" className={`${BTN} ${BTN_OFF} w-full text-left`} onClick={() => setEssay({ subjects: [s], minutes: ESSAY_MINUTES_EACH })}>
                  <span className="text-xs text-slate-500 block">{s.listRef}</span>{s.title}
                </button>
              </li>
            ))}
          </ul>
          {back}
        </div>
      );
    }
    return (
      <div className="space-y-3">
        <EssayView subjects={essay.subjects} minutes={essay.minutes} />
        {back}
      </div>
    );
  }

  const items = queue ?? [];
  if (index >= items.length) {
    const total = scores.reduce((a, b) => a + b, 0);
    return (
      <div className="space-y-3">
        <div className={`${PANE} p-4`}>
          <p className="text-2xl font-mono text-white">{fmt(total)}/{items.length}</p>
          <p className="text-sm text-slate-300">{meta.title} : points obtenus avec le barème indiqué.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => start(kind)}>Recommencer</button>
          {back}
        </div>
      </div>
    );
  }

  const item = items[index];
  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-400 font-mono">
        {meta.title} · {kind === 'dp' ? 'dossier' : 'question'} {index + 1}/{items.length} · {TOPIC_LABEL[item.topic]} · total {fmt(scores.reduce((a, b) => a + b, 0))}
      </p>
      <div className={`${PANE} p-4 space-y-3`}>
        {item.kind === 'dp' ? (
          <>
            <h3 className="text-base font-semibold text-white">{item.title}</h3>
            <CaseView key={item.id} c={item} onDone={(s) => next(s)} />
          </>
        ) : (
          <>
            {item.kind === 'qrm' && <QrmView key={item.id} q={item} onScore={setCurrent} />}
            {item.kind === 'qroc' && <QrocView key={item.id} q={item} onScore={setCurrent} />}
            {item.kind === 'mtf' && <MtfView key={item.id} q={item} onScore={setCurrent} />}
            {item.kind === 'ordre' && <OrderView key={item.id} q={item} onScore={setCurrent} />}
            {current !== null && (
              <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => next()}>Suivant</button>
            )}
          </>
        )}
      </div>
      {back}
    </div>
  );
}
