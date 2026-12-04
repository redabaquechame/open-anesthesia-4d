/**
 * Course « Évaluer et traiter la douleur » (6 lessons, in French), for ISPITS module IAR28 and residents.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/douleur.ts, plus the ANSM
 * label claims of drugs.ts and laDosing.ts). Moroccan texts come first in each lesson: the SMAR–SMACOT 2018
 * orthopaedic analgesia protocol, the morphine sheet of the CHU Hassan II de Fès, the 2018 Moroccan
 * paediatric emergency guide and a Casablanca study. The French texts follow: RFE SFAR 2016 on
 * postoperative pain, the 2015 titration and opioid-side-effect sheets, the SFAR/SFETD 2022 white paper on
 * chronic postsurgical pain, HAS 2016 for children, and the ANSM labels. Where the sources give different
 * numbers (titration rhythm, ketamine bolus, EVENDOL threshold), the course says so and names each one.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const DOULEUR_COURSE: Course = {
  id: 'douleur',
  title: 'Évaluer et traiter la douleur',
  summary: 'Évaluer la douleur avec la bonne échelle, construire une analgésie multimodale, titrer la morphine et en surveiller les effets, utiliser l’ALR, prévenir la douleur chronique postchirurgicale, traiter l’enfant : à partir du protocole SMAR–SMACOT 2018, de la fiche morphine de Fès, de la RFE SFAR 2016, du Livre blanc SFAR/SFETD 2022, de la HAS 2016 et des RCP.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar28'],
  lessons: [
    {
      id: 'dl-evaluer',
      title: 'Évaluer la douleur',
      objectives: [
        'Choisir une échelle adaptée au patient et la garder pour toute l’équipe',
        'Citer les seuils de traitement de l’EVA et de l’EN',
        'Hétéroévaluer le patient non communicant (ALGOPLUS, FLACC modifiée)',
        'Repérer en consultation et en postopératoire les patients à risque de douleur sévère ou chronique',
      ],
      jalons: [5, 1, 12],
      pretest: ['q-dl-ev-threshold', 'q-dl-ev-algoplus'],
      levels: {
        essentiel: [
          { text: 'SMAR–SMACOT 2018 : la douleur est évaluée de façon répétée, par toute l’équipe, 24 h sur 24 pendant au moins les 2 premiers jours (elle est maximale les 48 premières heures), dès l’arrivée en SSPI. On l’évalue au repos, à la mobilisation et aux soins, et 1 h après l’antalgique. Le score est noté comme un paramètre vital.', claimIds: ['dl-ma-eval-when'] },
          { text: 'SMAR–SMACOT 2018 : l’EVA va de 0 à 10 ; à partir de 3, on introduit les antalgiques. Sur l’échelle numérique, 1 à 4 est une douleur faible, 4 à 6 modérée, 7 et plus intense.', claimIds: ['dl-ma-eva-threshold'] },
          { text: 'SMAR–SMACOT 2018 : l’EVS va de 0 (pas de douleur) à 3 (douleur intense). Le choix de l’échelle dépend de l’équipe et de la compréhension du patient ; une fois choisie, elle reste la même pour ce patient. Le DN4 recherche une douleur neuropathique dès la phase préopératoire.', claimIds: ['dl-ma-evs-dn4'] },
          { text: 'RFE SFAR 2016, R1.5 : le patient qui ne communique pas est hétéroévalué. Chez le sujet âgé, ALGOPLUS : un score ≥ 2/5 signe une douleur (sensibilité 87 %, spécificité 80 %). Chez l’enfant handicapé, FLACC modifiée (de la naissance à 18 ans, 5 items).', claimIds: ['dl-fr-rfe-noncom'] },
        ],
        clinique: [
          { text: 'RFE SFAR 2016, R1.1 : en consultation, repérer le patient vulnérable : douleur préopératoire (même hors du site), opiacés au long cours, anxiété, dépression, et chirurgie à risque (thoracotomie, chirurgie mammaire, sternotomie, prélèvement de crête, reprise, plus de 3 h).', claimIds: ['dl-fr-rfe-vulnerable'] },
          { text: 'RFE SFAR 2016, R1.3 : après l’intervention, rechercher ce qui annonce une chronicisation : EN élevée, douleur qui se prolonge, douleur neuropathique précoce au DN4, anxiété ou dépression. Un DN4 positif est transmis au patient, au chirurgien et au médecin traitant.', claimIds: ['dl-fr-rfe-postop-risk'] },
          { text: 'RFE SFAR 2016 : surveillance renforcée avec oxymétrie sous opioïdes après 70 ans, chez le patient naïf, en cas d’IMC > 35, de SAOS, de maladie respiratoire, d’insuffisance hépatique ou rénale, d’association à des benzodiazépines ou autres dépresseurs, de voie périmédullaire, ou quand une douleur intense cesse subitement.', claimIds: ['dl-fr-rfe-monitoring-risk'] },
          { text: 'Casablanca (hôpital 20 Août), 106 opérés d’un décollement de rétine : 57,5 % ont eu mal, la douleur était intense dans 56 % de ces cas et maximale les 4 premières heures. Une chirurgie dite « peu douloureuse » doit aussi être évaluée.', claimIds: ['dl-ma-marzak-retina'] },
        ],
        preuves: [
          { text: 'RFE SFAR 2016 : l’ANI, le SPI et la pupillométrie évaluent la balance analgésie-nociception sous anesthésie générale, mais rien ne montre qu’ils réduisent la douleur ou les antalgiques postopératoires ; après l’intervention, ils ne font pas mieux que les échelles. Pas de recommandation.', claimIds: ['dl-fr-rfe-nociception-monitors'] },
          { text: 'Les seuils diffèrent selon l’échelle : 3 sur une EVA de 0 à 10 (SMAR–SMACOT 2018), 2/5 pour ALGOPLUS (RFE 2016). Les fiches françaises en millimètres parlent d’EVA > 30, ce qui correspond au même seuil sur une réglette de 0 à 100.', claimIds: ['dl-ma-eva-threshold', 'dl-fr-rfe-noncom', 'dl-fr-titration-sspi'], derived: true },
          { text: 'Le protocole SMAR–SMACOT dit « EVA > 3 » pour lancer la titration en SSPI ; la fiche de Fès vise une EVA < 3. Les deux textes marocains parlent donc de la même échelle de 0 à 10.', claimIds: ['dl-ma-ortho-bloc', 'dl-ma-fes-morphine-titration'], derived: true },
        ],
      },
      worked: {
        title: 'J1 d’une prothèse de hanche chez une femme de 86 ans',
        steps: [
          'Elle ne peut pas coter une EVA : on l’hétéroévalue par ALGOPLUS (RFE 2016) ; score 3/5, donc douleur présente.',
          'On garde la même échelle pour toute l’équipe et on note le score comme un paramètre vital (SMAR–SMACOT 2018).',
          'Après l’antalgique, on réévalue 1 h plus tard, au repos puis à la mobilisation.',
          'Âge > 70 ans : si un opioïde est donné, la surveillance est renforcée avec oxymétrie (RFE 2016).',
        ],
        claimIds: ['dl-fr-rfe-noncom', 'dl-ma-eval-when', 'dl-fr-rfe-monitoring-risk'],
      },
      exercises: [],
      task: { module: 'M15', text: 'Ouvrez la fiche « douleur postopératoire » des protocoles : où sont écrits le seuil d’EVA et le rythme de réévaluation, et qui les note dans votre service ?' },
      mastery: ['q-dl-ev-threshold', 'q-dl-ev-when', 'q-dl-ev-same-scale', 'q-dl-ev-algoplus', 'q-dl-ev-algoplus-cut', 'q-dl-ev-vulnerable', 'q-dl-ev-dn4', 'q-dl-ev-risk-monitor'],
      reflect: ['Quelle échelle utilise votre service la nuit, et l’équipe de jour la connaît-elle ?', 'Qui évalue la douleur du patient âgé confus dans votre salle ?'],
    },
    {
      id: 'dl-multimodal',
      title: 'L’analgésie multimodale postopératoire',
      objectives: [
        'Prescrire paracétamol, AINS et néfopam aux doses et intervalles des textes',
        'Citer les contre-indications qui interdisent un AINS',
        'Placer la kétamine, la lidocaïne IV et la dexaméthasone',
        'Savoir ce qu’il ne faut pas prescrire systématiquement (gabapentinoïdes, magnésium)',
      ],
      jalons: [5, 6, 8],
      pretest: ['q-dl-mm-para-max', 'q-dl-mm-nsaid-renal'],
      levels: {
        essentiel: [
          { text: 'SMAR–SMACOT 2018, palier I : paracétamol 3 à 4 g par jour au maximum ; AINS 200 à 300 mg par jour, le moins longtemps possible, avec prudence après 65 ans ; néfopam 120 mg par jour.', claimIds: ['dl-ma-palier1-doses'] },
          { text: 'SMAR–SMACOT 2018, prothèse de hanche : au bloc, paracétamol 1 g et AINS 100 mg IV 15 min avant la fermeture, ou néfopam 20 mg IV sur 30 min, ou kétamine 0,15 mg/kg ; en SSPI, ce qui n’a pas été donné au bloc, puis titration de morphine si EVA > 3. Hallux valgus et arthroscopie : paracétamol 1 g et dexaméthasone 8 mg IV à l’induction.', claimIds: ['dl-ma-ortho-bloc', 'dl-ma-ortho-dexa'] },
          { text: 'RCP du paracétamol IV : au-delà de 50 kg, 1 g par prise, 4 g/j sans facteur de risque, 3 g/j avec ; au moins 4 h entre deux prises (6 h si clairance 10 à 50 mL/min, 8 h en dessous de 10). 3 g/j au maximum en cas d’alcoolisme, de dénutrition, de déshydratation, d’atteinte hépatique ou de poids < 50 kg.', claimIds: ['dl-fr-label-paracetamol-dose', 'dl-fr-label-paracetamol-interval'] },
          { text: 'RFE SFAR 2016, R3.1 : associer un AINS à la morphine en l’absence de contre-indication : moins de douleur, moins de morphine, moins de NVPO, de sédation et d’iléus.', claimIds: ['dl-fr-rfe-nsaid'] },
          { text: 'SMAR–SMACOT 2018, sortie : paracétamol 500 mg + codéine 30 mg, 2 cp 3 fois par jour pendant 8 à 15 jours, ou paracétamol 325 mg + tramadol 37,5 mg. Palier II : codéine 2 à 5 mg/kg/j et tramadol 400 mg/j au maximum.', claimIds: ['dl-ma-ortho-exit', 'dl-ma-palier2'] },
        ],
        clinique: [
          { text: 'AINS interdits (RFE 2016) : clairance de la créatinine < 50 mL/min ou hypoperfusion rénale ; anticoagulant à dose curative (R3.4). ISCOX2 exclu après un accident athérothrombotique (R3.2). RCP du kétoprofène : contre-indiqué au-delà de 24 SA, en cas d’ulcère évolutif, d’hémorragie, d’insuffisance hépatique, rénale ou cardiaque sévère ; 100 à 300 mg/j en perfusion d’environ 20 min.', claimIds: ['dl-fr-rfe-nsaid-ci', 'dl-fr-label-ketoprofen'] },
          { text: 'RCP du néfopam : 20 mg en perfusion de plus de 15 min, patient allongé, toutes les 4 h si besoin, 120 mg/24 h au maximum. Contre-indiqué avant 15 ans, en cas de convulsions, de rétention urinaire d’origine prostatique, de glaucome par fermeture de l’angle ; tachycardisant, déconseillé chez le sujet âgé. SMAR–SMACOT cite aussi l’insuffisance rénale.', claimIds: ['dl-fr-label-nefopam', 'dl-ma-palier1-ci'] },
          { text: 'RFE SFAR 2016, R3.8 : kétamine peropératoire pour la chirurgie à risque de douleur intense ou de DCPC et pour le patient sous opioïdes au long cours ou toxicomane : 0,5 mg/kg au plus après l’induction, puis 0,125 à 0,25 mg/kg/h, arrêt 30 min avant la fin (même schéma dans le RCP).', claimIds: ['dl-fr-rfe-ketamine-indic', 'rx-ketamine-dose-3'] },
          { text: 'RFE SFAR 2016 : lidocaïne IV, 1 à 2 mg/kg puis 1 à 2 mg/kg/h, en chirurgie majeure abdominale, pelvienne ou rachidienne sans péridurale ni bloc (R3.6) ; dexaméthasone 8 mg IV chez l’adulte, 0,15 mg/kg chez l’enfant (R3.7).', claimIds: ['dl-fr-rfe-lidocaine', 'dl-fr-rfe-dexa'] },
        ],
        preuves: [
          { text: 'RFE SFAR 2016 : la kétamine peropératoire réduit la morphine de 15 mg sur 24 h en moyenne ; prolongée après l’intervention, elle donne plus d’hallucinations sans gain net ; la DCPC à 3 mois baisse d’environ 30 % (preuve basse). Le magnésium n’est pas recommandé.', claimIds: ['dl-fr-rfe-ketamine-effect'] },
          { text: 'RFE SFAR 2016, R3.9 : pas de gabapentinoïdes systématiques : un peu moins de douleur les 24 premières heures, mais sédation, vertiges et troubles visuels, sans effet sur la DCPC (preuve élevée).', claimIds: ['dl-fr-rfe-gabapentinoids'] },
          { text: 'Kétamine : la RFE SFAR 2016 limite le bolus à 0,5 mg/kg après l’induction ; le Livre blanc SFAR/SFETD 2022 écrit 0,25 à 0,5 mg/kg à l’induction ; SMAR–SMACOT 2018 propose 0,15 mg/kg au bloc. Les débits d’entretien (0,125 à 0,25 mg/kg/h) sont les mêmes dans les textes français.', claimIds: ['dl-fr-rfe-ketamine-indic', 'dl-fr-lb-prevent', 'dl-ma-ortho-bloc'] },
          { text: 'Le protocole SMAR–SMACOT écrit « AINS 100 mg IV » sans nommer la molécule ; la dose de 100 mg correspond à l’intervalle du RCP du kétoprofène (100 à 300 mg/j), mais l’ordonnance doit toujours nommer le produit.', claimIds: ['dl-ma-ortho-bloc', 'dl-fr-label-ketoprofen'], derived: true },
        ],
      },
      worked: {
        title: 'Colectomie chez un homme de 74 ans, clairance 40 mL/min',
        steps: [
          'Paracétamol IV 1 g toutes les 6 h : la clairance est entre 10 et 50 mL/min (RCP).',
          'Pas d’AINS : la clairance est inférieure à 50 mL/min (RFE 2016).',
          'Pas de péridurale : lidocaïne IV 1 à 2 mg/kg puis 1 à 2 mg/kg/h (RFE 2016, R3.6) ; dexaméthasone 8 mg IV.',
          'Morphine titrée en SSPI, et surveillance renforcée : plus de 70 ans et insuffisance rénale.',
        ],
        claimIds: ['dl-fr-label-paracetamol-interval', 'dl-fr-rfe-nsaid-ci', 'dl-fr-rfe-lidocaine', 'dl-fr-rfe-dexa', 'dl-fr-rfe-monitoring-risk'],
      },
      exercises: ['dlKetamineRate', 'dlLidocaineBolus'],
      task: { module: 'M16', text: 'Dans la salle des médicaments, ouvrez les fiches kétamine et lidocaïne : retrouvez la dose maximale après l’induction et la concentration de la solution que vous préparez.' },
      mastery: ['q-dl-mm-nsaid-morphine', 'q-dl-mm-nsaid-renal', 'q-dl-mm-anticoag', 'q-dl-mm-para-max', 'q-dl-mm-para-risk', 'q-dl-mm-nefopam', 'q-dl-mm-ketamine-dose', 'q-dl-mm-lidocaine'],
      reflect: ['Quels antalgiques votre SSPI donne-t-elle avant la sortie du bloc, et qui le décide ?', 'Comment vérifiez-vous la clairance avant de prescrire un AINS ?'],
    },
    {
      id: 'dl-morphine',
      title: 'Morphine : titration, PCA, surveillance, naloxone',
      objectives: [
        'Conduire une titration de morphine en SSPI et savoir l’arrêter',
        'Surveiller sédation et respiration avec des scores écrits',
        'Traiter une dépression respiratoire par la naloxone et surveiller ensuite',
        'Régler une PCA et convertir morphine orale en oxycodone',
      ],
      jalons: [5, 6, 12],
      pretest: ['q-dl-mo-fes-bolus', 'q-dl-mo-stop'],
      levels: {
        essentiel: [
          { text: 'Fiche morphine du CHU Hassan II de Fès : après échec des paliers I et II, ou d’emblée si EVA > 6. Une ampoule de 10 mg/1 ml + 9 ml de sérum salé = 1 mg/ml ; 2 mg toutes les 7 min en IV lente, objectif EVA < 3. Si la dose cumulée dépasse 10 mg avec EVA > 3 : réévaluation par le réanimateur.', claimIds: ['dl-ma-fes-morphine-titration', 'rx-morphine-presentation-1'] },
          { text: 'Fiche de Fès, surveillance : EVA toutes les 7 min ; fréquence respiratoire, fréquence cardiaque, sédation, myosis ; nausées, prurit, globe vésical. Surdosage suspect si FR < 10 ou sédation > 2 : appeler le réanimateur, préparer la naloxone et le matériel de ventilation.', claimIds: ['dl-ma-fes-morphine-watch'] },
          { text: 'Fiche « effets indésirables des opioïdes » (2015) : sédation S0 à S3, respiration R0 à R3. La sédation est le signal d’alarme : elle précède la dépression respiratoire. Score 2 ou 3 : arrêt du morphinique, O₂, naloxone 0,4 mg IV (10 µg/kg chez l’enfant), appel à l’aide.', claimIds: ['dl-fr-opioid-scales', 'dl-fr-opioid-protocol'] },
          { text: 'SMAR–SMACOT 2018 : demi-dose chez le sujet fragile (âgé, insuffisant rénal, hépatique ou respiratoire, hypovolémique, dénutri) ; pas de morphine en cas d’insuffisance hépatique ou respiratoire décompensée, d’HTIC ou d’intoxication alcoolique aiguë.', claimIds: ['dl-ma-palier3'] },
        ],
        clinique: [
          { text: 'Fiche titration (2015), SSPI : patient éveillé (S0) et EVA > 30 : bolus de 1 à 3 mg (1 mg chez le grand vieillard), réévaluation après 5 min. Arrêt si FR < 10, SaO₂ < 95 %, somnolence (≥ S1) ou pauses. EVA < 30 : relais par PCA ou sous-cutané 2 h après.', claimIds: ['dl-fr-titration-sspi'] },
          { text: 'Fiche titration (2015) : en IV, pic d’effet vers 5 min, durée 2 à 5 h. FR < 8 : naloxone en bolus de 0,04 mg, O₂, appel du médecin. RCP : 1 ml de naloxone à 0,4 mg + 9 ml de sérum salé = 0,04 mg/ml ; durée d’action IV de 20 à 30 min, plus courte que la morphine : surveiller la remorphinisation.', claimIds: ['dl-fr-titration-rules', 'rx-naloxone-dilution-1', 'rx-naloxone-onset-2', 'rx-naloxone-warning-1'] },
          { text: 'RCP de la morphine, PCA IV : bolus de 0,5 à 1 mg, période réfractaire d’environ 10 min. Fiche 2015 : sous PCA, sédation 25 %, dépression respiratoire < 0,02 % ; facteurs de risque : âge, apnées du sommeil, autres sédatifs, perfusion continue, bolus donnés par un tiers.', claimIds: ['rx-morphine-dose-2', 'dl-fr-opioid-incidence'] },
          { text: 'Fiche 2015, rythme de surveillance : PCA toutes les 2 à 4 h ; sous-cutané avant chaque injection et 1 h après ; péridurale toutes les 2 h pendant 12 h puis toutes les 4 h. La nuit, on surveille la qualité de la respiration. Morphine intrathécale : risque retardé de 0,09 %, surveillance de 24 h.', claimIds: ['dl-fr-opioid-protocol', 'dl-fr-opioid-scales', 'dl-fr-opioid-spinal'] },
          { text: 'RFE SFAR 2016, R3.5 : opiacé fort de préférence par voie orale dès que possible. Oxycodone : ratio 1/1 en IV et 1/2 par voie orale (5 mg d’oxycodone = 10 mg de morphine).', claimIds: ['dl-fr-rfe-oral-opioid'] },
        ],
        preuves: [
          { text: 'Trois rythmes de titration : fiche de Fès, 2 mg toutes les 7 min ; fiche française 2015, 1 à 3 mg avec réévaluation à 5 min ; RCP de la morphine, 1 à 3 mg toutes les 10 min environ. Le principe est le même : de petits bolus répétés, un patient éveillé, l’arrêt dès la sédation. Suivez le protocole écrit de votre SSPI.', claimIds: ['dl-ma-fes-morphine-titration', 'dl-fr-titration-sspi', 'rx-morphine-dose-1'] },
          { text: 'Fiche 2015 : pendant la titration, plus de la moitié des patients somnolent et la titration est arrêtée dans 25 % des cas même avec EVA > 50. La dose titrée ne prédit pas les besoins ultérieurs ; la titration allonge le séjour en SSPI d’environ 30 min.', claimIds: ['dl-fr-opioid-incidence', 'dl-fr-titration-bloc'] },
          { text: 'Fiche titration (2015) : le grand vieillard (> 85 ans) reçoit des doses réduites ; l’insuffisant rénal est titré prudemment (métabolites plus puissants). Après rémifentanil, 0,15 à 0,20 mg/kg de morphine 30 à 45 min avant l’arrêt ; la fiche des effets indésirables plafonne ce bolus à 0,15 mg/kg.', claimIds: ['dl-fr-titration-terrain', 'dl-fr-titration-bloc', 'dl-fr-opioid-incidence'] },
          { text: 'RCP : la somnolence est un signe précoce de décompensation respiratoire sous morphine ; la naloxone se titre, car elle peut déclencher un sevrage chez le patient dépendant.', claimIds: ['rx-morphine-warning-1', 'rx-naloxone-warning-2'] },
        ],
      },
      worked: {
        title: 'Titration en SSPI, CHU de Fès',
        steps: [
          'EVA 7 après une ostéosynthèse : titration d’emblée. Morphine diluée à 1 mg/ml, 2 mg en IV lente.',
          'Toutes les 7 min : EVA, FR, sédation. À t = 21 min, quatrième bolus : 8 mg au total, EVA 4, patient éveillé.',
          'À t = 28 min, il somnole et la FR est à 9 : arrêt de la titration, O₂, appel du réanimateur, naloxone prête (bolus de 0,04 mg si FR < 8).',
          'Après une naloxone, surveillance prolongée : elle dure 20 à 30 min, moins que la morphine.',
        ],
        claimIds: ['dl-ma-fes-morphine-titration', 'dl-ma-fes-morphine-watch', 'dl-fr-titration-rules', 'rx-naloxone-onset-2'],
      },
      exercises: ['dlMorphineTitration', 'dlOxycodone'],
      task: { module: 'M16', text: 'Dans la salle des médicaments, ouvrez les fiches morphine et naloxone : préparez par écrit la seringue à 1 mg/ml et la dilution de naloxone à 0,04 mg/ml.' },
      mastery: ['q-dl-mo-fes-bolus', 'q-dl-mo-dilution', 'q-dl-mo-fes-10mg', 'q-dl-mo-stop', 'q-dl-mo-rr8', 'q-dl-mo-score23', 'q-dl-mo-sedation-first', 'q-dl-mo-naloxone-duration'],
      reflect: ['Dans votre SSPI, qui décide d’arrêter une titration, et où est la naloxone ?', 'La sédation est-elle notée la nuit dans votre salle, ou seulement l’EVA ?'],
    },
    {
      id: 'dl-alr',
      title: 'ALR et analgésie postopératoire',
      objectives: [
        'Choisir un bloc selon la chirurgie orthopédique (SMAR–SMACOT 2018)',
        'Calculer et respecter les doses maximales d’anesthésique local',
        'Connaître les inconvénients des cathéters périnerveux',
        'Surveiller une analgésie périmédullaire',
      ],
      jalons: [13, 8, 11],
      pretest: ['q-dl-alr-ropi-max', 'q-dl-alr-hip'],
      levels: {
        essentiel: [
          { text: 'SMAR–SMACOT 2018, prothèse de hanche : bloc ilio-fascial, 15 ml de bupivacaïne 0,5 % ou de ropivacaïne 0,75 %, ou infiltration de ropivacaïne 300 mg par le chirurgien, puis 3 à 5 ml/h pendant 48 à 72 h. Prothèse de genou : bloc fémoral ou du canal des adducteurs avec cathéter, ou infiltration périarticulaire.', claimIds: ['dl-ma-ortho-alr-lower'] },
          { text: 'SMAR–SMACOT 2018, membre supérieur : épaule, bloc interscalénique (10 ml ; cathéter pour la chirurgie lourde), bloc suprascapulaire si le BIS est contre-indiqué ; hallux valgus, bloc sciatique poplité à la ropivacaïne 5 mg/ml, 10 à 15 ml ; canal carpien, bloc axillaire ou au canal huméral.', claimIds: ['dl-ma-ortho-alr-upper'] },
          { text: 'RFE SFAR 2016, R4.1 : rester en deçà des doses maximales de première injection chez l’adulte jeune ASA 1 : lidocaïne adrénalinée 7 mg/kg, mépivacaïne 5 mg/kg, lévobupivacaïne 3 mg/kg, ropivacaïne 3 mg/kg ; surtout quand infiltration et cathéter s’associent.', claimIds: ['dl-fr-rfe-la-max'] },
          { text: 'Livre blanc SFAR/SFETD 2022 : une ALR chaque fois que possible ; l’infiltration n’agit que les premières heures ; comme adjuvant d’un bloc, la dexaméthasone IV plutôt que périneurale.', claimIds: ['dl-fr-lb-alr'] },
        ],
        clinique: [
          { text: 'RFE SFAR 2016 : le cathéter périnerveux prolonge l’analgésie et épargne les opioïdes, mais se déplace dans 5 à 25 % des cas ; le cathéter fémoral expose aux chutes (bloc moteur) ; l’interscalénique donne une parésie diaphragmatique. R4.2 : cathéter cicatriciel pour laparotomie, césarienne ou lombotomie sans péridurale. R4.3 : pas de cathéter intra-articulaire (toxicité sur le cartilage).', claimIds: ['dl-fr-rfe-catheters'] },
          { text: 'Les doses des différents anesthésiques locaux s’additionnent (RCP de la ropivacaïne). Repères de relecture : bupivacaïne 2 mg/kg, lidocaïne 5 mg/kg, ropivacaïne 3 mg/kg (revue de 2018). Ces doses doivent être respectées surtout chez le patient de faible poids ; elles sont réduites chez la femme enceinte et d’environ 10 à 20 % chez le sujet âgé.', claimIds: ['rx-ropivacaine-additive-1', 'la-review-max-per-kg', 'la-review-low-weight', 'la-review-pregnancy', 'la-review-elderly'] },
          { text: 'RCP : ropivacaïne péridurale continue bien tolérée jusqu’à 28 mg/h pendant 72 h ; bupivacaïne péridurale continue, 400 mg sur 24 h au maximum.', claimIds: ['rx-ropivacaine-dose-5', 'rx-bupivacaine-maxDose-2'] },
          { text: 'Fiche « effets indésirables des opioïdes » (2015) : sous morphine péridurale, surveillance toutes les 2 h pendant 12 h après le dernier bolus, puis toutes les 4 h ; après morphine intrathécale, 24 h de surveillance.', claimIds: ['dl-fr-opioid-protocol', 'dl-fr-opioid-spinal'] },
        ],
        preuves: [
          { text: 'Le protocole SMAR–SMACOT imprime « ropivacaïne 5 % » pour le bloc poplité de l’hallux valgus, ce qui est une coquille : 5 % ferait 50 mg/ml. La concentration à retenir est 5 mg/ml (0,5 %).', claimIds: ['dl-ma-ortho-alr-upper'], derived: true },
          { text: 'Dose maximale et volume : 3 mg/kg × 60 kg = 180 mg de ropivacaïne ; à 0,75 % (7,5 mg/ml), cela fait 24 ml. Le protocole SMAR–SMACOT propose une infiltration de 300 mg de ropivacaïne, supérieure à 3 mg/kg chez ce patient de 60 kg ; la RFE 2016 demande justement une vigilance particulière pour les infiltrations périprothétiques : point à discuter avec le chirurgien et le protocole local.', claimIds: ['dl-fr-rfe-la-max', 'dl-ma-ortho-alr-lower'], derived: true },
          { text: 'RFE SFAR 2016 : les cathéters périnerveux améliorent sommeil et satisfaction, mais aucun effet sur la douleur chronique n’est démontré.', claimIds: ['dl-fr-rfe-catheters'] },
        ],
      },
      worked: {
        title: 'Prothèse totale de genou, 70 kg',
        steps: [
          'SMAR–SMACOT 2018 : bloc du canal des adducteurs ou fémoral avec cathéter, ou infiltration périarticulaire de ropivacaïne 0,75 % 20 ml (150 mg).',
          'RFE 2016 : plafond de première injection, 3 mg/kg × 70 = 210 mg de ropivacaïne pour l’ensemble des injections.',
          'Infiltration 150 mg + bolus sur le cathéter : on additionne et on reste sous 210 mg.',
          'Cathéter fémoral : bloc moteur, prévenir les chutes au premier lever (RFE 2016).',
        ],
        claimIds: ['dl-ma-ortho-alr-lower', 'dl-fr-rfe-la-max', 'dl-fr-rfe-catheters'],
      },
      exercises: ['dlRopiMax'],
      task: { module: 'M6', text: 'Au bloc échoguidé, réalisez un bloc et calculez avant l’injection la dose maximale de ropivacaïne pour le poids du patient ; notez le volume que vous ne dépasserez pas.' },
      mastery: ['q-dl-alr-ropi-max', 'q-dl-alr-additive', 'q-dl-alr-hip', 'q-dl-alr-shoulder', 'q-dl-alr-femoral', 'q-dl-alr-wound', 'q-dl-alr-intraarticular', 'q-dl-mo-intrathecal'],
      reflect: ['Qui additionne la dose infiltrée par le chirurgien et celle de votre bloc ?', 'Comment prévenez-vous les chutes au premier lever après un bloc fémoral ?'],
    },
    {
      id: 'dl-chronique',
      title: 'Douleur chronique postchirurgicale et patient sous opioïdes',
      objectives: [
        'Définir la DCPC et en citer la fréquence',
        'Repérer en consultation et après l’opération les patients à risque',
        'Prendre en charge un patient sous opioïdes au long cours ou sous substitution',
        'Savoir quand adresser à un centre de la douleur',
      ],
      jalons: [5, 7, 15],
      pretest: ['q-dl-ch-def', 'q-dl-ch-methadone'],
      levels: {
        essentiel: [
          { text: 'Livre blanc SFAR/SFETD 2022 : la DCPC apparaît ou augmente après la chirurgie et persiste au moins 3 mois (CIM-11), sans autre cause. Avant de la retenir, éliminer une complication : infection, mobilisation de matériel, évolution d’un cancer.', claimIds: ['dl-fr-lb-cpsp-def'] },
          { text: 'Livre blanc SFAR/SFETD 2022 : près de 60 % des opérés ont une douleur modérée à sévère ; 10 à 56 % développent une douleur chronique selon la chirurgie ; après une simple cure de hernie inguinale, 5 à 10 % gardent des douleurs sévères.', claimIds: ['dl-fr-lb-cpsp-epi'] },
          { text: 'Livre blanc 2022, fiche 1 : facteurs de risque : douleur préopératoire, opiacés au long cours, chirurgie pronociceptive (thoracotomie, sein, sternotomie, crête, rachis, arthroplastie, amputation, reprise, > 3 h), anxiété, dépression, catastrophisme. En consultation : EVA ou EN, DN4, BPI, APAIS, PCS.', claimIds: ['dl-fr-lb-cpsp-risk'] },
          { text: 'Livre blanc 2022, fiche 2 : on poursuit les opioïdes du patient (dose habituelle ou équivalente ; patch poursuivi ou PCA équivalente), jamais de nalbuphine. Sous substitution, la dose quotidienne est donnée par voie orale le matin de l’intervention.', claimIds: ['dl-fr-lb-opioid-patient'] },
        ],
        clinique: [
          { text: 'Livre blanc 2022 : une douleur sévère pendant les 24 premières heures augmente le risque de DCPC à 6 et 12 mois. Signaux d’alerte : trajectoire anormale la première semaine, faible réponse aux opioïdes, opioïdes forts encore pris à 6 semaines chez un patient naïf. Faire un DN4 devant des brûlures ou des décharges électriques.', claimIds: ['dl-fr-lb-cpsp-alerts'] },
          { text: 'Livre blanc 2022 : le patient sous opioïdes au long cours peut consommer trois à quatre fois plus de morphine qu’un patient naïf ; il est plus vulnérable. RFE SFAR 2016 : c’est une indication de kétamine peropératoire.', claimIds: ['dl-fr-lb-opioid-tolerant', 'dl-fr-rfe-ketamine-indic'] },
          { text: 'Livre blanc 2022, fiche 5 : kétamine 0,25 à 0,5 mg/kg à l’induction puis 0,125 à 0,25 mg/kg/h ; lidocaïne 1 à 2 mg/kg puis 1 à 2 mg/kg/h. Le rémifentanil au-delà de 0,2 µg/kg/min favorise tolérance et hyperalgésie. Le protoxyde d’azote n’a pas d’effet sur la DCPC.', claimIds: ['dl-fr-lb-prevent'] },
        ],
        preuves: [
          { text: 'Livre blanc 2022, fiche 22 : dans la DCPC, un opioïde fort seulement après échec des traitements de première et seconde intention ; pas de fentanyl à libération rapide. Centre de la douleur si la douleur persiste malgré l’augmentation des doses, au-delà de 4 mois, au-delà de 150 mg d’équivalent morphine, ou en cas de comorbidité psychiatrique.', claimIds: ['dl-fr-lb-strong-opioids'] },
          { text: 'RFE SFAR 2016 : la kétamine réduit la DCPC à 3 mois d’environ 30 % (preuve basse) ; les gabapentinoïdes n’ont pas d’effet détectable (preuve élevée) ; les cathéters périnerveux n’ont pas d’effet démontré.', claimIds: ['dl-fr-rfe-ketamine-effect', 'dl-fr-rfe-gabapentinoids', 'dl-fr-rfe-catheters'] },
          { text: 'Les définitions ont été ouvertes dans le Livre blanc SFAR/SFETD 2022, qui reprend la CIM-11 et l’IASP ; l’article original de l’IASP n’était pas en accès libre.', claimIds: ['dl-fr-lb-cpsp-def'] },
        ],
      },
      worked: {
        title: 'Patient sous méthadone, arthrodèse lombaire',
        steps: [
          'Consultation : opiacés au long cours et chirurgie du rachis, deux facteurs de risque ; EN, DN4 et questionnaires d’anxiété (Livre blanc 2022).',
          'Le matin : sa dose habituelle de méthadone par voie orale ; pas de nalbuphine.',
          'Au bloc : kétamine 0,5 mg/kg au plus après l’induction, puis 0,125 à 0,25 mg/kg/h (RFE 2016).',
          'Après : besoins en morphine attendus trois à quatre fois plus élevés ; réévaluer la trajectoire de douleur la première semaine.',
        ],
        claimIds: ['dl-fr-lb-cpsp-risk', 'dl-fr-lb-opioid-patient', 'dl-fr-rfe-ketamine-indic', 'dl-fr-lb-opioid-tolerant', 'dl-fr-lb-cpsp-alerts'],
      },
      exercises: [],
      task: { module: 'M10', text: 'En consultation préanesthésique, recherchez chez le patient les facteurs de risque de douleur chronique (douleur préexistante, opioïdes, type de chirurgie, anxiété) et notez votre plan d’analgésie.' },
      mastery: ['q-dl-ch-def', 'q-dl-ch-exclude', 'q-dl-ch-epi', 'q-dl-ch-risk', 'q-dl-ch-24h', 'q-dl-ch-methadone', 'q-dl-ch-nalbuphine', 'q-dl-ch-needs'],
      reflect: ['Votre consultation note-t-elle les opioïdes pris au long cours et leur dose ?', 'Qui revoit le patient quand sa douleur ne baisse pas la première semaine ?'],
    },
    {
      id: 'dl-enfant',
      title: 'La douleur de l’enfant',
      objectives: [
        'Choisir l’échelle selon l’âge (visages, FLACC, EVENDOL)',
        'Prescrire paracétamol, ibuprofène, tramadol et morphine orale aux doses de la HAS',
        'Connaître les restrictions de la codéine',
        'Titrer la morphine IV et doser la naloxone chez l’enfant',
      ],
      jalons: [5, 6, 8],
      pretest: ['q-dl-ped-flacc', 'q-dl-ped-codeine'],
      levels: {
        essentiel: [
          { text: 'RFE SFAR 2016, R1.4 : autoévaluation dès 5 ans par l’échelle des visages ; avant 7 ans, hétéroévaluation par la FLACC, utilisable dès 2 mois. L’EVA est présentée verticalement à l’enfant.', claimIds: ['dl-fr-rfe-child-scales'] },
          { text: 'Guide marocain des urgences pédiatriques 2018 : FLACC de 2 mois à 7 ans, de 0 à 10, seuil estimé à 3/10 ; visages cotés 0, 2, 4, 6, 8, 10 ; sur l’EVA, de 10 à 30 légère, 30 à 50 modérée, 50 à 70 intense, au-delà très intense ; objectif sous 30.', claimIds: ['dl-ma-ped-scales', 'dl-ma-ped-eva-bands'] },
          { text: 'HAS 2016 : paracétamol 60 mg/kg/j en 4 prises (max. 80 mg/kg/j) ; ibuprofène 20 à 30 mg/kg/j en 3 ou 4 prises (max. 400 mg par prise) dès 3 mois ; tramadol 1 (à 2) mg/kg par prise dès 3 ans ; morphine orale 0,2 mg/kg par prise, 6 fois par jour (max. 20 mg), 0,1 mg/kg avant 1 an.', claimIds: ['dl-fr-has-doses'] },
          { text: 'HAS 2016 : si le paracétamol seul ou l’ibuprofène seul ne suffit pas, on les associe, on ne les alterne pas ; morphine orale pour la douleur intense, avec 1 h de surveillance après la première prise.', claimIds: ['dl-fr-has-principles'] },
        ],
        clinique: [
          { text: 'HAS 2016 (ANSM 2013) : plus de codéine avant 12 ans, ni après amygdalectomie ou adénoïdectomie, ni chez la femme qui allaite ; des décès par dépression respiratoire sont survenus chez des métaboliseurs ultra-rapides du CYP2D6.', claimIds: ['dl-fr-has-codeine'] },
          { text: 'HAS 2016 : pas d’AINS en cas de varicelle ; prudence en cas d’infection sévère ou de déshydratation (la corriger avant). Après amygdalectomie avec SAOS et douleur intense : paracétamol + ibuprofène + tramadol ou morphine orale, avec hospitalisation possible en surveillance continue.', claimIds: ['dl-fr-has-nsaid-safety', 'dl-fr-has-tonsil'] },
          { text: 'RCP du paracétamol IV : ≤ 10 kg, 7,5 mg/kg (0,75 mL/kg), 30 mg/kg/j au maximum ; de 10 à 33 kg, 15 mg/kg (1,5 mL/kg), 60 mg/kg/j sans dépasser 2 g ; de 33 à 50 kg, 60 mg/kg/j sans dépasser 3 g. Attention à la confusion mg/mL.', claimIds: ['dl-fr-label-paracetamol-dose'] },
          { text: 'Fiche titration (2015) : chez l’enfant, dose de charge de 0,1 à 0,15 mg/kg en 10 min, puis bolus d’environ 0,02 mg/kg toutes les 5 à 10 min. Dépression respiratoire : naloxone 10 µg/kg IV. Guide marocain 2018, enfant brûlé : morphine 0,1 mg/kg + paracétamol IV 15 mg/kg toutes les 6 h, puis titration.', claimIds: ['dl-fr-titration-terrain', 'dl-fr-opioid-protocol', 'dl-ma-ped-burn'] },
        ],
        preuves: [
          { text: 'EVENDOL (fiche des auteurs) : de la naissance à 7 ans, score sur 15, seuil de traitement 4/15 ; réévaluer au pic d’action (30 à 45 min par voie orale, 5 à 20 min en IV). Le guide marocain 2018 imprime « seuil de traitement est de 15 » : probable erreur, à vérifier avec la fiche.', claimIds: ['dl-fr-evendol', 'dl-ma-ped-scales'] },
          { text: 'Les textes divergent sur EVENDOL en postopératoire : la RFE SFAR 2016 la dit validée seulement en préhospitalier et aux urgences ; la fiche EVENDOL la présente plus largement. En SSPI, la RFE recommande la FLACC avant 7 ans.', claimIds: ['dl-fr-rfe-child-scales', 'dl-fr-evendol'] },
          { text: 'RFE SFAR 2016 : dexaméthasone 0,15 mg/kg chez l’enfant pour réduire la douleur postopératoire. HAS 2016 : sur 48 à 72 h et aux doses recommandées, l’ibuprofène est aussi sûr que le paracétamol.', claimIds: ['dl-fr-rfe-dexa', 'dl-fr-has-nsaid-safety'] },
        ],
      },
      worked: {
        title: 'Enfant de 20 kg après une ostéosynthèse de l’avant-bras',
        steps: [
          'En SSPI, 6 ans : il s’autoévalue avec l’échelle des visages (RFE 2016).',
          'Paracétamol IV 15 mg/kg = 300 mg (30 mL), 60 mg/kg/j au plus, et ibuprofène oral en association, non en alternance (HAS 2016, RCP).',
          'Douleur intense : titration de morphine, charge 0,1 mg/kg = 2 mg en 10 min, puis bolus d’environ 0,4 mg (fiche 2015).',
          'Pas de codéine à cet âge ; naloxone prête à 10 µg/kg, soit 200 µg.',
        ],
        claimIds: ['dl-fr-rfe-child-scales', 'dl-fr-label-paracetamol-dose', 'dl-fr-has-principles', 'dl-fr-titration-terrain', 'dl-fr-has-codeine', 'dl-fr-opioid-protocol'],
      },
      exercises: ['dlParacetamolMax', 'dlParacetamolChildVolume', 'dlMorphineChild'],
      task: { module: 'M16', text: 'Dans la salle des médicaments, ouvrez la fiche paracétamol : pour un enfant de 12 kg, écrivez la dose par prise en mg et en mL, et la dose maximale par 24 h.' },
      mastery: ['q-dl-ped-flacc', 'q-dl-ped-evendol', 'q-dl-ped-codeine', 'q-dl-ped-ibu', 'q-dl-ped-alternate', 'q-dl-ped-morphine-oral', 'q-dl-ped-titration', 'q-dl-ped-para-iv'],
      reflect: ['Quelle échelle pédiatrique votre SSPI utilise-t-elle, et avec quel seuil ?', 'La codéine figure-t-elle encore dans les ordonnances de sortie pédiatriques de votre hôpital ?'],
    },
  ],
};
