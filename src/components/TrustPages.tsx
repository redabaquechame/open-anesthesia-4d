/**
 * « Méthode, validation, corrections… » on the home page: the credibility pages, in one lazily loaded panel on the home page.
 * Méthodologie, Validation scientifique (the public benchmark, gaps included), Historique des corrections,
 * Confidentialité, Conditions d'utilisation, Politique IA. Every count comes from the registry; every
 * statement about data is enforced by the build (Content-Security-Policy in vite.config.ts).
 */
import { lazy, Suspense, useState } from 'react';
import { claimProvenance } from '../standards/provenanceStats';
import { CORRECTIONS, CORRECTIONS_HISTORY_URL } from '../standards/corrections';
import { PAGE_STATUS, STALE_DAYS, type PageStatus } from '../standards/pageRecord';
import { BUILD_ID } from '../config';

const BenchmarkPanel = lazy(() => import('./BenchmarkPanel').then((m) => ({ default: m.BenchmarkPanel })));

const TABS = [
  { id: 'methode', label: 'Méthodologie' },
  { id: 'validation', label: 'Validation scientifique' },
  { id: 'corrections', label: 'Corrections' },
  { id: 'donnees', label: 'Confidentialité' },
  { id: 'conditions', label: 'Conditions' },
  { id: 'ia', label: 'Politique IA' },
] as const;
type Tab = (typeof TABS)[number]['id'];

/** Everything this app keeps on the device (localStorage, sessionStorage, IndexedDB). */
const LOCAL_PREFIXES = ['oa4d.', 'oa4d-', 'oa.'];
const XAPI_DB = 'open-anesthesia-4d-xapi';

function clearLocalData(): number {
  let n = 0;
  for (const getStore of [() => localStorage, () => sessionStorage]) {
    try {
      const store = getStore();
      for (const k of Object.keys(store)) {
        if (LOCAL_PREFIXES.some((p) => k.startsWith(p))) {
          store.removeItem(k);
          n++;
        }
      }
    } catch {
      /* storage blocked */
    }
  }
  try {
    indexedDB.deleteDatabase(XAPI_DB);
  } catch {
    /* not available */
  }
  return n;
}

const H = 'font-semibold text-white';

