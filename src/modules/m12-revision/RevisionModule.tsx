import { ISPITS_MODULES, ispitsModule, type IspitsId, type Semester } from '../../courses/curriculum';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardList, Clock, GraduationCap, RotateCcw, Timer, XCircle } from 'lucide-react';
import type { LocaleCode } from '../../standards/clinicalStandards';
import { AUDIENCE_LABEL, QUESTIONS, TOPIC_LABEL, type Audience, type Question, type Topic } from '../../revision/questionBank';
import {
  buildQueue,
  deckStats,
  gradeAnswer,
  introducedToday,
  loadDeck,
  nextConcoursItem,
  nextDueLabel,
  saveDeck,
  stepConcours,
  type ConcoursState,
  type Deck,
  type Grading,
  type LogEntry,
} from '../../revision/scheduler';
import { BTN, BTN_OFF, BTN_ON, JALON_TITLE, PANE, QuestionCard } from '../../revision/QuestionCard';
import { Epreuves } from '../../revision/formats/Epreuves';

const CONCOURS_LENGTH = 20;
const CONCOURS_SECONDS = 90;
const NEW_PER_DAY = 10;

type AudienceFilter = Audience | 'all';
type Screen =
  | { kind: 'home' }
  | { kind: 'epreuves' }
  | { kind: 'session'; mode: LogEntry['mode']; title: string; queue: Question[]; index: number; results: boolean[] }
  | { kind: 'concours'; title: string; pool: Question[]; st: ConcoursState; current: Question | null; answers: { q: Question; ok: boolean; picked: string | null }[] }
  | { kind: 'done'; mode: LogEntry['mode']; title?: string; results: boolean[]; review?: { q: Question; ok: boolean; picked: string | null }[]; level?: number };

/** Mock exam scope: the whole bank, one ISPITS semester, or one ISPITS module. */
type ExamScope = '' | `sem:${Semester}` | `mod:${IspitsId}`;
const EXAM_SEMESTERS: Semester[] = ['S3', 'S4', 'S5', 'S6'];

/** Score per topic, weakest first: what to revise after a mock exam. */
export function weakTopics(review: { q: Question; ok: boolean }[]) {
  const by = new Map<Topic, { ok: number; n: number }>();
  for (const { q, ok } of review) {
    const t = by.get(q.topic) ?? { ok: 0, n: 0 };
    by.set(q.topic, { ok: t.ok + (ok ? 1 : 0), n: t.n + 1 });
  }
  return [...by.entries()].map(([topic, v]) => ({ topic, ...v })).sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n);
}

