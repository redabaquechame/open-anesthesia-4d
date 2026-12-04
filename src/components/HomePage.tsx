import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, GraduationCap, Presentation, Stethoscope, Syringe, Trophy } from 'lucide-react';
import type { LocaleCode } from '../standards/clinicalStandards';
import type { AppModuleId } from '../standards/programmeTypes';
import { BUILD_ID } from '../config';
import { readPractice, requestCrisis } from '../utils/practiceLog';
import { CLAIMS, statusCounts } from '../standards/claimRegistry';
import { PROGRAMMES } from '../standards/programmes';
import { GROUPS, MODULE_GUIDES, type RoomId } from '../standards/moduleGuides';
// The 3D hero is loaded after the page, so the first paint needs no three.js (phone budget).
import { ErrorBoundary } from './ErrorBoundary';
import { useFavourites, useRecent, type Bookmark } from '../utils/bookmarks';
import { pushRoute } from '../utils/hashRoute';

/** « Mes favoris » / « Consultés récemment »: pages kept on this device (utils/bookmarks.ts). */
function PageList({ id, title, list }: { id: string; title: string; list: Bookmark[] }) {
  if (list.length === 0) return null;
  return (
    <div>
      <h2 id={id} className="text-sm font-semibold text-slate-200">{title}</h2>
      <ul aria-labelledby={id} className="mt-2 flex flex-wrap gap-2">
        {list.map((b) => (
          <li key={`${b.module}:${b.item}`}>
            <button
              type="button"
              onClick={() => pushRoute(b.module, b.item)}
              className="min-h-11 px-3 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong text-start text-sm text-slate-200 cursor-pointer"
            >
              <span className="block text-[11px] text-oa-text-dim">{b.kind}</span>
              {b.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
const HomeHero3D = lazy(() => import('./HomeHero3D').then((m) => ({ default: m.HomeHero3D })));
// Results table of `npm run benchmark`, loaded only when the learner opens it.
// Who wrote it, who reviewed it, where the texts come from: pulls every claim, so loaded on demand.
const TrustPages = lazy(() => import('./TrustPages').then((m) => ({ default: m.TrustPages })));
const TransparencyPanel = lazy(() => import('./TransparencyPanel').then((m) => ({ default: m.TransparencyPanel })));

interface Props {
  locale: LocaleCode;
  onOpen: (id: AppModuleId) => void;
  onOpenCurriculum: () => void;
  onOpenEvidence: () => void;
  /** Teacher entry: opens the workstation in projector mode. */
  onTeacher: () => void;
}

type ProfileTarget = AppModuleId | 'teacher';
interface Profile {
  id: string;
  title: string;
  body: string;
  Icon: typeof Stethoscope;
  actions: { label: string; target: ProfileTarget }[];
  note?: string;
}

/**
 * « Je suis… » entries. The IAR track comes first: nurse anaesthetists are the larger, least-served group
 * (reports/Morocco anaesthesia training programmes.md). « Matériel et appareillage » is the S4 module name
 * in a private licence with the same title (structure indicative until the official ISPITS CNPN is obtained).
 */
const PROFILES: Profile[] = [
  {
    id: 'iar',
    title: 'Étudiant(e) en anesthésie-réanimation',
    body: 'ISPITS, option anesthésie-réanimation. Commencez par vérifier la salle et l’appareil avant l’induction, puis comprenez le circuit et entraînez-vous aux crises du bloc.',
    Icon: Syringe,
    actions: [
      { label: 'Chambre des erreurs : vérifier la salle et la machine', target: 'M13' },
      { label: 'Explorer l’appareil d’anesthésie', target: 'M1_M2' },
      { label: 'Crises du bloc (aides cognitives SFAR, protocoles marocains)', target: 'M9' },
      { label: 'Protocoles : la conduite à tenir, fiche par fiche', target: 'M15' },
      { label: 'Médicaments : fiches et dose maximale d’anesthésiques locaux', target: 'M16' },
      { label: 'Mes cours', target: 'M14' },
      { label: 'Fiches et repères ISPITS', target: 'M11' },
      { label: 'Curares et monitorage', target: 'M5' },
    ],
  },
  {
    id: 'mar',
    title: 'Résident(e) en anesthésie-réanimation',
    body: 'Entraînez-vous aux crises du bloc sur les aides cognitives SFAR et les protocoles marocains, puis à l’AIVOC et au bloc échoguidé. Nous avons relié les 20 jalons SMAAR / MBACC 2023 aux exercices : c’est notre proposition, pas une correspondance officielle. Votre progression reste sur votre appareil.',
    Icon: Stethoscope,
    actions: [
      { label: 'Crises du bloc', target: 'M9' },
      { label: 'Protocoles', target: 'M15' },
      { label: 'Médicaments', target: 'M16' },
      { label: 'AIVOC et EEG', target: 'M4' },
      { label: 'Bloc échoguidé', target: 'M6' },
      { label: 'Jalons et fiches de résidanat', target: 'M11' },
      { label: 'Mes cours', target: 'M14' },
    ],
  },
  {
    id: 'concours',
    title: 'Préparer le concours de résidanat',
    body: 'Le concours de résidanat est un concours de médecine générale, pas d’anesthésie (programme UM6SS 2026). Son épreuve d’admission porte sur les conduites à tenir en urgence : arrêt cardiaque, chocs septique, anaphylactique et hypovolémique, polytraumatisme, brûlures. Ces urgences sont travaillées ici ; l’anatomie, la biologie et la pathologie générale ne le sont qu’en partie.',
    Icon: Trophy,
    actions: [
      { label: 'Urgences en simulation : arrêt cardiaque, anaphylaxie, hémorragie', target: 'M9' },
      { label: 'Cours : réanimation, choc, sepsis, polytraumatisé, brûlé', target: 'M14' },
      { label: 'Concours blanc et révision', target: 'M12' },
    ],
  },
  {
    id: 'teacher',
    title: 'Enseignant(e)',
    body: 'Projetez le simulateur en cours, déclenchez une panne, partagez un scénario par QR code et imprimez une fiche de débriefing.',
    Icon: Presentation,
    actions: [
      { label: 'Ouvrir en mode projecteur', target: 'teacher' },
      { label: 'Crises à animer', target: 'M9' },
    ],
  },
];

/** Real screenshots of each room (captured from the app itself, see handoff/gemini/INBOX). */
const ROOM_IMAGE: Record<RoomId, string> = {
  or: 'home/room-or.webp',
  procedures: 'home/room-procedures.webp',
  crisis: 'home/room-crisis.webp',
  tools: 'home/room-tools.webp',
  learn: 'home/room-learn.webp',
};
/** Which part of the screenshot to keep when a card crops it (the 3D anatomy for procedures). */
const ROOM_FOCUS: Partial<Record<RoomId, string>> = { procedures: 'object-left', crisis: 'object-left', tools: 'object-left' };

interface RoomCardProps {
  room: (typeof GROUPS)[number];
  mods: (typeof MODULE_GUIDES)[number][];
  big?: boolean;
  base: string;
  T: (x: { fr: string; en: string }) => string;
  onOpen: (id: AppModuleId) => void;
}

function RoomCard({ room, mods, big = false, base, T, onOpen }: RoomCardProps) {
  return (
    <article className={`group bg-oa-surface border border-oa-hairline rounded overflow-hidden flex flex-col hover:border-oa-border-strong transition-colors ${big ? 'md:col-span-2' : ''}`}>
      <button onClick={() => onOpen(mods[0].id)} className={`text-start cursor-pointer flex flex-col ${big ? '' : 'flex-1'}`} aria-label={T(room.title)}>
        {/* Small cards let the picture take the spare height, so a card beside the large one has no empty band. */}
        <div className={`relative overflow-hidden bg-black ${big ? 'aspect-[16/9]' : 'flex-1 min-h-[180px]'}`}>
          <img
            src={`${base}${ROOM_IMAGE[room.id]}`}
            alt=""
            loading={big ? 'eager' : 'lazy'}
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover ${ROOM_FOCUS[room.id] ?? 'object-center'} opacity-90 group-hover:opacity-100 group-hover:scale-[1.015] transition duration-500`}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-oa-surface to-transparent" />
        </div>
      </button>
      <div className={`p-4 pt-2 flex flex-col gap-2 ${big ? 'flex-1' : ''}`}>
        <h3 className={`font-semibold text-oa-text ${big ? 'text-xl' : 'text-base'}`}>{T(room.title)}</h3>
        <p className="text-sm text-oa-text-dim">{T(room.tagline)}</p>
        <ul className="mt-auto pt-1 flex flex-wrap gap-1.5">
          {mods.map((m) => (
            <li key={m.id}>
              <button
                onClick={() => onOpen(m.id)}
                className="px-2.5 py-1 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong text-xs text-slate-200 cursor-pointer"
              >
                {T(m.title)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Landing page. Shows the product first (live 3D, real screenshots), then the five rooms,
 * then why it can be trusted. No module codes, no per-module bookkeeping.
 */
export function HomePage({ locale, onOpen, onOpenCurriculum, onOpenEvidence, onTeacher }: Props) {
  const favourites = useFavourites();
  const recent = useRecent();
  const [bench, setBench] = useState(false);
  // Read once: what this device practised before (nothing leaves the device).
  const [practice] = useState(() => readPractice());
  const crisisRows = Object.entries(practice.crises).sort((a, b) => a[1].keyDone / a[1].keyTotal + a[1].order - (b[1].keyDone / b[1].keyTotal + b[1].order));
  const lastGuide = practice.lastModule ? MODULE_GUIDES.find((g) => g.id === practice.lastModule) : undefined;
  const [transparency, setTransparency] = useState(false);
  const fr = locale !== 'en-INT';
  const L = (f: string, e: string) => (fr ? f : e);
  const T = (x: { fr: string; en: string }) => (fr ? x.fr : x.en);
  const base = import.meta.env.BASE_URL;

  // Core claims at once; the curriculum's claims join when their file arrives, outside the first download.
  const [total, setTotal] = useState(() => statusCounts(CLAIMS));
  useEffect(() => {
    let alive = true;
    void import('../standards/allClaims').then((m) => alive && setTotal(statusCounts(m.ALL_CLAIMS)));
    return () => {
      alive = false;
    };
  }, []);
  // Within a room, the most representative screen first (it is the one the card opens).
  const ORDER: AppModuleId[] = ['M14', 'M1_M2', 'M13', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
  const rooms = GROUPS.map((room) => ({
    room,
    mods: MODULE_GUIDES.filter((g) => g.group === room.id).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)),
  })).filter((r) => r.mods.length > 0);
  const [featured, ...others] = rooms;
  const otherProgrammes = PROGRAMMES.filter((p) => p.region !== 'ma');

  return (
    <main className="flex-1 w-full text-slate-200">
      {/* ── Hero: the product itself ───────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-oa-hairline bg-oa-canvas">
        <div className="absolute inset-0 lg:start-[38%]">
          <ErrorBoundary scope="room" silent>
          <Suspense fallback={null}>
            <HomeHero3D label={L('Arbre bronchique humain réel en 3D, en rotation lente', 'Real human bronchial tree in 3D, slowly turning')} />
          </Suspense>
          </ErrorBoundary>
        </div>
        {/* Keeps the text readable over the model on narrow screens. */}
        <div className="absolute inset-0 bg-gradient-to-r from-oa-canvas via-oa-canvas/85 to-transparent lg:via-oa-canvas/40 pointer-events-none" />
        {/* On phones the model sits behind the text: dim it further. */}
        <div className="absolute inset-0 bg-oa-canvas/55 lg:hidden pointer-events-none" />
        <div className="relative max-w-[1200px] mx-auto px-4 py-16 md:py-24 min-h-[460px] md:min-h-[560px] flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.18em] text-oa-text-dim">
            {L('Anesthésie-réanimation · gratuit · sans compte · hors ligne', 'Anaesthesia · free · no account · offline')}
          </p>
          <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05] max-w-[14ch]">
            {L('Voir l’anesthésie de l’intérieur.', 'See anaesthesia from the inside.')}
          </h1>
          <p className="mt-5 text-base md:text-lg text-slate-300 max-w-[52ch]">
            {L(
              'Le gaz dans l’appareil, la concentration des médicaments, les courbes du moniteur : calculés en direct par des modèles physiques comparés à des données publiées, écarts compris. Les voies aériennes et le rachis viennent d’une anatomie humaine numérisée ; d’autres images, comme l’échographie, sont des illustrations signalées. Chaque valeur clinique renvoie à sa source.',
              'Gas inside the machine, drug concentrations, monitor curves: computed live by physical models compared with published data, gaps included. The airway and spine come from digitised human anatomy; other images, such as ultrasound, are labelled illustrations. Every clinical value links to its source.',
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => onOpen('M1_M2')}
              className="h-11 px-5 rounded bg-white hover:bg-slate-100 text-oa-canvas text-sm font-semibold flex items-center gap-2 cursor-pointer"
            >
              {L('Entrer au bloc', 'Enter the OR')} <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpen('M6')}
              className="h-11 px-5 rounded border border-slate-500 hover:border-slate-300 hover:bg-white/5 text-white text-sm font-medium cursor-pointer"
            >
              {L('Bloc échoguidé', 'Ultrasound-guided block')}
            </button>
            <button
              onClick={() => onOpen('M9')}
              className="h-11 px-5 rounded border border-slate-500 hover:border-slate-300 hover:bg-white/5 text-white text-sm font-medium cursor-pointer"
            >
              {L('Urgences du bloc', 'OR emergencies')}
            </button>
          </div>
          <p className="hidden lg:block mt-10 text-[11px] text-oa-text-muted">
            {L('Ci-contre : arbre bronchique humain réel (BodyParts3D), celui du module de fibroscopie.', 'Shown: a real human bronchial tree (BodyParts3D), the one used in the bronchoscopy module.')}
          </p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 py-12 space-y-14">
        {/* ── Votre entraînement: only for a returning learner, from the local practice log ── */}
        {(lastGuide || crisisRows.length > 0) && (
          <section aria-labelledby="entrainement" className="bg-oa-surface border border-oa-hairline rounded p-4">
            <h2 id="entrainement" className="text-lg font-semibold text-white">Votre entraînement</h2>
            <p className="mt-1 text-[12px] text-oa-text-muted">Enregistré sur cet appareil seulement.</p>
            {lastGuide && practice.lastModule && (
              <button
                onClick={() => onOpen(practice.lastModule!)}
                className="mt-3 w-full sm:w-auto min-h-11 px-4 rounded bg-white hover:bg-slate-100 text-oa-canvas text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer"
              >
                Reprendre : {T(lastGuide.title)} <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
            {crisisRows.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-slate-200">Crises du bloc : {crisisRows.length} scénario(s) joué(s) sur 8</h3>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {crisisRows.map(([id, r], i) => (
                    <li key={id}>
                      <button
                        onClick={() => {
                          requestCrisis(id);
                          onOpen('M9');
                        }}
                        className="w-full min-h-11 px-3 py-2 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong text-sm text-slate-100 text-start flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span>
                          {i === 0 && crisisRows.length > 1 && <span className="me-2 text-[11px] uppercase tracking-wide text-amber-300">À refaire</span>}
                          {r.title}
                        </span>
                        <span className="oa-num text-[12px] text-oa-text-dim shrink-0">
                          {r.keyDone}/{r.keyTotal} gestes{r.keyDone >= 2 ? ` · ordre ${Math.round(r.order * 100)} %` : ''}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {(favourites.length > 0 || recent.length > 0) && (
          <section aria-label="Mes pages" className="bg-oa-surface border border-oa-hairline rounded p-4 space-y-4">
            <PageList id="favoris" title="Mes favoris" list={favourites} />
            <PageList id="recents" title="Consultés récemment" list={recent} />
          </section>
        )}

        {/* ── Je suis… : one entry per learner (Moroccan programmes first, owner's decision 28 Nov 2026) ── */}
        <section aria-labelledby="je-suis">
          <h2 id="je-suis" className="text-2xl font-semibold text-white">Je suis…</h2>
          <p className="mt-1 text-sm text-oa-text-dim">Choisissez votre parcours : chaque entrée ouvre d’abord ce qui vous sert le plus.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILES.map((p) => (
              <article key={p.id} className="bg-oa-surface border border-oa-hairline rounded p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <p.Icon className="w-5 h-5 text-slate-300 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-white">{p.title}</h3>
                </div>
                <p className="text-sm text-oa-text-dim">{p.body}</p>
                <ul className="mt-auto flex flex-col gap-1.5">
                  {p.actions.map((a, i) => (
                    <li key={a.label}>
                      {i === 0 && <p className="text-[11px] uppercase tracking-wide text-oa-text-muted mb-1">Commencer ici</p>}
                      <button
                        onClick={() => (a.target === 'teacher' ? onTeacher() : onOpen(a.target))}
                        className={`w-full min-h-11 px-3 py-2 rounded border text-sm text-start flex items-center justify-between gap-2 cursor-pointer ${i === 0 ? 'border-white bg-white text-oa-canvas font-semibold hover:bg-slate-100' : 'border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong text-slate-100'}`}
                      >
                        {a.label} <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
                {p.note && <p className="text-[12px] text-oa-text-muted">{p.note}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* ── The five rooms ─────────────────────────────────────────── */}
        <section>
          <h2 className="text-2xl font-semibold text-white">{L('Cinq salles', 'Five rooms')}</h2>
          <p className="mt-1 text-sm text-oa-text-dim">{L('Choisissez où commencer. Chaque écran s’ouvre sur son mode d’emploi.', 'Pick where to start. Every screen opens with a short guide.')}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featured && <RoomCard {...featured} big base={base} T={T} onOpen={onOpen} />}
            {others.map((r) => (
              <RoomCard key={r.room.id} {...r} base={base} T={T} onOpen={onOpen} />
            ))}
          </div>
        </section>

        {/* ── Why trust it ───────────────────────────────────────────── */}
        <section className="grid md:grid-cols-3 gap-px bg-oa-hairline border border-oa-hairline rounded overflow-hidden">
          <div className="bg-oa-surface p-5">
            <h3 className="text-sm font-semibold text-white">{L('Calculé, pas filmé', 'Computed, not filmed')}</h3>
            <p className="mt-2 text-sm text-oa-text-dim">
              {L(
                'Les courbes, l’image échographique et les concentrations sortent de modèles physiques et pharmacologiques qui réagissent à vos réglages, pas d’animations préenregistrées.',
                'The waveforms, the ultrasound image and the concentrations come from physical and pharmacological models that respond to your settings, not from pre-recorded animations.',
              )}
            </p>
          </div>
          <div className="bg-oa-surface p-5">
            <h3 className="text-sm font-semibold text-white">{L('Chaque valeur a sa fiche', 'Every value has a record')}</h3>
            <p className="mt-2 text-sm text-oa-text-dim">
              <span className="oa-num text-slate-100">{total.sourced}</span> {L('valeurs comparées par l’IA au texte source ouvert (0 relue par un clinicien à ce jour),', 'values compared by the AI with the opened source text (0 reviewed by a clinician so far),')}{' '}
              <span className="oa-num text-slate-100">{total['from-memory']}</span> {L('encore à vérifier et', 'still to verify and')}{' '}
              <span className="oa-num text-slate-100">{total.illustrative}</span> {L('choix pédagogiques signalés comme tels.', 'teaching choices labelled as such.')}
            </p>
            <button onClick={onOpenEvidence} className="mt-3 text-sm text-slate-100 hover:text-white underline underline-offset-4 decoration-slate-600 hover:decoration-slate-300 flex items-center gap-1.5 cursor-pointer">
              <BookOpen className="w-4 h-4" /> {L('Voir toutes les sources', 'See all sources')}
            </button>
          </div>
          <div className="bg-oa-surface p-5">
            <h3 className="text-sm font-semibold text-white">{L('Libre, et à vous', 'Free, and yours')}</h3>
            <p className="mt-2 text-sm text-oa-text-dim">
              {L(
                'Aucun compte, rien n’est envoyé : votre progression reste sur votre appareil. Après une première visite, l’application fonctionne sans réseau et s’installe sur téléphone.',
                'No account, nothing is sent: your progress stays on your device. After a first visit the app works without a network and installs on a phone.',
              )}
            </p>
          </div>
        </section>

        {/* ── Official programmes ────────────────────────────────────── */}
        <section className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">{L('Référence Maroc', 'Morocco reference')}</h2>
            <p className="mt-1 text-sm text-oa-text-dim">{L('Repères ISPITS, jalons SMAAR / MBACC et fiches pédagogiques à télécharger.', 'ISPITS references, SMAAR / MBACC milestones and downloadable worksheets.')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onOpen('M11')}
              className="px-3 min-h-11 rounded border border-oa-hairline bg-oa-surface hover:bg-oa-hover hover:border-oa-border-strong text-sm text-slate-200 cursor-pointer"
            >
              {L('Ouvrir Référence Maroc', 'Open Morocco reference')}
            </button>
            <button onClick={onOpenCurriculum} className="px-3 py-1.5 rounded text-sm text-oa-text-dim hover:text-white flex items-center gap-1.5 cursor-pointer">
              <GraduationCap className="w-4 h-4" /> {L('Ce qui est couvert', 'What is covered')}
            </button>
          </div>
        </section>
        <details className="border border-oa-hairline rounded bg-oa-surface">
          <summary className="min-h-11 px-4 py-2 flex items-center text-sm text-oa-text-dim hover:text-white cursor-pointer">Autres référentiels (France, Canada, Europe)</summary>
          <div className="px-4 pb-4 flex flex-wrap gap-2">
            {otherProgrammes.map((p) => (
              <button
                key={p.id}
                onClick={() => onOpen('M11')}
                className="px-3 py-1.5 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover hover:border-oa-border-strong text-sm text-slate-200 cursor-pointer"
              >
                {p.flag} {p.label}
              </button>
            ))}
          </div>
        </details>

        <details className="border border-oa-hairline rounded bg-oa-surface" onToggle={(e) => (e.currentTarget.open ? setTransparency(true) : undefined)}>
          <summary className="min-h-11 px-4 py-2 flex items-center text-sm text-oa-text-dim hover:text-white cursor-pointer">
            Qui a écrit, qui a relu, d’où viennent les textes
          </summary>
          <div className="px-4 pb-4">
            {transparency && (
              <Suspense fallback={<p className="text-xs text-slate-500">Chargement…</p>}>
                <TransparencyPanel />
              </Suspense>
            )}
          </div>
        </details>

        <details className="border border-oa-hairline rounded bg-oa-surface" onToggle={(e) => (e.currentTarget.open ? setBench(true) : undefined)}>
          <summary className="min-h-11 px-4 py-2 flex items-center text-sm text-oa-text-dim hover:text-white cursor-pointer">
            Méthode, validation, corrections, confidentialité, conditions, IA
          </summary>
          <div className="px-4 pb-4">
            {bench && (
              <Suspense fallback={<p className="text-xs text-slate-500">Chargement…</p>}>
                <TrustPages />
              </Suspense>
            )}
          </div>
        </details>

        <footer className="pt-6 border-t border-oa-hairline space-y-1 text-[11px] text-oa-text-muted">
          <p>
            {L(
              'Outil pédagogique, pas un dispositif médical. Il ne sert pas à décider d’un traitement : suivez les protocoles de votre établissement et les recommandations en vigueur. Une valeur vous semble fausse ? Le bouton de fiabilité de chaque module ouvre « Signaler une erreur ».',
              'A teaching tool, not a medical device. Do not use it to make treatment decisions: follow your institution’s protocols and current guidelines. A value looks wrong? Each module’s reliability button opens “Report a mistake”.',
            )}
          </p>
          <p>
            {L(
              'Anatomie 3D : BodyParts3D (DBCLS, CC BY-SA 2.1 JP / CC BY 4.0). Code : Apache-2.0. Les textes officiels restent la propriété de leurs auteurs : ils sont résumés et liés, jamais reproduits.',
              '3D anatomy: BodyParts3D (DBCLS, CC BY-SA 2.1 JP / CC BY 4.0). Code: Apache-2.0. Official texts remain their authors’ property: they are summarised and linked, never reproduced.',
            )}
          </p>
          <p className="font-mono">{L('Version', 'Version')} {BUILD_ID}</p>
        </footer>
      </div>
    </main>
  );
}
