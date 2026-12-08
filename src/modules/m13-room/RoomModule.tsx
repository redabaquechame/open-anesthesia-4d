import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Copy, Printer, RotateCcw, SearchCheck, XCircle } from 'lucide-react';
import type { LocaleCode } from '../../standards/clinicalStandards';
import { CLAIM_BY_ID } from '../../standards/allClaims';
import { SourceList } from '../../components/SourceList';
import { buildScenario, CHECKS, grade, PASS_SHARE, STATIONS, type Check, type Decisions } from '../../lesson/roomOfErrors';
import { BOX_CHECKS, BOX_STATIONS } from '../../lesson/boxRea';
import { parseHash, routeHash } from '../../utils/hashRoute';
import { StudyBox } from '../../components/StudyBox';
import { STUDY_BOXES } from '../../standards/courseClaims/maStudies';

/**
 * The 12 errors of the Laâyoune study (claim ma-amechghal-errors, translated) and the check of this room
 * that trains each one. The correspondence is the application's reading, shown as such.
 */
const STUDY_MAP: { error: string; here: string; fit: 'oui' | 'en partie' | 'non' }[] = [
  { error: 'Respirateur non branché au secteur', here: 'Secteur et batterie', fit: 'oui' },
  { error: 'Tuyaux de gaz mal branchés aux prises murales', here: 'Pression du réseau d’O₂ (le branchement lui-même n’est pas testé)', fit: 'en partie' },
  { error: 'Chute de pression d’air, perte totale de protoxyde', here: 'Pression du réseau d’O₂ (l’air et le protoxyde pas encore)', fit: 'en partie' },
  { error: 'Bouteille d’O₂ de réserve vide', here: 'Bouteille d’O₂ de secours', fit: 'oui' },
  { error: 'Fuite sur le circuit principal', here: 'Fuite du gaz frais', fit: 'oui' },
  { error: 'Ligne de prélèvement des gaz expirés non branchée', here: 'pas encore dans cette salle', fit: 'non' },
  { error: 'Chaux sodée épuisée', here: 'Absorbeur de CO₂', fit: 'oui' },
  { error: 'Circuit manuel inadapté (pédiatrique chez l’adulte)', here: 'Insufflateur manuel de secours (la taille n’est pas testée)', fit: 'en partie' },
  { error: 'Pas d’évacuation des gaz', here: 'Évacuation des gaz (SEGA)', fit: 'oui' },
  { error: 'Évaporateur d’halogéné vide', here: 'Remplissage et fermeture', fit: 'oui' },
  { error: 'Pression d’aspiration insuffisante', here: 'Aspiration', fit: 'oui' },
  { error: 'Aspiration électrique non branchée', here: 'Aspiration', fit: 'oui' },
];
const FIT_STYLE = { oui: 'text-emerald-200', 'en partie': 'text-amber-200', non: 'text-rose-200' } as const;

const PANE = 'bg-oa-surface border border-oa-hairline rounded';
const BTN = 'px-3 py-2 rounded border text-sm transition-colors min-h-11 disabled:opacity-40';
const BTN_ON = 'bg-oa-hover border-slate-400 text-white';
const BTN_OFF = 'bg-oa-raised border-oa-hairline text-slate-300 hover:border-oa-border-strong';

type Mode = 'guided' | 'solo' | 'exam';
const MODES: { id: Mode; title: string; text: string }[] = [
  { id: 'guided', title: 'Guidé', text: 'Le critère est affiché avant votre décision ; correction immédiate. Pour apprendre.' },
  { id: 'solo', title: 'Autonome', text: 'Le critère n’apparaît qu’après votre décision. Pour vous entraîner.' },
  { id: 'exam', title: 'Examen', text: 'Aucun critère ni correction avant la fin, chronomètre affiché. Pour vous tester.' },
];

