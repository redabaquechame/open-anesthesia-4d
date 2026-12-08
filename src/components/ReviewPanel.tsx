import { useEffect, useId, useMemo, useState } from 'react';
import { BadgeCheck, BookMarked, Flag, Shapes, X } from 'lucide-react';
import { CLAIM_FR } from '../standards/claimFr';
import { claimsForModule, statusCounts, type ClaimStatus, type ClinicalClaim } from '../standards/claimRegistry';
import type { LocaleCode } from '../standards/clinicalStandards';
import { reportMistake } from '../utils/reportIssue';
import { guideFor } from '../standards/moduleGuides';

const STATUS_META: Record<ClaimStatus, { label: Record<'fr' | 'en', string>; cls: string; Icon: typeof BadgeCheck }> = {
  sourced: {
    label: { fr: 'Sourcé', en: 'Sourced' },
    cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    Icon: BadgeCheck,
  },
  'from-memory': {
    label: { fr: 'À vérifier', en: 'To verify' },
    cls: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    Icon: BookMarked,
  },
  illustrative: {
    label: { fr: 'Illustratif', en: 'Illustrative' },
    cls: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
    Icon: Shapes,
  },
};

const lang = (l: LocaleCode): 'fr' | 'en' => (l.startsWith('fr') ? 'fr' : 'en');

/** The curriculum's claims are loaded only when its screen is open: they stay out of the first download. */
// Rooms whose claims live outside the core registry (see roomClaims.ts).
const LAZY_ROOMS = new Set(['M12', 'M13', 'M14', 'M15', 'M16']);

function useModuleClaims(tab: string) {
  const [curriculum, setCurriculum] = useState<{ tab: string; claims: ClinicalClaim[]; fr: typeof CLAIM_FR } | null>(null);
  const wanted = LAZY_ROOMS.has(tab);
  useEffect(() => {
    if (!wanted) return;
    let alive = true;
    void import('../standards/roomClaims').then((m) => m.roomClaims(tab)).then((r) => alive && setCurriculum({ tab, ...r }));
    return () => {
      alive = false;
    };
  }, [wanted, tab]);
  const own = useMemo(() => claimsForModule(tab), [tab]);
  return wanted ? (curriculum?.tab === tab ? curriculum : { claims: [], fr: CLAIM_FR }) : { claims: own, fr: CLAIM_FR };
}

export const BETA_NOTICE: Record<LocaleCode, string> = {
  'fr-FR': 'Bêta — aucune donnée relue par un clinicien à ce jour. Chaque donnée indique son niveau de preuve.',
  'fr-CA': 'Bêta — aucune donnée révisée par un clinicien à ce jour. Chaque donnée indique son niveau de preuve.',
  'en-INT': 'Beta — no data reviewed by a clinician yet. Every number shows its source status.',
};

/** Compact chip: "12 sourced · 20 to verify · 9 illustrative" for the active module. */
export function ReviewStatusChip({ moduleTab, locale, onOpen }: { moduleTab: string; locale: LocaleCode; onOpen: () => void }) {
  const { claims } = useModuleClaims(moduleTab);
  const counts = statusCounts(claims);
  const L = lang(locale);
  const DOT: Record<ClaimStatus, string> = { sourced: 'bg-emerald-500', 'from-memory': 'bg-amber-500', illustrative: 'bg-slate-500' };
  const title = (Object.keys(STATUS_META) as ClaimStatus[]).map((s) => `${counts[s]} ${STATUS_META[s].label[L]}`).join(' · ');
  // WCAG 2.5.3: the spoken name is the visible numbers; what they count is the description.
  const descId = useId();
  return (
    <>
    <span id={descId} className="sr-only">{`${title}. Ouvre la fiabilité de la salle.`}</span>
    <button
      onClick={onOpen}
      className="shrink-0 flex items-center gap-2 px-2 h-6 rounded border border-oa-hairline hover:border-slate-500 text-[10px] font-mono text-slate-300 cursor-pointer"
      title={title}
      aria-describedby={descId}
    >
      {(Object.keys(STATUS_META) as ClaimStatus[]).map((s) => (
        <span key={s} className="flex items-center gap-1">
          <span className={`w-1.5 h-1.5 rounded-full ${DOT[s]}`} />
          {counts[s]}
        </span>
      ))}
    </button>
    </>
  );
}

