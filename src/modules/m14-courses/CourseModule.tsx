import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, CircleDot, GraduationCap } from 'lucide-react';
import type { LocaleCode } from '../../standards/clinicalStandards';
import type { AppModuleId } from '../../standards/programmeTypes';
import { courseById, courseOfLesson, LESSONS } from '../../courses';
import { COURSE_KEY, lessonState, loadProgress, type CourseProgress, type LessonProgress } from '../../courses/progress';
import type { Track } from '../../courses/types';
import { gradeAnswer, loadDeck, saveDeck } from '../../revision/scheduler';
import { BTN, BTN_OFF, PANE } from '../../revision/QuestionCard';
import { Catalogue, masteredCount } from './Catalogue';
import { isVital, LessonView, questionById } from './LessonView';
import { useRouteItem } from '../../utils/hashRoute';
import { Breadcrumbs } from '../../components/Breadcrumbs';

const TRACK_KEY = 'oa4d.courses.track';

function storage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

interface Route {
  course: string | null;
  lesson: string | null;
}

/** « #M14:volatils » opens a course, « #M14:ventilateurs » a lesson. */
function routeFromId(id: string | null): Route {
  if (!id || !/^[a-z0-9-]+$/i.test(id)) return { course: null, lesson: null };
  const owner = courseOfLesson(id);
  if (owner) return { course: owner.id, lesson: id };
  return { course: courseById(id)?.id ?? null, lesson: null };
}

export function CourseModule({ locale: _locale, onNavigate }: { locale: LocaleCode; onNavigate?: (m: AppModuleId) => void }) {
  const [progress, setProgress] = useState<CourseProgress>(() => loadProgress(storage()?.getItem(COURSE_KEY) ?? null));
  const [routeId, setRouteId] = useRouteItem('M14');
  const route = routeFromId(routeId);
  const [track, setTrack] = useState<Track>(() => (storage()?.getItem(TRACK_KEY) === 'MAR' ? 'MAR' : 'IAR'));
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      storage()?.setItem(COURSE_KEY, JSON.stringify(progress));
      storage()?.setItem(TRACK_KEY, track);
    } catch {
      /* storage full or blocked: the session still works */
    }
  }, [progress, track]);

  const course = route.course ? courseById(route.course) : undefined;
  const lesson = course?.lessons.find((l) => l.id === route.lesson);
  const scrollTop = () => topRef.current?.scrollIntoView({ block: 'start' });
  const open = (next: Route) => {
    setRouteId(next.lesson ?? next.course);
    scrollTop();
  };
  const update = (f: (p: LessonProgress) => LessonProgress) => {
    if (!lesson) return;
    const id = lesson.id;
    setProgress((all) => ({ v: 1, lessons: { ...all.lessons, [id]: f(all.lessons[id] ?? {}) } }));
  };

  const finishTest = (answers: Record<string, boolean>) => {
    const at = new Date().toISOString();
    update((p) => ({ ...p, mastery: { answers, at }, firstMastery: p.firstMastery ?? { answers, at } }));
    // Questions of the final test join the spaced-repetition deck, so misses come back.
    let deck = loadDeck(storage());
    for (const [id, ok] of Object.entries(answers)) {
      const q = questionById.get(id);
      if (q) deck = gradeAnswer(deck, q, ok, new Date(), 'theme');
    }
    saveDeck(storage(), deck);
  };

  const exportResults = () => {
    const lessons = LESSONS.filter((l) => progress.lessons[l.id]).map((l) => ({ course: courseOfLesson(l.id)!.id, lesson: l.id, ...progress.lessons[l.id] }));
    const data = { app: 'open-anesthesie-4d', exportedAt: new Date().toISOString(), track, lessons };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mes-resultats-cours.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const nextLesson = course && lesson ? course.lessons[course.lessons.indexOf(lesson) + 1] : undefined;

  return (
    <main className="flex-1 overflow-y-auto">
      <div ref={topRef} className="max-w-3xl mx-auto p-4 space-y-4">
        {course && (
          <Breadcrumbs
            trail={[
              { label: 'Cours', onClick: () => open({ course: null, lesson: null }) },
              ...(lesson ? [{ label: course.title, onClick: () => open({ course: course.id, lesson: null }) }] : []),
            ]}
            page={lesson ? { module: 'M14', item: lesson.id, label: lesson.title, kind: 'Leçon' } : { module: 'M14', item: course.id, label: course.title, kind: 'Cours' }}
          />
        )}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-lg font-semibold text-white inline-flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-300 shrink-0" /> {lesson ? lesson.title : course ? course.title : 'Cursus d’anesthésie-réanimation'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {lesson && <button type="button" className={`${BTN} ${BTN_OFF} min-h-11`} onClick={() => open({ course: course!.id, lesson: null })}>Toutes les leçons</button>}
            {course && <button type="button" className={`${BTN} ${BTN_OFF} min-h-11`} onClick={() => open({ course: null, lesson: null })}>Tous les cours</button>}
          </div>
        </div>

        {!course && <Catalogue track={track} setTrack={setTrack} progress={progress} onOpen={(id) => open({ course: id, lesson: null })} onExport={exportResults} />}

        {course && !lesson && (
          <>
            <p className="text-sm text-slate-300">{course.summary}</p>
            <p className="text-sm text-white">{masteredCount(course, progress)}/{course.lessons.length} leçons maîtrisées</p>
            <ol className="space-y-2">
              {course.lessons.map((l, i) => {
                const s = lessonState(l, progress.lessons[l.id], isVital);
                return (
                  <li key={l.id}>
                    <button type="button" onClick={() => open({ course: course.id, lesson: l.id })} className={`${PANE} w-full text-left p-4 flex gap-3 hover:bg-oa-hover`}>
                      {s.mastered ? <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" /> : s.started ? <CircleDot className="w-5 h-5 text-amber-300 shrink-0" /> : <Circle className="w-5 h-5 text-slate-500 shrink-0" />}
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-semibold text-white">{i + 1}. {l.title}</span>
                        <span className="block text-xs text-slate-400">{l.objectives.join(' · ')}</span>
                        <span className="block text-[11px] text-slate-500 mt-1">
                          {s.mastered ? 'Maîtrisée' : s.started ? 'En cours' : 'Pas commencée'} · jalons SMAAR {l.jalons.join(', ')} (proposition non officielle)
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="text-[11px] text-slate-500">Cours non encore relu par des anesthésistes : il ne remplace ni votre formation ni les protocoles de votre établissement.</p>
          </>
        )}

        {lesson && (
          <LessonView
            key={lesson.id}
            lesson={lesson}
            progress={progress.lessons[lesson.id] ?? {}}
            update={update}
            onTestDone={finishTest}
            onNextLesson={nextLesson ? () => open({ course: course!.id, lesson: nextLesson.id }) : undefined}
            onNavigate={onNavigate}
            scrollTop={scrollTop}
          />
        )}
      </div>
    </main>
  );
}
