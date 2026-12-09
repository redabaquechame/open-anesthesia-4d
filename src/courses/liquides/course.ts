/**
 * Course « Liquides, électrolytes et équilibre acide-base », part A (4 lessons, in French): solutés, remplissage
 * périopératoire de l’adulte, remplissage en réanimation, enfant. ISPITS IAR03 (« Les solutés », si-tc3 here),
 * IAR23 (apports liquidiens de l’enfant) and IAR24 (déséquilibres hydro-électrolytiques); résidanat FMPC 2021
 * biology items 9-13 and the shock items; EDN item 267. Parts B (électrolytes) and C (acide-base, anurie, résorption,
 * épreuves) follow. The ICU lessons « Gaz du sang » and « Liquides et électrolytes » stay in the réanimation course.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/liquides.ts; two shared claims from
 * the réanimation and terrain courses). Moroccan texts come first (AMMPS list, Ministry of Health guides 2016 and
 * 2018, SMMU/SMAAR 2023), then French texts (SFAR/SFMU 2021, SFAR 2024, SFAR/ADARPEF 2023, HAS 2025, ANSM), then
 * European and international texts (ESICM 2024-2025, ERAS 2018, NICE NG29, WHO plans). Where they disagree, the
 * lesson says so. Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const LIQUIDES_COURSE: Course = {
  id: 'liquides',
  title: 'Liquides, électrolytes et équilibre acide-base : les solutés et le remplissage',
  summary: 'Savoir ce que contient chaque soluté et ce qui est vendu au Maroc, remplir un adulte au bloc opératoire selon son risque, remplir puis s’arrêter en réanimation, et réhydrater ou remplir un enfant : à partir des textes marocains (liste AMMPS, guides du ministère de la Santé, SMMU/SMAAR) et français (SFAR, SFMU, HAS, ANSM), comparés à l’ESICM, à la NICE et aux plans de l’OMS. Les troubles du sodium, du potassium, du calcium et de l’équilibre acide-base suivent dans les parties B et C ; le cours de réanimation garde ses leçons « Gaz du sang » et « Liquides et électrolytes ».',
  tracks: ['IAR', 'MAR'],
  ispits: ['si-tc3', 'iar23', 'iar24'],
  lessons: [
    // ── 1 ───────────────────────────────────────────────────────────────
    {
      id: 'lq-solutes',
      title: 'Eau, osmolarité et solutés : ce que contient chaque flacon',
      objectives: [
        'Classer un soluté par famille (cristalloïde, colloïde) et par tonicité',
        'Expliquer pourquoi le glucosé 5 % n’est pas un soluté de remplissage',
        'Citer les solutés écartés (HEA, gélatines) et les textes qui les écartent',
        'Savoir ce qui est réellement vendu au Maroc et convertir une ampoule en mmol',
      ],
      jalons: [6],
      pretest: ['q-lq-g5-hypotonic', 'q-lq-ampoule-nacl'],
      levels: {
        essentiel: [
          { text: 'SFAR/SFMU 2021 : deux familles. Les colloïdes : de synthèse (hydroxyéthylamidons ou HEA, gélatines) et naturel (albumine). Les cristalloïdes : isotoniques entre 280 et 310 mOsm/L (NaCl 0,9 %, Plasmalyte, Isofundine), hypotoniques sous 280 (Ringer lactate), hypertoniques au-delà de 310 (NaCl 3 % et 7,5 %). On les classe aussi par leur chlore : le NaCl 0,9 % d’un côté, les solutés « balancés », plus proches du plasma, de l’autre.', claimIds: ['lq-sfar21-tonicity'] },
          { text: 'Glucosé 5 % : isosmolaire au plasma dans le flacon, mais hypotonique pour la cellule et sans sodium (NICE NG29) ; la NICE remplit avec un cristalloïde sans glucose contenant 131 à 154 mmol/L de sodium, jamais avec un glucosé. Le NaCl 0,9 % contient 154 mmol/L de sodium ; le soluté de Hartmann (proche du Ringer lactate) 131 mmol/L de sodium et 5 de potassium.', claimIds: ['lq-nice-tonicity', 'lq-nice-bolus'] },
          { text: 'HEA : plus utilisables en France depuis le 3 octobre 2022 (ANSM, AMM suspendues, lots rappelés). SFAR/SFMU 2021 dans le sepsis : pas d’HEA (GRADE 1−) et, selon les experts, pas de gélatines.', claimIds: ['lq-ansm-hes', 'lq-sfar21-hes-gel'] },
          { text: 'Au Maroc (liste AMMPS, 8 décembre 2026) : NaCl 0,9 %, Ringer lactate (flacon Laprophan de 500 mL), glucosés, ampoules de NaCl 10 % et de KCl 10 % et 20 %, albumine à 20 % et gélatine (Plasmion) sont commercialisés. Le Ringer lactate est le seul balancé en vente ; Sterofundin est enregistré mais non commercialisé ; pas de HEA, pas d’albumine à 4 %, pas de salé à 3 % prêt à l’emploi.', claimIds: ['lq-ma-ammps-solutes'] },
        ],
        clinique: [
          { text: 'Ampoules marocaines (guide du nouveau-né du ministère de la Santé, 2016) : une ampoule de 10 mL de NaCl 10 % = 1 g = 17 mEq de sodium ; une ampoule de 10 mL de KCl 10 % = 1 g = 13 mEq de potassium. Le guide met en garde contre les autres présentations (le KCl existe aussi à 20 % en ampoule de 5 mL) et contre les erreurs de calcul.', claimIds: ['lq-ma-ampoules', 'lq-ma-ammps-solutes'] },
          { text: 'Sepsis et choc hémorragique (SFAR/SFMU 2021) : cristalloïdes balancés probablement recommandés (GRADE 2+), plutôt que le NaCl 0,9 % dans le choc hémorragique ; pas de salé hypertonique à 3 % ou 7,5 % en première intention (GRADE 1−). L’ESICM 2024 suggère aussi les balancés, et précise que là où ils manquent, le sérum salé isotonique reste une alternative acceptable.', claimIds: ['lq-sfar21-balanced', 'lq-esicm24-choice'] },
          { text: 'Cerveau lésé : SFAR/SFMU 2021, cristalloïdes isotoniques en première intention (GRADE 2+), pas de colloïdes ni d’albumine (GRADE 2−). L’ESICM 2024 préfère le sérum salé isotonique aux balancés et conseille d’éviter les solutés plus hypotoniques comme le Ringer lactate.', claimIds: ['lq-sfar21-brain', 'lq-esicm24-choice'] },
          { text: 'Albumine (ESICM 2024) : cristalloïdes plutôt qu’albumine chez l’adulte de réanimation en général (certitude modérée) ; l’albumine est suggérée chez le cirrhotique (certitude très faible).', claimIds: ['lq-esicm24-choice'] },
        ],
        preuves: [
          { text: 'Le Ringer lactate n’est pas classé de la même façon partout : « hypotonique » pour la SFAR (sous 280 mOsm/L), 273 mOsm/L « légèrement hypotonique » pour l’ESICM, mais « isotonique » pour la NICE, qui raisonne sur la tonicité par rapport à la cellule. Ce qui compte au lit du malade : il apporte moins de sodium que le plasma, d’où la prudence chez le traumatisé crânien.', claimIds: ['lq-sfar21-tonicity', 'lq-esicm-rl-osm', 'lq-nice-tonicity'] },
          { text: 'Potassium des balancés (4 à 5 mmol/L) : la SFAR/SFMU 2021 note qu’ils n’augmentent pas la kaliémie, même chez l’hyperkaliémique ; chez le transplanté rénal, la kaliémie monte davantage sous NaCl 0,9 % que sous Ringer lactate. Le potassium du flacon n’est donc pas une raison de choisir le sérum salé.', claimIds: ['lq-sfar21-potassium'] },
          { text: 'Une ampoule de 1 g de NaCl apporte 1 000 mg ÷ 58,44 mg/mmol = 17,1 mmol, et 1 g de KCl apporte 1 000 ÷ 74,55 = 13,4 mmol : les « 17 » et « 13 mEq » du guide marocain sont exacts pour des ions monovalents (1 mmol = 1 mEq).', claimIds: ['lq-ma-ampoules'], derived: true },
        ],
      },
      worked: {
        title: 'Préparer 3 mmol/kg de sodium pour un nourrisson de 4 kg',
        steps: [
          'Guide du nouveau-né du ministère de la Santé : une fois la diurèse établie, glucosé 10 % avec 3 mEq/kg de sodium ; 3 × 4 kg = 12 mmol sur 24 heures.',
          'Une ampoule de NaCl 10 % de 10 mL = 17 mEq, soit 1,7 mmol par mL.',
          'Volume : 12 ÷ 1,7 = 7,1 mL de NaCl 10 %, à ajouter dans le soluté glucosé de la journée.',
          'Vérifier la présentation (ampoule à 10 % et non à 20 %), faire recompter par un collègue et étiqueter la poche.',
        ],
        claimIds: ['lq-ma-ampoules'],
      },
      exercises: ['lqNaAmpoule', 'lqKAmpoule'],
      mastery: ['q-lq-g5-hypotonic', 'q-lq-ampoule-nacl', 'q-lq-hes-france', 'q-lq-balanced-maroc', 'q-lq-tbi-fluid', 'q-lq-rl-class', 'q-lq-albumin-cirrhosis', 'q-lq-balanced-k'],
      reflect: ['Quels solutés balancés votre pharmacie hospitalière stocke-t-elle réellement ?', 'Comment votre service prépare-t-il un salé hypertonique quand il est prescrit ?'],
    },
    // ── 2 ───────────────────────────────────────────────────────────────
    {
      id: 'lq-periop',
      title: 'Remplissage périopératoire de l’adulte : selon le risque',
      objectives: [
        'Fixer la cible de pression artérielle peropératoire selon la SFAR 2024',
        'Savoir quand monitorer le volume d’éjection systolique et quand ne pas le faire',
        'Conduire une épreuve de remplissage (200 ± 50 mL) et interpréter un indice dynamique',
        'Choisir le soluté et le vasoconstricteur, et viser une balance proche de zéro',
      ],
      jalons: [8, 9],
      pretest: ['q-lq-periop-bolus', 'q-lq-periop-map'],
      levels: {
        essentiel: [
          { text: 'Pression (SFAR 2024) : éviter une PAM peropératoire sous 60-70 mmHg chez le patient non hypertendu (GRADE 2) ; chez l’hypertendu chronique, viser plus de 90 % de sa PAM habituelle ou plus de 70 mmHg (avis d’experts).', claimIds: ['lq-sfar24-map'] },
          { text: 'Monitorer le volume d’éjection systolique (Doppler œsophagien ou analyse de la courbe artérielle) chez le patient à risque élevé ou très élevé (GRADE 2), en y ajoutant un indice dynamique (VPP ou VVE) avec un cathéter artériel. Pas de monitorage du VES ni d’indice dynamique chez le patient à risque faible ou intermédiaire (GRADE 2).', claimIds: ['lq-sfar24-monitoring'] },
          { text: 'Un bolus, c’est 200 ± 50 mL de cristalloïde en moins de 10 minutes (algorithme SFAR 2024). Le soluté : cristalloïde balancé en chirurgie non cardiaque, pour préserver l’équilibre acido-basique (GRADE 2).', claimIds: ['lq-sfar24-bolus', 'lq-sfar24-balanced'] },
          { text: 'Société ERAS 2018 : la plupart des patients n’ont besoin que de 1 à 4 mL/kg/h de cristalloïdes ; on vise une balance hydrique proche de zéro et on évite la surcharge hydrosodée ; le remplissage guidé par objectifs est fortement recommandé chez le patient à haut risque.', claimIds: ['lq-eras18-fluids'] },
        ],
        clinique: [
          { text: 'Validité des indices dynamiques au bloc (SFAR 2024) : rythme régulier, volume courant de 8 mL/kg de poids idéal et rapport FC/FR > 3,6. Hors de ces conditions (arythmie, petit volume courant), la VPP ne permet pas de conclure.', claimIds: ['lq-sfar24-bolus'] },
          { text: 'Un VES qui ne monte pas après un bolus ne prouve pas que le patient est « plein » : saignement ou vasodilatation de l’induction peuvent masquer la réponse. On refait l’épreuve à distance de l’induction ou après contrôle du saignement (SFAR 2024).', claimIds: ['lq-sfar24-bolus'] },
          { text: 'Une fois le VES optimisé par le remplissage, l’hypotension se traite par un vasoconstricteur ; les experts SFAR préfèrent la noradrénaline en perfusion à la phényléphrine, pour mieux maintenir le débit cardiaque. Rarement, si le débit reste bas sans réponse au remplissage : dobutamine.', claimIds: ['lq-sfar24-vaso', 'lq-sfar24-bolus'] },
          { text: 'Patient à risque très élevé : intégrer le lactate artériel au schéma d’optimisation (avis d’experts) ; la ScvO₂ n’est probablement pas recommandée (GRADE 2).', claimIds: ['lq-sfar24-lactate'] },
        ],
        preuves: [
          { text: 'Ordre de grandeur (ERAS) : 1 à 4 mL/kg/h pour un patient de 70 kg font 70 à 280 mL/h, soit 0,3 à 1,1 L pour une intervention de 4 heures. Un « 2 litres pour une colectomie » sans raison dépasse déjà cette fourchette.', claimIds: ['lq-eras18-fluids'], derived: true },
          { text: 'La SFAR et l’ERAS réservent l’optimisation guidée par le VES aux patients à risque élevé ; elles diffèrent sur le soluté du bolus : la SFAR 2024 recommande un cristalloïde balancé, l’ERAS 2018 évoquait des bolus « habituellement de colloïde ». En France, on suit la SFAR.', claimIds: ['lq-sfar24-balanced', 'lq-eras18-fluids', 'lq-sfar24-monitoring'] },
          { text: 'Rapport FC/FR : à 60 battements/min et 20 cycles/min, il vaut 3, sous le seuil de 3,6 ; la VPP n’est alors pas interprétable même en rythme sinusal. Il faut plus de 72 battements/min pour 20 cycles/min.', claimIds: ['lq-sfar24-bolus'], derived: true },
        ],
      },
      worked: {
        title: 'Colectomie chez un homme de 72 ans à risque élevé, PAM à 58 mmHg après l’induction',
        steps: [
          'PAM 58 mmHg : sous 60-70 mmHg, à corriger (SFAR 2024). Patient non hypertendu.',
          'Risque élevé : VES monitoré par la courbe artérielle avec VPP ; rythme sinusal, Vt 8 mL/kg de poids idéal, FC 80, FR 14 (rapport 5,7) : la VPP est interprétable.',
          'VPP élevée : bolus de 200 ± 50 mL de cristalloïde balancé en moins de 10 minutes, puis on regarde le VES avant tout nouveau bolus.',
          'VES optimisé mais PAM encore basse : noradrénaline en perfusion plutôt que phényléphrine ; lactate artériel si le risque est très élevé.',
        ],
        claimIds: ['lq-sfar24-map', 'lq-sfar24-monitoring', 'lq-sfar24-bolus', 'lq-sfar24-balanced', 'lq-sfar24-vaso'],
      },
      exercises: ['lqHrRr', 'lqErasRate'],
      mastery: ['q-lq-periop-bolus', 'q-lq-periop-map', 'q-lq-periop-hta', 'q-lq-periop-lowrisk', 'q-lq-periop-ppv-valid', 'q-lq-periop-noradre', 'q-lq-periop-eras', 'q-lq-periop-rebolus'],
      reflect: ['Votre bloc dispose-t-il d’un moniteur de VES (Doppler œsophagien, analyse de courbe) ? Pour quels patients ?', 'Combien de litres reçoit en moyenne un patient de chirurgie digestive dans votre service ?'],
    },
    // ── 3 ───────────────────────────────────────────────────────────────
    {
      id: 'lq-rea',
      title: 'Remplir en réanimation et aux urgences, puis savoir s’arrêter',
      objectives: [
        'Distinguer la phase initiale et la phase d’optimisation du remplissage',
        'Comparer HAS 2025, ESICM 2025 et le texte marocain SMMU/SMAAR sur les volumes',
        'Remplir un traumatisé hémorragique en hypotension permissive',
        'Reconnaître les situations où le remplissage n’est pas le traitement',
      ],
      jalons: [2],
      pretest: ['q-lq-rea-has-adult', 'q-lq-rea-cardiogenic'],
      levels: {
        essentiel: [
          { text: 'HAS 2025, adulte en sepsis avec hypoperfusion ou choc : cristalloïdes IV dans les 3 heures, selon une stratégie individualisée (anamnèse, origine du sepsis, examen, échographie), plutôt que 30 mL/kg pour tous (forte, certitude modérée). Ensuite, libéral ou restrictif : au choix du clinicien.', claimIds: ['lq-has25-adult'] },
          { text: 'ESICM 2025 : jusqu’à 30 mL/kg de cristalloïdes dans la phase initiale (avant tout monitorage, en général les 3 premières heures), avec des réévaluations fréquentes et, si possible, une évaluation de la réponse au remplissage avant d’en donner plus ; puis une approche individualisée en phase d’optimisation.', claimIds: ['lq-esicm25-sepsis'] },
          { text: 'Traumatisé grave (SMMU/SMAAR 2023, Maroc) : PAS 80-90 mmHg (PAM 60-65) jusqu’à l’hémostase, sauf traumatisme crânien ; cristalloïdes en première intention, 30 mL/kg au maximum ; noradrénaline précoce si l’hypotension persiste, d’emblée si la PAD est sous 45 mmHg.', claimIds: ['lq-ma-smmu-trauma'] },
          { text: 'Choc cardiogénique gauche : le remplissage n’est pas le traitement (ESICM 2025, bonne pratique) ; tout au plus un remplissage prudent et transitoire.', claimIds: ['lq-esicm25-other'] },
        ],
        clinique: [
          { text: 'Choc hémorragique traumatique : remplissage restrictif dans le cadre d’une hypotension permissive (ESICM 2025, certitude modérée après traumatisme fermé) ; hors traumatisme, remplissage guidé par l’hémodynamique et la biologie.', claimIds: ['lq-esicm25-other'] },
          { text: 'Fiche marocaine SMMU/SMAAR : noradrénaline au pousse-seringue si la PAM reste ≤ 65 mmHg après plus de 1 500 mL de sérum salé ; lactates surveillés ; cathéter artériel en cas d’instabilité.', claimIds: ['lq-ma-smmu-trauma'] },
          { text: 'Soluté (SSC 2026, reprise par la HAS) : cristalloïdes en première ligne, balancés plutôt que NaCl 0,9 %, pas d’amidons ni de gélatines ; albumine seulement après de grands volumes ou chez le cirrhotique.', claimIds: ['rea-ssc26-crystalloids', 'lq-has25-adult'] },
          { text: 'Libéral ou restrictif après la phase initiale : ni la HAS 2025 ni l’ESICM 2025 ne tranchent (certitude modérée d’absence d’effet) ; on remplit si le patient répond et tolère, on s’arrête sinon.', claimIds: ['lq-has25-adult', 'lq-esicm25-sepsis'] },
        ],
        preuves: [
          { text: 'Trois textes, trois formulations du volume initial : 30 mL/kg comme référence de comparaison à dépasser par l’individualisation (HAS 2025), « jusqu’à » 30 mL/kg (ESICM 2025), 30 mL/kg « maximum » chez le traumatisé (SMMU/SMAAR 2023). Aucun ne fait de 30 mL/kg un objectif à atteindre coûte que coûte.', claimIds: ['lq-has25-adult', 'lq-esicm25-sepsis', 'lq-ma-smmu-trauma'] },
          { text: 'Le texte marocain se contredit pour le traumatisé crânien : PAM ≥ 80 mmHg dans le texte, « 90 si TC » sur la fiche. Notez la cible que fixe votre protocole de service.', claimIds: ['lq-ma-smmu-trauma'] },
          { text: '30 mL/kg chez un homme de 80 kg font 2 400 mL ; la fiche marocaine propose la noradrénaline dès 1 500 mL de sérum salé si la PAM reste basse, soit avant d’avoir atteint ce maximum.', claimIds: ['lq-ma-smmu-trauma'], derived: true },
        ],
      },
      worked: {
        title: 'Femme de 60 kg, pneumonie, PAM 58 mmHg et marbrures aux urgences',
        steps: [
          'Sepsis avec hypoperfusion : cristalloïdes IV dans les 3 heures, en individualisant (HAS 2025) ; 30 mL/kg feraient 1 800 mL, l’ESICM dit « jusqu’à ».',
          'Origine pulmonaire : prudence sur le volume ; réévaluation après chaque apport (marbrures, PAM, diurèse, échographie).',
          'Soluté : cristalloïde balancé (SSC 2026) ; au Maroc, le Ringer lactate, ou le sérum salé s’il manque (ESICM 2024).',
          'Hypotension persistante malgré un remplissage adapté : noradrénaline sans attendre d’avoir donné un volume fixe.',
        ],
        claimIds: ['lq-has25-adult', 'lq-esicm25-sepsis', 'rea-ssc26-crystalloids', 'lq-esicm24-choice'],
      },
      exercises: ['lqThirtyMlKg'],
      mastery: ['q-lq-rea-has-adult', 'q-lq-rea-cardiogenic', 'q-lq-rea-esicm-initial', 'q-lq-rea-trauma-pas', 'q-lq-rea-trauma-noradre', 'q-lq-rea-liberal', 'q-lq-rea-tbi-map', 'q-lq-rea-haemorrhagic'],
      reflect: ['Votre service a-t-il une échographie disponible aux urgences pour guider le remplissage ?', 'Quelle cible de PAM votre protocole fixe-t-il pour le traumatisé crânien ?'],
    },
    // ── 4 ───────────────────────────────────────────────────────────────
    {
      id: 'lq-enfant',
      title: 'L’enfant : entretien, remplissage et déshydratation',
      objectives: [
        'Calculer un volume d’entretien par la formule de Holliday-Segar',
        'Choisir le soluté d’entretien et de remplissage selon l’âge',
        'Comparer les bolus marocain (20 mL/kg), français et britannique (10 mL/kg)',
        'Conduire les plans B et C d’une déshydratation',
      ],
      jalons: [8, 9],
      pretest: ['q-lq-ped-bolus', 'q-lq-ped-holliday'],
      levels: {
        essentiel: [
          { text: 'Entretien (NICE NG29) : 100 mL/kg/j pour les 10 premiers kg, 50 mL/kg/j pour les 10 suivants, 20 mL/kg/j au-delà ; rarement plus de 2 500 mL/j chez le garçon et 2 000 mL/j chez la fille. Soluté isotonique (131 à 154 mmol/L de sodium) ; ionogramme et glycémie au départ puis au moins toutes les 24 heures. Au bloc, la SFAR 2024 parle de « règle des 4/2/1 » : c’est la même formule par heure (100 ÷ 24 ≈ 4, 50 ÷ 24 ≈ 2, 20 ÷ 24 ≈ 1 mL/kg/h).', claimIds: ['lq-nice-maintenance', 'lq-sfar24p-fluids'] },
          { text: 'Soluté peropératoire (SFAR/ADARPEF 2023) : glucosé 5 % avec au moins 4 g/L de NaCl chez le nouveau-né, isotonique balancé glucosé à 1 % chez le nourrisson et le jeune enfant, balancé isotonique au-delà de 3 ans ; les solutés hypotoniques exposent à l’hyponatrémie.', claimIds: ['te-ped-fluids-sfar'] },
          { text: 'Bolus : 10 mL/kg, au plus 250 mL, en moins de 10 minutes au bloc (SFAR 2024) ; 10 mL/kg en moins de 10 minutes de cristalloïde sans glucose pour la NICE ; 10 à 20 mL/kg en 15-20 minutes dans le sepsis de l’enfant (HAS 2025), chaque bolus suivant précédé d’une réévaluation.', claimIds: ['lq-sfar24p-fluids', 'lq-nice-bolus', 'lq-has25-child'] },
          { text: 'Guide marocain des urgences pédiatriques (2018) : choc, 20 mL/kg de sérum salé isotonique en 5 à 10 minutes, à répéter une à deux fois dans la première heure si l’amélioration est partielle ; sans réponse : catécholamines et transfert en réanimation.', claimIds: ['lq-ma-choc-enfant'] },
        ],
        clinique: [
          { text: 'Déshydratation modérée, plan B (guide marocain 2018) : SRO à la formation sanitaire sur 4 heures, volume approximatif = poids (kg) × 100 mL, plus si l’enfant en veut. Le plan B de l’OMS (publié par MSF) donne 75 mL/kg sur 4 heures.', claimIds: ['lq-ma-plan-b', 'lq-who-plans'] },
          { text: 'Déshydratation sévère, plan C (OMS, publié par MSF) : Ringer lactate IV ou intra-osseux (NaCl 0,9 % à défaut), 30 mL/kg puis 70 mL/kg ; avant 12 mois en 1 heure puis 5 heures, après 12 mois en 30 minutes puis 2 heures et demie. Surveiller la surcharge : FR augmentée de 10/min ou FC de 20/min.', claimIds: ['lq-who-plans'] },
          { text: 'Pression artérielle sous anesthésie (SFAR 2024) : PAM au-dessus de 35 mmHg avant 6 mois, de 43 mmHg de 6 mois à 2 ans, de 1,5 × âge + 40 de 2 à 10 ans.', claimIds: ['lq-sfar24p-map'] },
          { text: 'Nouveau-né et jeune nourrisson : après le cristalloïde balancé initial, les experts SFAR suggèrent l’albumine à 4 ou 5 % pour limiter le volume. Au Maroc, seule l’albumine à 20 % est commercialisée (liste AMMPS) : la conduite se décide avec le médecin et le protocole du service.', claimIds: ['lq-sfar24p-fluids', 'lq-ma-ammps-solutes'] },
        ],
        preuves: [
          { text: 'Le bolus a été réduit : la NICE est passée de 20 à 10 mL/kg en 2020, la SFAR 2024 donne 10 mL/kg au bloc, la HAS 2025 10 à 20 mL/kg dans le sepsis ; le guide marocain de 2018 garde 20 mL/kg. Le même guide écrit « 5 à 10 minutes » dans le texte et « 20 minutes » dans l’algorithme de la déshydratation sévère.', claimIds: ['lq-nice-bolus', 'lq-sfar24p-fluids', 'lq-has25-child', 'lq-ma-choc-enfant'] },
          { text: 'Plan B : 100 mL/kg (guide marocain) contre 75 mL/kg (OMS par MSF). Pour un enfant de 10 kg : 1 000 mL contre 750 mL sur 4 heures ; les deux textes disent d’en donner plus si l’enfant a soif.', claimIds: ['lq-ma-plan-b', 'lq-who-plans'], derived: true },
          { text: 'Nouveau-né : la SFAR/ADARPEF accepte un glucosé 5 % avec 4 g/L de NaCl (environ 68 mmol/L de sodium, donc hypotonique), alors que la NICE réclame dès l’entretien 131 à 154 mmol/L. Les deux textes ne visent pas la même situation (peropératoire contre entretien en salle).', claimIds: ['te-ped-fluids-sfar', 'lq-nice-maintenance'], derived: true },
        ],
      },
      worked: {
        title: 'Enfant de 14 kg, gastroentérite, déshydratation sévère et pouls filant',
        steps: [
          'Entretien théorique (Holliday-Segar) : 10 × 100 + 4 × 50 = 1 200 mL/j, soit 50 mL/h ; ce n’est pas la priorité devant un choc.',
          'Choc : bolus de cristalloïde, 20 mL/kg selon le guide marocain (280 mL), 10 mL/kg selon la NICE (140 mL) ; réévaluer après chaque bolus.',
          'Déshydratation sévère, plan C de l’OMS (plus de 12 mois) : Ringer lactate 30 mL/kg = 420 mL en 30 minutes, puis 70 mL/kg = 980 mL en 2 heures et demie.',
          'Surveiller la surcharge (FR, FC, foie), la glycémie et la diurèse ; passer à la SRO dès que l’enfant peut boire.',
        ],
        claimIds: ['lq-nice-maintenance', 'lq-ma-choc-enfant', 'lq-nice-bolus', 'lq-who-plans'],
      },
      exercises: ['lqHollidaySegar', 'lqPlanC', 'lqPedBolus'],
      mastery: ['q-lq-ped-bolus', 'q-lq-ped-holliday', 'q-lq-ped-maroc-choc', 'q-lq-ped-planb', 'q-lq-ped-planc', 'q-lq-ped-iso', 'q-lq-ped-map', 'q-lq-ped-sepsis-has'],
      reflect: ['Quel soluté d’entretien votre service pédiatrique prescrit-il, et quelle natrémie en résulte ?', 'Où est la SRO dans votre service, et qui montre aux parents comment la donner ?'],
    },
  ],
};
