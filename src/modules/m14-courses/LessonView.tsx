/** One lesson: predict, learn, example, compute, practise, prove, debrief. */
import { useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Circle, Printer } from 'lucide-react';
import type { AppModuleId } from '../../standards/programmeTypes';
import { CLAIM_BY_ID } from '../../standards/allClaims';
import { MODULE_GUIDES } from '../../standards/moduleGuides';
import { DEPTH_LABEL, type Block, type Depth, type Lesson } from '../../courses/types';
import { EXERCISES, fmt, isRight, parseAnswer, type Drawn } from '../../courses/exercises';
import { EXERCISES_NEEDED, gain, lessonState, MASTERY_SHARE, recordExercise, testResult, UNAIDED_NEEDED, type LessonProgress } from '../../courses/progress';
import { QUESTIONS } from '../../revision/questionBank';
import { BTN, BTN_OFF, BTN_ON, JALON_TITLE, PANE, QuestionCard } from '../../revision/QuestionCard';
import { rngFor } from '../../lesson/roomOfErrors';
import { pushRoute } from '../../utils/hashRoute';
import { Lab } from './labs';
import { SourceList } from '../../components/SourceList';
import { ORIGIN_LABEL, originOf } from '../../standards/provenance';
import { EditorialRecord } from '../../components/EditorialRecord';

export type Step = 'predict' | 'learn' | 'example' | 'compute' | 'practice' | 'prove' | 'debrief';
const STEP_LABEL: Record<Step, string> = { predict: 'Prédire', learn: 'Comprendre', example: 'Exemple', compute: 'Calculer', practice: 'Manipuler', prove: 'Prouver', debrief: 'Bilan' };

