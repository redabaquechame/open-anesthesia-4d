import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, Timer, XCircle } from 'lucide-react';
import { CLAIM_BY_ID } from '../standards/allClaims';
import { EVIDENCE_REGISTRY } from '../evidence/evidenceRegistry';
import { MA_SMAAR } from '../standards/programmes/ma';
import { TOPIC_LABEL, type Question } from './questionBank';
import { reviewState } from './reviews';
import { shuffledOptions, type Grading } from './scheduler';

export const PANE = 'bg-oa-surface border border-oa-hairline rounded';
export const BTN = 'px-3 py-2 rounded border text-sm transition-colors';
export const BTN_ON = 'bg-oa-hover border-slate-400 text-white';
export const BTN_OFF = 'bg-oa-raised border-oa-hairline text-slate-300 hover:border-oa-border-strong';

export function sourcesOf(q: Pick<Question, 'claimIds'>): string[] {
  const out = new Set<string>();
  for (const id of q.claimIds) {
    const c = CLAIM_BY_ID.get(id);
    if (!c?.source) continue;
    // Registry shorthand such as « (as above) » means nothing out of context: use the full evidence citation.
    const ev = c.evidenceId ? EVIDENCE_REGISTRY.find((e) => e.id === c.evidenceId) : undefined;
    out.add(/as above/i.test(c.source) && ev ? ev.sourceCitation : c.source);
  }
  return [...out];
}

/** Milestone titles by number, for the picker and the badge. */
export const JALON_TITLE = new Map(MA_SMAAR.stages.map((s) => [Number(s.id.replace('ma-j', '')), s.title]));

export function Badges({ q }: { q: Question }) {
  const review = reviewState(q);
  const names = [...new Set(review.current.map((r) => r.name))];
  return (
    <div className="flex flex-wrap gap-1.5 text-[11px]">
      <span className="px-1.5 py-0.5 rounded bg-oa-raised text-slate-300">{TOPIC_LABEL[q.topic]}</span>
      <span className="px-1.5 py-0.5 rounded bg-oa-raised text-slate-400">Niveau {q.level}</span>
      {q.vital && (
        <span className="px-1.5 py-0.5 rounded bg-rose-950/60 text-rose-300 inline-flex items-center gap-1">
          <AlertTriangle className="w-3 h-3" /> Piège vital
        </span>
      )}
      <span
        className="px-1.5 py-0.5 rounded bg-oa-raised text-slate-400"
        title={`Rattachement aux jalons SMAAR / MBACC 2023 proposé par l’application, non officiel : ${q.jalons.map((n) => JALON_TITLE.get(n)).join(' ; ')}`}
      >
        {q.jalons.length > 1 ? 'Jalons' : 'Jalon'} {q.jalons.join(', ')}
      </span>
      <span
        className="px-1.5 py-0.5 rounded bg-amber-950/40 text-amber-300"
        title="Fondée sur une source ouverte et citée. La mention « Relue » demande deux relecteurs nommés sur le texte actuel."
      >
        {review.status === 'reviewed' ? `Relue par ${names.join(', ')}` : review.status === 'partial' ? `1 relecture sur 2 (${names[0]})` : 'Non relue'}
      </span>
    </div>
  );
}

/** One question: options, then the answer, the explanation and its sources. */
export function QuestionCard({
  q,
  showFeedback,
  onAnswer,
  onNext,
  deadline,
}: {
  q: Question;
  showFeedback: boolean;
  /** Called the moment an answer is given, and again if the learner then grades it hard or easy. */
  onAnswer: (ok: boolean, picked: string | null, grading: Grading) => void;
  /** Move to the next question (feedback screens only). */
  onNext?: (ok: boolean) => void;
  deadline?: number;
}) {
  const options = useMemo(() => shuffledOptions(q, Math.random), [q]);
  const [picked, setPicked] = useState<number | null>(null);
  const [left, setLeft] = useState<number | null>(deadline ? Math.ceil((deadline - Date.now()) / 1000) : null);
  const answered = picked !== null;
  const ok = answered && picked >= 0 && options[picked].correct;

  const pick = useCallback(
    (i: number) => {
      if (picked !== null) return;
      setPicked(i);
      onAnswer(i >= 0 && options[i].correct, i >= 0 ? options[i].text : null, 'good');
    },
    [picked, onAnswer, options],
  );
  const rate = (grading: Grading) => {
    if (picked === null || picked < 0) return;
    onAnswer(true, options[picked].text, grading);
    onNext?.(true);
  };

  useEffect(() => {
    if (!deadline) return;
    const t = window.setInterval(() => {
      const s = Math.ceil((deadline - Date.now()) / 1000);
      setLeft(s);
      if (s <= 0) {
        window.clearInterval(t);
        pick(-1); // time out counts as a wrong answer
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [deadline, pick]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= options.length) pick(n - 1);
      // On a focused button, Enter already clicks it: handling it here too would skip a question.
      else if (answered && showFeedback && e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) onNext?.(ok);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answered, ok, options, pick, showFeedback, onNext]);

  return (
    <div className={`${PANE} p-4 space-y-3`}>
      <div className="flex items-start justify-between gap-2">
        <Badges q={q} />
        {left !== null && (
          <span className={`text-xs font-mono inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${left <= 15 ? 'text-rose-300' : 'text-slate-400'}`}>
            <Timer className="w-3.5 h-3.5" /> {Math.max(0, left)} s
          </span>
        )}
      </div>
      <p className="text-base text-white leading-snug">{q.stem}</p>
      <ol className="space-y-2">
        {options.map((o, i) => {
          let tone = BTN_OFF;
          if (answered && showFeedback) {
            if (o.correct) tone = 'bg-emerald-950/50 border-emerald-500 text-emerald-100';
            else if (i === picked) tone = 'bg-rose-950/50 border-rose-500 text-rose-100';
            else tone = 'bg-oa-raised border-oa-hairline text-slate-500';
          } else if (i === picked) tone = BTN_ON;
          return (
            <li key={o.text}>
              <button
                type="button"
                disabled={answered}
                onClick={() => pick(i)}
                className={`${BTN} ${tone} w-full text-left flex gap-2 min-h-11`}
              >
                <span className="font-mono text-slate-500">{i + 1}.</span>
                <span>{o.text}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {answered && showFeedback && (
        <div className="space-y-3 border-t border-oa-hairline pt-3" aria-live="polite">
          <p className={`text-sm font-medium inline-flex items-center gap-1.5 ${ok ? 'text-emerald-300' : 'text-rose-300'}`}>
            {ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            {ok ? 'Bonne réponse' : picked === -1 ? 'Temps écoulé' : 'Réponse incorrecte'}
          </p>
          <p className="text-sm text-slate-200 leading-relaxed">{q.why}</p>
          <div className="text-[11px] text-slate-500 space-y-0.5">
            {sourcesOf(q).map((s) => (
              <p key={s} className="flex gap-1">
                <BookOpen className="w-3 h-3 shrink-0 mt-0.5" /> {s}
              </p>
            ))}
          </div>
          {ok ? (
            <div className="space-y-1.5">
              <p className="text-xs text-slate-400">Comment était-ce ?</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => rate('hard')}>Difficile</button>
                <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => rate('good')}>Bien</button>
                <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => rate('easy')}>Facile</button>
              </div>
            </div>
          ) : (
            <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => onNext?.(false)}>
              Suivant (Entrée)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