type RoomId = 'machine' | 'box';
interface RoomDef {
  id: RoomId;
  title: string;
  stations: { id: string; title: string }[];
  checks: Check[];
  enter: string;
  ok: string;
  notOk: string;
}
const ROOMS: Record<RoomId, RoomDef> = {
  machine: {
    id: 'machine', title: 'Machine d’anesthésie', stations: STATIONS, checks: CHECKS, enter: 'Entrer dans la salle',
    ok: 'Machine vérifiée : vous pouvez induire.', notOk: 'N’induisez pas encore.',
  },
  box: {
    id: 'box', title: 'Box de réanimation', stations: BOX_STATIONS, checks: BOX_CHECKS, enter: 'Entrer dans le box',
    ok: 'Box vérifié : l’équipe de transfert peut repartir.', notOk: 'Box pas encore sûr : corrigez avant de laisser repartir l’équipe.',
  },
};

/**
 * Shared rooms: « …#/chambre-des-erreurs/1234 » (or the old « #M13:1234 ») opens machine room 1234,
 * « …/box-1234 » box 1234 and « …/box » a random box.
 */
function fromHash(): { room: RoomId; seed: number | null } {
  const r = typeof window === 'undefined' ? null : parseHash();
  const m = r?.module === 'M13' ? (r.item ?? '').match(/^(box)?-?(\d{1,6})?$/) : null;
  return { room: m?.[1] ? 'box' : 'machine', seed: m?.[2] ? Number(m[2]) : null };
}
const randomSeed = () => 1 + Math.floor(Math.random() * 9999);

