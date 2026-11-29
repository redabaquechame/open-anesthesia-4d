/**
 * Course 3 — intravenous anaesthesia (6 lessons, in French): pharmacokinetics, propofol, the other
 * hypnotics, opioids, target-controlled infusion and depth monitoring.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/iv.ts, generated from the
 * dossier of opened sources). Doses are those of the cited labels and guidelines: they differ between
 * countries, so the course tells the learner to follow the label of the product in use.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const IV_COURSE: Course = {
  id: 'iv',
  title: 'L’anesthésie intraveineuse',
  summary: 'De la pharmacocinétique à l’AIVOC : propofol et autres hypnotiques, opioïdes, profondeur d’anesthésie et sécurité des perfusions.',
  tracks: ['IAR', 'MAR'],
  ispits: ['s3-pharmacologie', 's3-techniques', 's12-pharmacologie'],
  lessons: [
    {
      id: 'iv-pk',
      title: 'Pharmacocinétique : compartiments, charge et entretien',
      objectives: [
        'Décrire un modèle à compartiments et le rôle de ke0',
        'Calculer une dose de charge, un bolus complémentaire et un débit d’entretien',
        'Expliquer la demi-vie contextuelle et pourquoi elle diffère de la demi-vie d’élimination',
      ],
      jalons: [6],
      pretest: ['q-iv-pk-model', 'q-iv-pk-ctx', 'q-iv-pk-load'],
      levels: {
        essentiel: [
          { text: 'Les anesthésiques intraveineux se décrivent par des modèles à deux ou trois compartiments : un compartiment central, un ou deux compartiments périphériques, et des clairances. Un compartiment « effet », relié par la constante ke0, explique le délai entre la concentration plasmatique et l’effet.', claimIds: ['iv-pk-compartments-ke0'] },
          { text: 'La demi-vie contextuelle est le temps pour que la concentration plasmatique baisse de 50 % après l’arrêt d’une perfusion qui la maintenait constante ; le « contexte » est la durée de la perfusion. Elle diffère nettement de la demi-vie d’élimination.', claimIds: ['iv-pk-context-sensitive-half-time'] },
          { text: 'Le rémifentanil est hydrolysé par des estérases du sang et des tissus ; sa demi-vie contextuelle est d’environ 3 à 6 min et ne s’allonge pas avec la durée de la perfusion.', claimIds: ['iv-remifentanil-esterase-metabolism'] },
        ],
        clinique: [
          { text: 'Dose de charge = concentration cible × volume central. Bolus complémentaire = (nouvelle concentration − concentration actuelle) × volume central. Débit d’entretien à l’état d’équilibre = concentration × clairance.', claimIds: ['iv-pk-loading-maintenance-formulas'] },
          { text: 'Une perfusion de propofol à débit fixe, sans bolus, fait monter les concentrations très lentement : l’état d’équilibre n’est approché qu’après plusieurs heures. Le rémifentanil atteint environ 75 % de l’équilibre en 5 min.', claimIds: ['iv-pk-fixed-rate-accumulation'] },
          { text: 'Plus ke0 est élevé, plus l’équilibre entre le plasma et le cerveau est rapide : c’est une constante de vitesse (min⁻¹).', claimIds: ['iv-pk-compartments-ke0'], derived: true },
        ],
        preuves: [
          { text: 'Avec CL1 = k10 × V1, CL2 = k12 × V1, CL3 = k13 × V1, V2 = CL2 ÷ k21 et V3 = CL3 ÷ k31, les trois volumes et les trois clairances décrivent le modèle à trois compartiments.', claimIds: ['iv-pk-compartments-ke0'] },
          { text: 'Les formules de charge et d’entretien sont une simplification : pour un médicament à plusieurs compartiments, la dose de charge réelle dépasse Cp × Vc, car le médicament se distribue aussi vers les compartiments périphériques. Elles sont tirées d’un tutoriel pédagogique, pas d’une recommandation.', claimIds: ['iv-pk-loading-maintenance-formulas'], derived: true },
          { text: 'Dans l’atelier, le modèle du simulateur mesure le temps pour que la concentration au site d’effet diminue de moitié après 10, 60 et 240 minutes de perfusion : il s’allonge avec la durée. Ce n’est pas la demi-vie contextuelle plasmatique définie plus haut, mais elle illustre la même idée.', claimIds: ['iv-pk-context-sensitive-half-time'], derived: true },
        ],
      },
      worked: {
        title: 'Charge et entretien pour une cible de 3 µg/mL',
        steps: [
          'Médicament fictif : volume central 15 L ; clairance 1,8 L/min ; cible 3 µg/mL (= 3 mg/L).',
          'Dose de charge : 3 × 15 = 45 mg.',
          'Débit d’entretien à l’équilibre : 3 × 1,8 = 5,4 mg/min.',
          'Pour passer de 3 à 4 µg/mL : bolus complémentaire (4 − 3) × 15 = 15 mg, puis entretien 4 × 1,8 = 7,2 mg/min. Ces chiffres sont des exemples de calcul, pas des posologies.',
        ],
        claimIds: ['iv-pk-loading-maintenance-formulas'],
      },
      exercises: ['ivLoading', 'ivTopUp', 'ivMaintenance'],
      lab: 'iv-duration',
      mastery: ['q-iv-pk-model', 'q-iv-pk-ctx', 'q-iv-pk-load', 'q-iv-pk-ke0', 'q-iv-pk-fixed', 'q-iv-pk-remi', 'q-iv-pk-maint'],
      reflect: ['Quelle perfusion utilisez-vous longtemps, et que devient son délai de réveil ?', 'Quelle unité utilisez-vous pour programmer une pompe, et comment la vérifiez-vous ?'],
    },
    {
      id: 'iv-propofol',
      title: 'Le propofol',
      objectives: [
        'Citer les effets hémodynamiques et respiratoires et les contre-indications',
        'Adapter la dose à l’âge, au poids et à l’état du patient',
        'Appliquer les règles d’asepsie et connaître le syndrome de perfusion',
      ],
      jalons: [6, 8, 9],
      pretest: ['q-iv-prop-hemo', 'q-iv-prop-asepsis', 'q-iv-prop-age'],
      levels: {
        essentiel: [
          { text: 'Le propofol agirait par modulation positive de la fonction inhibitrice du GABA sur les récepteurs GABA-A ; le mécanisme des anesthésiques généraux reste mal compris.', claimIds: ['iv-propofol-mechanism'] },
          { text: 'À l’induction en ventilation spontanée, il provoque surtout une hypotension artérielle, parfois supérieure à 30 %, avec peu de variation de la fréquence cardiaque ; la ventilation en pression positive et les opioïdes accentuent la baisse du débit cardiaque. L’apnée est fréquente : après 2 à 2,5 mg/kg, elle dépasse 60 secondes chez 12 % des adultes.', claimIds: ['iv-propofol-haemodynamic-respiratory'] },
          { text: 'L’émulsion de propofol permet la croissance microbienne : désinfectez le bouchon, prélevez dès l’ouverture, étiquetez avec la date et l’heure, un seul patient par flacon, et jetez seringue, tubulures et reliquat à la fin de l’acte, ou au plus tard à 12 heures.', claimIds: ['iv-propofol-asepsis'] },
        ],
        clinique: [
          { text: 'La notice française conseille d’administrer environ 40 mg toutes les 10 secondes jusqu’à la perte de conscience (environ 20 mg chez l’ASA III-IV, moins de 1,5 mg/kg chez l’ASA IV) ; la plupart des patients de moins de 55 ans nécessitent 1,5 à 2,5 mg/kg. Réduire la dose chez le sujet âgé, sans dépasser 1,5 mg/kg après 75 ans.', claimIds: ['iv-propofol-induction-adult-fr'] },
          { text: 'La notice américaine donne 2 à 2,5 mg/kg avant 65 ans (ASA I-II) et environ 1 à 1,5 mg/kg chez le sujet âgé, affaibli ou ASA III-IV, titrés sur la réponse clinique.', claimIds: ['iv-propofol-induction-adult-us'] },
          { text: 'Contre-indications : hypersensibilité au propofol ou à un excipient, allergie à l’arachide ou au soja (notice française), sédation en réanimation avant 16 ans ; l’allaitement n’est pas recommandé.', claimIds: ['iv-propofol-contraindications-fr'] },
          { text: 'Le syndrome de perfusion du propofol, parfois mortel, survient surtout en sédation prolongée : acidose métabolique, rhabdomyolyse, hyperkaliémie, insuffisance cardiaque rapide. En sédation de réanimation, on ne dépasse pas si possible 4 mg/kg/h et on arrête dès les premiers signes.', claimIds: ['iv-propofol-infusion-syndrome'] },
        ],
        preuves: [
          { text: 'Les doses sont proches mais pas identiques selon les notices, et les seuils du syndrome de perfusion varient (4, 5 ou 6 mg/kg/h selon la source) : suivez la notice du produit utilisé et titrez sur l’effet.', claimIds: ['iv-propofol-induction-adult-fr', 'iv-propofol-induction-adult-us', 'iv-propofol-infusion-syndrome'], derived: true },
          { text: 'Les sources divergent sur l’allergie : œuf et soja (notice américaine), arachide et soja (notice française). Retenez la contre-indication de la notice du produit utilisé.', claimIds: ['iv-propofol-contraindications-fr'], derived: true },
          { text: 'Dans l’atelier, une même dose par kilo donne des concentrations très différentes selon le patient : c’est un résultat du modèle de population d’Eleveld, pas une posologie. La notice américaine donne d’ailleurs des doses plus basses chez le sujet âgé ou ASA III-IV.', claimIds: ['iv-propofol-induction-adult-us'], derived: true },
        ],
      },
      worked: {
        title: 'Du mg/kg au volume de propofol à 10 mg/mL',
        steps: [
          'Exemple de calcul, pas une posologie : patient de 80 kg, 1,5 mg/kg ; flacon à 10 mg/mL (notice française).',
          'Dose : 1,5 × 80 = 120 mg.',
          'Volume : 120 ÷ 10 = 12 mL, injectés par paliers d’environ 40 mg (4 mL) toutes les 10 secondes jusqu’à la narcose.',
          'Si le patient a plus de 75 ans, la dose totale ne doit pas dépasser 1,5 mg/kg : on s’arrête avant d’avoir tout injecté si la narcose est obtenue.',
        ],
        claimIds: ['iv-propofol-induction-adult-fr'],
      },
      exercises: ['ivPropofolVolume'],
      lab: 'iv-dosing',
      mastery: ['q-iv-prop-hemo', 'q-iv-prop-asepsis', 'q-iv-prop-age', 'q-iv-prop-pris', 'q-iv-prop-allergy', 'q-iv-prop-apnoea', 'q-iv-prop-sources', 'q-iv-prop-step'],
      reflect: ['Comment dosez-vous le propofol chez le patient âgé de votre service ?', 'Que faites-vous d’un flacon ouvert à la fin du programme ?'],
    },
    {
      id: 'iv-hypnotiques',
      title: 'Étomidate, kétamine, thiopental et midazolam',
      objectives: [
        'Choisir un hypnotique selon la situation hémodynamique',
        'Citer les dangers propres à chaque agent',
        'Appliquer les titrations de sécurité du midazolam',
      ],
      jalons: [6, 8],
      pretest: ['q-iv-hyp-etomidate', 'q-iv-hyp-ketamine', 'q-iv-hyp-thio'],
      levels: {
        essentiel: [
          { text: 'L’étomidate a peu ou pas d’effet hémodynamique jusqu’à 0,6 mg/kg chez le patient atteint de maladie cardiovasculaire sévère (chez le sujet âgé, surtout hypertendu, des baisses sont possibles) ; il provoque des myoclonies (environ 32 %) et une douleur veineuse (environ 20 %), et n’a pas d’effet analgésique.', claimIds: ['iv-etomidate-effects'] },
          { text: 'La kétamine produit une anesthésie dissociative avec analgésie profonde et stimulation cardiovasculaire ; c’est un puissant bronchodilatateur. Elle élève habituellement les pressions de 10 à 50 %.', claimIds: ['iv-ketamine-mechanism-profile', 'iv-ketamine-haemodynamics-emergence'] },
          { text: 'Le thiopental provoque l’hypnose en 30 à 40 secondes, sans analgésie, avec dépression respiratoire et baisse du débit cardiaque ; sa demi-vie d’élimination est de 9 à 11 heures.', claimIds: ['iv-thiopental-pharmacology-hazards'] },
        ],
        clinique: [
          { text: 'Une dose d’induction d’étomidate abaisse le cortisol et l’aldostérone pendant 6 à 8 heures : évitez les doses répétées et la perfusion, et restez prudent en cas de sepsis.', claimIds: ['iv-etomidate-adrenal-suppression'] },
          { text: 'Chez 2 365 adultes en état critique intubés en urgence, la kétamine n’a pas réduit la mortalité à 28 jours par rapport à l’étomidate (28,1 % contre 29,1 %), et le collapsus cardiovasculaire a été plus fréquent avec la kétamine (22,1 % contre 17,0 %).', claimIds: ['iv-etomidate-vs-ketamine-critically-ill'] },
          { text: 'La kétamine est contre-indiquée en cas d’hypertension artérielle et d’insuffisance cardiaque sévère (notice française). Un délire de réveil survient chez environ 12 % des patients ; une benzodiazépine et l’absence de stimulation au réveil le réduisent.', claimIds: ['iv-ketamine-contraindications-fr', 'iv-ketamine-haemodynamics-emergence'] },
          { text: 'Le thiopental est contre-indiqué (notice britannique) en cas d’hypersensibilité aux barbituriques ou aux excipients, d’obstruction respiratoire, d’asthme aigu, de choc sévère et de dystrophie myotonique ; tout barbiturique l’est en cas de porphyrie. L’extravasation peut provoquer une nécrose, l’injection intra-artérielle un artériospasme avec gangrène.', claimIds: ['iv-thiopental-contraindications', 'iv-thiopental-pharmacology-hazards'] },
          { text: 'Le midazolam peut provoquer dépression respiratoire, obstruction des voies aériennes et apnée, fortement potentialisées par les opioïdes ; son antagoniste, le flumazénil, doit être immédiatement disponible.', claimIds: ['iv-midazolam-respiratory-haemodynamic-safety'] },
        ],
        preuves: [
          { text: 'Doses des notices : étomidate 0,25 à 0,40 mg/kg en IV lente (0,15 à 0,20 chez le sujet âgé) en France ; kétamine IV 1 à 4,5 mg/kg (2 mg/kg en moyenne) injectés en 60 s, forme à 100 mg/mL à diluer avant l’usage intraveineux (notice américaine) ; thiopental 3 à 5 mg/kg (notice française), en règle générale pas plus de 1 g au total ; midazolam en induction (et non en sédation), notice française : adulte prémédiqué de moins de 60 ans 0,15 à 0,2 mg/kg en titration, après 60 ans ou chez le sujet fragile 0,05 à 0,15 mg/kg, chaque fraction inférieure à 5 mg avec 2 minutes entre les paliers.', claimIds: ['iv-etomidate-induction-dose-fr', 'iv-ketamine-dose-us', 'iv-thiopental-induction-dose-fr', 'iv-midazolam-induction-fr'] },
          { text: 'Sédation pour un acte, notice américaine du midazolam : au plus 2,5 mg en au moins 2 min avant 60 ans, au plus 1,5 mg après 60 ans ou chez le sujet fragile ; réduire d’environ 30 % ou d’au moins 50 % en cas d’autres dépresseurs du système nerveux central.', claimIds: ['iv-midazolam-sedation-titration-us'] },
          { text: 'Ces doses diffèrent d’une notice à l’autre : elles montrent un ordre de grandeur et une prudence, pas une prescription. Suivez la notice du produit utilisé.', claimIds: ['iv-etomidate-induction-dose-fr', 'iv-midazolam-induction-fr'], derived: true },
        ],
      },
      worked: {
        title: 'Titrer le midazolam chez un patient de 70 ans',
        steps: [
          'Notice américaine, sédation pour un acte, 60 ans et plus : pas plus de 1,5 mg en au moins 2 minutes.',
          'On attend au moins 2 minutes et on réévalue la sédation et la ventilation.',
          'Paliers suivants : au plus 1 mg par 2 minutes ; une dose totale supérieure à 3,5 mg est rarement nécessaire.',
          'Avec d’autres dépresseurs du système nerveux central, la dose est réduite d’au moins 50 % (60 ans et plus) ; le flumazénil reste à portée de main.',
        ],
        claimIds: ['iv-midazolam-sedation-titration-us', 'iv-midazolam-respiratory-haemodynamic-safety'],
      },
      exercises: [],
      task: { module: 'M9', text: 'Dans la salle des crises, repérez dans chaque scénario quel hypnotique aurait été le plus dangereux à l’induction, et pourquoi.' },
      mastery: ['q-iv-hyp-etomidate', 'q-iv-hyp-ketamine', 'q-iv-hyp-thio', 'q-iv-hyp-adrenal', 'q-iv-hyp-hta', 'q-iv-hyp-intra-art', 'q-iv-hyp-midaz', 'q-iv-hyp-critical'],
      reflect: ['Quel hypnotique utilisez-vous chez le patient en état de choc, et pourquoi ?', 'Où est le flumazénil dans votre salle ?'],
    },
    {
      id: 'iv-opioides',
      title: 'Opioïdes : fentanyl, rémifentanil et naloxone',
      objectives: [
        'Reconnaître la rigidité thoracique et la traiter',
        'Organiser le relais antalgique après un rémifentanil',
        'Diluer et titrer la naloxone',
      ],
      jalons: [6, 8, 12],
      pretest: ['q-iv-opi-rigidity', 'q-iv-opi-remi-relay', 'q-iv-opi-naloxone-dil'],
      levels: {
        essentiel: [
          { text: 'Le fentanyl peut provoquer une rigidité musculaire, en particulier des muscles respiratoires, liée à la dose et à la vitesse d’injection. Elle est réduite par au plus un quart de la dose paralysante d’un curare non dépolarisant donné juste avant, ou par une dose paralysante complète donnée après la perte du réflexe ciliaire ou simultanément.', claimIds: ['iv-opioid-muscle-rigidity'] },
          { text: 'Le rémifentanil peut provoquer une rigidité thoracique empêchant la ventilation après un bolus de plus de 1 µg/kg en 30 à 60 s ou une perfusion de plus de 0,1 µg/kg/min. Elle peut aussi survenir avec des bolus plus petits pendant une perfusion. Elle cède en quelques minutes en réduisant ou arrêtant la perfusion ; si le pronostic vital est engagé, on donne un curare d’action rapide ou de la naloxone.', claimIds: ['iv-remifentanil-rigidity-apnoea'] },
          { text: 'Aucune analgésie du rémifentanil ne persiste 5 à 10 minutes après l’arrêt : si une douleur postopératoire est attendue, donnez le relais antalgique avant l’arrêt.', claimIds: ['iv-remifentanil-transition-analgesia'] },
        ],
        clinique: [
          { text: 'Fentanyl en complément de l’anesthésie générale (notice américaine, adulte) : faible dose 2 µg/kg (chirurgie mineure douloureuse), dose modérée 2 à 20 µg/kg (chirurgie majeure ; ventilation et surveillance postopératoire étroites), forte dose 20 à 50 µg/kg (chirurgie cardiaque ou complexe et longue ; ventilation postopératoire à prévoir). Chez le sujet âgé, commencer par le bas de la fourchette. La dépression respiratoire est maximale 5 à 15 min après une dose ; l’analgésie dure 30 à 60 min.', claimIds: ['iv-fentanyl-dose-us'] },
          { text: 'Rémifentanil : jamais comme seul agent d’induction ; perfusion avec un dispositif adapté ; bolus de 1 µg/kg facultatif à l’induction si l’intubation survient moins de 8 min après le début, puis seulement pendant l’entretien ; doses initiales diminuées de moitié après 65 ans ; chez l’obèse (plus de 30 % au-dessus du poids idéal), dose calculée sur le poids idéal.', claimIds: ['iv-remifentanil-adult-dose', 'iv-remifentanil-elderly-obese'] },
          { text: 'Le rémifentanil est contre-indiqué par voie péridurale ou intrathécale (glycine). Injectez-le au plus près du cathéter veineux, purgez la tubulure à l’arrêt et ne l’administrez pas dans la même tubulure que du sang.', claimIds: ['iv-remifentanil-contraindications-line'] },
          { text: 'Naloxone en anesthésie (notice française) : 1 à 2 µg/kg IV, en diluant une ampoule de 0,4 mg dans 9 mL de sérum physiologique (0,04 mg/mL), à renouveler à quelques minutes d’intervalle ; des réinjections ou une perfusion évitent la remorphinisation.', claimIds: ['iv-naloxone-anaesthesia-fr'] },
        ],
        preuves: [
          { text: 'Notice américaine, dépression morphinique postopératoire : naloxone par doses de 0,1 à 0,2 mg IV toutes les 2 à 3 min jusqu’à une ventilation et une vigilance satisfaisantes sans douleur importante. Sa durée d’action est plus courte que celle de certains opioïdes : des réinjections sont possibles.', claimIds: ['iv-naloxone-postoperative-us'] },
          { text: 'Volume de naloxone = dose en µg ÷ concentration en µg/mL. À 0,04 mg/mL (40 µg/mL), 1,5 µg/kg chez 70 kg donnent 105 µg, soit 2,6 mL.', claimIds: ['iv-naloxone-anaesthesia-fr'], derived: true },
          { text: 'Débit de pompe (mL/h) = dose (µg/kg/min) × poids (kg) × 60 ÷ concentration (µg/mL) ; le calcul ne remplace ni la notice ni le protocole du service.', claimIds: ['iv-remifentanil-adult-dose'], derived: true },
        ],
      },
      worked: {
        title: 'De la naloxone diluée au volume à injecter',
        steps: [
          'Une ampoule de 0,4 mg dans 10 mL au total : 0,4 mg ÷ 10 mL = 0,04 mg/mL = 40 µg/mL.',
          'Patient de 70 kg, 1,5 µg/kg : 1,5 × 70 = 105 µg.',
          'Volume : 105 ÷ 40 = environ 2,6 mL.',
          'On réévalue la ventilation et la vigilance, car l’effet dure environ 30 minutes : surveiller le risque de remorphinisation.',
        ],
        claimIds: ['iv-naloxone-anaesthesia-fr'],
      },
      exercises: ['ivNaloxone', 'ivRemiRate'],
      task: { module: 'M5', text: 'Dans la salle de curarisation, observez comment le bloc neuromusculaire modifie la ventilation, puis revenez ici pour décrire le traitement d’une rigidité thoracique.' },
      mastery: ['q-iv-opi-rigidity', 'q-iv-opi-remi-relay', 'q-iv-opi-naloxone-dil', 'q-iv-opi-remi-neuraxial', 'q-iv-opi-remi-solo', 'q-iv-opi-fent-peak', 'q-iv-opi-remi-obese', 'q-iv-opi-naloxone-dur'],
      reflect: ['Qui prescrit le relais antalgique avant l’arrêt du rémifentanil dans votre service ?', 'Où se trouve la naloxone et comment la diluez-vous ?'],
    },
    {
      id: 'iv-aivoc',
      title: 'L’AIVOC : cibles, modèles et sécurité',
      objectives: [
        'Distinguer cible plasmatique et cible au site d’effet',
        'Choisir une cible et connaître les limites des modèles',
        'Monter une ligne de perfusion sûre',
      ],
      jalons: [6, 8, 9],
      pretest: ['q-iv-tci-effect', 'q-iv-tci-limits', 'q-iv-tci-line'],
      levels: {
        essentiel: [
          { text: 'Une pompe d’AIVOC utilise un modèle pharmacocinétique et les caractéristiques du patient pour atteindre une concentration cible plasmatique ou au site d’effet (cerveau).', claimIds: ['iv-tci-plasma-vs-effect-site'] },
          { text: 'En mode site d’effet, augmenter la cible déclenche un bolus qui élève la concentration plasmatique au-dessus de la cible pour accélérer l’équilibre avec le cerveau ; la diminuer suspend la perfusion jusqu’à ce que la concentration estimée ait baissé.', claimIds: ['iv-tci-plasma-vs-effect-site'] },
          { text: 'Aucune concentration ne convient à tous les patients : titrez sur l’effet. Les cibles dépendent du modèle utilisé.', claimIds: ['iv-tci-propofol-targets-siva'] },
        ],
        clinique: [
          { text: 'Cibles habituelles de propofol chez l’adulte jeune ou d’âge moyen en bonne santé : induction rapide 4 à 6 µg/mL (plasmatique avec le modèle de Marsh, au site d’effet avec Schnider) ; entretien 3 à 6 µg/mL sans opioïde, 2,5 à 4 µg/mL avec opioïde ; cibles plus basses chez le sujet âgé, fragile ou en mauvais état.', claimIds: ['iv-tci-propofol-targets-siva'] },
          { text: 'Notice française : cible sanguine de 4 à 8 µg/mL ou au site d’action de 2,5 à 4 µg/mL pour l’induction avant 55 ans ; ne pas dépasser 2,5 µg/mL après 75 ans ; mode site d’action non recommandé en ASA IV. La concentration prédite au réveil se situe habituellement entre 1 et 2 µg/mL.', claimIds: ['iv-tci-propofol-induction-targets-fr', 'iv-tci-propofol-maintenance-wake-fr'] },
          { text: 'AIVOC de rémifentanil (adulte ventilé avec un hypnotique, modèle de Minto, notice britannique) : 3 à 8 ng/mL suffisent en général, jusqu’à 15 ng/mL pour les actes très stimulants ; après 65 ans, cible initiale de 1,5 à 4 ng/mL ; la ventilation spontanée réapparaît probablement vers 1 à 2 ng/mL.', claimIds: ['iv-tci-remifentanil-targets'] },
          { text: 'Les modèles de Marsh et de Schnider s’appliquent surtout à l’adulte en bonne santé ; prudence en ASA III à V, chez le sujet âgé et obèse. Les pompes avec le modèle de Marsh acceptent au plus 150 kg ; avec Schnider, un IMC inférieur à 35 kg/m² (femme) ou 42 kg/m² (homme).', claimIds: ['iv-tci-model-limits'] },
        ],
        preuves: [
          { text: 'Le modèle de Marsh initial n’avait pas de ke0 ; les versions ultérieures du Diprifusor ont ajouté 0,26 min⁻¹ pour afficher une concentration au site d’effet, tandis que des pompes « ouvertes » récentes utilisent un ke0 plus rapide (par exemple 1,2 min⁻¹). La même cible au site d’effet donne donc des doses de charge très différentes : sachez quel ke0 votre pompe utilise.', claimIds: ['iv-tci-marsh-diprifusor-ke0'] },
          { text: 'Les concentrations mesurées et prédites diffèrent en général de moins de 25 %, davantage hors de la population du modèle : une concentration affichée est une estimation, pas une mesure.', claimIds: ['iv-tci-model-limits'] },
          { text: 'Ligne de perfusion : connexions Luer-lock aux deux extrémités, valve anti-siphon sur les lignes de médicaments, valve anti-retour sur toute ligne de soluté, raccord au plus près du patient, pompe programmée seulement après mise en place de la seringue, voie veineuse visible chaque fois que possible.', claimIds: ['iv-tiva-infusion-set-safety'] },
        ],
      },
      worked: {
        title: 'Choisir une cible chez trois patients',
        steps: [
          'Adulte de 35 ans en bonne santé, avec opioïde : entretien visé 2,5 à 4 µg/mL, induction jusqu’à 4 à 6 µg/mL si rapide.',
          'Patient de 80 ans : cibles plus basses ; à l’induction, pas plus de 2,5 µg/mL après 75 ans (notice française) ; commencer bas et monter par petits paliers, par exemple de 0,5 µg/mL.',
          'Patient de 160 kg : le modèle de Marsh n’accepte que 150 kg ; Schnider dépend de l’IMC : chez l’obèse, titrer sur l’effet avec l’EEG traité.',
          'Dans les trois cas, la cible est un point de départ à ajuster sur l’effet clinique.',
        ],
        claimIds: ['iv-tci-propofol-targets-siva', 'iv-tci-propofol-induction-targets-fr', 'iv-tci-model-limits'],
      },
      exercises: ['ivTopUp', 'ivMaintenance'],
      task: { module: 'M4', text: 'Dans la salle AIVOC, comparez les modèles de Marsh, Schnider et Eleveld chez le même patient : quelles concentrations au site d’effet obtenez-vous pour le même bolus ?' },
      mastery: ['q-iv-tci-effect', 'q-iv-tci-limits', 'q-iv-tci-line', 'q-iv-tci-ke0', 'q-iv-tci-elderly', 'q-iv-tci-wake', 'q-iv-tci-remi', 'q-iv-tci-spont'],
      reflect: ['Quel modèle et quel ke0 affichent les pompes de votre bloc ?', 'Comment vérifiez-vous qu’une ligne de perfusion est bien perméable ?'],
    },
    {
      id: 'iv-profondeur',
      title: 'Profondeur d’anesthésie et mémorisation',
      objectives: ['Citer l’incidence et les facteurs de risque de mémorisation', 'Savoir quand utiliser un EEG traité', 'Lire un indice avec le tracé brut'],
      jalons: [8, 9],
      pretest: ['q-iv-deep-nap5', 'q-iv-deep-nmb', 'q-iv-deep-bis'],
      levels: {
        essentiel: [
          { text: 'L’audit NAP5 (Royaume-Uni et Irlande) rapporte une mémorisation peranesthésique certaine, probable ou possible chez environ 1 anesthésie sur 19 600 ; environ 1 sur 8 200 avec curarisation contre 1 sur 135 900 sans ; environ 1 sur 670 pour la césarienne.', claimIds: ['iv-nap5-awareness-incidence'] },
          { text: 'Deux tiers des cas sont survenus à l’induction ou au réveil. Les cas du réveil étaient souvent liés à un bloc neuromusculaire résiduel.', claimIds: ['iv-nap5-risk-factors-phases'] },
          { text: 'Selon la norme de l’Association of Anaesthetists (Royaume-Uni et Irlande), l’EEG traité doit être utilisé quand l’anesthésie intraveineuse totale est associée à un curare, avant l’induction et au moins jusqu’à la confirmation de la récupération complète du bloc.', claimIds: ['iv-peeg-tiva-with-nmb'] },
        ],
        clinique: [
          { text: 'Facteurs de risque : thiopental, induction en séquence rapide, obésité, intubation difficile, curarisation, interruption de l’administration lors d’un transfert ; sexe féminin, adulte jeune, antécédent de mémorisation, urgence, chirurgie obstétricale, cardiaque ou thoracique.', claimIds: ['iv-nap5-risk-factors-phases'] },
          { text: 'Un consensus d’experts indien (2026) retient une cible de BIS de 40 à 60 sous anesthésie générale, à interpréter avec le tracé EEG brut ou la matrice spectrale de densité.', claimIds: ['iv-bis-target-range'] },
          { text: 'Une mise à jour de la recommandation ESAIC suggère de guider la profondeur par un index EEG pour réduire le risque de delirium postopératoire (recommandation faible, preuves de faible qualité).', claimIds: ['iv-peeg-postoperative-delirium'] },
        ],
        preuves: [
          { text: 'Les incidences de NAP5 viennent de déclarations spontanées de patients ; les entretiens structurés donnent 0,1 à 0,2 %. Les deux ne sont pas comparables.', claimIds: ['iv-nap5-awareness-incidence'] },
          { text: 'La norme d’EEG traité avec curare est une norme du Royaume-Uni et d’Irlande. Un essai plus récent (ENGAGES-Canada, 2024) n’a pas réduit le delirium avec le guidage par EEG : le bénéfice reste débattu.', claimIds: ['iv-peeg-tiva-with-nmb', 'iv-peeg-postoperative-delirium'] },
        ],
      },
      worked: {
        title: 'Pourquoi surveiller l’EEG sous curare',
        steps: [
          'Sous curare, le patient ne peut ni bouger ni parler : le mouvement ne signale plus un éveil.',
          'NAP5 : environ 1 sur 8 200 avec curarisation contre 1 sur 135 900 sans, soit plus de 16 fois plus souvent.',
          'L’EEG traité est donc demandé avant l’induction, et jusqu’à la confirmation de la récupération complète du bloc.',
          'Un indice isolé ne suffit pas : on lit aussi le tracé brut.',
        ],
        claimIds: ['iv-nap5-awareness-incidence', 'iv-peeg-tiva-with-nmb'],
      },
      exercises: [],
      task: { module: 'M4', text: 'Dans la salle AIVOC, provoquez le piège « curarisé sans hypnotique suffisant » et observez ce que l’indice affiche et ce que le tracé brut montre.' },
      mastery: ['q-iv-deep-nap5', 'q-iv-deep-nmb', 'q-iv-deep-bis', 'q-iv-deep-phase', 'q-iv-deep-risk', 'q-iv-deep-delirium', 'q-iv-deep-sources'],
      reflect: ['Disposez-vous d’un moniteur d’EEG dans votre bloc ?', 'Qui vérifie qu’une perfusion n’est pas interrompue lors d’un transfert ?'],
    },
  ],
};
