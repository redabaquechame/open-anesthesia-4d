/**
 * « Qui a écrit, qui a relu, d'où viennent les textes » — every number on this page is computed from the
 * claim registry and the courses at build time, so it cannot drift from what the app actually teaches.
 */
import { claimProvenance, courseProvenance } from '../standards/provenanceStats';
import { ORIGIN_LABEL, type Origin } from '../standards/provenance';

const ORDER: Origin[] = ['FR', 'MA', 'EU', 'INT', 'UK', 'US', 'CA', 'AU', 'LIT', 'MODEL'];
const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);

export function TransparencyPanel() {
  const courses = courseProvenance();
  const claims = claimProvenance();
  const blocks = courses.reduce((s, c) => s + c.blocks, 0);
  const local = courses.reduce((s, c) => s + c.localBlocks, 0);
  return (
    <div className="space-y-4 text-sm text-slate-300">
      <section className="space-y-1">
        <h3 className="font-semibold text-white">Qui a écrit</h3>
        <p>
          Le contenu a été rédigé avec une intelligence artificielle (Claude, Anthropic), à partir de textes réellement ouverts :
          lois, recommandations, notices et articles. Chaque phrase clinique renvoie à sa source.
        </p>
      </section>
      <section className="space-y-1">
        <h3 className="font-semibold text-white">Qui a relu</h3>
        <p>
          <span className="oa-num text-white">{claims.reviewed}</span> valeur(s) sur {claims.total} relue(s) par un anesthésiste nommé.
          {claims.reviewed === 0 && ' Aucun clinicien n’a encore relu ce contenu : traitez-le comme un brouillon à vérifier.'}
          {' '}Les relecteurs sont recherchés parmi les anesthésistes et infirmiers anesthésistes marocains ; leur nom apparaîtra ici avec ce qu’ils ont vérifié.
        </p>
      </section>
      <section className="space-y-1">
        <h3 className="font-semibold text-white">D’où viennent les textes</h3>
        <p>
          Au bloc, on suit d’abord la loi (en France, les articles D6124-91 à D6124-103 du Code de la santé publique), puis les
          recommandations nationales (SFAR, HAS), puis le protocole écrit de son service. Une formation sérieuse doit donc partir des textes
          français et marocains. Aujourd’hui ce n’est pas encore le cas :{' '}
          <span className="text-white">{local} blocs de cours sur {blocks} ({pct(local, blocks)} %)</span> s’appuient sur un texte français ou marocain.
        </p>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-slate-500 text-left">
              <th className="font-normal py-1">Cours</th>
              <th className="font-normal py-1 text-right">Blocs appuyés sur un texte français ou marocain</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="border-t border-oa-hairline">
                <td className="py-1">{c.title}</td>
                <td className={`py-1 text-right font-mono ${c.localBlocks === 0 ? 'text-rose-300' : 'text-slate-200'}`}>
                  {c.localBlocks}/{c.blocks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-slate-400">
          Toutes les valeurs de l’application ({claims.total}), par origine du texte :{' '}
          {ORDER.filter((o) => claims.byOrigin[o]).map((o) => `${ORIGIN_LABEL[o]} ${claims.byOrigin[o]}`).join(' · ')}.
        </p>
        <p className="text-xs text-slate-400">
          {claims.dated} sources sur {claims.total} portent la date à laquelle elles ont été ouvertes ; les autres affichent « date d’ouverture non notée ».
          Un contrôle automatique empêche la part des textes français et marocains de baisser et signale toute source ouverte il y a plus de 12 mois.
        </p>
      </section>
      <section className="space-y-1">
        <h3 className="font-semibold text-white">Comment c’est vérifié</h3>
        <ul className="list-disc ps-5 space-y-0.5">
          <li>
            Chaque valeur porte un statut : <span className="text-emerald-300">sourcé</span> ({claims.byStatus.sourced}, comparé par l’IA au texte ouvert, pas encore relu par un clinicien),{' '}
            <span className="text-amber-300">à vérifier</span> ({claims.byStatus['from-memory']}) ou <span className="text-sky-300">illustratif</span> ({claims.byStatus.illustrative}, choix pédagogique).
          </li>
          <li>Les modèles physiques sont comparés à des données publiées ; les écarts sont publiés dans le banc d’essai, ratés compris.</li>
          <li>Une valeur n’est jamais marquée « sourcé » sans que le texte ait été ouvert.</li>
        </ul>
      </section>
      <section className="space-y-1">
        <h3 className="font-semibold text-white">Ce que cette application n’est pas</h3>
        <p>
          Elle ne remplace ni les revues, ni les recommandations de la SFAR et de la HAS, ni le protocole de votre service : elle sert à
          s’entraîner à les appliquer. Elle est gratuite, sans compte et sans publicité ; rien de ce que vous faites n’est envoyé.
        </p>
      </section>
    </div>
  );
}