export function TrustPages() {
  const [tab, setTab] = useState<Tab>('methode');
  const [cleared, setCleared] = useState<string>('');
  const c = claimProvenance();

  return (
    <div className="text-sm text-slate-300">
      <div role="tablist" aria-label="Pages de confiance" className="flex flex-wrap gap-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-11 px-3 rounded border text-sm cursor-pointer ${tab === t.id ? 'border-slate-300 bg-oa-hover text-white' : 'border-oa-hairline bg-oa-raised text-oa-text-dim hover:text-white'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-4 space-y-3">
        {tab === 'methode' && (
          <>
            <h3 className={H}>Comment une valeur entre dans l’application</h3>
            <ol className="list-decimal ps-5 space-y-1">
              <li>Le texte source est ouvert : loi, recommandation, notice (RCP), liste AMMPS ou article. Une valeur écrite de mémoire reste marquée « à vérifier » tant que son texte n’a pas été ouvert.</li>
              <li>La phrase et le chiffre sont recopiés avec la citation exacte, le lien et la date d’ouverture ; l’origine (Maroc, France, Europe…) est notée.</li>
              <li>
                La valeur reçoit un statut : sourcée ({c.byStatus.sourced}), à vérifier ({c.byStatus['from-memory']}) ou illustrative ({c.byStatus.illustrative}).
                « Sourcée » veut dire que l’IA a comparé la valeur au texte ouvert ; ce n’est pas une relecture humaine.
              </li>
              <li>
                Avant chaque mise en ligne, des contrôles automatiques bloquent la publication s’ils échouent. Ils vérifient une partie des
                chiffres contre leur texte source (limites du calculateur d’anesthésiques locaux, encadrés de comparaison des médicaments), les
                calculs de doses des crises, les modèles physiques contre leurs valeurs de référence, et que la part des textes marocains et
                français ne baisse pas. Ils ne remplacent pas une relecture : tous les chiffres ne sont pas contrôlés ainsi.
              </li>
              <li>Un clinicien relit et signe ; son nom apparaît alors sur la page. Aujourd’hui : {c.reviewed} valeur(s) relue(s) sur {c.total}.</li>
            </ol>
            <h3 className={H}>Ordre des textes</h3>
            <p>
              La loi marocaine et les textes du ministère de la Santé passent d’abord, puis les recommandations nationales (SMAAR), puis les
              recommandations françaises (SFAR, HAS) et européennes, puis les autres. Le protocole écrit de votre service reste la référence au bloc.
              Quand deux sources ne disent pas la même chose, la page le montre dans un encadré au lieu de choisir en silence.
            </p>
            <h3 className={H}>Statut de chaque page</h3>
            <ul className="space-y-1">
              {(Object.keys(PAGE_STATUS) as PageStatus[]).map((k) => (
                <li key={k}>
                  <span className={`inline-flex rounded border px-1.5 me-1.5 text-[12px] font-semibold ${PAGE_STATUS[k].tone}`}>{PAGE_STATUS[k].label}</span>
                  {PAGE_STATUS[k].detail}
                </li>
              ))}
            </ul>
            <p className="text-[12px] text-oa-text-muted">
              Une page passe en « Révision nécessaire » si l’une de ses sources a été ouverte il y a plus de {STALE_DAYS} jours. Le statut est calculé, jamais écrit à la main.
            </p>
            <h3 className={H}>Les simulateurs</h3>
            <p>
              Les courbes et concentrations viennent de modèles physiques et pharmacologiques publiés. Ils sont comparés à des données
              publiées ; les écarts, y compris les ratés, sont dans l’onglet « Validation scientifique ».
            </p>
          </>
        )}

        {tab === 'validation' && (
          <Suspense fallback={<p className="text-xs text-slate-500">Chargement…</p>}>
            <BenchmarkPanel />
          </Suspense>
        )}

        {tab === 'corrections' && (
          <>
            <p>Les erreurs de contenu clinique corrigées, les plus récentes d’abord. Chaque page affiche aussi les corrections de sa salle.</p>
            <ul className="space-y-2">
              {CORRECTIONS.map((x) => (
                <li key={x.date + x.what} className="border-s-2 border-oa-hairline ps-3">
                  <span className="oa-num text-slate-200">{x.date}</span> <span className="text-[12px] text-oa-text-dim">({x.modules.join(', ')})</span>
                  <span className="block">{x.what}</span>
                </li>
              ))}
            </ul>
            <p className="text-[12px] text-oa-text-muted">
              Historique technique complet (chaque modification du code et du contenu) :{' '}
              <a href={CORRECTIONS_HISTORY_URL} target="_blank" rel="noreferrer" className="underline">GitHub</a>. Version affichée : {BUILD_ID}.
            </p>
          </>
        )}

        {tab === 'donnees' && (
          <>
            <h3 className={H}>Ce que l’application envoie : rien</h3>
            <p>
              Pas de compte, pas de publicité, pas de mesure d’audience. La politique de sécurité de l’application interdit au navigateur
              d’envoyer des données vers un autre site. Les polices, images et modèles 3D sont servis par le site lui-même.
            </p>
            <h3 className={H}>Ce qui reste sur votre appareil</h3>
            <p>
              Votre progression (cours, révision, parcours, entraînements aux crises), vos notes « Mon protocole de service » et vos réglages
              sont enregistrés dans le navigateur de cet appareil. La copie hors ligne de l’application est gardée par le navigateur. Rien de
              cela ne quitte l’appareil, sauf si vous exportez un fichier vous-même.
            </p>
            <h3 className={H}>L’hébergeur</h3>
            <p>
              Le site est hébergé par GitHub Pages. Selon la documentation de GitHub, l’adresse IP de chaque visiteur est enregistrée et
              conservée pour des raisons de sécurité. Le bouton « Signaler une erreur » ouvre un formulaire sur GitHub ; si vous l’envoyez, il est
              public. Sans compte GitHub, « copier le signalement » vous laisse choisir comment l’envoyer.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!window.confirm('Effacer votre progression, vos notes et vos réglages sur cet appareil ? Cette action est définitive.')) return;
                  const n = clearLocalData();
                  setCleared(`${n} élément(s) effacé(s). Rechargez la page pour repartir de zéro.`);
                }}
                className="min-h-11 px-3 rounded border border-rose-400/40 bg-oa-raised hover:bg-oa-hover text-sm text-rose-200 cursor-pointer"
              >
                Effacer mes données sur cet appareil
              </button>
              {cleared && <span role="status">{cleared}</span>}
            </div>
          </>
        )}

        {tab === 'conditions' && (
          <>
            <h3 className={H}>Un outil de formation</h3>
            <p>
              Open Anesthésie 4D sert à apprendre et à s’entraîner. Ce n’est pas un dispositif médical : il ne sert pas à décider d’un
              traitement, d’une dose ou d’un geste chez un patient réel. Au bloc, suivez la loi, le protocole écrit de votre service, la notice
              du produit utilisé et la décision du médecin responsable.
            </p>
            <h3 className={H}>Sans garantie</h3>
            <p>
              Le contenu n’a pas encore été relu par un clinicien et peut contenir des erreurs. Il est fourni tel quel, sans garantie d’aucune
              sorte. Si une valeur vous semble fausse, signalez-la : la correction sera datée dans l’historique.
            </p>
            <h3 className={H}>Licences</h3>
            <p>
              Code applicatif : licence Apache 2.0 (voir <code className="text-xs">LICENSE</code> et <code className="text-xs">NOTICE</code>). Anatomie 3D : BodyParts3D (DBCLS), CC BY-SA 2.1 JP et CC BY 4.0 (séparée du code). Polices IBM Plex : SIL OFL 1.1. Les recommandations et notices officielles (QRH, OMS, DAS 2025, SFAR, HAS, AMMPS, SMAAR, sociétés savantes) restent la propriété de leurs auteurs sous leurs licences propres (y compris non commerciales / sans modification pour certaines) et ne sont pas sous-licenciées sous Apache 2.0 : elles sont résumées, citées et liées (voir <code className="text-xs">THIRD_PARTY_NOTICES.md</code>). Aucun logo ni habillage de fabricant ou d’institution n’est reproduit.
            </p>
            <p className="text-[12px] text-oa-text-muted">Gratuit, sans compte, utilisable hors ligne.</p>
          </>
        )}

        {tab === 'ia' && (
          <>
            <h3 className={H}>Ce que l’IA a fait</h3>
            <p>
              Le contenu et le code ont été rédigés avec une intelligence artificielle (Claude, d’Anthropic), à partir de textes réellement
              ouverts. L’IA a aussi comparé chaque valeur « sourcée » au texte source. Elle peut se tromper : c’est pourquoi chaque valeur
              garde sa citation exacte et son lien, pour que vous puissiez vérifier.
            </p>
            <h3 className={H}>Ce que l’IA ne fait pas</h3>
            <ul className="list-disc ps-5 space-y-0.5">
              <li>Il n’y a pas d’IA dans l’application : aucune réponse n’est générée pendant que vous l’utilisez.</li>
              <li>Rien de ce que vous saisissez n’est envoyé à une IA ni à personne.</li>
              <li>L’IA ne remplace pas la relecture clinique : une page n’affiche « Relu par un clinicien » que si une personne nommée l’a relue.</li>
            </ul>
            <h3 className={H}>Règles suivies</h3>
            <ul className="list-disc ps-5 space-y-0.5">
              <li>Aucun chiffre sans texte ouvert ; une formule propre à l’outil est marquée « modèle du simulateur ».</li>
              <li>Aucun nom de relecteur, de comité ou de partenaire inventé.</li>
              <li>Les valeurs non vérifiées restent marquées « à vérifier » tant que le texte n’a pas été ouvert.</li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
