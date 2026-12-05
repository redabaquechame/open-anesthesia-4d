/**
 * Course « Anesthésie selon le terrain et chez l’enfant » (6 lessons, in French): the coronary patient,
 * the diabetic, the obese patient and sleep apnoea, the older patient and delirium, the pregnant woman and
 * the caesarean section, the child.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/terrain.ts). Moroccan and
 * French texts come first (Guide marocain des urgences pédiatriques 2018, GIHP/SFAR 2018, SFAR/SFD 2018,
 * SFAR 2018 curares, SFAR 2024 hémodynamique, SFAR/ADARPEF 2018 and 2023); European and UK texts follow
 * (ESC 2022, ESAIC 2024, Association of Anaesthetists 2015, OAA/DAS 2015, QRH). Where two texts give
 * different numbers, the lesson says so. Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const TERRAIN_COURSE: Course = {
  id: 'terrain',
  title: 'Anesthésie selon le terrain et chez l’enfant',
  summary: 'Adapter l’anesthésie au patient : coronarien sous antiplaquettaires, diabétique, obèse et apnéique, sujet âgé exposé au délirium, femme enceinte pour césarienne, enfant. Les doses viennent des textes marocains et français d’abord (Guide des urgences pédiatriques 2018, SFAR, GIHP, SFD, ADARPEF), puis européens (ESC, ESAIC) et britanniques ; les écarts entre sources sont signalés.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar22', 'iar23'],
  lessons: [
    {
      id: 'te-coronarien',
      title: 'Le coronarien en chirurgie non cardiaque',
      objectives: ['Classer une intervention selon son risque hémorragique sous antiplaquettaires', 'Donner les délais d’arrêt et de reprise de l’aspirine et des anti-P2Y12', 'Décider du délai entre un stent coronaire et une chirurgie programmée', 'Gérer bêtabloquant, IEC et statine en périopératoire'],
      jalons: [1, 7, 8],
      pretest: ['q-te-aap-aspirin', 'q-te-aap-stent', 'q-te-esc-bb'],
      levels: {
        essentiel: [
          { text: 'GIHP/GFHT/SFAR 2018 : chaque intervention est classée selon le risque hémorragique sous antiplaquettaires. Risque faible : réalisable sous bithérapie (par exemple la cataracte). Risque intermédiaire : réalisable sous aspirine seule ; c’est la majorité des procédures. Risque élevé : aucun antiplaquettaire acceptable (par exemple la neurochirurgie intracrânienne).', claimIds: ['te-aap-risk-categories'] },
          { text: 'L’aspirine est poursuivie en préopératoire (accord fort). Si elle a été interrompue, on la reprend aussi tôt que possible, au mieux le jour même, selon le risque de saignement.', claimIds: ['te-aap-aspirin-continue'] },
          { text: 'Quand l’arrêt est indiqué, dernière prise : aspirine à J-3, clopidogrel et ticagrélor à J-5, prasugrel à J-7 (J0 = jour de l’intervention). Neurochirurgie intracrânienne : J-5, J-7, J-7 et J-9. Pas de relais par héparine (HNF ou HBPM) ni par AINS.', claimIds: ['te-aap-stop-days'] },
          { text: 'ESC 2022 : un bêtabloquant pris au long cours est maintenu en périopératoire. Le débuter juste avant une chirurgie non cardiaque n’apporte pas de bénéfice net dans la plupart des analyses.', claimIds: ['te-esc-betablockers'] },
        ],
        clinique: [
          { text: 'Après un stent coronaire (GIHP/SFAR 2018) : reporter la chirurgie à la fin de la bithérapie quand cela ne fait pas courir de risque vital ou fonctionnel majeur. Sinon, au-delà du 1er mois quel que soit le stent, sous aspirine, dans un centre avec cardiologie interventionnelle 24 h/24. Après un infarctus ou un stent à haut risque thrombotique : au-delà du 6e mois. La décision est discutée avec un cardiologue et tracée.', claimIds: ['te-aap-stent-delay'] },
          { text: 'Reprise : un anti-P2Y12 interrompu est repris au mieux dans les 24 à 72 heures, avec la même molécule. Pas d’AINS en périopératoire sous bithérapie.', claimIds: ['te-aap-p2y12-resume'] },
          { text: 'ALR rachidienne : contre-indiquée sous clopidogrel, prasugrel ou ticagrélor, sauf arrêt respectivement 5, 7 et 5 jours avant le geste.', claimIds: ['te-aap-neuraxial'] },
          { text: 'IEC et ARA2 (ESC 2022) : les arrêter dans les 24 h avant la chirurgie s’accompagne de moins d’hypotension peropératoire ; ne pas les prendre le matin n’est pas associé à la mortalité. S’ils sont suspendus, on les reprend dès que possible. Une statine déjà indiquée est poursuivie.', claimIds: ['te-esc-acei', 'te-esc-statins'] },
        ],
        preuves: [
          { text: 'L’aspirine au long cours jusqu’à 300 mg/j n’est pas diminuée avant la chirurgie : réduire la dose n’est pas une stratégie proposée par le GIHP.', claimIds: ['te-aap-stop-days'] },
          { text: 'Lecture des deux textes : le GIHP (français) fixe les délais d’arrêt et de report ; l’ESC 2022 (européen) traite surtout des médicaments cardiovasculaires. Seul le texte des sections de l’ESC a été lu : ses tableaux de recommandations, en image, n’ont pas été ouverts.', claimIds: ['te-aap-stent-delay', 'te-esc-betablockers'], derived: true },
          { text: 'Le score RCRI, qui estime le risque cardiaque, est traité dans la leçon de consultation préanesthésique ; ici, on décide de la conduite à tenir une fois le risque connu.', claimIds: ['m10-rcri', 'te-aap-risk-categories'], derived: true },
        ],
      },
      worked: {
        title: 'Stent récent et chirurgie digestive',
        steps: [
          'Patient de 64 ans, stent actif posé il y a 3 semaines pour angor stable, sous aspirine et clopidogrel ; cholécystectomie pour lithiase non compliquée.',
          'La chirurgie peut attendre : on la reporte à la fin de la bithérapie, et au minimum au-delà du 1er mois.',
          'Le jour venu, risque hémorragique intermédiaire : aspirine poursuivie, clopidogrel arrêté avec dernière prise à J-5, sans relais par HBPM.',
          'Après l’intervention, reprise du clopidogrel au mieux dans les 24 à 72 heures ; la décision est discutée avec le cardiologue et tracée dans le dossier.',
        ],
        claimIds: ['te-aap-stent-delay', 'te-aap-stop-days', 'te-aap-aspirin-continue', 'te-aap-p2y12-resume'],
      },
      exercises: [],
      task: { module: 'M10', text: 'En consultation préanesthésique, prenez un patient coronarien : classez le risque hémorragique de l’intervention, puis écrivez la date de la dernière prise de chaque antiplaquettaire et la date de reprise.' },
      mastery: ['q-te-aap-aspirin', 'q-te-aap-days', 'q-te-aap-bridge', 'q-te-aap-stent', 'q-te-aap-mi', 'q-te-aap-neuraxial', 'q-te-aap-resume', 'q-te-esc-bb', 'q-te-esc-acei'],
      reflect: ['Qui, dans votre hôpital, décide de l’arrêt d’un antiplaquettaire avant une chirurgie, et où la décision est-elle écrite ?'],
    },
    {
      id: 'te-diabete',
      title: 'Le patient diabétique',
      objectives: ['Interpréter l’HbA1c en consultation et savoir quand reporter', 'Gérer insuline, metformine et inhibiteurs de SGLT2 avant l’intervention', 'Conduire une insulinothérapie IV périopératoire avec un objectif glycémique sûr'],
      jalons: [1, 7, 9],
      pretest: ['q-te-dia-t1d', 'q-te-dia-target', 'q-te-dia-sglt2'],
      levels: {
        essentiel: [
          { text: 'SFAR/SFD 2018 : l’équilibre se juge sur l’HbA1c et les glycémies récentes. On reporte une chirurgie non urgente si l’HbA1c dépasse 9 % (déséquilibre) ou si elle est inférieure à 5 % chez un patient sous insuline ou sulfamides (hypoglycémies sévères probables). Entre 8 et 9 % ou entre 5 et 6 %, on discute un ajustement avec le médecin traitant ou le diabétologue.', claimIds: ['te-dia-hba1c'] },
          { text: 'La veille et le matin : antidiabétiques non insuliniques non pris le matin ; metformine arrêtée dès la veille au soir ; insulines à la dose habituelle la veille au soir ; pompe à insuline gardée jusqu’au bloc. Pas de perfusion de glucose préopératoire chez le patient sans insuline.', claimIds: ['te-dia-drugs-morning'] },
          { text: 'Diabète de type 1 : l’insuline basale n’est jamais arrêtée. Le manque d’insuline conduit à l’acidocétose en quelques heures.', claimIds: ['te-dia-t1d-basal'] },
          { text: 'Objectif glycémique périopératoire : 0,90 à 1,80 g/L (5 à 10 mmol/L). Au-dessus de 1,80 g/L, la morbi-mortalité augmente ; la normoglycémie stricte (0,80-1,20 g/L) augmente les hypoglycémies sévères. Le diabétique passe en premier le matin.', claimIds: ['te-dia-target'] },
        ],
        clinique: [
          { text: 'Insuline IV (SFAR/SFD 2018) : analogue rapide au pousse-seringue, toujours avec un apport IV de glucose d’environ 4 g/h et de potassium selon les besoins. Glycémie toutes les 1 à 2 h, kaliémie toutes les 4 h. Une pompe personnelle retirée au début de l’intervention est relayée tout de suite par l’insuline IV.', claimIds: ['te-dia-iv-insulin'] },
          { text: 'Le lecteur capillaire surestime la glycémie, surtout en vasoconstriction et en hypoglycémie : une lecture de 0,7 g/L se traite comme une hypoglycémie et se vérifie au laboratoire.', claimIds: ['te-dia-iv-insulin'] },
          { text: 'Metformine : ne pas la reprendre avant 48 h après une chirurgie majeure, et seulement si la fonction rénale est correcte. On recherche clairance < 60 mL/min, produit de contraste iodé, déshydratation ou jeûne, insuffisance cardiaque sévère (FEVG < 30 %).', claimIds: ['te-dia-metformin'] },
          { text: 'Inhibiteurs de SGLT2 (ESC 2022, citant la FDA) : suspension au moins 3 à 4 jours avant une chirurgie programmée ; tout signe évocateur d’acidocétose euglycémique impose de doser les cétones, même si la glycémie est normale.', claimIds: ['te-esc-sglt2'] },
          { text: 'Gastroparésie : risque de stase et d’inhalation à l’induction. Devant des signes évocateurs, échographie de l’antre gastrique ; dans le doute, induction en séquence rapide.', claimIds: ['te-dia-gastroparesis'] },
        ],
        preuves: [
          { text: 'L’HbA1c reflète la glycémie moyenne des 3 mois précédents : glycémie moyenne (g/L) = [(28,7 × HbA1c %) − 46,7] / 100. Une HbA1c de 9 % correspond à environ 2,12 g/L.', claimIds: ['te-dia-hba1c-formula'] },
          { text: 'NVPO : dexaméthasone 4 mg plutôt que 8 mg, associée au dropéridol ou à un sétron, car 8 à 10 mg élèvent davantage la glycémie.', claimIds: ['te-dia-dexamethasone'] },
          { text: 'La RFE SFAR/SFD date de 2018 et ne traite pas des inhibiteurs de SGLT2 : la règle des 3 à 4 jours vient de la FDA, citée par l’ESC 2022. Vérifiez le protocole de votre service.', claimIds: ['te-esc-sglt2', 'te-dia-drugs-morning'], derived: true },
        ],
      },
      worked: {
        title: 'Diabétique de type 2 sous insuline et metformine',
        steps: [
          'Consultation : HbA1c 7,4 % (glycémie moyenne d’environ 1,66 g/L) : pas de raison de reporter.',
          'Veille : metformine arrêtée le soir ; insuline basale à la dose habituelle la veille au soir.',
          'Matin : premier de la liste ; pas d’antidiabétique oral ; glycémie à l’arrivée.',
          'Au bloc : objectif 0,90-1,80 g/L ; si une insuline IV est nécessaire, toujours avec du glucose IV et une surveillance horaire de la glycémie.',
          'Après une chirurgie majeure : metformine reprise au plus tôt à 48 h, fonction rénale vérifiée.',
        ],
        claimIds: ['te-dia-hba1c', 'te-dia-hba1c-formula', 'te-dia-drugs-morning', 'te-dia-target', 'te-dia-iv-insulin', 'te-dia-metformin'],
      },
      exercises: ['teHba1c'],
      task: { module: 'M10', text: 'En consultation, prenez un patient diabétique : notez son HbA1c, dites s’il faut reporter, et écrivez la consigne de la veille et du matin pour chacun de ses traitements.' },
      mastery: ['q-te-dia-t1d', 'q-te-dia-target', 'q-te-dia-sglt2', 'q-te-dia-hba1c-high', 'q-te-dia-hba1c-low', 'q-te-dia-metformin', 'q-te-dia-meter', 'q-te-dia-insulin-glucose', 'q-te-dia-gastro', 'q-te-dia-dexa'],
      reflect: ['Votre service a-t-il un protocole écrit d’insuline IV, et qui contrôle la glycémie en salle ?'],
    },
    {
      id: 'te-obese',
      title: 'L’obèse et l’apnée du sommeil',
      objectives: ['Choisir le poids de référence (total, idéal, maigre) pour chaque médicament', 'Installer et préoxygéner l’obèse pour allonger l’apnée sans hypoxémie', 'Régler le volume courant sur le poids idéal', 'Dépister l’apnée du sommeil et organiser la surveillance postopératoire'],
      jalons: [7, 8, 10],
      pretest: ['q-te-ob-sux', 'q-te-ob-ramped', 'q-te-ob-vt'],
      levels: {
        essentiel: [
          { text: 'Trois poids (Association of Anaesthetists 2015) : poids total ; poids idéal = taille (cm) − 105 chez la femme, − 100 chez l’homme ; poids ajusté = poids idéal + 0,4 × (poids total − poids idéal). La masse maigre dépasse rarement 100 kg chez l’homme et 70 kg chez la femme.', claimIds: ['te-ob-weights'] },
          { text: 'Règle générale : doser sur la masse maigre et titrer, plutôt que sur le poids total. La dose d’induction est corrélée à la masse maigre ; après un bolus unique, le réveil est plus rapide.', claimIds: ['te-ob-lbw-dosing'] },
          { text: 'Curares (RFE SFAR 2018) : chez l’obèse massif, curare d’action rapide pour l’intubation ; succinylcholine 1 mg/kg sur le poids réel ; curare non dépolarisant sur la masse maigre.', claimIds: ['te-ob-sfar-sux', 'te-ob-sfar-ndmr'] },
          { text: 'Installation : l’obèse désature vite. Position rampée, tragus de l’oreille au niveau du sternum, bras écartés du thorax, pour l’induction comme pour le réveil.', claimIds: ['te-ob-ramped'] },
        ],
        clinique: [
          { text: 'Ventilation : volume courant initial de 5 à 7 mL/kg de poids idéal, pression de crête sous 35 cmH₂O.', claimIds: ['te-ob-vt'] },
          { text: 'Rocuronium : sur le poids total, il n’agit pas beaucoup plus vite mais dure nettement plus longtemps. Monitorage de la curarisation dès qu’un curare est donné.', claimIds: ['te-ob-nmb-uk'] },
          { text: 'Apnée du sommeil : STOP-BANG, un point par critère, risque significatif à partir de 5. Le SAOS méconnu ou la PPC mal tolérée exposent au risque le plus élevé. La PPC du domicile est reprise en salle, voire en SSPI.', claimIds: ['te-ob-osa'] },
          { text: 'Morphiniques : la masse maigre est le point de départ ; si des opioïdes de longue durée sont nécessaires chez un patient non stabilisé sous PPC, surveillance de niveau 2. Anesthésiques locaux : calcul plus sûr sur la masse maigre.', claimIds: ['te-ob-lbw-dosing', 'te-ob-osa'] },
        ],
        preuves: [
          { text: 'Sugammadex après rocuronium chez l’obèse massif (RFE SFAR 2018, R8.5) : dose adaptée à la masse idéale, 2 mg/kg de masse idéale majorée de 40 % pour un bloc partiel, 4 mg/kg pour un bloc profond. L’AMM indique le poids réel : la RFE s’en écarte, sur la base d’études cliniques.', claimIds: ['te-ob-sfar-ndmr'] },
          { text: 'Deux formules de poids idéal : taille − 105 chez la femme pour l’Association of Anaesthetists, taille − 110 dans l’argumentaire SFAR ; − 100 chez l’homme dans les deux. Pour 160 cm, cela donne 55 ou 50 kg : notez la formule utilisée.', claimIds: ['te-ob-weights', 'te-ob-sfar-ndmr'], derived: true },
          { text: 'Pourquoi la succinylcholine se dose sur le poids total : l’activité cholinestérasique plasmatique est augmentée chez l’obèse, et des doses sur la masse idéale ou maigre donnent de mauvaises conditions d’intubation.', claimIds: ['te-ob-nmb-uk', 'te-ob-sfar-sux'] },
        ],
      },
      worked: {
        title: 'Homme de 178 cm et 145 kg pour une cholécystectomie',
        steps: [
          'Poids idéal : 178 − 100 = 78 kg. Le poids total ne sert que pour la succinylcholine.',
          'STOP-BANG à 6 : risque significatif d’apnée du sommeil ; il apporte sa PPC.',
          'Position rampée, tragus au niveau du sternum ; préoxygénation ; induction titrée sur la masse maigre ; rocuronium sur la masse maigre et monitorage du TOF.',
          'Volume courant initial 5 à 7 mL/kg de 78 kg, soit 390 à 546 mL, pression de crête sous 35 cmH₂O.',
          'Réveil en position assise ; PPC reprise en SSPI si l’oxygène seul ne suffit pas ; analgésie avec le moins possible de morphiniques de longue durée.',
        ],
        claimIds: ['te-ob-weights', 'te-ob-osa', 'te-ob-ramped', 'te-ob-lbw-dosing', 'te-ob-sfar-ndmr', 'te-ob-vt'],
      },
      exercises: ['teObIbw'],
      task: { module: 'M1_M2', text: 'Dans la salle machine, réglez le volume courant d’un obèse de 175 cm et 140 kg sur son poids idéal, puis comparez avec un réglage sur le poids réel : que deviennent les pressions ?' },
      mastery: ['q-te-ob-sux', 'q-te-ob-ramped', 'q-te-ob-vt', 'q-te-ob-roc', 'q-te-ob-induction', 'q-te-ob-stopbang', 'q-te-ob-cpap', 'q-te-ob-sugammadex', 'q-te-ob-lbw-plateau'],
      reflect: ['Avez-vous une table et des coussins pour la position rampée dans votre bloc ?', 'Où est notée la PPC du patient dans votre dossier d’anesthésie ?'],
    },
    {
      id: 'te-age',
      title: 'Le sujet âgé et le délirium postopératoire',
      objectives: ['Dépister le risque de délirium en consultation', 'Citer les mesures non médicamenteuses de prévention', 'Connaître la place de l’EEG, de la dexmédétomidine et de l’halopéridol'],
      jalons: [1, 7, 12],
      pretest: ['q-te-pod-screen', 'q-te-pod-multi', 'q-te-pod-type'],
      levels: {
        essentiel: [
          { text: 'ESAIC 2024 : la consultation d’anesthésie du sujet âgé comprend le dépistage des facteurs de risque de délirium (recommandation). Le résultat est partagé avec l’équipe et les mesures de prévention sont notées au dossier. Le risque augmente après 60 ans ; les patients fragiles en tirent le plus de bénéfice.', claimIds: ['te-pod-screening'] },
          { text: 'Chez tout patient à risque : interventions non médicamenteuses multicomposantes. Réorientation, aide au sommeil (calme, masque ou bouchons la nuit, pas de caféine l’après-midi ni le soir), mobilisation précoce, retrait précoce des sondes, alimentation précoce.', claimIds: ['te-pod-multicomponent'] },
          { text: 'Le type d’anesthésie ne change pas le risque : l’ESAIC ne suggère aucun type de chirurgie ni d’anesthésie pour réduire le délirium.', claimIds: ['te-pod-anaesthesia-type'] },
        ],
        clinique: [
          { text: 'Peropératoire : guider la profondeur d’anesthésie par un index EEG est suggéré ; un monitorage EEG multiparamétrique (burst suppression, matrice de densité spectrale) aussi.', claimIds: ['te-pod-eeg'] },
          { text: 'Dexmédétomidine en prévention : peser le bénéfice face à la bradycardie et à l’hypotension.', claimIds: ['te-pod-drugs'] },
          { text: 'Délirium installé : d’abord les mesures non médicamenteuses ; si elles échouent, halopéridol à faible dose (suggestion).', claimIds: ['te-pod-drugs'] },
          { text: 'Dépistage : outil validé au moins une fois par jour, de préférence deux ou trois fois, pendant au moins 3 jours, dès la SSPI. Le délirium fluctue au cours de la journée : un seul examen le manque.', claimIds: ['te-pod-detection'] },
        ],
        preuves: [
          { text: 'Sur l’ALR : six études sur sept ne trouvent pas de différence de délirium entre anesthésie locorégionale et générale. Le choix de la technique se fait sur d’autres critères.', claimIds: ['te-pod-anaesthesia-type'] },
          { text: 'L’ESAIC n’a retenu que des études utilisant un outil validé au moins une fois par jour pendant au moins 3 jours : une étude qui cherche le délirium une seule fois sous-estime sa fréquence.', claimIds: ['te-pod-detection'] },
          { text: 'Les mêmes recommandations EEG sont reprises dans la leçon sur l’EEG et la profondeur d’anesthésie.', claimIds: ['iv-peeg-postoperative-delirium', 'te-pod-eeg'], derived: true },
        ],
      },
      worked: {
        title: 'Patiente de 86 ans, fracture du col du fémur',
        steps: [
          'Consultation : âge, troubles cognitifs, fragilité : risque élevé de délirium, noté au dossier et transmis à l’équipe.',
          'Technique : rachianesthésie ou AG selon les autres critères ; le type d’anesthésie ne change pas le risque de délirium.',
          'Si AG : profondeur guidée par l’EEG.',
          'Après : lunettes et appareils auditifs rendus, réorientation, sommeil protégé, mobilisation et alimentation précoces, sonde urinaire retirée tôt ; dépistage quotidien avec un outil validé.',
        ],
        claimIds: ['te-pod-screening', 'te-pod-anaesthesia-type', 'te-pod-eeg', 'te-pod-multicomponent', 'te-pod-detection'],
      },
      exercises: [],
      task: { module: 'M4', text: 'Dans la salle AIVOC/EEG, entretenez une anesthésie chez un patient de 85 ans : à quel moment voyez-vous apparaître des suppressions de bouffées, et que faites-vous ?' },
      mastery: ['q-te-pod-screen', 'q-te-pod-multi', 'q-te-pod-type', 'q-te-pod-eeg', 'q-te-pod-dexmed', 'q-te-pod-halo', 'q-te-pod-detect'],
      reflect: ['Quel outil de dépistage du délirium votre service utilise-t-il, et qui le remplit ?'],
    },
    {
      id: 'te-cesarienne',
      title: 'La femme enceinte et la césarienne',
      objectives: ['Fixer la cible de pression artérielle sous rachianesthésie pour césarienne', 'Prévenir l’hypotension par phényléphrine ou noradrénaline et co-remplissage', 'Préparer une anesthésie générale : prévention de l’inhalation, position, préoxygénation, doses'],
      jalons: [8, 9, 13],
      pretest: ['q-te-ces-80', 'q-te-ces-prophylaxis', 'q-te-ces-antacid'],
      levels: {
        essentiel: [
          { text: 'RFE SFAR 2024, césarienne programmée sous rachianesthésie : sans prophylaxie, l’hypotension survient dans 50 à 80-90 % des cas. Cible : PAS entre 90 et 100 % de la valeur mesurée avant la rachianesthésie (OBS R.1.1, grade 2).', claimIds: ['te-ces-sbp-target'] },
          { text: 'Hypotension maternelle : PAS < 80 % de la valeur de base. Elle se traite sans délai, pour réduire l’acidose néonatale (OBS R.1.2).', claimIds: ['te-ces-treat-80'] },
          { text: 'Prophylaxie : phényléphrine ou noradrénaline faiblement concentrée (OBS R.4.2, grade 1), avec un co-remplissage rapide par cristalloïdes dès l’induction de la rachianesthésie (OBS R.4.4). Aucune des deux n’est préférée (OBS 4.3).', claimIds: ['te-ces-prophylaxis'] },
          { text: 'Pas d’éphédrine en prophylaxie (OBS R.4.1, grade 1) : elle passe fortement le placenta et donne plus d’acidose néonatale. Elle reste utile en bolus curatif, surtout si une bradycardie apparaît sous phényléphrine.', claimIds: ['te-ces-no-ephedrine'] },
        ],
        clinique: [
          { text: 'Doses de départ (argumentaire SFAR 2024) : phényléphrine autour de 50 µg/min (3000 µg/h) au pousse-seringue, bolus curatif de 50 à 100 µg ; noradrénaline (tartrate) à 5 µg/min (300 µg/h), bolus de 5 à 10 µg.', claimIds: ['te-ces-doses'] },
          { text: 'Anesthésie générale, prévention de l’inhalation (OAA/DAS 2015) : en programmé, anti-H2 la veille au soir et 2 h avant ; citrate de sodium juste avant l’induction. En travail : anti-H2 IV s’il n’a pas été donné, et citrate de sodium.', claimIds: ['te-ces-antacid'] },
          { text: 'Position et préoxygénation : décalage utérin latéral et proclive de 20 à 30° ; débit de gaz frais d’au moins 10 L/min, masque étanche ; 2 minutes suffisent à terme ; lunettes nasales à 5 L/min possibles.', claimIds: ['te-ces-position-preox'] },
          { text: 'Induction : dose d’hypnotique suffisante (NAP5 : mémorisations avec un thiopental < 4 mg/kg). Rocuronium 1,0 à 1,2 mg/kg avec sugammadex disponible (16 mg/kg) : alternative à la succinylcholine.', claimIds: ['te-ces-induction'] },
        ],
        preuves: [
          { text: 'Tartrate et base : en France la noradrénaline est libellée en tartrate, la littérature en base ; 1 mg de base = 2 mg de tartrate. Une seringue « 10 µg/mL de tartrate » contient 5 µg/mL de base.', claimIds: ['te-ces-doses'] },
          { text: 'Pourquoi traiter sous 80 % : la baisse de pression maternelle est liée aux nausées-vomissements et à l’acidose néonatale ; c’est la base des recommandations OBS R.1.1 et R.1.2.', claimIds: ['te-ces-sbp-target', 'te-ces-treat-80'] },
          { text: 'Ces recommandations SFAR portent sur la césarienne programmée sous rachianesthésie ; la prévention de l’inhalation et l’induction viennent d’un texte britannique de 2015 (OAA/DAS). L’éclampsie et l’hémorragie du post-partum sont traitées dans le cours des crises.', claimIds: ['te-ces-prophylaxis', 'te-ces-antacid'], derived: true },
        ],
      },
      worked: {
        title: 'Césarienne programmée sous rachianesthésie',
        steps: [
          'PAS de base avant la ponction : 124 mmHg. Cible : 112 à 124 mmHg (90 à 100 %) ; hypotension si < 99 mmHg (80 %).',
          'Dès l’injection intrathécale : phényléphrine au pousse-seringue vers 50 µg/min et co-remplissage rapide par cristalloïde.',
          'PAS à 95 mmHg à la 5e minute : bolus de phényléphrine 50 à 100 µg sans attendre.',
          'Bradycardie maternelle sous phényléphrine avec hypotension : un bolus d’éphédrine est possible.',
        ],
        claimIds: ['te-ces-sbp-target', 'te-ces-treat-80', 'te-ces-prophylaxis', 'te-ces-doses', 'te-ces-no-ephedrine'],
      },
      exercises: ['teCesRate'],
      task: { module: 'M7', text: 'Dans la salle rachis, suivez les couches que traverse l’aiguille jusqu’à l’espace péridural (la salle simule une aiguille de Tuohy, pas une rachianesthésie) ; pour une rachianesthésie, l’aiguille va plus loin et traverse la dure-mère. Puis, pour une PAS de base de 130 mmHg, calculez la cible de 90 % et le seuil de 80 %, et dites quel vasoconstricteur vous préparez.' },
      mastery: ['q-te-ces-80', 'q-te-ces-prophylaxis', 'q-te-ces-antacid', 'q-te-ces-target', 'q-te-ces-ephedrine', 'q-te-ces-phenyl', 'q-te-ces-tartrate', 'q-te-ces-position', 'q-te-ces-induction'],
      reflect: ['Comment est étiquetée la noradrénaline de votre maternité : en base ou en tartrate ?'],
    },
    {
      id: 'te-enfant',
      title: 'L’enfant',
      objectives: ['Choisir la sonde (diamètre, ballonnet, repère) et le dispositif selon l’âge et l’intervention', 'Calculer les besoins hydriques et choisir le soluté peropératoire', 'Donner les doses d’urgence par kilo (adrénaline, succinylcholine) et leurs sources', 'Traiter un laryngospasme dans l’ordre'],
      jalons: [8, 9, 10],
      pretest: ['q-te-ped-tube', 'q-te-ped-acr-adrenaline', 'q-te-ped-laryngo-first'],
      levels: {
        essentiel: [
          { text: 'Sonde (Guide marocain des urgences pédiatriques 2018) : diamètre interne sans ballonnet (âge / 4) + 4 mm ; avec ballonnet (âge / 4) + 3,5 mm ; repère de la sonde orale à la commissure (âge / 2) + 12 cm. Avant 2 ans, le guide donne un tableau : nouveau-né à terme 3,5 mm, nourrisson 3,5 à 4 mm.', claimIds: ['te-ped-tube-ma'] },
          { text: 'RFE SFAR/ADARPEF 2018 : sondes à ballonnet plutôt que sans ballonnet, pression du ballonnet sans dépasser 20 cmH₂O (R5, grade 1+) ; pas de ballonnet sous 3 kg. Sonde à ballonnet pour l’amygdalectomie.', claimIds: ['te-ped-cuffed-sfar', 'te-ped-sga-sfar'] },
          { text: 'Besoins d’entretien (Holliday et Segar, règle des 4-2-1, Guide marocain 2018) : 4 mL/kg/h jusqu’à 10 kg ; 40 mL + 2 mL/kg/h au-delà de 10 kg ; 60 mL + 1 mL/kg/h au-delà de 20 kg.', claimIds: ['te-ped-holliday-ma'] },
          { text: 'Arrêt cardiaque (Guide marocain 2018) : ventilation 15:2, compressions 100 à 120/min, voie intra-osseuse si pas de veine ; adrénaline 10 µg/kg IV ou IO toutes les 3 à 5 min, soit 0,1 mL/kg d’une ampoule de 1 mg diluée dans 10 mL ; chocs de 4 J/kg.', claimIds: ['te-ped-acr-ma'] },
          { text: 'Laryngospasme (fiche QRH 3-6) : appeler à l’aide ; subluxation de la mâchoire, arrêt des stimulations ; retirer ce qui obstrue ; PPC en O₂ 100 % au masque sans insufflations vigoureuses. S’il persiste : approfondir l’anesthésie et donner un curare ; envisager l’intubation.', claimIds: ['te-ped-laryngospasm-qrh'] },
        ],
        clinique: [
          { text: 'Dispositif (SFAR/ADARPEF 2018) : supraglottique plutôt que sonde pour une chirurgie superficielle courte programmée (moins de laryngospasmes au retrait) ; en intubation et ventilation difficiles imprévues, supraglottique pour oxygéner ; pression du coussinet limitée à 40 cmH₂O.', claimIds: ['te-ped-sga-sfar'] },
          { text: 'Enfant enrhumé : masque facial si l’intervention le permet ; avant 6 ans, salbutamol nébulisé avant l’AG, 2,5 mg sous 20 kg et 5 mg au-dessus ; pas de lidocaïne à l’induction pour réduire les complications respiratoires.', claimIds: ['te-ped-uri-sfar'] },
          { text: 'Séquence rapide (SFAR/ADARPEF 2018) : succinylcholine en première intention, rocuronium (> 0,9 mg/kg) si contre-indication. Doses : < 1 mois 1,8 mg/kg ; 1 mois à 1 an 2 mg/kg ; 1 à 10 ans 1,2 mg/kg ; > 10 ans 1 mg/kg. Hors séquence rapide, curare non dépolarisant à l’induction IV.', claimIds: ['te-ped-rsi-sfar'] },
          { text: 'Guide marocain 2018 : suxaméthonium 1 mg/kg IVD après atropine 20 µg/kg, 1,5 mg/kg avant 1 an ; délai 1 min, durée 5 à 10 min. Contre-indications : crush, brûlures étendues, HTIC, hyperkaliémie, plaie du globe, maladie neuromusculaire.', claimIds: ['te-ped-sux-ma'] },
          { text: 'Soluté peropératoire (RPP SFAR/ADARPEF 2023) : glucosé 5 % avec au moins 4 g/L de NaCl chez le nouveau-né ; isotonique balancé glucosé à 1 % chez le nourrisson et le jeune enfant ; balancé isotonique au-delà de 3 ans. Glucose environ 0,12 g/kg/h, au plus 0,3. Remplissage : 20 mL/kg de cristalloïde balancé, renouvelable.', claimIds: ['te-ped-fluids-sfar'] },
          { text: 'Anaphylaxie (Guide marocain 2018) : adrénaline IM dans la cuisse 0,01 mg/kg, au plus 0,5 mg, répétable après 5 min ; sans réponse, perfusion de 0,1 à 1 µg/kg/min ; sérum salé 20 mL/kg. Hypotension de 1 à 10 ans : PAS < 70 + 2 × âge (ans) mmHg.', claimIds: ['te-ped-anaphylaxis-ma'] },
        ],
        preuves: [
          { text: 'Les sources diffèrent pour le suxaméthonium du nourrisson : 1,5 mg/kg avant 1 an dans le guide marocain, 2 mg/kg de 1 mois à 1 an dans la RFE SFAR/ADARPEF. Suivez le protocole de votre service et notez la source.', claimIds: ['te-ped-sux-ma', 'te-ped-rsi-sfar'] },
          { text: 'Laryngospasme, encadré A de la fiche QRH 3-6 : 0,25 à 0,5 mg/kg IV pour propofol, rocuronium, atracurium ou suxaméthonium ; suxaméthonium aussi IM (y compris dans la langue) à 4,0 mg/kg. Après l’épisode, surveiller l’inhalation et l’œdème pulmonaire à pression négative.', claimIds: ['te-ped-laryngospasm-qrh'] },
          { text: 'La dilution de l’adrénaline se calcule : 1 mg dans 10 mL = 100 µg/mL ; 10 µg/kg = 0,1 mL/kg. Une ampoule non diluée (1 mg/mL) au même volume donnerait dix fois la dose.', claimIds: ['te-ped-acr-ma'], derived: true },
          { text: 'Dans le guide marocain, la ligne du tableau qui porte la formule de la sonde est intitulée « Enfant > 12 ans » alors que les lignes précédentes s’arrêtent à 2 ans ; l’algorithme d’arrêt reprend les directives ERC 2015. Le jeûne de l’enfant est traité dans la leçon de consultation préanesthésique.', claimIds: ['te-ped-tube-ma', 'te-ped-acr-ma', 'm10-fasting-child'], derived: true },
        ],
      },
      worked: {
        title: 'Enfant de 6 ans et 20 kg pour amygdalectomie',
        steps: [
          'Sonde à ballonnet (amygdalectomie) : (6 / 4) + 3,5 = 5 mm ; préparer aussi 4,5 et 5,5 ; repère oral (6 / 2) + 12 = 15 cm ; ballonnet ≤ 20 cmH₂O.',
          'Entretien : 40 mL + 2 × 10 = 60 mL/h ; au-delà de 3 ans, soluté balancé isotonique.',
          'Dose d’urgence affichée : adrénaline 10 µg/kg = 200 µg, soit 2 mL de la dilution 1 mg dans 10 mL.',
          'Au retrait de la sonde, stridor puis silence : aide, subluxation de la mâchoire, PPC en O₂ 100 % ; s’il persiste, approfondir et curariser.',
        ],
        claimIds: ['te-ped-tube-ma', 'te-ped-sga-sfar', 'te-ped-cuffed-sfar', 'te-ped-holliday-ma', 'te-ped-fluids-sfar', 'te-ped-acr-ma', 'te-ped-laryngospasm-qrh'],
      },
      exercises: ['teTubeId', 'teHolliday', 'teAdrenalineVol'],
      task: { module: 'M9', text: 'Dans la salle des crises, réglez le poids de l’enfant et préparez la feuille de doses : adrénaline en µg et en mL de la dilution, succinylcholine selon la source de votre service.' },
      mastery: ['q-te-ped-tube', 'q-te-ped-acr-adrenaline', 'q-te-ped-laryngo-first', 'q-te-ped-depth', 'q-te-ped-cuff', 'q-te-ped-cuff-3kg', 'q-te-ped-sga', 'q-te-ped-uri', 'q-te-ped-sux-sfar', 'q-te-ped-sux-compare', 'q-te-ped-ndmr', 'q-te-ped-holliday', 'q-te-ped-fluids', 'q-te-ped-acr-dilution', 'q-te-ped-shock', 'q-te-ped-anaphylaxis', 'q-te-ped-hypotension', 'q-te-ped-laryngo-drug', 'q-te-ped-sux-im'],
      reflect: ['Votre salle a-t-elle une feuille de doses pédiatriques par poids, et quelle source cite-t-elle ?', 'Où sont rangées les sondes à ballonnet de petite taille ?'],
    },
  ],
};
