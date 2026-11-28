import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, Clock, GraduationCap, RotateCcw, Timer, XCircle } from 'lucide-react';
import type { LocaleCode } from '../../standards/clinicalStandards';
import { CLAIMS } from '../../standards/claimRegistry';
import { EVIDENCE_REGISTRY } from '../../evidence/evidenceRegistry';
import { AUDIENCE_LABEL, QUESTIONS, TOPIC_LABEL, type Audience, type Question, type Topic } from '../../revision/questionBank';
import {
  buildQueue,
  deckStats,
  gradeAnswer,
  loadDeck,
  nextConcoursItem,
  nextDueLabel,
  saveDeck,
  shuffledOptions,
  stepConcours,
  type ConcoursState,
  type Deck,
  type Grading,
  type LogEntry,
} from '../../revision/scheduler';

const PANE = 'bg-oa-surface border border-oa-hairline rounded';
const BTN = 'px-3 py-2 rounded border text-sm transition-colors';
const BTN_ON = 'bg-oa-hover border-slate-400 text-white';
const BTN_OFF = 'bg-oa-raised border-oa-hairline text-slate-300 hover:border-oa-border-strong';
const CONCOURS_LENGTH = 20;
const CONCOURS_SECONDS = 90;
const NEW_PER_DAY = 10;

type AudienceFilter = Audience | 'all';
type Screen =
  | { kind: 'home' }
  | { kind: 'session'; mode: LogEntry['mode']; queue: Question[]; index: number; results: boolean[] }
  | { kind: 'concours'; st: ConcoursState; current: Question | null; answers: { q: Question; ok: boolean; picked: string | null }[] }
  | { kind: 'done'; mode: LogEntry['mode']; results: boolean[]; review?: { q: Question; ok: boolean; picked: string | null }[]; level?: number };

function storage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

function sourcesOf(q: Question): string[] {
  const out = new Set<string>();
  for (const id of q.claimIds) {
    const c = CLAIMS.find((x) => x.id === id);
    if (!c?.source) continue;
    // Registry shorthand such as « (as above) » means nothing out of context: use the full evidence citation.
    const ev = c.evidenceId ? EVIDENCE_REGISTRY.find((e) => e.id === c.evidenceId) : undefined;
    out.add(/as above/i.test(c.source) && ev ? ev.sourceCitation : c.source);
  }
  return [...out];
}

function Badges({ q }: { q: Question }) {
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
        className="px-1.5 py-0.5 rounded bg-amber-950/40 text-amber-300"
        title="Fondée sur une source ouverte et citée, mais pas encore relue par deux anesthésistes nommés."
      >
        {q.reviewedBy.length >= 2 ? `Relue par ${q.reviewedBy.join(', ')}` : 'Non relue'}
      </span>
    </div>
  );
}