export function RoomModule({ locale: _locale }: { locale: LocaleCode }) {
  const [roomId, setRoomId] = useState<RoomId>(() => fromHash().room);
  const room = ROOMS[roomId];
  const [seed, setSeed] = useState<number>(() => fromHash().seed ?? randomSeed());
  const [seedText, setSeedText] = useState('');
  const [mode, setMode] = useState<Mode>('guided');
  const [phase, setPhase] = useState<'brief' | 'check' | 'debrief'>('brief');
  const [station, setStation] = useState<string>(room.stations[0].id);
  const [decisions, setDecisions] = useState<Decisions>({});
  const [elapsed, setElapsed] = useState(0);
  const [copied, setCopied] = useState(false);
  const startRef = useRef(0);
  const topRef = useRef<HTMLDivElement | null>(null);

  const scenario = useMemo(() => buildScenario(seed, room.checks), [seed, room]);
  const result = useMemo(() => grade(scenario, decisions, room.checks), [scenario, decisions, room]);
  const CHECKS_ = room.checks;
  const STATIONS_ = room.stations;
  const answered = Object.keys(decisions).length;

  useEffect(() => {
    if (phase !== 'check') return;
    const t = window.setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 500);
    return () => window.clearInterval(t);
  }, [phase]);

  const start = () => {
    setDecisions({});
    setStation(room.stations[0].id);
    setElapsed(0);
    startRef.current = Date.now();
    setPhase('check');
  };
  const goStation = (s: string) => {
    setStation(s);
    topRef.current?.scrollIntoView({ block: 'start' });
  };
  const decide = (id: string, ok: boolean) => {
    // Once a correction has been shown the decision is locked; in exam mode it can be changed until the end.
    setDecisions((d) => (mode !== 'exam' && d[id] !== undefined ? d : { ...d, [id]: ok }));
  };
  const share = async () => {
    const url = `${window.location.href.split('#')[0]}${routeHash('M13', roomId === 'box' ? `box-${seed}` : String(seed))}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copiez ce lien :', url);
    }
  };
  const time = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`;
  const stationIndex = STATIONS_.findIndex((s) => s.id === station);
  const title = (id: string) => CHECKS_.find((c) => c.id === id)!.title;

  return (
    <main className="flex-1 overflow-y-auto">
      <div ref={topRef} className="max-w-3xl mx-auto p-4 space-y-4">
        <h2 className="text-lg font-semibold text-white inline-flex items-center gap-2">
          <SearchCheck className="w-5 h-5 text-cyan-300" /> Chambre des erreurs
        </h2>

        {phase === 'brief' && (
          <>
            <div className="grid sm:grid-cols-2 gap-2" role="radiogroup" aria-label="Salle">
              {(Object.values(ROOMS) as RoomDef[]).map((x) => (
                <button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={roomId === x.id}
                  onClick={() => {
                    setRoomId(x.id);
                    setStation(x.stations[0].id);
                    setDecisions({});
                  }}
                  className={`${BTN} ${roomId === x.id ? BTN_ON : BTN_OFF} text-left`}
                >
                  <span className="block font-semibold">{x.title}</span>
                  <span className="block text-xs text-slate-400">{x.id === 'machine' ? 'Bloc opératoire, avant la première induction.' : 'Réanimation, à l’installation d’un patient ventilé.'}</span>
                </button>
              ))}
            </div>
            {roomId === 'machine' ? (
              <p className="text-sm text-slate-300 leading-relaxed">
                Avant la première induction, vous vérifiez la machine d’anesthésie. La salle cache entre 3 et 5 anomalies,
                dont au moins deux qui peuvent tuer. Pour chacun des {CHECKS_.length} contrôles, décidez : <strong>conforme</strong> ou{' '}
                <strong>non conforme</strong>.
              </p>
            ) : (
              <p className="text-sm text-slate-300 leading-relaxed">
                Box 4 : l’équipe de transfert vient d’installer un homme de 60 ans, trachéotomisé et ventilé, avec un drain
                thoracique et de la noradrénaline au pousse-seringue. Avant qu’elle reparte, vous vérifiez le box. Il cache
                entre 3 et 5 anomalies, dont au moins deux qui peuvent tuer. Pour chacun des {CHECKS_.length} contrôles,
                décidez : <strong>conforme</strong> ou <strong>non conforme</strong>.
              </p>
            )}
            {roomId === 'machine' && <StudyBox title="Une étude marocaine sur la chambre des erreurs (Laâyoune, 2024)" ids={STUDY_BOXES.room}>
              <details className="mt-2">
                <summary className="min-h-11 flex items-center cursor-pointer text-slate-200">Les 12 erreurs de l’étude et le contrôle de cette salle qui les entraîne</summary>
                <table className="mt-1 w-full text-[12px]">
                  <thead>
                    <tr className="text-left text-oa-text-dim">
                      <th className="font-normal py-1 pe-2">Erreur de l’étude</th>
                      <th className="font-normal py-1">Dans cette salle</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STUDY_MAP.map((r) => (
                      <tr key={r.error} className="border-t border-oa-hairline align-top">
                        <td className="py-1 pe-2">{r.error}</td>
                        <td className={`py-1 ${FIT_STYLE[r.fit]}`}>{r.fit === 'oui' ? '' : `${r.fit === 'non' ? 'Non' : 'En partie'} : `}{r.here}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-1 text-[12px] text-oa-text-muted">Liste traduite de l’article ; la correspondance avec les contrôles de cette salle est la lecture de l’application.</p>
              </details>
            </StudyBox>}
            <div className="grid sm:grid-cols-3 gap-2" role="radiogroup" aria-label="Mode">
              {MODES.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} onClick={() => setMode(m.id)} className={`${BTN} ${mode === m.id ? BTN_ON : BTN_OFF} text-left`}>
                  <span className="block font-semibold">{m.title}</span>
                  <span className="block text-xs text-slate-400">{m.text}</span>
                </button>
              ))}
            </div>
            <div className={`${PANE} p-3 flex flex-wrap items-center gap-2 text-sm text-slate-300`}>
              <span>
                Salle n° <span className="font-mono text-white">{seed}</span>
              </span>
              <button type="button" onClick={() => setSeed(randomSeed())} className={`${BTN} ${BTN_OFF}`}>Autre salle</button>
              <button type="button" onClick={share} className={`${BTN} ${BTN_OFF} inline-flex items-center gap-1.5`}>
                <Copy className="w-4 h-4" /> {copied ? 'Lien copié' : 'Partager cette salle'}
              </button>
              <label className="inline-flex items-center gap-1.5 ms-auto">
                <span className="text-xs text-slate-400">Numéro reçu</span>
                <input
                  inputMode="numeric"
                  value={seedText}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setSeedText(v);
                    if (v && Number(v) > 0) setSeed(Number(v));
                  }}
                  className="w-24 bg-oa-raised border border-oa-hairline rounded px-2 py-2 font-mono text-white"
                />
              </label>
            </div>
            <button type="button" onClick={start} className={`${BTN} ${BTN_ON} w-full sm:w-auto`}>{room.enter}</button>
            {roomId === 'machine' ? (
              <p className="text-[11px] text-slate-500">
                Exercice sur une salle simulée. Les critères chiffrés viennent des vérifications SFAR et ASA 2008 citées ; la
                formulation n’a pas encore été relue par des anesthésistes et ne remplace pas la fiche de votre établissement.
              </p>
            ) : (
              <p className="text-[11px] text-slate-500">
                Exercice sur un box simulé. Les critères viennent des textes du cours « Soins infirmiers en réanimation »
                (livret de Marrakech, SRLF, SFAR, HAS, SKR, BTS, ICS) ; aucune limite d’alarme chiffrée n’est donnée. La
                formulation n’a pas encore été relue par des cliniciens et ne remplace pas la check-list de votre service.
              </p>
            )}
          </>
        )}

        {phase === 'check' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
              <span>Salle n° {seed} · {MODES.find((m) => m.id === mode)!.title} · {answered}/{CHECKS_.length} contrôles</span>
              <span>{time}</span>
            </div>
            <nav className="flex flex-wrap gap-1.5 pb-1" aria-label="Postes de contrôle">
              {STATIONS_.map((s, i) => {
                const list = CHECKS_.filter((c) => c.station === s.id);
                const done = list.filter((c) => decisions[c.id] !== undefined).length;
                return (
                  <button key={s.id} type="button" onClick={() => goStation(s.id)} aria-current={station === s.id} className={`${BTN} ${station === s.id ? BTN_ON : BTN_OFF} shrink-0 text-xs`}>
                    {i + 1}. {s.title} <span className="font-mono text-slate-500">{done}/{list.length}</span>
                  </button>
                );
              })}
            </nav>
            <ol className="space-y-3">
              {CHECKS_.filter((c) => c.station === station).map((c) => {
                const said = decisions[c.id];
                const faulty = scenario.faults.includes(c.id);
                const showFeedback = mode !== 'exam' && said !== undefined;
                const right = said === !faulty;
                return (
                  <li key={c.id} className={`${PANE} p-4 space-y-2`}>
                    <h3 className="text-sm font-semibold text-white">{c.title}</h3>
                    <p className="text-xs text-slate-400">{c.action}</p>
                    {mode === 'guided' && <p className="text-xs text-cyan-200">Attendu : {c.criterion}</p>}
                    <p className="text-sm text-slate-100 border-s-2 border-slate-500 ps-3">{scenario.observations[c.id].text}</p>
                    <div className="flex gap-2">
                      {([true, false] as const).map((ok) => (
                        <button
                          key={String(ok)}
                          type="button"
                          aria-pressed={said === ok}
                          disabled={mode !== 'exam' && said !== undefined}
                          onClick={() => decide(c.id, ok)}
                          className={`${BTN} flex-1 ${said === ok ? (ok ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100' : 'bg-rose-950/60 border-rose-500 text-rose-100') : BTN_OFF}`}
                          style={said === ok ? { opacity: 1 } : undefined}
                        >
                          {ok ? 'Conforme' : 'Non conforme'}
                        </button>
                      ))}
                    </div>
                    {showFeedback && (
                      <div className="text-xs space-y-1 border-t border-oa-hairline pt-2" aria-live="polite">
                        <p className={`font-semibold inline-flex items-center gap-1 ${right ? 'text-emerald-300' : 'text-rose-300'}`}>
                          {right ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                          {right ? 'Juste' : faulty ? 'Anomalie manquée' : 'Fausse alerte : ce contrôle était conforme'}
                        </p>
                        {mode === 'solo' && <p className="text-slate-300">Attendu : {c.criterion}</p>}
                        {faulty && <p className="text-amber-200">Pourquoi c’est grave : {c.consequence}</p>}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            <div className="flex flex-wrap gap-2">
              {stationIndex > 0 && (
                <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => goStation(STATIONS_[stationIndex - 1].id)}>Poste précédent</button>
              )}
              {stationIndex < STATIONS_.length - 1 && (
                <button type="button" className={`${BTN} ${BTN_ON}`} onClick={() => goStation(STATIONS_[stationIndex + 1].id)}>Poste suivant</button>
              )}
              <button type="button" className={`${BTN} ${BTN_OFF} ms-auto`} disabled={answered < CHECKS_.length} onClick={() => setPhase('debrief')}>
                {answered < CHECKS_.length ? `Il reste ${CHECKS_.length - answered} contrôle(s)` : 'Terminer la vérification'}
              </button>
            </div>
          </>
        )}

        {phase === 'debrief' && (
          <>
            <div className={`${PANE} p-4 space-y-1 ${result.passed ? 'border-emerald-500' : 'border-rose-500'}`}>
              <p className={`text-xl font-semibold ${result.passed ? 'text-emerald-300' : 'text-rose-300'}`}>
                {result.passed ? room.ok : room.notOk}
              </p>
              <p className="text-sm text-slate-300">
                {result.correct}/{result.total} décisions justes · {result.found.length}/{scenario.faults.length} anomalies trouvées ·{' '}
                {result.falseAlarms.length} fausse(s) alerte(s) · {time} · salle n° {seed}
              </p>
              {result.missedVital.length > 0 && (
                <p className="text-sm text-rose-200 inline-flex gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> Piège vital manqué : {result.missedVital.map(title).join(', ')}.
                </p>
              )}
              <p className="text-[11px] text-slate-500">
                Règle du simulateur, non validée : aucune anomalie vitale manquée et au moins {Math.round(PASS_SHARE * 100)} % de décisions justes.
              </p>
            </div>
            <h3 className="text-sm font-semibold text-white">Les anomalies de cette salle</h3>
            <ol className="space-y-2">
              {scenario.faults.map((id) => {
                const c = CHECKS_.find((x) => x.id === id)!;
                const hit = result.found.includes(id);
                return (
                  <li key={id} className={`${PANE} p-3 space-y-1 text-xs`}>
                    <p className={`font-semibold inline-flex items-center gap-1 ${hit ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {hit ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />} {c.title}
                      {c.vital ? ' · vital' : ''} — {hit ? 'trouvée' : 'manquée'}
                    </p>
                    <p className="text-slate-100">{scenario.observations[id].text}</p>
                    <p className="text-slate-300">Attendu : {c.criterion}</p>
                    <p className="text-amber-200">{c.consequence}</p>
                    <SourceList claims={c.claimIds.map((cid) => CLAIM_BY_ID.get(cid))} />
                  </li>
                );
              })}
            </ol>
            {result.falseAlarms.length > 0 && (
              <p className="text-xs text-slate-300">Contrôles conformes signalés à tort : {result.falseAlarms.map(title).join(', ')}.</p>
            )}
            <p className="text-sm text-slate-300">
              Débriefing : qu’avez-vous regardé en premier ? Quelle anomalie auriez-vous découverte trop tard, et à quel moment ?
              Quelle étape ajouterez-vous à votre routine demain ?
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={`${BTN} ${BTN_ON} inline-flex items-center gap-1.5`} onClick={start}>
                <RotateCcw className="w-4 h-4" /> Refaire cette salle
              </button>
              <button type="button" className={`${BTN} ${BTN_OFF}`} onClick={() => { setSeed(randomSeed()); setPhase('brief'); }}>Nouvelle salle</button>
              <button type="button" className={`${BTN} ${BTN_OFF} inline-flex items-center gap-1.5`} onClick={() => window.print()}>
                <Printer className="w-4 h-4" /> Imprimer le débriefing
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