export const questionById = new Map(QUESTIONS.map((q) => [q.id, q]));
export const isVital = (id: string) => !!questionById.get(id)?.vital;

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <ul className="space-y-3">
      {blocks.map((b) => {
        const claims = b.claimIds.map((id) => CLAIM_BY_ID.get(id));
        const origins = [...new Set(claims.filter((c) => !!c).map((c) => ORIGIN_LABEL[originOf(c!)]))];
        return (
          <li key={b.text} className="border-s-2 border-oa-border-strong ps-3">
            <p className="text-sm text-slate-100 leading-relaxed">{b.text}</p>
            <details className="mt-1">
              <summary className="text-[11px] text-slate-500 cursor-pointer inline-flex items-center gap-1 min-h-8">
                <BookOpen className="w-3 h-3" /> {b.derived ? 'Raisonnement à partir des sources' : 'Source'}
                {origins.length > 0 && <span className="text-slate-400"> · {origins.join(', ')}</span>}
              </summary>
              <div className="text-[11px] text-slate-500 space-y-0.5 break-words">
                <SourceList claims={claims} />
                {claims.some((c) => c?.note) && <p>Réserves détaillées dans le panneau « Sources ».</p>}
              </div>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

/** A run of questions, one at a time, without correction until the end. */
function Quiz({ ids, onDone }: { ids: string[]; onDone: (answers: Record<string, boolean>) => void }) {
  const [i, setI] = useState(0);
  const answers = useRef<Record<string, boolean>>({});
  const q = questionById.get(ids[i])!;
  return (
    <div className="space-y-2">
      <p className="text-xs font-mono text-slate-400">Question {i + 1}/{ids.length}</p>
      <QuestionCard
        key={q.id}
        q={q}
        showFeedback={false}
        onAnswer={(ok) => {
          answers.current[q.id] = ok;
          if (i + 1 >= ids.length) onDone({ ...answers.current });
          else setI(i + 1);
        }}
      />
    </div>
  );
}

function Compute({ lesson, progress, update }: { lesson: Lesson; progress: LessonProgress; update: (f: (p: LessonProgress) => LessonProgress) => void }) {
  const [n, setN] = useState(0);
  const [base] = useState(() => 1 + Math.floor(Math.random() * 1e6));
  const ex = EXERCISES[lesson.exercises[n % lesson.exercises.length]];
  const drawn: Drawn = useMemo(() => ex.draw(rngFor(base + n * 7919)), [ex, base, n]);
  const [text, setText] = useState('');
  const [checked, setChecked] = useState<boolean | null>(null);
  const [help, setHelp] = useState((progress.streak ?? 0) === 0);
  const value = parseAnswer(text);
  const submit = () => {
    if (value === null || checked !== null) return;
    const ok = isRight(drawn, value);
    setChecked(ok);
    update((p) => recordExercise(p, ok, help));
  };
  const next = () => {
    setN(n + 1);
    setText('');
    // Faded support: after a right answer the formula is hidden; after a miss it comes back.
    setHelp(!checked);
    setChecked(null);
  };
  const digits = drawn.tolerance < 0.05 ? 2 : drawn.tolerance < 1 ? 1 : 0;
  return (
    <div className={`${PANE} p-4 space-y-3`}>
      <p className="text-xs text-slate-400">
        Validez avec {EXERCISES_NEEDED} réponses justes de suite, dont les {UNAIDED_NEEDED} dernières sans la formule. Série actuelle : {progress.streak ?? 0} (sans aide : {progress.unaidedStreak ?? 0})
        {progress.exercisesDone ? ' · validé' : ''}
      </p>
      <h4 className="text-sm font-semibold text-white">{ex.title}</h4>
      <p className="text-sm text-slate-100">{drawn.question}</p>
      {help ? (
        <p className="text-xs text-cyan-200">Formule : {drawn.formula}</p>
      ) : (
        <button type="button" className="text-xs underline text-slate-400 min-h-8" onClick={() => setHelp(true)} disabled={checked !== null}>Afficher la formule (la réponse comptera comme aidée)</button>
      )}
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (checked === null) submit(); else next(); }}>
        <input inputMode="decimal" aria-label="Votre réponse" value={text} readOnly={checked !== null} onChange={(e) => setText(e.target.value)} className="flex-1 min-w-0 bg-oa-raised border border-oa-hairline rounded px-3 py-2 font-mono text-white min-h-11" />
        <span className="self-center text-sm text-slate-400">{drawn.unit}</span>
        <button type="submit" disabled={checked === null && value === null} className={`${BTN} ${BTN_ON} min-h-11 disabled:opacity-40`}>{checked === null ? 'Vérifier' : 'Suivant'}</button>
      </form>
      {checked !== null && (
        <div className="space-y-1 text-sm" aria-live="polite">
          <p className={checked ? 'text-emerald-300' : 'text-rose-300'}>{checked ? 'Juste.' : `Pas tout à fait : la réponse est ${fmt(drawn.answer, digits)} ${drawn.unit}.`}</p>
          <p className="text-slate-300">{drawn.solution}</p>
        </div>
      )}
    </div>
  );
}

interface Props {
  lesson: Lesson;
  progress: LessonProgress;
  update: (f: (p: LessonProgress) => LessonProgress) => void;
  onTestDone: (answers: Record<string, boolean>) => void;
  onNextLesson?: () => void;
  onNavigate?: (m: AppModuleId) => void;
  scrollTop: () => void;
}

export function LessonView({ lesson, progress: lp, update, onTestDone, onNextLesson, onNavigate, scrollTop }: Props) {
  const [step, setStep] = useState<Step>(() => (lp.pretest ? 'learn' : 'predict'));
  const [depth, setDepth] = useState<Depth>('essentiel');
  const [testRun, setTestRun] = useState(0);
  const steps: Step[] = ['predict', 'learn', 'example', ...(lesson.exercises.length ? (['compute'] as const) : []), ...(lesson.lab || lesson.task ? (['practice'] as const) : []), 'prove', 'debrief'];
  const go = (s: Step) => {
    setStep(s);
    scrollTop();
  };
  const nextStep = (s: Step) => steps[steps.indexOf(s) + 1];
  const Continue = ({ from, label }: { from: Step; label?: string }) => (
    <button type="button" className={`${BTN} ${BTN_ON} min-h-11 inline-flex items-center gap-1.5`} onClick={() => go(nextStep(from))}>
      {label ?? STEP_LABEL[nextStep(from)]} <ArrowRight className="w-4 h-4" />
    </button>
  );
  const result = lp.mastery ? testResult(lesson.mastery, lp.mastery.answers, isVital) : null;
  const diff = gain(lesson, lp);
  const state = lessonState(lesson, lp, isVital);

  return (
    <>
      <nav className="flex gap-1.5 overflow-x-auto pb-1" aria-label="Étapes de la leçon">
        {steps.map((s, i) => (
          <button key={s} type="button" aria-current={step === s ? 'step' : undefined} onClick={() => go(s)} className={`${BTN} ${step === s ? BTN_ON : BTN_OFF} shrink-0 text-xs min-h-11`}>
            {i + 1}. {STEP_LABEL[s]}
          </button>
        ))}
      </nav>

      {step === 'predict' && (
        <div className="space-y-3">
          <ul className="text-sm text-slate-300 list-disc ps-5">{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          {lp.pretest ? (
            <p className="text-sm text-slate-300">Vous avez déjà répondu aux questions de départ. Elles reviendront dans l’épreuve finale.</p>
          ) : (
            <>
              <p className="text-sm text-slate-300">Répondez avant d’apprendre, sans correction : se tromper maintenant aide à retenir, et vous mesurerez le chemin parcouru.</p>
              <Quiz ids={lesson.pretest} onDone={(a) => { update((p) => ({ ...p, pretest: p.pretest ?? a })); go('learn'); }} />
            </>
          )}
          <Continue from="predict" label={lp.pretest ? undefined : 'Passer au cours'} />
        </div>
      )}

      {step === 'learn' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Niveau de profondeur">
            {(Object.keys(DEPTH_LABEL) as Depth[]).map((d) => (
              <button key={d} type="button" aria-pressed={depth === d} className={`${BTN} ${depth === d ? BTN_ON : BTN_OFF} min-h-11`} onClick={() => setDepth(d)}>{DEPTH_LABEL[d]}</button>
            ))}
          </div>
          <Blocks blocks={lesson.levels[depth]} />
          <p className="text-[11px] text-slate-500">Jalons : {lesson.jalons.map((n) => JALON_TITLE.get(n)).join(' ; ')}.</p>
          <Continue from="learn" />
        </div>
      )}

      {step === 'example' && (
        <div className="space-y-3">
          <div className={`${PANE} p-4 space-y-2`}>
            <h3 className="text-sm font-semibold text-white">{lesson.worked.title}</h3>
            <ol className="space-y-1.5 list-decimal ps-5 text-sm text-slate-100">{lesson.worked.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <div className="text-[11px] text-slate-500 break-words"><SourceList claims={lesson.worked.claimIds.map((id) => CLAIM_BY_ID.get(id))} /></div>
          </div>
          <Continue from="example" />
        </div>
      )}

      {step === 'compute' && (
        <div className="space-y-3">
          <Compute lesson={lesson} progress={lp} update={update} />
          <Continue from="compute" />
        </div>
      )}

      {step === 'practice' && (
        <div className="space-y-3">
          {lesson.lab && <Lab id={lesson.lab} done={!!lp.labDone} onSuccess={() => update((p) => ({ ...p, labDone: true }))} />}
          {lesson.task && (
            <div className={`${PANE} p-4 space-y-2`}>
              <h4 className="text-sm font-semibold text-white">Dans le simulateur</h4>
              <p className="text-sm text-slate-300">{lesson.task.text}</p>
              <button type="button" className={`${BTN} ${BTN_OFF} min-h-11`} onClick={() => {
                const t = lesson.task!;
                if (t.item) {
                  pushRoute(t.module, t.item);
                  window.scrollTo({ top: 0 });
                } else onNavigate?.(t.module);
              }}>
                Ouvrir : {MODULE_GUIDES.find((g) => g.id === lesson.task!.module)?.title.fr}
              </button>
            </div>
          )}
          <Continue from="practice" />
        </div>
      )}

      {step === 'prove' && (
        <div className="space-y-3">
          <p className="text-sm text-slate-300">
            Épreuve finale, sans correction avant la fin : {lesson.mastery.length} questions. Réussite : au moins {Math.round(MASTERY_SHARE * 100)} % et aucun piège vital manqué (règle du simulateur).
          </p>
          <Quiz key={testRun} ids={lesson.mastery} onDone={(a) => { onTestDone(a); go('debrief'); }} />
        </div>
      )}

      {step === 'debrief' && (
        <div className="space-y-3">
          {result ? (
            <div className={`${PANE} p-4 space-y-1`}>
              <p className={`text-xl font-semibold ${state.mastered ? 'text-emerald-300' : 'text-amber-200'}`}>
                {state.mastered ? 'Leçon maîtrisée.' : result.passed ? 'Épreuve réussie ; il reste de la pratique.' : 'Pas encore maîtrisée.'}
              </p>
              <p className="text-sm text-slate-300">Épreuve finale : {result.right}/{result.total}{result.missedVital.length ? ` · ${result.missedVital.length} piège(s) vital(aux) manqué(s)` : ''}</p>
              {diff && <p className="text-sm text-slate-300">Mêmes {diff.total} questions, avant la leçon : {diff.before}/{diff.total} ; à la première épreuve : {diff.after}/{diff.total}.</p>}
            </div>
          ) : (
            <p className="text-sm text-slate-300">Passez l’épreuve finale pour obtenir votre bilan.</p>
          )}
          <ul className="text-sm space-y-1">
            {([['Épreuve finale', state.test], ...(lesson.exercises.length ? [['Calculs', state.exercises] as const] : []), ...(lesson.lab ? [['Atelier', state.lab] as const] : [])] as (readonly [string, boolean])[]).map(([name, ok]) => (
              <li key={name} className={`flex gap-1.5 ${ok ? 'text-emerald-300' : 'text-slate-400'}`}>{ok ? <CheckCircle2 className="w-4 h-4 mt-0.5" /> : <Circle className="w-4 h-4 mt-0.5" />} {name}</li>
            ))}
          </ul>
          {lp.mastery && (
            <ol className="space-y-2">
              {lesson.mastery.filter((id) => !lp.mastery!.answers[id]).map((id) => {
                const q = questionById.get(id)!;
                return (
                  <li key={id} className={`${PANE} p-3 space-y-1 text-xs`}>
                    <p className="text-sm text-white">{q.stem}</p>
                    <p className="text-emerald-200">Réponse : {q.options[q.answer]}</p>
                    <p className="text-slate-300">{q.why}</p>
                  </li>
                );
              })}
            </ol>
          )}
          <div className="text-sm text-slate-300">
            <p className="text-white">Débriefing</p>
            <ul className="list-disc ps-5">{lesson.reflect.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={`${BTN} ${BTN_OFF} min-h-11`} onClick={() => { setTestRun((n) => n + 1); go('prove'); }}>{lp.mastery ? 'Repasser l’épreuve' : 'Passer l’épreuve'}</button>
            <button type="button" className={`${BTN} ${BTN_OFF} min-h-11 inline-flex items-center gap-1.5`} onClick={() => window.print()}><Printer className="w-4 h-4" /> Imprimer</button>
            {onNextLesson && <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={onNextLesson}>Leçon suivante</button>}
          </div>
        </div>
      )}
      <EditorialRecord
        moduleTab="M14"
        page={`Leçon : ${lesson.title}`}
        claimIds={[...lesson.levels.essentiel, ...lesson.levels.clinique, ...lesson.levels.preuves].flatMap((b) => b.claimIds)}
      />
    </>
  );
}
