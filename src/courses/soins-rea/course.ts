/**
 * Course « Soins infirmiers en réanimation » (part 1: 5 lessons, in French). ISPITS IAR24 and IAR27 (procedures);
 * the IAR26 and IAR32 placements ask for the same skills but are practice, not courses (curriculum.ts).
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/soinsRea.ts). Moroccan texts come
 * first (Marrakech ICU protocol book 2018, Fès thesis 2016), then French texts (SRLF sheets 2011, SFAR-SRLF 2017,
 * SKR/SRLF 2026, SRLF/SFAR 2018, pneumothorax guideline 2023, HAS 2026 and SFAR 2004, SFAR/SFPC 2016, OMéDIT 2019,
 * ANSM 2019), then the international texts where no French one was found (AARC 2022, ICS/NTSP 2020, BTS 2023,
 * GPICS 2026, two trials). Where they disagree, the lesson says so; a Moroccan figure that no reference text
 * supports is shown as « attention », never taught. No ventilator alarm limit is given (principles only):
 * limits follow the unit's validated preset and the prescription.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

const BOX_TASK = 'Chambre des erreurs, salle « Box de réanimation » : vérifiez le box avant l’admission et trouvez les anomalies cachées.';

export const SOINS_REA_COURSE: Course = {
  id: 'soins-rea',
  title: 'Soins infirmiers en réanimation : box, voies aériennes, drains, pousse-seringues',
  summary: 'Préparer un box avant une admission, aspirer une sonde d’intubation, soigner une trachéotomie et réagir à son obstruction, surveiller un drain thoracique, préparer et relayer une seringue de catécholamines : à partir des protocoles marocains (réanimation de l’Hôpital Militaire Avicenne de Marrakech, thèse de Fès) et des textes français (SRLF, SFAR, HAS, SKR), complétés par l’AARC, la BTS et le NTSP britannique là où aucun texte français n’existe.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar24', 'iar27'],
  lessons: [
    // ── 1 ───────────────────────────────────────────────────────────────
    {
      id: 'sr-box',
      title: 'Préparer le box avant une admission',
      objectives: [
        'Vérifier le matériel du box avant l’arrivée d’un patient : BAVU, aspiration, respirateur, manomètre',
        'Citer les règles du chariot d’urgence : standardisé, scellé, vérifié après chaque utilisation',
        'Expliquer pourquoi les alarmes se règlent selon un préréglage validé et documenté, et la différence entre pause et arrêt',
        'Savoir que les limites d’alarme suivent le préréglage validé du service et la prescription',
      ],
      jalons: [3],
      pretest: ['q-sr-box-bavu', 'q-sr-box-trolley-seal'],
      levels: {
        essentiel: [
          { text: 'Le livret de la réanimation de l’Hôpital Militaire Avicenne (Marrakech, 2018) cite parmi ses check-lists la préparation d’une chambre avant l’arrivée d’un patient et le chariot d’urgence. Règle du service : chaque box et le chariot d’urgence disposent en permanence d’un BAVU stérile sous sachet.', claimIds: ['sr-box-ma-protocoles'] },
          { text: 'Pour une intubation, la fiche SRLF n°2 demande : BAVU branché sur l’oxygène avec un masque adapté, aspiration fonctionnelle avec une sonde adaptée, respirateur branché et testé avec humidification (réchauffeur ou filtre), manomètre de ballonnet, capteur de CO₂ expiré selon le protocole du service. Il faut trois personnes : un médecin, un infirmier pour les médicaments et la surveillance, un infirmier pour l’aspiration.', claimIds: ['sr-box-srlf-intubation'] },
          { text: 'Chariot d’urgence (HAS/SFAR/SFMU/SRLF 2026) : standardisé dans tout l’établissement, scellé, entretenu par chaque service, avec une aide cognitive posée dessus. Aucune liste de contenu ne s’impose à tous : c’est la liste de l’établissement qui fait foi.', claimIds: ['sr-box-trolley-2026'] },
        ],
        clinique: [
          { text: 'SFAR 2004 : le chariot porte un défibrillateur (semi-automatique, si possible débrayable en mode manuel) et une bouteille d’oxygène à manodétendeur intégré, vérifiée et prête à l’emploi. Après chaque utilisation, on vérifie la conformité avec la liste jointe et on pose un scellé autocassable ; les infirmiers vérifient périodiquement la péremption des médicaments.', claimIds: ['sr-box-trolley-2004'] },
          { text: 'Alarmes (ANSM 2019) : les dysfonctionnements d’alarme déclarés concernent surtout les moniteurs, les centrales et les ventilateurs de réanimation. Le service choisit un préréglage des alarmes adapté, validé et documenté. Une pause d’alarme a une durée définie ; un arrêt n’en a pas : un respirateur dont l’alarme est arrêtée ne prévient plus de rien.', claimIds: ['sr-box-alarms'] },
          { text: 'Ce cours ne donne pas de limites d’alarme chiffrées : elles se règlent selon le préréglage validé du service et la prescription, jamais au hasard ni en coupant l’alarme. Les fiches SRLF elles-mêmes ne remplacent pas le protocole du service.', claimIds: ['sr-box-alarms', 'sr-box-srlf-intubation'] },
        ],
        preuves: [
          { text: 'GPICS v3 (Royaume-Uni, 2026) : vérifier et réapprovisionner le matériel des voies aériennes fait partie de la routine quotidienne de sécurité, avec un responsable nommé. Chez tout patient ventilé, oxymétrie, capnographie, ECG, pression artérielle et alarmes du ventilateur sont en service ; la capnographie confirme la position de la sonde.', claimIds: ['sr-box-gpics'] },
          { text: 'Environ 20 décès par an liés à des dysfonctionnements d’alarme des moniteurs et centrales sont déclarés à l’ANSM : la vérification des alarmes fait partie de la préparation du box, au même titre que l’oxygène et l’aspiration.', claimIds: ['sr-box-alarms'] },
        ],
      },
      worked: {
        title: 'Le box 4 attend une admission pour détresse respiratoire',
        steps: [
          'Au lit : le BAVU stérile est-il là, sous sachet, et branché sur l’oxygène avec un masque adapté ? L’aspiration fait-elle le vide, avec une sonde adaptée ?',
          'Le respirateur est-il branché sur le secteur et sur les prises murales, testé, avec son humidification ? Le manomètre de ballonnet est-il dans le box ?',
          'Les alarmes du moniteur et du respirateur sont-elles en service, au préréglage du service, et non arrêtées ?',
          'Le chariot d’urgence est-il scellé, sa liste à jour, la bouteille d’O₂ prête et le défibrillateur en état ? Une anomalie se corrige avant l’arrivée du patient.',
        ],
        claimIds: ['sr-box-ma-protocoles', 'sr-box-srlf-intubation', 'sr-box-alarms', 'sr-box-trolley-2004'],
      },
      exercises: [],
      task: { module: 'M13', text: BOX_TASK, item: 'box' },
      mastery: ['q-sr-box-bavu', 'q-sr-box-trolley-seal', 'q-sr-box-intubation-team', 'q-sr-box-alarm-pause', 'q-sr-box-alarm-limits', 'q-sr-box-trolley-list', 'q-sr-box-capno'],
      reflect: ['Votre service a-t-il une check-list écrite de préparation du box ? Qui la signe ?', 'Qui vérifie le chariot d’urgence après chaque utilisation, et où le scellé est-il noté ?'],
    },
    // ── 2 ───────────────────────────────────────────────────────────────
    {
      id: 'sr-aspiration',
      title: 'Aspiration endotrachéale et ballonnet',
      objectives: [
        'Poser l’indication d’une aspiration plutôt que d’aspirer « par habitude »',
        'Régler la dépression : 80 à 200 mbar (SRLF), moins de −200 mmHg chez l’adulte (AARC 2022)',
        'Conduire le geste : préoxygénation, asepsie, durée brève, sans instillation systématique',
        'Reconnaître une donnée marocaine à ne pas reprendre (400 mmHg) et un désaccord entre textes (taille de la sonde)',
      ],
      jalons: [3],
      pretest: ['q-sr-asp-indication', 'q-sr-asp-pressure'],
      levels: {
        essentiel: [
          { text: 'Fiche SRLF n°4 : on aspire pour une hypersécrétion, une obstruction, une toux ou une désadaptation du respirateur, une agitation, une désaturation. La fréquence suit les besoins du patient. Le geste est efficace, aseptique et bref.', claimIds: ['sr-asp-srlf'] },
          { text: 'Dépression : 80 à 200 millibars (SRLF), soit environ 60 à 150 mmHg. L’AARC 2022 fixe la limite adulte sous −200 mmHg (−120 mmHg chez l’enfant et le nouveau-né) et demande la dépression la plus basse qui dégage les sécrétions.', claimIds: ['sr-asp-srlf', 'sr-asp-aarc'] },
          { text: 'Technique (SRLF) : descendre la sonde sans aspirer jusqu’au carrefour ; en cas de toux ou de butée, la remonter de 1 cm ; aspirer en remontant avec de petites rotations. AARC 2022 : préoxygéner, technique stérile en système ouvert, 15 s au plus, aspiration peu profonde en routine, pas d’instillation systématique de sérum.', claimIds: ['sr-asp-srlf', 'sr-asp-aarc'] },
        ],
        clinique: [
          { text: 'Attention : la thèse de Fès (2016) écrit « maximum 400 mmHg ». C’est deux fois la limite adulte de l’AARC 2022 et bien au-delà des 80 à 200 mbar de la SRLF : ce chiffre n’est repris par aucun texte de référence et ne doit pas être appliqué. La même thèse limite l’aspiration à moins de 5 secondes (l’AARC dit 15 s au plus).', claimIds: ['sr-asp-ma-fes', 'sr-asp-aarc'] },
          { text: 'Ballonnet et pneumonie (SFAR-SRLF 2017) : contrôler régulièrement la pression du ballonnet et aspirer les sécrétions sous-glottiques toutes les 6 à 8 h avec une sonde adaptée. Les systèmes clos d’aspiration ne sont probablement pas à utiliser pour prévenir la pneumonie (GRADE 2−) ; l’AARC 2022 les juge aussi sûrs que le système ouvert chez l’adulte : le protocole du service tranche.', claimIds: ['sr-asp-pavm', 'sr-asp-aarc'] },
        ],
        preuves: [
          { text: 'Taille de la sonde d’aspiration : l’AARC 2022 dit « moins de 50 % de la lumière » chez l’enfant et l’adulte dans son résumé, « moins de 70 % » à tous les âges dans son encadré, et reconnaît que le rapport idéal n’est pas connu. Aucun texte français ouvert ne donne de règle : on suit le protocole du service.', claimIds: ['sr-asp-aarc-catheter'] },
          { text: 'L’AARC 2022 juge elle-même le niveau de preuve faible : ses seuils (−200 mmHg, 15 s) sont des avis gradés B ou C, d’où les écarts entre textes. 1 mmHg vaut 1,333 mbar : 200 mbar font 150 mmHg, et 200 mmHg font 267 mbar.', claimIds: ['sr-asp-aarc', 'sr-asp-srlf'], derived: true },
        ],
      },
      worked: {
        title: 'Un patient intubé désature et la courbe de débit fait des dents de scie',
        steps: [
          'Indication : désaturation et courbe en dents de scie, des sécrétions sont probables (SRLF n°4, AARC 2022).',
          'Préparer : vide réglé dans la plage du service (80 à 200 mbar selon la SRLF), sonde stérile, protection, préoxygénation.',
          'Geste : descendre sans aspirer, remonter de 1 cm en cas de butée, aspirer en remontant, 15 s au plus, sans instiller de sérum.',
          'Après : contrôler la saturation et la pression du ballonnet, noter le soin.',
        ],
        claimIds: ['sr-asp-srlf', 'sr-asp-aarc', 'sr-asp-pavm'],
      },
      exercises: ['srVacuum'],
      mastery: ['q-sr-asp-indication', 'q-sr-asp-pressure', 'q-sr-asp-400', 'q-sr-asp-technique', 'q-sr-asp-saline', 'q-sr-asp-subglottic', 'q-sr-asp-catheter'],
      reflect: ['Quelle dépression votre service règle-t-il, et en quelle unité est gradué votre vacuomètre ?', 'Votre service utilise-t-il des systèmes clos ? Sur quel texte s’appuie ce choix ?'],
    },
    // ── 3 ───────────────────────────────────────────────────────────────
    {
      id: 'sr-tracheo',
      title: 'Trachéotomie : soins quotidiens et urgence',
      objectives: [
        'Maintenir la pression du ballonnet entre 20 et 30 cmH₂O (SKR/SRLF 2026) et la contrôler régulièrement',
        'Réaliser le soin d’orifice sans antiseptique et prévenir les lésions de pression',
        'Citer le matériel à garder au lit d’un patient trachéotomisé',
        'Dérouler l’algorithme d’urgence d’une canule bouchée ou déplacée',
      ],
      jalons: [2, 3],
      pretest: ['q-sr-trach-cuff', 'q-sr-trach-blocked'],
      levels: {
        essentiel: [
          { text: 'SKR/SRLF 2026 : ballonnet gonflé à l’air maintenu au-dessous de 30 cmH₂O (lésion trachéale) et au-dessus de 20 cmH₂O (pneumonie), avis d’experts à accord fort. SRLF/SFAR 2018 : un contrôle toutes les 8 h est proposé.', claimIds: ['sr-trach-skr', 'sr-trach-srlf2018'] },
          { text: 'Soin quotidien de l’orifice sans antiseptique (savon doux, sérum physiologique ou eau), pansement mousse contre les lésions de pression, pas de suture de la canule hors situations particulières, pas d’instillation systématique de sérum lors des aspirations (SKR/SRLF 2026).', claimIds: ['sr-trach-skr'] },
          { text: 'Au lit (ICS/NTSP 2020) : canule de rechange, chemises internes de rechange, matériel de nettoyage, aspiration, manomètre de ballonnet, ciseaux ou coupe-fil, et une affiche « voies aériennes » à la tête du lit. Le déplacement et l’obstruction sont les complications les plus fréquentes.', claimIds: ['sr-trach-ics'] },
        ],
        clinique: [
          { text: 'Urgence (algorithme du NTSP) : appeler un expert, regarder, écouter et sentir à la bouche et à la canule, oxygène à haut débit sur le visage et sur la canule ; retirer la valve ou le bouchon puis la chemise interne ; si la sonde d’aspiration passe, aspirer ; sinon dégonfler le ballonnet ; si le patient ne s’améliore pas, retirer la canule et oxygéner par la bouche (orifice obturé) ou par l’orifice.', claimIds: ['sr-trach-ntsp'] },
          { text: 'Pas de changement systématique de canule (SKR/SRLF 2026, SRLF/SFAR 2018). Au Maroc, la thèse de Fès précise que le premier changement de canule est un acte médical.', claimIds: ['sr-trach-skr', 'sr-trach-srlf2018', 'sr-trach-ma'] },
          { text: 'Le protocole de soins de la SRLF/SFAR 2018 propose aussi de surélever la tête de 30°, de changer la fixation chaque jour et d’humidifier les voies aériennes ; chaque service doit avoir son protocole de trachéotomie.', claimIds: ['sr-trach-srlf2018'] },
        ],
        preuves: [
          { text: 'Les plafonds diffèrent : < 25 cmH₂O dans la thèse de Fès et, « idéalement », pour l’ICS 2020 ; < 30 cmH₂O pour la SRLF/SFAR 2018 et la SKR/SRLF 2026, qui ajoute un plancher à 20 cmH₂O. Une pression entre 20 et 25 cmH₂O satisfait tous ces textes.', claimIds: ['sr-trach-ma', 'sr-trach-ics', 'sr-trach-skr'], derived: true },
          { text: 'ICS 2020 : en contrôle manuel, la pression du ballonnet se vérifie au moins une fois par poste (8 à 12 h) et la chemise interne se retire et se vérifie au moins une fois par poste ; une chemise de rechange reste au lit pour limiter les déconnexions.', claimIds: ['sr-trach-ics'] },
        ],
      },
      worked: {
        title: 'Alarme de pression haute, le patient trachéotomisé s’agite et désature',
        steps: [
          'Appeler à l’aide (expert des voies aériennes) ; oxygène à haut débit sur le visage et sur la canule.',
          'Retirer la valve ou le bouchon, puis la chemise interne : elle est pleine de sécrétions.',
          'Passer une sonde d’aspiration : elle passe, on aspire ; la saturation remonte. Si elle n’était pas passée : dégonfler le ballonnet, puis retirer la canule si l’état ne s’améliore pas.',
          'Remettre une chemise propre (celle de rechange gardée au lit), vérifier la pression du ballonnet, noter l’événement.',
        ],
        claimIds: ['sr-trach-ntsp', 'sr-trach-ics', 'sr-trach-skr'],
      },
      exercises: [],
      task: { module: 'M13', text: BOX_TASK, item: 'box' },
      mastery: ['q-sr-trach-cuff', 'q-sr-trach-blocked', 'q-sr-trach-antiseptic', 'q-sr-trach-bedside', 'q-sr-trach-change', 'q-sr-trach-inner', 'q-sr-trach-frequency'],
      reflect: ['Le matériel de rechange (canule, chemise) est-il au lit de chaque patient trachéotomisé de votre service ?', 'Qui, dans votre service, change la canule pour la première fois ?'],
    },
    // ── 4 ───────────────────────────────────────────────────────────────
    {
      id: 'sr-drains',
      title: 'Surveiller un drain thoracique',
      objectives: [
        'Surveiller chaque jour l’orifice, le volume, l’oscillation et le bullage',
        'Placer le bocal sous l’orifice, debout, avec la garde d’eau',
        'Savoir quand ne jamais clamper un drain',
        'Distinguer un drain bouché d’un drain qui fonctionne',
      ],
      jalons: [2, 3],
      pretest: ['q-sr-drain-clamp-bubbling', 'q-sr-drain-position'],
      levels: {
        essentiel: [
          { text: 'Textes marocains : le système de recueil reste à environ 40 à 50 cm sous le patient et le drain n’est pas clampé lors d’une mobilisation ou d’un transport ; on vérifie les connexions du patient vers l’aspiration murale (thèse de Fès). Radiographie de thorax juste après la pose (livret de Marrakech).', claimIds: ['sr-drain-ma'] },
          { text: 'BTS 2023 : bocal toujours plus bas que l’orifice et debout, avec assez d’eau pour couvrir l’extrémité du tube ; drain fixé par un point de suture ; chaque jour, noter l’état de l’orifice, le volume drainé, l’oscillation et le bullage sur une feuille de surveillance.', claimIds: ['sr-drain-bts'] },
          { text: 'Un drain qui bulle ne se clampe jamais, et aucun drain ne se clampe sous ventilation en pression positive, à cause du risque de surpression (recommandations françaises 2023).', claimIds: ['sr-drain-ptx'] },
        ],
        clinique: [
          { text: 'L’arrêt de l’oscillation signe le plus souvent un drain bouché (BTS 2023). Le livret de Marrakech présente le bullage comme un signe d’efficacité du drain ; un bullage inattendu impose de vérifier les connexions du circuit.', claimIds: ['sr-drain-bts', 'sr-drain-ma'] },
          { text: 'Pneumothorax spontané primaire (2023) : drainage d’abord passif, aspiration de −5 à −20 cmH₂O seulement si le poumon ne se réexpand pas ; sans bullage et poumon réexpandu, 6 à 8 h de drainage libre avant l’ablation.', claimIds: ['sr-drain-ptx'] },
        ],
        preuves: [
          { text: 'La BTS 2023 ne trouve aucune preuve que l’aspiration aide le pneumothorax ou la fuite aérienne persistante ; si on aspire après pleurodèse, −20 cmH₂O au plus. La thèse de Fès conseille de traire le drain : la BTS ne le recommande pas, on suit le protocole du service.', claimIds: ['sr-drain-bts', 'sr-drain-ma'] },
          { text: 'Calibre (livret de Marrakech) : 20 à 24 F pour un pneumothorax, 28 à 36 F pour un hémothorax ou un empyème. Les recommandations françaises de 2023 sur le pneumothorax spontané primaire ne portent pas sur le drain de réanimation en général.', claimIds: ['sr-drain-ma', 'sr-drain-ptx'] },
        ],
      },
      worked: {
        title: 'Transport au scanner d’un patient ventilé avec un drain qui bulle',
        steps: [
          'Ne pas clamper : le drain bulle et le patient est en pression positive (recommandations 2023).',
          'Bocal debout, sous l’orifice pendant tout le transfert, garde d’eau en place (BTS 2023, thèse de Fès).',
          'Avant le départ et au retour : connexions vérifiées du patient vers l’aspiration, oscillation et bullage notés.',
          'Au retour, l’oscillation a disparu : le plus souvent, le drain est bouché (BTS 2023) ; prévenir le médecin.',
        ],
        claimIds: ['sr-drain-ptx', 'sr-drain-bts', 'sr-drain-ma'],
      },
      exercises: [],
      task: { module: 'M13', text: BOX_TASK, item: 'box' },
      mastery: ['q-sr-drain-clamp-bubbling', 'q-sr-drain-position', 'q-sr-drain-ppv', 'q-sr-drain-swing', 'q-sr-drain-daily', 'q-sr-drain-milking', 'q-sr-drain-suction'],
      reflect: ['Votre service a-t-il une feuille de surveillance des drains ? Que note-t-on à chaque poste ?', 'Qui décide de clamper un drain dans votre service, et sur quel ordre écrit ?'],
    },
    // ── 5 ───────────────────────────────────────────────────────────────
    {
      id: 'sr-pse',
      title: 'Pousse-seringues et relais de catécholamines',
      objectives: [
        'Préparer une seringue de noradrénaline ou de dobutamine selon le livret marocain et calculer son débit',
        'Étiqueter une seringue de pousse-seringue sans cacher les graduations',
        'Anticiper et conduire un relais de catécholamines (fiche SRLF n°8)',
        'Connaître les preuves : double seringue et changement de concentration',
      ],
      jalons: [2, 3],
      pretest: ['q-sr-pse-anticipate', 'q-sr-pse-nore-rate'],
      levels: {
        essentiel: [
          { text: 'Livret de Marrakech : noradrénaline 16 mg (2 ampoules de 8 mg/4 mL) dans 32 mL de SG 5 %, soit 0,5 mg/mL ; débuter à 0,5 mg/h et augmenter par paliers de 0,5 mg. Dobutamine : poids × 3 mg complétés à 50 mL, et le débit en mL/h égale la dose en µg/kg/min.', claimIds: ['sr-pse-ma-dilution'] },
          { text: 'Fiche SRLF n°8 : catécholamines seules sur la voie centrale, de préférence proximale ; anticiper le changement au moins 1 h avant la fin de la seringue ; l’infirmier reste dans la chambre pendant tout le relais ; prévenir le médecin si la pression artérielle varie de plus de 20 % ; noter l’heure de début et de fin du relais.', claimIds: ['sr-pse-relay-srlf'] },
          { text: 'Étiquette (SFAR/SFPC 2016, OMéDIT 2019) : sans cacher les graduations ; identité du patient, médicament et dose, diluant et concentration (par mL), date, heure, préparateur, voie et débit ; étiquetée par la personne qui prépare, sans interruption. Une seringue préparée sans étiquette est jetée.', claimIds: ['sr-pse-label'] },
        ],
        clinique: [
          { text: 'Trois techniques de relais sont reconnues par la SRLF, sans recommandation pour l’une d’elles : « clic-clac », double seringue, relais automatisé par pousse-seringue « intelligent ». Une voie périphérique est possible en attendant la voie centrale si elle est fiable et réservée ; la seringue vectrice de sérum se change avec les mêmes précautions.', claimIds: ['sr-pse-relay-srlf'] },
          { text: 'Le livret de Marrakech rappelle que la demi-vie de la noradrénaline est d’environ 1,5 min : une interruption, même courte, se voit vite sur la pression artérielle.', claimIds: ['sr-pse-ma-dilution'] },
        ],
        preuves: [
          { text: 'Essai randomisé (2020, six réanimations, 286 patients) : variation de la PAM de plus de 15 mmHg après 39,7 % des relais en double seringue, contre 25,6 % avec un changement rapide et 25,4 % avec un relais automatisé. La double seringue n’a pas fait mieux que le changement rapide.', claimIds: ['sr-pse-relay-trial'] },
          { text: 'Cohorte lyonnaise (2016, 764 relais) : changer la concentration de noradrénaline au moment du relais était le seul facteur de risque indépendant d’instabilité (OR ajusté 11,8). On garde la même dilution d’une seringue à la suivante.', claimIds: ['sr-pse-relay-concentration'] },
        ],
      },
      worked: {
        title: 'Relais de noradrénaline chez un patient de 70 kg',
        steps: [
          'Seringue à 0,5 mg/mL (16 mg/32 mL), 2 mg/h prescrits : débit 2 ÷ 0,5 = 4 mL/h.',
          'Il reste 8 mL : 8 ÷ 4 = 2 h avant la fin. La nouvelle seringue, à la même concentration et étiquetée, est prête au plus tard dans 1 h.',
          'Pression artérielle stable avant de commencer ; l’infirmier reste dans la chambre pendant tout le relais, quelle que soit la technique.',
          'Pendant et après : PA continue, médecin prévenu si elle varie de plus de 20 % ; heure de début et de fin notées.',
        ],
        claimIds: ['sr-pse-ma-dilution', 'sr-pse-relay-srlf', 'sr-pse-label', 'sr-pse-relay-concentration'],
      },
      exercises: ['srNoreRate', 'srNoreDose', 'srDobuVolume', 'srRelayTime'],
      mastery: ['q-sr-pse-anticipate', 'q-sr-pse-nore-rate', 'q-sr-pse-presence', 'q-sr-pse-label', 'q-sr-pse-unlabelled', 'q-sr-pse-double', 'q-sr-pse-concentration', 'q-sr-pse-dobu-rule'],
      reflect: ['Quelle technique de relais votre service utilise-t-il, et sur quel argument ?', 'Votre service a-t-il une dilution unique de noradrénaline pour tous les patients ?'],
    },
  ],
};
