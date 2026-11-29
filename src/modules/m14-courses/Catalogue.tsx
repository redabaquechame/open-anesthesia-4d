/** « Mon cursus » : the courses of a training path, and an honest map of what is not covered yet. */
import { CheckCircle2, Download, GraduationCap } from 'lucide-react';
import { COURSES, coursesForJalon, coursesForModule, coursesForTrack } from '../../courses';
import { ISPITS_MODULES, ISPITS_SOURCE_NOTE, type Semester } from '../../courses/curriculum';
import { lessonState, type CourseProgress } from '../../courses/progress';
import { TRACK_LABEL, type Course, type Track } from '../../courses/types';
import { BTN, BTN_OFF, BTN_ON, JALON_TITLE, PANE } from '../../revision/QuestionCard';
import { isVital } from './LessonView';

export const masteredCount = (c: Course, p: CourseProgress) => c.lessons.filter((l) => lessonState(l, p.lessons[l.id], isVital).mastered).length;

const SEMESTERS: Semester[] = ['S1–S2', 'S3', 'S4', 'S5', 'S6'];

interface Row {
  key: string;
  label: string;
  courses: Course[];
}

function Coverage({ track, onOpen }: { track: Track; onOpen: (courseId: string) => void }) {
  const groups: { title: string; rows: Row[] }[] =
    track === 'IAR'
      ? SEMESTERS.map((s) => ({ title: s, rows: ISPITS_MODULES.filter((m) => m.semester === s).map((m) => ({ key: m.id, label: m.title, courses: coursesForModule(m.id).filter((c) => c.tracks.includes('IAR')) })) }))
      : [{ title: 'Jalons SMAAR / MBACC 2023', rows: [...JALON_TITLE].map(([n, title]) => ({ key: String(n), label: title, courses: coursesForJalon(n).filter((c) => c.tracks.includes('MAR')) })) }];
  const rows = groups.flatMap((g) => g.rows);
  const covered = rows.filter((r) => r.courses.length > 0).length;
  return (
    <details className={`${PANE} p-4`}>
      <summary className="cursor-pointer text-sm text-white min-h-8">
        Couverture du programme : {covered}/{rows.length} {track === 'IAR' ? 'modules abordés' : 'jalons abordés'}
      </summary>
      <p className="text-[11px] text-slate-500 mt-2">
        {track === 'IAR' ? `${ISPITS_SOURCE_NOTE} ` : ''}Rattachement proposé par l’application, non officiel. « Abordé » ne veut pas dire traité en entier.
      </p>
      {groups.map((g) => (
        <div key={g.title} className="mt-3">
          <h4 className="text-xs font-semibold text-slate-300">{g.title}</h4>
          <ul className="mt-1 divide-y divide-oa-hairline">
            {g.rows.map((r) => (
              <li key={r.key} className="py-1.5 text-sm flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="text-slate-200">{r.label}</span>
                {r.courses.length ? (
                  <span className="flex flex-wrap gap-1">
                    {r.courses.map((c) => (
                      <button key={c.id} type="button" onClick={() => onOpen(c.id)} className="text-xs text-cyan-300 underline min-h-8">{c.title}</button>
                    ))}
                  </span>
                ) : (
                  <span className="text-xs text-amber-200">Pas encore de cours</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  );
}

interface Props {
  track: Track;
  setTrack: (t: Track) => void;
  progress: CourseProgress;
  onOpen: (courseId: string) => void;
  onExport: () => void;
}

export function Catalogue({ track, setTrack, progress, onOpen, onExport }: Props) {
  const list = coursesForTrack(track);
  const lessons = list.reduce((n, c) => n + c.lessons.length, 0);
  const mastered = list.reduce((n, c) => n + masteredCount(c, progress), 0);
  return (
    <>
      <p className="text-sm text-slate-300">
        Des cours en français, gratuits et sans compte. Chaque phrase cite sa source ; votre progression reste sur cet appareil.
      </p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Votre parcours">
        {(Object.keys(TRACK_LABEL) as Track[]).map((t) => (
          <button key={t} type="button" aria-pressed={track === t} className={`${BTN} ${track === t ? BTN_ON : BTN_OFF} min-h-11`} onClick={() => setTrack(t)}>{TRACK_LABEL[t]}</button>
        ))}
      </div>
      <p className="text-sm text-white">
        {list.length} cours · {mastered}/{lessons} leçons maîtrisées
      </p>
      <ol className="space-y-2">
        {list.map((c) => {
          const done = masteredCount(c, progress);
          return (
            <li key={c.id}>
              <button type="button" onClick={() => onOpen(c.id)} className={`${PANE} w-full text-left p-4 flex gap-3 hover:bg-oa-hover`}>
                {done === c.lessons.length ? <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" /> : <GraduationCap className="w-5 h-5 text-cyan-300 shrink-0" />}
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold text-white">{c.title}</span>
                  <span className="block text-xs text-slate-400">{c.summary}</span>
                  <span className="block text-[11px] text-slate-500 mt-1">{done}/{c.lessons.length} leçons maîtrisées</span>
                  <span className="block h-1 mt-1 rounded bg-oa-raised overflow-hidden" aria-hidden="true">
                    <span className="block h-full bg-emerald-500" style={{ width: `${(100 * done) / c.lessons.length}%` }} />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <Coverage track={track} onOpen={onOpen} />
      <button type="button" className={`${BTN} ${BTN_OFF} min-h-11 inline-flex items-center gap-1.5`} onClick={onExport} disabled={Object.keys(progress.lessons).length === 0}>
        <Download className="w-4 h-4" /> Exporter mes résultats
      </button>
      <p className="text-[11px] text-slate-500">
        {COURSES.length} cours en ligne, aucun encore relu par des anesthésistes ni évalué auprès d’apprenants : ils ne remplacent ni votre formation ni les protocoles de votre établissement. Le fichier exporté ne contient ni nom ni identifiant ; vous choisissez à qui le donner.
      </p>
    </>
  );
}