/** One question: options, then the answer, the explanation and its sources. */
function QuestionCard({
  q,
  showFeedback,
  onAnswered,
  deadline,
}: {
  q: Question;
  showFeedback: boolean;
  onAnswered: (ok: boolean, picked: string | null, grading?: Grading) => void;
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
      if (!showFeedback) onAnswered(i >= 0 && options[i].correct, i >= 0 ? options[i].text : null);
    },
    [picked, showFeedback, onAnswered, options],
  );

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
      else if (answered && showFeedback && !ok && e.key === 'Enter') onAnswered(false, picked >= 0 ? options[picked].text : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answered, ok, options, pick, picked, showFeedback, onAnswered]);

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
                <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => onAnswered(true, options[picked].text, 'hard')}>Difficile</button>
                <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => onAnswered(true, options[picked].text, 'good')}>Bien</button>
                <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => onAnswered(true, options[picked].text, 'easy')}>Facile</button>
              </div>
            </div>
          ) : (
            <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => onAnswered(false, picked >= 0 ? options[picked].text : null)}>
              Suivant (Entrée)
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function RevisionModule({ locale: _locale }: { locale: LocaleCode }) {
  const [deck, setDeck] = useState<Deck>(() => loadDeck(storage()));
  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [topic, setTopic] = useState<Topic | null>(null);
  const [screen, setScreen] = useState<Screen>({ kind: 'home' });
  const [lastDue, setLastDue] = useState<string>('');
  const deadlineRef = useRef<number | undefined>(undefined);

  useEffect(() => saveDeck(storage(), deck), [deck]);

  const pool = useMemo(
    () => (audience === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.audience.includes(audience))),
    [audience],
  );
  const now = new Date();
  const stats = deckStats(deck, pool, now);
  const todayQueue = buildQueue(deck, pool, now, NEW_PER_DAY);
  const topics = (Object.keys(TOPIC_LABEL) as Topic[]).filter((t) => pool.some((q) => q.topic === t));

  const startReview = () => {
    setLastDue('');
    setScreen({ kind: 'session', mode: 'review', queue: todayQueue, index: 0, results: [] });
  };
  const startTopic = (t: Topic) => {
    setTopic(t);
    setLastDue('');
    const items = pool.filter((q) => q.topic === t).sort((a, b) => a.level - b.level);
    setScreen({ kind: 'session', mode: 'theme', queue: items, index: 0, results: [] });
  };
  const startConcours = () => {
    const st: ConcoursState = { asked: [], correct: 0, level: 2 };
    deadlineRef.current = Date.now() + CONCOURS_SECONDS * 1000;
    setScreen({ kind: 'concours', st, current: nextConcoursItem(pool, st, Math.random), answers: [] });
  };

  const onSessionAnswer = (ok: boolean, _picked: string | null, grading: Grading = 'good') => {
    if (screen.kind !== 'session') return;
    const q = screen.queue[screen.index];
    const t = new Date();
    const nd = gradeAnswer(deck, q, ok, t, screen.mode, grading);
    setDeck(nd);
    setLastDue(`question précédente à revoir dans ${nextDueLabel(nd, q.id, t)}`);
    const results = [...screen.results, ok];
    if (screen.index + 1 >= screen.queue.length) setScreen({ kind: 'done', mode: screen.mode, results });
    else setScreen({ ...screen, index: screen.index + 1, results });
  };

  const onConcoursAnswer = (ok: boolean, picked: string | null) => {
    if (screen.kind !== 'concours' || !screen.current) return;
    const q = screen.current;
    setDeck((d) => gradeAnswer(d, q, ok, new Date(), 'concours'));
    const st = stepConcours(screen.st, q.id, ok);
    const answers = [...screen.answers, { q, ok, picked }];
    const next = st.asked.length >= CONCOURS_LENGTH ? null : nextConcoursItem(pool, st, Math.random);
    if (!next) {
      setScreen({ kind: 'done', mode: 'concours', results: answers.map((a) => a.ok), review: answers, level: st.level });
      return;
    }
    deadlineRef.current = Date.now() + CONCOURS_SECONDS * 1000;
    setScreen({ kind: 'concours', st, current: next, answers });
  };

  const resetAll = () => {
    if (window.confirm('Effacer toute votre progression de révision sur cet appareil ? Cette action est définitive.')) {
      setDeck({ v: 1, cards: {}, log: [] });
    }
  };

  const header = (
    <div className="flex items-center justify-between gap-2 flex-wrap">
      <h2 className="text-lg font-semibold text-white inline-flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-cyan-300" /> Centre de révision
      </h2>
      {screen.kind !== 'home' && (
        <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => setScreen({ kind: 'home' })}>
          Retour à l’accueil de la révision
        </button>
      )}
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-3xl mx-auto p-4 space-y-4">
        {header}

        {screen.kind === 'home' && (
          <>
            <p className="text-sm text-slate-300 leading-relaxed">
              {QUESTIONS.length} questions, chacune fondée sur une source ouverte et citée. La révision espacée (FSRS) vous
              repose chaque question juste avant que vous ne l’oubliiez. Les « pièges vitaux » reviennent plus vite quand
              vous vous trompez. Votre progression reste sur cet appareil : pas de compte, pas d’envoi.
            </p>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Public">
              {(['all', 'iar', 'mar', 'concours'] as AudienceFilter[]).map((a) => (
                <button key={a} type="button" onClick={() => setAudience(a)} className={`${BTN} ${audience === a ? BTN_ON : BTN_OFF}`}>
                  {a === 'all' ? 'Tout' : AUDIENCE_LABEL[a]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                ['Déjà vues', `${stats.seen}/${pool.length}`],
                ['À revoir maintenant', String(stats.due)],
                ['Maîtrisées (≥ 21 j)', String(stats.mastered)],
                ['Réussite sur 7 jours', stats.accuracy7d === null ? '—' : `${Math.round(stats.accuracy7d * 100)} %`],
              ].map(([k, v]) => (
                <div key={k} className={`${PANE} p-3`}>
                  <p className="text-[11px] text-slate-400">{k}</p>
                  <p className="text-xl font-mono text-white">{v}</p>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div className={`${PANE} p-4 space-y-2`}>
                <h3 className="text-sm font-semibold text-white inline-flex items-center gap-1.5"><Clock className="w-4 h-4" /> Révision du jour</h3>
                <p className="text-xs text-slate-400">
                  {stats.due} à revoir + {Math.max(0, todayQueue.length - stats.due)} nouvelles (au plus {NEW_PER_DAY} par jour).
                </p>
                <button type="button" disabled={todayQueue.length === 0} onClick={startReview} className={`${BTN} ${BTN_ON} w-full disabled:opacity-40`}>
                  {todayQueue.length === 0 ? 'Rien à revoir aujourd’hui' : `Commencer (${todayQueue.length})`}
                </button>
              </div>
              <div className={`${PANE} p-4 space-y-2`}>
                <h3 className="text-sm font-semibold text-white inline-flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> Par thème</h3>
                <p className="text-xs text-slate-400">Toutes les questions d’un thème, de la plus simple à la plus approfondie.</p>
                <select
                  aria-label="Choisir un thème"
                  className="w-full bg-oa-raised border border-oa-hairline rounded px-2 py-2 text-sm text-slate-200"
                  value={topic ?? ''}
                  onChange={(e) => e.target.value && startTopic(e.target.value as Topic)}
                >
                  <option value="">Choisir un thème…</option>
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {TOPIC_LABEL[t]} ({pool.filter((q) => q.topic === t).length})
                    </option>
                  ))}
                </select>
              </div>
              <div className={`${PANE} p-4 space-y-2`}>
                <h3 className="text-sm font-semibold text-white inline-flex items-center gap-1.5"><Timer className="w-4 h-4" /> Concours blanc</h3>
                <p className="text-xs text-slate-400">
                  {CONCOURS_LENGTH} questions, {CONCOURS_SECONDS} s chacune. Le niveau monte quand vous réussissez et baisse quand
                  vous vous trompez. Correction à la fin.
                </p>
                <button type="button" onClick={startConcours} disabled={pool.length < CONCOURS_LENGTH} className={`${BTN} ${BTN_ON} w-full disabled:opacity-40`}>
                  Lancer le concours blanc
                </button>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 space-y-1">
              <p>
                Statut : aucune question n’a encore été relue par deux anesthésistes nommés (« non relue »). Le concours blanc
                n’est pas étalonné sur des candidats : il donne un score et un niveau atteint, jamais un rang prévu.
              </p>
              <button type="button" onClick={resetAll} className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-300 underline">
                <RotateCcw className="w-3 h-3" /> Effacer ma progression
              </button>
            </div>
          </>
        )}

        {screen.kind === 'session' && (
          <>
            <p className="text-xs text-slate-400 font-mono">
              Question {screen.index + 1}/{screen.queue.length}
              {screen.mode === 'theme' && topic ? ` · ${TOPIC_LABEL[topic]}` : ''}
              {lastDue ? ` · ${lastDue}` : ''}
            </p>
            <QuestionCard key={`${screen.mode}-${screen.index}-${screen.queue[screen.index].id}`} q={screen.queue[screen.index]} showFeedback onAnswered={onSessionAnswer} />
          </>
        )}

        {screen.kind === 'concours' && screen.current && (
          <>
            <p className="text-xs text-slate-400 font-mono">
              Question {screen.st.asked.length + 1}/{CONCOURS_LENGTH} · niveau {screen.st.level}
            </p>
            <QuestionCard key={screen.current.id} q={screen.current} showFeedback={false} onAnswered={onConcoursAnswer} deadline={deadlineRef.current} />
          </>
        )}

        {screen.kind === 'done' && (
          <div className="space-y-3">
            <div className={`${PANE} p-4`}>
              <p className="text-2xl font-mono text-white">
                {screen.results.filter(Boolean).length}/{screen.results.length}
              </p>
              <p className="text-sm text-slate-300">
                {screen.mode === 'concours'
                  ? `Bonnes réponses au concours blanc. Niveau atteint à la fin : ${screen.level}/3.`
                  : 'Bonnes réponses. Chaque question est replanifiée selon votre réponse.'}
              </p>
            </div>
            {screen.review && (
              <ol className="space-y-2">
                {screen.review.map(({ q, ok, picked }) => (
                  <li key={q.id} className={`${PANE} p-3 space-y-1`}>
                    <p className={`text-xs inline-flex items-center gap-1 ${ok ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />} {TOPIC_LABEL[q.topic]}
                      {q.vital ? ' · piège vital' : ''}
                    </p>
                    <p className="text-sm text-white">{q.stem}</p>
                    {!ok && <p className="text-xs text-rose-200">Votre réponse : {picked ?? 'temps écoulé'}</p>}
                    <p className="text-xs text-emerald-200">Réponse : {q.options[q.answer]}</p>
                    <p className="text-xs text-slate-300">{q.why}</p>
                  </li>
                ))}
              </ol>
            )}
            <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => setScreen({ kind: 'home' })}>
              Retour à l’accueil de la révision
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