function storage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function RevisionModule({ locale: _locale }: { locale: LocaleCode }) {
  const [deck, setDeck] = useState<Deck>(() => loadDeck(storage()));
  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [screen, setScreen] = useState<Screen>({ kind: 'home' });
  const [lastDue, setLastDue] = useState<string>('');
  const [examScope, setExamScope] = useState<ExamScope>('');
  const deadlineRef = useRef<number | undefined>(undefined);
  /** The deck as it was before the current answer, so a later « Difficile / Facile » regrades it once. */
  const baseRef = useRef<{ key: string; deck: Deck } | null>(null);

  useEffect(() => saveDeck(storage(), deck), [deck]);

  const pool = useMemo(
    () => (audience === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.audience.includes(audience))),
    [audience],
  );
  const now = new Date();
  const stats = deckStats(deck, pool, now);
  const todayQueue = buildQueue(deck, pool, now, NEW_PER_DAY);
  const topics = (Object.keys(TOPIC_LABEL) as Topic[]).filter((t) => pool.some((q) => q.topic === t));
  const inSemester = (q: Question, sem: Semester) => q.ispits.some((id) => ispitsModule(id).semester === sem);
  const examPoolFor = (scope: ExamScope) =>
    scope.startsWith('sem:') ? pool.filter((q) => inSemester(q, scope.slice(4) as Semester))
      : scope.startsWith('mod:') ? pool.filter((q) => q.ispits.includes(scope.slice(4) as IspitsId))
        : pool;
  const examTitle = (scope: ExamScope) =>
    scope.startsWith('sem:') ? `Examen blanc ISPITS ${scope.slice(4)}`
      : scope.startsWith('mod:') ? `Examen blanc · ${ispitsModule(scope.slice(4) as IspitsId).title}`
        : 'Concours blanc';
  const examPool = examPoolFor(examScope);

  const startSession = (mode: LogEntry['mode'], title: string, queue: Question[]) => {
    baseRef.current = null;
    setLastDue('');
    setScreen({ kind: 'session', mode, title, queue, index: 0, results: [] });
  };
  const startReview = () => startSession('review', '', todayQueue);
  const byLevel = (items: Question[]) => [...items].sort((a, b) => a.level - b.level);
  const startTopic = (t: Topic) => startSession('theme', TOPIC_LABEL[t], byLevel(pool.filter((q) => q.topic === t)));
  const startModule = (id: IspitsId) => startSession('theme', `${ispitsModule(id).semester} · ${ispitsModule(id).title}`, byLevel(pool.filter((q) => q.ispits.includes(id))));
  const startJalon = (n: number) => startSession('theme', JALON_TITLE.get(n) ?? `Jalon ${n}`, byLevel(pool.filter((q) => q.jalons.includes(n))));
  const startConcours = () => {
    const st: ConcoursState = { asked: [], correct: 0, level: 2 };
    deadlineRef.current = Date.now() + CONCOURS_SECONDS * 1000;
    setScreen({ kind: 'concours', title: examTitle(examScope), pool: examPool, st, current: nextConcoursItem(examPool, st, Math.random), answers: [] });
  };

  const onSessionAnswer = (ok: boolean, _picked: string | null, grading: Grading) => {
    if (screen.kind !== 'session') return;
    const q = screen.queue[screen.index];
    const key = `${screen.index}-${q.id}`;
    if (baseRef.current?.key !== key) baseRef.current = { key, deck };
    const t = new Date();
    const nd = gradeAnswer(baseRef.current.deck, q, ok, t, screen.mode, grading);
    setDeck(nd);
    setLastDue(`dernière réponse à revoir dans ${nextDueLabel(nd, q.id, t)}`);
  };

  const onSessionNext = (ok: boolean) => {
    if (screen.kind !== 'session') return;
    baseRef.current = null;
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
    const next = st.asked.length >= CONCOURS_LENGTH ? null : nextConcoursItem(screen.pool, st, Math.random);
    if (!next) {
      setScreen({ kind: 'done', mode: 'concours', title: screen.title, results: answers.map((a) => a.ok), review: answers, level: st.level });
      return;
    }
    deadlineRef.current = Date.now() + CONCOURS_SECONDS * 1000;
    setScreen({ ...screen, st, current: next, answers });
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
    <main className="flex-1 overflow-y-auto">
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
                  <p className="text-xs text-slate-400">{k}</p>
                  <p className="text-xl font-mono text-white">{v}</p>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div className={`${PANE} p-4 space-y-2`}>
                <h3 className="text-sm font-semibold text-white inline-flex items-center gap-1.5"><Clock className="w-4 h-4" /> Révision du jour</h3>
                <p className="text-xs text-slate-400">
                  {stats.due} à revoir + {Math.max(0, todayQueue.length - stats.due)} nouvelles (au plus {NEW_PER_DAY} par jour
                  {introducedToday(deck, now) > 0 ? ` ; ${introducedToday(deck, now)} déjà commencées aujourd’hui` : ''}).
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
                  value=""
                  onChange={(e) => e.target.value && startTopic(e.target.value as Topic)}
                >
                  <option value="">Choisir un thème…</option>
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {TOPIC_LABEL[t]} ({pool.filter((q) => q.topic === t).length})
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Choisir un jalon SMAAR"
                  className="w-full bg-oa-raised border border-oa-hairline rounded px-2 py-2 text-sm text-slate-200"
                  value=""
                  onChange={(e) => e.target.value && startJalon(Number(e.target.value))}
                >
                  <option value="">Ou un jalon SMAAR (résidanat)…</option>
                  {[...JALON_TITLE.keys()]
                    .filter((n) => pool.some((q) => q.jalons.includes(n)))
                    .map((n) => (
                      <option key={n} value={n}>
                        {JALON_TITLE.get(n)} ({pool.filter((q) => q.jalons.includes(n)).length})
                      </option>
                    ))}
                </select>
                <select
                  aria-label="Choisir un module ISPITS"
                  className="w-full bg-oa-raised border border-oa-hairline rounded px-2 py-2 text-sm text-slate-200"
                  value=""
                  onChange={(e) => e.target.value && startModule(e.target.value as IspitsId)}
                >
                  <option value="">Ou un module ISPITS (IAR, par semestre)…</option>
                  {ISPITS_MODULES.filter((m) => pool.some((q) => q.ispits.includes(m.id))).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.semester} · {m.title} ({pool.filter((q) => q.ispits.includes(m.id)).length})
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-500">Rattachement aux jalons SMAAR et aux modules ISPITS (Agadir 2017, version actuelle non vérifiée) proposé par l’application, non officiel.</p>
              </div>
              <div className={`${PANE} p-4 space-y-2`}>
                <h3 className="text-sm font-semibold text-white inline-flex items-center gap-1.5"><Timer className="w-4 h-4" /> Examen blanc</h3>
                <p className="text-xs text-slate-400">
                  {CONCOURS_LENGTH} questions, {CONCOURS_SECONDS} s chacune. Le niveau monte quand vous réussissez et baisse quand
                  vous vous trompez. Correction et points faibles à la fin.
                </p>
                <select
                  aria-label="Choisir le périmètre de l’examen blanc"
                  className="w-full bg-oa-raised border border-oa-hairline rounded px-2 py-2 text-sm text-slate-200"
                  value={examScope}
                  onChange={(e) => setExamScope(e.target.value as ExamScope)}
                >
                  <option value="">Toutes les questions ({pool.length})</option>
                  {EXAM_SEMESTERS.map((sem) => {
                    const n = examPoolFor(`sem:${sem}`).length;
                    return n >= CONCOURS_LENGTH ? <option key={sem} value={`sem:${sem}`}>Semestre ISPITS {sem} ({n})</option> : null;
                  })}
                  {ISPITS_MODULES.map((m) => {
                    const n = examPoolFor(`mod:${m.id}`).length;
                    return n >= CONCOURS_LENGTH ? <option key={m.id} value={`mod:${m.id}`}>{m.semester} · {m.title} ({n})</option> : null;
                  })}
                </select>
                <button type="button" onClick={startConcours} disabled={examPool.length < CONCOURS_LENGTH} className={`${BTN} ${BTN_ON} w-full disabled:opacity-40`}>
                  Lancer l’examen blanc
                </button>
              </div>
            </div>

            <div className={`${PANE} p-4 flex flex-wrap items-center justify-between gap-3`}>
              <div className="space-y-1 min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-white inline-flex items-center gap-1.5"><ClipboardList className="w-4 h-4" /> Formats d’examen</h3>
                <p className="text-xs text-slate-400">
                  QRM, QROC, dossiers progressifs, vrai/faux de l’EDAIC, remise en ordre et rédaction du résidanat, notés selon les textes officiels.
                </p>
              </div>
              <button type="button" onClick={() => setScreen({ kind: 'epreuves' })} className={`${BTN} ${BTN_ON}`}>
                S’entraîner
              </button>
            </div>

            <div className="text-xs text-slate-500 space-y-1">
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

        {screen.kind === 'epreuves' && <Epreuves onExit={() => setScreen({ kind: 'home' })} />}

        {screen.kind === 'session' && (
          <>
            <p className="text-xs text-slate-400 font-mono">
              Question {screen.index + 1}/{screen.queue.length}
              {screen.title ? ` · ${screen.title}` : ''}
              {lastDue ? ` · ${lastDue}` : ''}
            </p>
            <QuestionCard
              key={`${screen.mode}-${screen.index}-${screen.queue[screen.index].id}`}
              q={screen.queue[screen.index]}
              showFeedback
              onAnswer={onSessionAnswer}
              onNext={onSessionNext}
            />
          </>
        )}

        {screen.kind === 'concours' && screen.current && (
          <>
            <p className="text-xs text-slate-400 font-mono">
              {screen.title} · question {screen.st.asked.length + 1}/{CONCOURS_LENGTH} · niveau {screen.st.level}
            </p>
            <QuestionCard key={screen.current.id} q={screen.current} showFeedback={false} onAnswer={onConcoursAnswer} deadline={deadlineRef.current} />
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
                  ? `Bonnes réponses · ${screen.title ?? 'Concours blanc'}. Niveau atteint à la fin : ${screen.level}/3.`
                  : 'Bonnes réponses. Chaque question est replanifiée selon votre réponse.'}
              </p>
            </div>
            {screen.review && (
              <div className={`${PANE} p-4 space-y-2`}>
                <h3 className="text-sm font-semibold text-white">Par thème, du plus faible au plus solide</h3>
                <ul className="space-y-1">
                  {weakTopics(screen.review).map(({ topic, ok, n }) => (
                    <li key={topic} className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-300">{TOPIC_LABEL[topic]}</span>
                      <span className="inline-flex items-center gap-2">
                        <span className={`font-mono ${ok / n < 0.5 ? 'text-rose-300' : ok / n < 0.8 ? 'text-amber-300' : 'text-emerald-300'}`}>{ok}/{n}</span>
                        {ok < n && (
                          <button type="button" className="underline text-cyan-300" onClick={() => startTopic(topic)}>
                            Revoir ce thème
                          </button>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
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
    </main>
  );
}
