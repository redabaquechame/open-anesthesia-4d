/**
 * Course « Liquides, électrolytes et équilibre acide-base », parts A and B (7 lessons, in French). Part A: solutés,
 * remplissage périopératoire de l’adulte, remplissage en réanimation, enfant. Part B: sodium, potassium, calcium-
 * magnésium-phosphore. ISPITS IAR03 (« Les solutés », si-tc3 here), IAR23 (apports liquidiens de l’enfant) and IAR24
 * (déséquilibres hydro-électrolytiques); résidanat FMPC 2021 biology items 9-13, urgences items 37, 40 and 41 and the
 * shock items; EDN item 267. Part C (acide-base, anurie, résorption, épreuves) follows. The ICU lessons « Gaz du
 * sang » and « Liquides et électrolytes » stay in the réanimation course.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/liquides.ts, plus shared claims of
 * the réanimation and terrain courses). Moroccan texts come first (AMMPS list, Ministry of Health guides 2016 and
 * 2018, SMMU/SMAAR 2023, AMAREN 2018, CNR/SMAAR 2024), then French texts (SFAR/SFMU 2021, SFAR 2024, SFAR/ADARPEF
 * 2023, HAS 2025, ANSM), then European, UK and international texts (ESICM 2024-2025, ERAS 2018, NICE NG29, WHO
 * plans, European hyponatraemia guideline 2014, Society for Endocrinology 2016, UK Kidney Association, Resuscitation
 * Council UK 2025). No French guideline exists for the electrolyte disorders of part B. Hypernatraemia (no
 * guideline anywhere) and the details of hypokalaemia replacement rest on open-access reviews, labelled as reviews.
 * Where texts disagree, the lesson says so. Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const LIQUIDES_COURSE: Course = {
  id: 'liquides',
  title: 'Liquides, électrolytes et équilibre acide-base : solutés, remplissage et électrolytes',
  summary: 'Savoir ce que contient chaque soluté et ce qui est vendu au Maroc, remplir un adulte au bloc opératoire selon son risque, remplir puis s’arrêter en réanimation, et réhydrater ou remplir un enfant, puis corriger le sodium, le potassium et le calcium : à partir des textes marocains (liste AMMPS, guides du ministère de la Santé, SMMU/SMAAR) et français (SFAR, SFMU, HAS, ANSM), comparés à l’ESICM, à la NICE et aux plans de l’OMS. Puis les troubles du sodium, du potassium, du calcium, du magnésium et du phosphore, avec les produits réellement vendus au Maroc ; l’équilibre acide-base suit dans la partie C ; le cours de réanimation garde ses leçons « Gaz du sang » et « Liquides et électrolytes ».',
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
    // ── 5 ───────────────────────────────────────────────────────────────
    {
      id: 'lq-sodium',
      title: 'Hyponatrémie et hypernatrémie',
      objectives: [
        'Classer une hyponatrémie par son chiffre et, surtout, par ses symptômes',
        'Traiter une hyponatrémie avec symptômes sévères : 150 mL de salé à 3 %, + 5 mmol/L, limites de correction',
        'Reconnaître une hypernatrémie, le patient à risque, et choisir le soluté et la vitesse de correction',
        'Corriger la natrémie d’un patient hyperglycémique (formule AMAREN)',
      ],
      jalons: [2],
      pretest: ['q-lq-na-severe-tx', 'q-lq-hyperna-shock'],
      levels: {
        essentiel: [
          { text: 'Hyponatrémie : natrémie < 135 mmol/L ; légère 130-135, modérée 125-129, profonde < 125 mmol/L (recommandation européenne 2014, reprise par la Society for Endocrinology en 2016). Aiguë si elle s’est installée en moins de 48 heures, chronique au-delà ou si l’on ne sait pas.', claimIds: ['rea-eje-hypona-def', 'lq-sfe-hypona'] },
          { text: 'Ce sont les symptômes qui décident, pas le chiffre. Sévères : vomissements, arrêt cardiorespiratoire, convulsions, coma (Glasgow ≤ 8). Modérément sévères : nausées sans vomissements, confusion, céphalées. Des symptômes sévères sont peu probables au-dessus de 130 mmol/L : chercher alors une autre cause.', claimIds: ['lq-sfe-hypona', 'rea-eje-hypona-def'] },
          { text: 'Symptômes sévères, quelle que soit la cause : 150 mL de salé hypertonique à 3 % IV en 20 minutes, natrémie contrôlée à 20 minutes, à répéter deux fois au plus jusqu’à + 5 mmol/L. Ensuite, ne pas dépasser + 10 mmol/L les premières 24 heures puis + 8 mmol/L par 24 heures (Society for Endocrinology : 10 mmol/L en 24 h ou 18 en 48 h), sous peine de myélinolyse osmotique.', claimIds: ['rea-eje-hypona-treatment', 'lq-sfe-hypona'] },
          { text: 'Hypernatrémie (revue, il n’existe pas de recommandation) : natrémie > 145 mmol/L, sévère au-delà de 155. C’est un manque d’eau. Elle touche ceux qui ne peuvent pas boire quand ils ont soif : patient intubé, troubles de conscience, nourrisson, sujet âgé. En choc, remplir d’abord au NaCl 0,9 % ou au balancé, quelle que soit la natrémie.', claimIds: ['lq-rev-hyperna'] },
        ],
        clinique: [
          { text: 'Après l’urgence, la cause : l’osmolalité et le sodium urinaires sont au centre du diagnostic étiologique (Society for Endocrinology 2016). Doser la natrémie à 6 et 12 heures puis chaque jour (recommandation européenne 2014).', claimIds: ['lq-sfe-hypona', 'rea-eje-hypona-treatment'] },
          { text: 'Hyperglycémie : le glucose attire l’eau hors des cellules et abaisse la natrémie mesurée. Protocole AMAREN : Na⁺ corrigée = Na⁺ mesurée + 1,6 × (glycémie en g/L − 1). Une natrémie « normale » chez un patient très hyperglycémique cache donc une hypernatrémie vraie.', claimIds: ['rea-ma-amaren-formulas'] },
          { text: 'Au Maroc, aucun salé à 3 % n’est vendu prêt à l’emploi (liste AMMPS). Le service le prépare à partir des ampoules de NaCl 10 % (1 g et 17 mEq par ampoule de 10 mL) : suivre le protocole écrit du service, faire recompter et étiqueter. Aucun texte marocain ouvert ne donne de recette.', claimIds: ['lq-ma-ammps-solutes', 'lq-ma-ampoules'] },
          { text: 'Hypernatrémie (revue) : chronique ou d’ancienneté inconnue, baisser de moins de 0,5 mmol/L/h (12 mmol/L par jour), limite tirée de l’enfant ; aiguë par surcharge sodée (salé hypertonique, bicarbonate), 1 à 2 mmol/L/h. Après le remplissage éventuel, apporter de l’eau : glucosé 5 % ou soluté hypotonique, et traiter la cause (fièvre, diarrhée, diurèse osmotique, diabète insipide).', claimIds: ['lq-rev-hyperna'] },
        ],
        preuves: [
          { text: '150 mL de NaCl 3 % contiennent 150 × 30 g/L = 4,5 g de NaCl, soit 4,5 g ÷ 58,44 = 77 mmol de sodium, le contenu de 4,5 ampoules de NaCl 10 % de 10 mL. Un litre de NaCl 3 % apporte 513 mmol de sodium, contre 154 pour le NaCl 0,9 %.', claimIds: ['rea-eje-hypona-treatment', 'lq-ma-ampoules'], derived: true },
          { text: 'Hypernatrémie : aucune recommandation n’existe, en France, en Europe ou au Maroc. La leçon s’appuie sur une revue coréenne en accès libre (2023), signalée comme telle. Elle montre que la limite de 0,5 mmol/L/h vient de l’enfant et qu’une correction trop lente (< 6 mmol/L par jour) est associée à plus de décès chez l’adulte de réanimation. Les formules de déficit en eau qu’elle cite ne sont pas enseignées ici : leurs articles d’origine ne sont pas en accès libre.', claimIds: ['lq-rev-hyperna'] },
          { text: 'Les deux limites de correction de l’hyponatrémie se recoupent : 10 + 8 = 18 mmol/L en 48 heures (Europe 2014) et 18 mmol/L en 48 heures (Society for Endocrinology 2016). Une remontée de 1,5 à 2 mmol/L par heure, entretenue 24 heures, ferait 36 à 48 mmol/L : bien au-delà des deux limites.', claimIds: ['rea-eje-hypona-treatment', 'lq-sfe-hypona'], derived: true },
        ],
      },
      worked: {
        title: 'Femme de 68 ans, natrémie 116 mmol/L, convulsion',
        steps: [
          'Convulsion = symptôme sévère : salé hypertonique à 3 %, 150 mL IV en 20 minutes, quelle que soit la cause, sous la responsabilité d’un senior.',
          'Natrémie à 20 minutes en lançant le deuxième bolus de 150 mL ; deux répétitions au plus, objectif + 5 mmol/L (121 mmol/L).',
          'Dès l’amélioration : arrêter l’hypertonique. Plafond à 24 h : 116 + 10 = 126 mmol/L ; à 48 h : 116 + 18 = 134 mmol/L.',
          'Natrémie à 6 et 12 heures, puis chaque jour ; osmolalité et sodium urinaires pour la cause.',
        ],
        claimIds: ['rea-eje-hypona-treatment', 'lq-sfe-hypona'],
      },
      exercises: ['lqNaLimit', 'lqNa3pct', 'lqNaCorrected'],
      mastery: ['q-lq-na-severe-tx', 'q-lq-hyperna-shock', 'q-lq-na-classify', 'q-lq-na-target', 'q-lq-na-limit48', 'q-lq-na-decide', 'q-lq-na-diag', 'q-lq-na-3pct', 'q-lq-hyperna-def', 'q-lq-hyperna-rate', 'q-lq-hyperna-risk', 'q-lq-na-glucose'],
      reflect: ['Votre service a-t-il un protocole écrit pour préparer le salé à 3 % ? Qui le prépare et qui recompte ?', 'Comment repérez-vous une hypernatrémie chez un patient intubé qui ne peut pas réclamer à boire ?'],
    },
    // ── 6 ───────────────────────────────────────────────────────────────
    {
      id: 'lq-potassium',
      title: 'Hyperkaliémie et hypokaliémie',
      objectives: [
        'Classer une hyperkaliémie (5,5 / 6,0 / 6,5 mmol/L) et reconnaître l’urgence électrique',
        'Protéger le cœur avec le calcium disponible au Maroc, puis faire rentrer et éliminer le potassium',
        'Adapter la conduite à l’enfant, au crush syndrome et à l’acidocétose',
        'Corriger une hypokaliémie sans danger : voie, dilution, débit maximal, magnésium',
      ],
      jalons: [2],
      pretest: ['q-lq-k-ecg-ca', 'q-lq-hypok-severe'],
      levels: {
        essentiel: [
          { text: 'Hyperkaliémie légère 5,5-5,9, modérée 6,0-6,4, sévère ≥ 6,5 mmol/L ; ECG continu au moins dès 6,5 ou devant des signes ECG (UK Kidney Association).', claimIds: ['rea-ukka-severity-calcium'] },
          { text: 'Signes ECG = protéger le cœur d’abord : calcium IV. Au Maroc, aucun chlorure de calcium injectable n’est vendu (liste AMMPS) : c’est le gluconate de calcium 10 %, 30 mL en 10 minutes, dose équivalente aux 10 mL de chlorure (6,8 mmol). Le calcium ne baisse pas la kaliémie.', claimIds: ['lq-ma-ammps-electrolytes', 'rea-ukka-severity-calcium', 'lq-rcuk25-k'] },
          { text: 'Faire rentrer le potassium : 10 unités d’insuline rapide avec 25 g de glucose IV dans l’hyperkaliémie modérée et sévère ; si la glycémie de départ est < 7 mmol/L, glucosé 10 % 50 mL/h pendant 5 heures ; salbutamol nébulisé 10-20 mg en complément, jamais seul dans l’hyperkaliémie sévère. Puis éliminer le potassium : dialyse si l’hyperkaliémie sévère résiste.', claimIds: ['lq-rcuk25-k', 'rea-ukka-shift'] },
          { text: 'Hypokaliémie (revue, pas de recommandation française ou européenne) : < 3,5 mEq/L ; sévère et menaçante < 2,5. Faiblesse, paralysie, iléus, ondes U et T aplaties, troubles du rythme. Entre 2,5 et 3,5, l’oral peut suffire ; sous 2,5 ou si symptômes, voie IV sous ECG continu.', claimIds: ['lq-rev-hypok'] },
        ],
        clinique: [
          { text: 'Enfant (guide marocain des urgences pédiatriques 2018) : ECG si K⁺ > 6 ; arrêt de tout apport ; salbutamol ; Kayexalate 1 g/kg per os ou en intrarectal (baisse d’environ 1 mEq/L). Si K⁺ > 7 avec signes ECG : gluconate de calcium 10 % 1 mL/kg en 5 minutes, bicarbonate 1-2 mEq/kg (1 mEq = 6 mL de bicarbonate à 1,4 %), glucosé 30 % 1 mL/kg avec insuline rapide 0,1 UI/kg.', claimIds: ['lq-ma-ped-hyperk'] },
          { text: 'Crush syndrome (SMMU/SMAAR 2023) : la kaliémie monte vite, parfois dès l’arrivée. Insuline 10 U dans 100 mL de glucosé 30 % ; calcium seulement s’il y a des signes ECG ; l’alcalinisation ne baisse pas la kaliémie en urgence ; pas de succinylcholine pour l’intubation ; épuration extrarénale si K⁺ ≥ 6,5 ou troubles du rythme.', claimIds: ['lq-ma-smmu-crush-k'] },
          { text: 'Acidocétose (protocole AMAREN) : pas d’insuline si K⁺ < 3,5 mmol/L, réhydratation seule et protocole hypokaliémie ; K⁺ > 5,5 : attendre 1 heure et refaire l’ionogramme ; 4 < K⁺ < 5 : 2 g de KCl par litre perfusé, après avoir vérifié la diurèse.', claimIds: ['lq-ma-amaren-k', 'rea-ma-amaren-insulin'] },
          { text: 'Hypokaliémie sévère (revue) : 40 mmol de KCl dans 1 L de NaCl 0,9 %, 10 mmol/h en règle, 20 mmol/h au maximum ; le NaCl 0,9 % plutôt que le glucosé 5 %, qui fait rentrer le potassium dans les cellules. Doser et corriger le magnésium, sans quoi la kaliémie remonte mal (aussi Resuscitation Council UK 2025).', claimIds: ['lq-rev-hypok', 'lq-rcuk25-k'] },
        ],
        preuves: [
          { text: 'Les textes marocains écrivent « chlorure de calcium », qui n’est pas vendu au Maroc : SMMU/SMAAR 2023 (10 mL en 10 minutes) et la fiche médicament du guide pédiatrique. Le Resuscitation Council UK 2025 prévoit justement le cas : à défaut de chlorure, 30 mL de gluconate de calcium 10 % en 10 minutes. Le gluconate Proamp contient aussi du glucoheptonate : lire la notice.', claimIds: ['lq-ma-ammps-electrolytes', 'lq-ma-smmu-crush-k', 'lq-rcuk25-k'] },
          { text: 'Bicarbonate : le guide pédiatrique marocain le propose si K⁺ > 7 avec signes ECG ; SMMU/SMAAR 2023 note que l’alcalinisation ne baisse pas la kaliémie en urgence ; l’UK Kidney Association ne le donne pas en routine ; le Resuscitation Council UK le garde pour l’arrêt cardiaque hyperkaliémique (50 mmol).', claimIds: ['lq-ma-ped-hyperk', 'lq-ma-smmu-crush-k', 'rea-ukka-shift', 'lq-rcuk25-k'] },
          { text: 'Résines : l’UK Kidney Association n’utilise plus le Resonium en routine et le Resuscitation Council UK 2025 cite le cyclosilicate de zirconium sodique, alors que le guide pédiatrique marocain garde le Kayexalate (1 g/kg, commercialisé au Maroc).', claimIds: ['rea-ukka-shift', 'lq-rcuk25-k', 'lq-ma-ped-hyperk', 'lq-ma-ammps-electrolytes'] },
          { text: '40 mmol de KCl = 40 ÷ 13,4 ≈ 3 ampoules de KCl 10 % de 10 mL (30 mL). À 10 mmol/h, le litre qui les contient passe à 250 mL/h en 4 heures ; à 20 mmol/h, en 2 heures. L’affiche AMAREN ne donne pas de palier entre 3,5 et 4 ni entre 5 et 5,5 mmol/L : le prescripteur doit trancher.', claimIds: ['lq-rev-hypok', 'lq-ma-ampoules', 'lq-ma-amaren-k'], derived: true },
        ],
      },
      worked: {
        title: 'Homme de 52 ans, dialysé, K⁺ 7,2 mmol/L, QRS larges, à Fès',
        steps: [
          'Signes ECG : calcium d’abord. Pas de chlorure de calcium au Maroc : gluconate de calcium 10 %, 30 mL IV en 10 minutes, sous scope.',
          'Insuline rapide 10 unités avec 25 g de glucose (par exemple 83 mL de glucosé 30 % ou 250 mL de glucosé 10 %) ; salbutamol nébulisé 10-20 mg en complément.',
          'Glycémie de départ < 7 mmol/L : glucosé 10 % à 50 mL/h pendant 5 heures ; glycémie régulière jusqu’à 6 heures.',
          'Kaliémie à 1, 2, 4, 6 et 24 heures ; dialyse rapide, car c’est elle qui élimine le potassium.',
        ],
        claimIds: ['lq-ma-ammps-electrolytes', 'rea-ukka-severity-calcium', 'rea-ukka-shift', 'lq-rcuk25-k'],
      },
      exercises: ['lqKclInfusion', 'lqPedHyperK'],
      mastery: ['q-lq-k-ecg-ca', 'q-lq-hypok-severe', 'q-lq-k-insulin', 'q-lq-k-salbutamol', 'q-lq-k-crush-bicarb', 'q-lq-k-crush-sux', 'q-lq-k-eer', 'q-lq-k-child', 'q-lq-k-dka', 'q-lq-hypok-fluid', 'q-lq-hypok-mg', 'q-lq-hypok-ecg'],
      reflect: ['Où sont rangés le gluconate de calcium et l’insuline rapide dans votre salle ? Combien de temps faut-il pour les avoir ?', 'Votre service a-t-il une règle écrite de débit maximal de KCl sur voie périphérique ?'],
    },
    // ── 7 ───────────────────────────────────────────────────────────────
    {
      id: 'lq-calcium',
      title: 'Calcium, magnésium, phosphore et syndrome de renutrition',
      objectives: [
        'Reconnaître une hypocalcémie aiguë (après thyroïdectomie, transfusion massive) et la traiter au gluconate',
        'Reconnaître une hypercalcémie grave et la traiter d’abord par le sérum salé',
        'Penser au magnésium quand le calcium ou le potassium ne remontent pas',
        'Prévenir et dépister le syndrome de renutrition et l’hypophosphatémie en réanimation',
      ],
      jalons: [2],
      pretest: ['q-lq-ca-thyroid', 'q-lq-phos-refeed'],
      levels: {
        essentiel: [
          { text: 'Hypocalcémie aiguë (Society for Endocrinology 2016) : symptômes en général sous 1,9 mmol/L de calcémie corrigée, selon la vitesse de la baisse : paresthésies autour de la bouche et des doigts, Trousseau, Chvostek, tétanie, laryngospasme, QT long, troubles du rythme, convulsions. Cause hospitalière la plus fréquente : la thyroïdectomie totale ; aussi pancréatite, rhabdomyolyse, transfusion massive.', claimIds: ['lq-sfe-hypoca'] },
          { text: 'Forme sévère (< 1,9 mmol/L et/ou symptômes) = urgence : 10 à 20 mL de gluconate de calcium 10 % dans 50 à 100 mL de glucosé 5 %, IV en 10 minutes sous ECG, à répéter jusqu’à disparition des symptômes, puis perfusion. Le chlorure de calcium ne passe que par voie centrale, et il n’est pas vendu au Maroc.', claimIds: ['lq-sfe-hypoca', 'lq-ma-ammps-electrolytes'] },
          { text: 'Hypercalcémie (Society for Endocrinology 2016) : > 3,5 mmol/L = correction urgente (troubles du rythme, coma). Polyurie, soif, nausées, constipation, confusion, QT court. D’abord du NaCl 0,9 % IV, 4 à 6 litres en 24 heures ; puis bisphosphonate IV si besoin.', claimIds: ['lq-sfe-hyperca'] },
          { text: 'Syndrome de renutrition (CNR/SMAAR 2024) : quand on renourrit un patient dénutri ou à jeun depuis longtemps, phosphate, potassium et magnésium chutent ; tout patient de réanimation est à risque, et le glucosé 5 % de dilution des médicaments peut suffire. Électrolytes au moins une fois par jour les 3 premiers jours, thiamine 200 à 300 mg IV si haut risque.', claimIds: ['lq-ma-refeeding'] },
        ],
        clinique: [
          { text: 'Si la phosphatémie, normale à l’admission (> 0,70 mmol/L), passe sous 0,65 mmol/L ou baisse de plus de 0,16 mmol/L : électrolytes et thiamine IV, ECG, ionogrammes répétés, 0 à 500 kcal/j pendant 48 heures puis 25, 50, 75 et 100 % de la cible sur 72 heures (CNR/SMAAR 2024). L’hypophosphatémie peut aussi faire échouer un sevrage ventilatoire.', claimIds: ['lq-ma-refeeding'] },
          { text: 'Magnésium : un déficit empêche de corriger le calcium et le potassium. Hypocalcémie liée à une hypomagnésémie : magnésium IV 24 mmol par 24 heures, soit 6 g de sulfate de magnésium dans 500 mL (Society for Endocrinology) ; hypokaliémie : corriger le magnésium en même temps (Resuscitation Council UK 2025).', claimIds: ['lq-sfe-hypoca', 'lq-rcuk25-k'] },
          { text: 'Hypercalcémie : 90 % des cas sont une hyperparathyroïdie primaire ou un cancer. Surveiller la surcharge chez l’insuffisant rénal et le sujet âgé ; le furosémide ne sert qu’en cas de surcharge, il ne baisse pas la calcémie. Acide zolédronique 4 mg en 15 minutes : effet maximal en 2 à 4 jours.', claimIds: ['lq-sfe-hyperca'] },
          { text: 'Au Maroc (liste AMMPS) : gluconate de calcium Proamp 10 %, sulfate de magnésium Proamp à 0,15 g/mL (15 %), Phocytan (glucose-1-phosphate, 0,66 mmol/mL) sont commercialisés ; ni chlorure de calcium ni phosphate de potassium injectables.', claimIds: ['lq-ma-ammps-electrolytes'] },
        ],
        preuves: [
          { text: '6 g de sulfate de magnésium = 6 ÷ 0,15 = 40 mL de la solution marocaine à 15 %, soit 4 ampoules de 10 mL (la Society for Endocrinology utilise une solution à 20 % : 30 mL). Le volume change avec la concentration : lire l’étiquette.', claimIds: ['lq-sfe-hypoca', 'lq-ma-ammps-electrolytes'], derived: true },
          { text: 'Aucun texte ouvert ne donne de dose de phosphate IV : la leçon n’en enseigne pas. Elle ne donne pas non plus de formule de calcémie corrigée, faute d’article d’origine ouvert ; les seuils de la Society for Endocrinology s’entendent en calcémie ajustée sur l’albumine, comme le laboratoire la rend.', claimIds: ['lq-ma-refeeding', 'lq-sfe-hypoca'] },
          { text: 'Le crush syndrome (SMMU/SMAAR 2023) associe hyperkaliémie, hyperphosphorémie, hypocalcémie et acidose : une hypocalcémie y est fréquente, mais le calcium n’y est recommandé que devant des signes ECG d’hyperkaliémie.', claimIds: ['lq-ma-smmu-crush-k'] },
        ],
      },
      worked: {
        title: 'Femme de 41 ans, lendemain de thyroïdectomie totale, fourmillements des lèvres, calcémie 1,72 mmol/L',
        steps: [
          'Symptômes et calcémie < 1,9 mmol/L : hypocalcémie sévère, urgence.',
          'Gluconate de calcium 10 %, 10 à 20 mL dans 50 à 100 mL de glucosé 5 %, IV en 10 minutes sous ECG ; répéter si les symptômes persistent.',
          'Puis 100 mL de gluconate 10 % (10 ampoules) dans 1 L de sérum salé ou de glucosé 5 %, à 50-100 mL/h, à adapter à la calcémie.',
          'Doser le magnésium ; le traitement de fond (alfacalcidol ou calcitriol) relève du médecin.',
        ],
        claimIds: ['lq-sfe-hypoca'],
      },
      exercises: ['lqMgSO4'],
      mastery: ['q-lq-ca-thyroid', 'q-lq-phos-refeed', 'q-lq-ca-cacl2', 'q-lq-ca-transfusion', 'q-lq-hyperca-urgent', 'q-lq-hyperca-furo', 'q-lq-hyperca-cause', 'q-lq-phos-g5', 'q-lq-phos-wean', 'q-lq-mg-hypoca'],
      reflect: ['Après une thyroïdectomie, qui surveille les signes d’hypocalcémie dans votre service, et à quelle heure est dosée la calcémie ?', 'Quels patients de votre réanimation remplissent les critères de risque de renutrition aujourd’hui ?'],
    },
  ],
};