/** Slide-over listing every claim of the active module with its status and a report button. */
export function ReviewDrawer({ moduleTab, locale, onClose }: { moduleTab: string; locale: LocaleCode; onClose: () => void }) {
  const { claims, fr: frText } = useModuleClaims(moduleTab);
  const [toast, setToast] = useState<string | null>(null);
  const L = lang(locale);

  const report = async (claim?: ClinicalClaim) => {
    const r = await reportMistake({ moduleTab, locale, claim });
    setToast(
      r === 'opened'
        ? L === 'fr' ? 'Formulaire GitHub ouvert.' : 'GitHub report form opened.'
        : r === 'copied'
          ? L === 'fr'
            ? 'Rapport copié : collez-le dans un message aux mainteneurs du projet.'
            : 'Report copied — paste it into a message to the project maintainers.'
          : L === 'fr' ? 'Copie impossible : sélectionnez le texte manuellement.' : 'Could not copy — please select the text manually.'
    );
    setTimeout(() => setToast(null), 5000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex justify-end" onClick={onClose}>
      <div className="w-full max-w-xl bg-oa-surface border-l border-slate-800 h-full flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 border-b border-slate-800 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold text-white text-sm">
              {L === 'fr' ? 'Statut de relecture clinique' : 'Clinical review status'} — {(L === 'fr' ? guideFor(moduleTab)?.title.fr : guideFor(moduleTab)?.title.en) ?? moduleTab}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
              {L === 'fr'
                ? 'Sourcé = vérifié dans une source primaire ouverte. À vérifier = connaissance de manuel saisie sans ouvrir la source. Illustratif = forme pédagogique du simulateur, pas une mesure.'
                : 'Sourced = checked in a primary source that was opened. To verify = textbook knowledge entered without opening the source. Illustrative = a teaching shape chosen by the simulator, not a measurement.'}
            </p>
          </div>
          <button onClick={onClose} aria-label={L === 'fr' ? 'Fermer' : 'Close'} className="text-slate-400 hover:text-white cursor-pointer shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2 text-xs">
          {claims.map((c) => {
            const meta = STATUS_META[c.status];
            return (
              <div key={c.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-slate-100 leading-relaxed">{(locale !== 'en-INT' && frText[c.id]?.claim) || c.claim}</span>
                  <span className={`shrink-0 flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] ${meta.cls}`}>
                    <meta.Icon className="w-3 h-3" />
                    {meta.label[L]}
                  </span>
                </div>
                {c.value && <div className="font-mono text-[11px] text-cyan-300">{c.value}</div>}
                {c.source && <div className="text-[10px] text-emerald-300/90">{c.source}</div>}
                {c.note && <div className="text-[10px] text-amber-200/80">{(locale !== 'en-INT' && frText[c.id]?.note) || c.note}</div>}
                <div className="flex justify-between items-center pt-0.5">
                  <span className="font-mono text-[9px] text-slate-500">{c.id}</span>
                  <button onClick={() => report(c)} className="flex items-center gap-1 text-[10px] text-rose-300 hover:text-rose-200 cursor-pointer">
                    <Flag className="w-3 h-3" /> {L === 'fr' ? 'Signaler' : 'Report'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-3 border-t border-slate-800 flex items-center justify-between gap-2">
          <span className="text-[11px] text-slate-300 min-h-4">{toast}</span>
          <button
            onClick={() => report()}
            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Flag className="w-3.5 h-3.5" /> {L === 'fr' ? 'Signaler une erreur' : 'Report a mistake'}
          </button>
        </div>
      </div>
    </div>
  );
}
