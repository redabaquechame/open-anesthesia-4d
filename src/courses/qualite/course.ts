/**
 * Course « Qualité, sécurité et situations d’exception » (7 lessons, in French): the operating-room check-list,
 * adverse events and RMM, medication errors, communication, hygiene and blood exposure, first aid, disasters.
 * Every block cites claims with status « sourced » (src/standards/courseClaims/qualite.ts and claims reused from the
 * deroulement, crises, airway and Moroccan-study sets). Moroccan texts come first (SMAR 2016, SMMU/SMAAR 2021 and
 * 2023, Moroccan studies), then French (HAS, SFAR/SFPC, INRS), then European and WHO texts.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const QUALITE_COURSE: Course = {
  id: 'qualite',
  title: 'Qualité, sécurité et situations d’exception',
  summary: 'Check-list du bloc, événements indésirables et RMM, erreurs médicamenteuses, communication SAED, hygiène des mains et accident d’exposition au sang, gestes de premiers secours, triage et plan d’urgence en catastrophe : les textes marocains d’abord (SMAR, SMMU/SMAAR), puis la HAS, la SFAR et les recommandations européennes et de l’OMS.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar33', 'iar34'],
  lessons: [
    // ── 1 ────────────────────────────────────────────────────────────────────────────────────────
    {
      id: 'ql-checklist',
      title: 'La check-list « sécurité du patient au bloc »',
      objectives: ['Citer les trois temps de la check-list et ce que vérifie chacun', 'Décider devant un item qui ne passe pas (oxymètre absent, saignement prévu, NO GO)', 'Situer la check-list dans les textes marocains (SMAR 2016, Helsinki) et dans les données de Rabat'],
      jalons: [9, 16, 14],
      pretest: ['q-ql-cl-moments', 'q-ql-cl-oximeter'],
      levels: {
        essentiel: [
          { text: 'SMAR 2016 : la sécurité en anesthésie dépend de trois facteurs souvent intriqués, humain, technique et organisationnel. Chaque établissement doit constituer un comité de suivi, à l’instar des CLIN et CLUD, qui veille à l’application des recommandations.', claimIds: ['ql-smar-three-factors'] },
          { text: 'SMAR 2016 : le matériel et les médicaments se vérifient par une check-list adaptée à chaque salle, avant le premier acte anesthésique ; on la répète en partie si du matériel est changé ou si une autre équipe d’anesthésie prend le relais. Un plateau d’intubation est disponible dans chaque salle.', claimIds: ['ql-smar-equipment-check'] },
          { text: 'La check-list de sécurité chirurgicale de l’OMS (2009) comporte trois temps de vérification orale en équipe : avant l’induction, avant l’incision, avant la sortie de salle. Un coordonnateur désigné la conduit et ne laisse pas poursuivre tant qu’une étape n’est pas traitée.', claimIds: ['dr-who-checklist-three-pauses'] },
          { text: 'Version HAS 2018 (mise à jour 2022) : 11 items en trois temps, devise « Vérifier ensemble pour décider ». Le coordonnateur ne coche un item que si la vérification a été faite oralement devant l’équipe ; une réponse marquée d’un astérisque impose une concertation.', claimIds: ['dr-has-checklist-structure'] },
          { text: 'En signant en 2015 la déclaration d’Helsinki, la SMAR s’est engagée à soutenir l’initiative OMS « Safe Surgery Saves Lives » en adoptant la check-list de sécurité en chirurgie.', claimIds: ['ql-smar-helsinki-2015'] },
        ],
        clinique: [
          { text: 'Avant l’induction (au minimum infirmier et anesthésiste) : identité, site, intervention, consentement ; site marqué ; vérification de l’appareil et des médicaments ; oxymètre en place et fonctionnel ; allergie ; intubation difficile ou risque d’inhalation ; perte sanguine possible de plus de 500 mL.', claimIds: ['dr-who-checklist-before-induction', 'dr-has-checklist-before-induction'] },
          { text: 'Sans oxymètre fonctionnel, chirurgien et anesthésiste évaluent l’urgence et envisagent de reporter ; l’exigence ne se lève qu’en urgence vitale ou pour sauver un membre, avec l’accord de l’équipe.', claimIds: ['dr-who-checklist-pulse-oximeter'] },
          { text: 'Intubation difficile prévue ou risque d’inhalation : matériel et aide au chevet avant l’induction. Saignement possible au-delà de 500 mL (7 mL/kg chez l’enfant) : deux voies de gros calibre ou un cathéter central, solutés ou sang disponibles.', claimIds: ['dr-who-checklist-airway-blood-loss'] },
          { text: 'Avant l’incision : noms et fonctions, patient, intervention et site, antibioprophylaxie, événements critiques anticipés, imagerie affichée. La check-list OMS demande si l’antibioprophylaxie a été faite dans les 60 dernières minutes.', claimIds: ['dr-who-checklist-before-incision', 'dr-antibiotic-checklist-60min'] },
          { text: 'HAS : décision finale GO (incision autorisée) ou NO GO (pas d’incision, retard ou annulation, décision d’équipe tracée). Avant la sortie : compte final, prélèvements étiquetés, événements indésirables déclarés, prescriptions et seuils d’alerte postopératoires écrits ensemble. L’OMS ajoute les préoccupations pour le réveil partagées par chirurgien, anesthésiste et infirmier.', claimIds: ['dr-has-checklist-go-after', 'dr-who-checklist-before-leaving'] },
        ],
        preuves: [
          { text: 'Haynes (NEJM 2009) : étude avant-après dans 8 hôpitaux ; l’introduction de la check-list à 19 items a été associée à une baisse de la mortalité de 1,5 % à 0,8 % et des complications de 11,0 % à 7,0 %. Une étude avant-après montre une association, pas une causalité démontrée.', claimIds: ['dr-who-checklist-outcomes-haynes'] },
          { text: 'Au CHU Ibn Sina de Rabat (250 anesthésies générales, 2021), la check-list était remplie dans 89,6 % des cas, la consultation pré-anesthésique faite dans 65,6 %, une salle de réveil présente dans 58,8 % ; la capnographie était absente dans 6 % des cas.', claimIds: ['ma-harfaoui-standards'] },
          { text: 'La HAS encourage l’adaptation de la check-list générique par les collèges ou par l’équipe : c’est l’origine des versions propres à chaque bloc.', claimIds: ['dr-has-checklist-local-adaptation'] },
        ],
      },
      worked: {
        title: 'Le temps « avant l’induction » d’une colectomie',
        steps: [
          'Identité, intervention, site et consentement confirmés à voix haute ; l’anesthésiste annonce que l’appareil et les médicaments ont été vérifiés avant le premier acte (SMAR 2016).',
          'L’oxymètre de la salle ne s’allume pas : on ne coche pas. Chirurgien et anesthésiste évaluent l’urgence ; l’intervention est programmée, on attend un oxymètre fonctionnel ou on reporte (OMS).',
          'Risque de saignement estimé à plus de 500 mL : deux voies de gros calibre, groupe et RAI vérifiés, produits sanguins disponibles avant l’incision.',
          'Avant l’incision, une question sur l’antibioprophylaxie : faite dans les 60 dernières minutes. Décision GO, tracée.',
        ],
        claimIds: ['ql-smar-equipment-check', 'dr-who-checklist-pulse-oximeter', 'dr-who-checklist-airway-blood-loss', 'dr-has-checklist-before-induction', 'dr-antibiotic-checklist-60min', 'dr-has-checklist-go-after'],
      },
      exercises: ['qlHaynes'],
      task: { module: 'M15', text: 'Ouvrez la fiche check-list de la salle des protocoles et faites-la à voix haute pour un cas programmé ; repérez les items qui imposent un arrêt (oxymètre, saignement > 500 mL, NO GO).' },
      mastery: ['q-ql-cl-moments', 'q-ql-cl-oximeter', 'q-ql-cl-blood', 'q-ql-cl-nogo', 'q-ql-cl-haynes', 'q-ql-cl-rabat', 'q-ql-cl-smar-check'],
      reflect: ['Dans votre bloc, qui coche la check-list, et l’item est-il vérifié oralement devant toute l’équipe ?', 'Quel item avez-vous déjà vu coché sans avoir été dit ?'],
    },

    // ── 2 ────────────────────────────────────────────────────────────────────────────────────────
    {
      id: 'ql-evenements',
      title: 'Événements indésirables, RMM et déclaration d’Helsinki',
      objectives: ['Définir une RMM et en décrire le déroulement', 'Classer les causes d’un événement dans la grille systémique de la HAS', 'Citer les engagements de la déclaration d’Helsinki repris par la SMAR'],
      jalons: [14, 16, 19],
      pretest: ['q-ql-ei-rmm-def', 'q-ql-ei-helsinki-ma'],
      levels: {
        essentiel: [
          { text: 'HAS 2009 : une RMM est une analyse collective, rétrospective et systémique de cas marqués par un décès, une complication ou un événement qui aurait pu causer un dommage. Son objectif est la mise en œuvre et le suivi d’actions d’amélioration. L’analyse prend en compte les éléments organisationnels, techniques et humains, au-delà des individus.', claimIds: ['ql-has-rmm-definition'] },
          { text: 'Chaque cas est présenté anonymement, de façon chronologique et factuelle. On recherche les problèmes et leurs causes sans mettre en cause les individus. Chaque action d’amélioration est confiée à un membre de l’équipe, avec une fiche de suivi revue aux réunions suivantes.', claimIds: ['ql-has-rmm-conduct'] },
          { text: 'Déclaration d’Helsinki (2010) : le patient a le droit d’être protégé des dommages pendant ses soins ; les facteurs humains jouent un grand rôle. La SMAR l’a signée en 2015.', claimIds: ['ql-helsinki-2010', 'ql-smar-helsinki-2015'] },
        ],
        clinique: [
          { text: 'Pour chaque problème, la HAS fait demander « pourquoi cela est-il arrivé ? » dans sept domaines : contexte institutionnel, organisation et management, environnement de travail, fonctionnement de l’équipe, procédures opérationnelles, facteurs individuels (compétence, formation, stress, fatigue), patient. Puis : ce facteur suffit-il à expliquer le problème ?', claimIds: ['ql-has-rmm-factors'] },
          { text: 'SMAR 2016 (Helsinki, point 2) : chaque établissement devrait avoir les protocoles et les moyens pour : vérification du matériel et des médicaments ; vérification préopératoire ; étiquetage des seringues ; intubation difficile et impossible ; hyperthermie maligne ; choc anaphylactique ; toxicité des anesthésiques locaux ; hémorragies massives ; contrôle de l’infection ; soins postopératoires et douleur.', claimIds: ['ql-smar-helsinki-protocols'] },
          { text: 'SMAR 2016 (points 5 à 7) : rapport annuel des mesures de sécurité, rapport annuel de mortalité et de morbidité, participation aux audits et aux registres des incidents et accidents péri-opératoires, avec la SMAR, le CNOM et le ministère.', claimIds: ['ql-smar-helsinki-reports'] },
          { text: 'Après une gestion difficile des voies aériennes compliquée d’un événement indésirable, les experts SFAR/HAS 2026 suggèrent un « defusing » immédiat, un debriefing avec tous les acteurs et une RMM.', claimIds: ['aw-fr-after-event'] },
        ],
        preuves: [
          { text: 'HAS 2009, citant un magistrat de la Cour de cassation : s’engager dans une RMM n’accroît pas en soi la responsabilité ; cela prouve la réactivité de l’équipe face à un risque qui pourrait se renouveler. « Comprendre ce qui s’est passé ne signifie pas rechercher un responsable. »', claimIds: ['ql-has-rmm-liability', 'ql-has-rmm-conduct'] },
          { text: 'Helsinki 2.0 (2025) : capnographie continue pour tout patient dont les voies aériennes sont instrumentées, où qu’il soit ; aide formé immédiatement disponible pour chaque anesthésie ; check-lists de crise ; étiquetage ISO des seringues ; numéro d’appel standard de l’arrêt cardiaque 2222 ; les erreurs médicales ne doivent pas être criminalisées ; « prendre la parole » dans une culture juste ; politique de gestion de la fatigue.', claimIds: ['ql-helsinki-2025'] },
          { text: 'Le texte marocain de 2016 reprend les exigences de la version 2010 ; la version 2.0 de 2025 les élargit (capnographie hors du bloc, aide formé, culture juste). Les deux ne se contredisent pas : la seconde ajoute.', claimIds: ['ql-smar-helsinki-protocols', 'ql-helsinki-2010', 'ql-helsinki-2025'], derived: true },
        ],
      },
      worked: {
        title: 'Préparer une RMM sur une inversion de seringues',
        steps: [
          'Le cas est présenté anonymement, dans l’ordre chronologique, avec les seuls faits : heure, seringues présentes, qui a préparé, qui a injecté.',
          'Chercher les causes dans les sept domaines : deux concentrations sur le plateau (procédure), garde de nuit prolongée (individu, fatigue), étiquettes de couleur voisine (environnement).',
          'Pour chaque facteur : suffit-il à expliquer l’événement ? Sinon, continuer.',
          'Une action par problème, confiée nommément, avec une fiche de suivi revue à la RMM suivante. Aucun coupable désigné.',
        ],
        claimIds: ['ql-has-rmm-conduct', 'ql-has-rmm-factors'],
      },
      exercises: [],
      task: { module: 'M13', text: 'Dans la chambre des erreurs, après la séance, classez chaque erreur trouvée dans un des sept domaines de la grille HAS (équipe, procédure, environnement, individu…).' },
      mastery: ['q-ql-ei-rmm-def', 'q-ql-ei-rmm-case', 'q-ql-ei-factors', 'q-ql-ei-liability', 'q-ql-ei-helsinki-ma', 'q-ql-ei-report', 'q-ql-ei-capno', 'q-ql-ei-just-culture'],
      reflect: ['Quel événement récent de votre service mériterait une RMM, et qu’est-ce qui empêche de la faire ?'],
    },

    // ── 3 ────────────────────────────────────────────────────────────────────────────────────────
    {
      id: 'ql-medicaments',
      title: 'Erreurs médicamenteuses et étiquetage',
      objectives: ['Appliquer la règle des 5B et la préparation-injection par la même personne', 'Prévenir les confusions de seringues, de voie et d’antiseptique', 'Connaître l’incidence et les causes des erreurs dans les CHU marocains'],
      jalons: [6, 9, 16],
      pretest: ['q-ql-em-5b', 'q-ql-em-curare', 'q-ql-em-amor'],
      levels: {
        essentiel: [
          { text: 'Dans neuf hôpitaux de quatre CHU marocains (2009–2010, 9 199 anesthésies), 16 erreurs médicamenteuses ont été déclarées, soit environ 1 sur 575 (1 sur 405 chez l’enfant).', claimIds: ['ma-amor-incidence'] },
          { text: 'Il s’agissait surtout de substitutions (10 sur 16), dues à une erreur d’étiquetage (7) ou à la fatigue et au stress (7) ; hypnotiques (6) et morphine (4) ; 14 sur 16 commises par les moins expérimentés. Aucun décès ; un œdème pulmonaire après une injection inappropriée d’adrénaline.', claimIds: ['ma-amor-causes', 'ma-amor-adrenaline'] },
          { text: 'SFAR/SFPC 2016 : la prévention des erreurs d’administration repose d’abord sur la préparation et l’administration par la même personne et sur la règle des 5B : bon patient, bon médicament, bonne dose, bonne voie, bon moment ; la lecture attentive de l’étiquette en fait partie.', claimIds: ['ql-sfar-em-5b'] },
          { text: 'Les seringues portent des étiquettes normées ISO 26825, avec la couleur de la classe et la concentration. Les curares reçoivent un étiquetage complémentaire (sur le piston, à sa base ou entre seringue et aiguille), car on les confond avec le midazolam, de couleur voisine.', claimIds: ['ql-sfar-em-labels'] },
        ],
        clinique: [
          { text: 'Rangement : limiter les médicaments et concentrations aux seuls utilisés ; repérer et éviter les ressemblances de forme, de couleur et de nom ; éviter le KCl ; plateaux préparés selon un plan commun, datés, signés, au nom du patient ; pas deux concentrations d’un même médicament sur un plateau ; seringues pré-remplies pour atropine, éphédrine, phényléphrine.', claimIds: ['ql-sfar-em-storage'] },
          { text: 'Rachianesthésie et péridurale : seuls les antiseptiques colorés ; double lecture à haute voix (DCI, quantité, volume, concentration) entre celui qui donne le produit et celui qui le prend stérilement.', claimIds: ['ql-sfar-em-neuraxial'] },
          { text: 'Erreur de voie : contrôler le point d’insertion et suivre la ligne sur toute sa longueur avant d’injecter ; étiquettes de voie aux deux extrémités ; pas de robinet sur les lignes d’ALR.', claimIds: ['ql-sfar-em-route'] },
          { text: 'ISO 26825:2020 : hypnotiques d’induction en jaune, benzodiazépines en orange, anesthésiques locaux en gris ; les antagonistes portent des rayures diagonales blanches ; suxaméthonium et adrénaline une barre noire. Le tableau AAGBI complète : curares rouges, morphiniques bleus, vasopresseurs violets.', claimIds: ['m9-iso26825', 'm9-syringe-classes-aagbi'] },
        ],
        preuves: [
          { text: 'Le guide HAS 2011 rapporte, d’après la littérature qu’il cite, une réduction de 70 % des erreurs d’administration par la double vérification et de 80 % des événements indésirables médicamenteux par le contrôle à toutes les étapes. La SFAR/SFPC 2016 range la double lecture par une seconde personne et le code-barres parmi les mesures « peut-être » efficaces, en complément des 5B.', claimIds: ['ql-has-adm-barriers', 'ql-sfar-em-5b'] },
          { text: 'Toute erreur, avérée ou potentielle, est analysée par une méthode validée (REMED, ALARM) avec retour d’expérience (CREX, RMM) ; a minima les erreurs graves, les « never events » et les événements porteurs de risques. Un CREX choisit un événement par mois.', claimIds: ['ql-sfar-em-analysis'] },
          { text: 'Les causes marocaines (étiquetage, fatigue, substitution) sont exactement celles que visent les mesures passives (étiquettes normées, rangement) et actives (même personne, 5B) de la SFAR.', claimIds: ['ma-amor-causes', 'ql-sfar-em-5b', 'ql-sfar-em-labels'], derived: true },
        ],
      },
      worked: {
        title: 'Préparer le plateau d’une induction en séquence rapide',
        steps: [
          'Une seule concentration par médicament ; la seringue est étiquetée dès sa préparation, avec l’étiquette de la classe et la concentration (dose dans volume).',
          'Le rocuronium reçoit une seconde étiquette sur le piston : sa couleur est proche de celle du midazolam.',
          'Plateau daté, heure et nom de la personne qui l’a préparé, étiquette du patient.',
          'Au moment d’injecter, la même personne relit l’étiquette (5B) et suit la ligne jusqu’au cathéter veineux.',
        ],
        claimIds: ['ql-sfar-em-labels', 'ql-sfar-em-storage', 'ql-sfar-em-5b', 'ql-sfar-em-route'],
      },
      exercises: ['qlAmorExpected'],
      task: { module: 'M16', text: 'Dans la salle des médicaments, retrouvez la couleur d’étiquette de chaque classe et repérez deux paires de produits que l’on peut confondre.' },
      mastery: ['q-ql-em-5b', 'q-ql-em-same', 'q-ql-em-curare', 'q-ql-em-neuraxial', 'q-ql-em-route', 'q-ql-em-tray', 'q-ql-em-amor', 'q-ql-em-double', 'q-ql-em-remed'],
      reflect: ['Sur votre dernier plateau, combien de seringues n’auraient pas passé la règle des 5B sans relire l’étiquette ?'],
    },

    // ── 4 ────────────────────────────────────────────────────────────────────────────────────────
    {
      id: 'ql-communication',
      title: 'Communication, transmission et travail en équipe',
      objectives: ['Structurer un appel avec l’outil SAED', 'Fermer la boucle de communication par la reformulation', 'Appliquer les principes de gestion de crise et de transmission en SSPI'],
      jalons: [15, 16, 18],
      pretest: ['q-ql-com-saed', 'q-ql-com-readback'],
      levels: {
        essentiel: [
          { text: 'HAS 2014 : SAED (situation, antécédents, évaluation, demande) est l’adaptation française de SBAR. Il vise à prévenir les événements indésirables dus aux erreurs de compréhension entre professionnels et à éviter les oublis.', claimIds: ['ql-has-saed-origin'] },
          { text: 'S : s’assurer de l’identité de l’appelé, dire qui l’on est, d’où l’on appelle, quel patient, et les faits objectifs (signes, constantes). A : admission, antécédents liés, traitements, allergies, résultats, état habituel. E : votre interprétation et votre inquiétude. D : une demande claire, avec un délai.', claimIds: ['ql-has-saed-steps'] },
          { text: 'L’appelé reformule brièvement ce qu’il a compris, puis donne sa décision : on vérifie ensemble que l’information est passée.', claimIds: ['ql-has-saed-readback'] },
        ],
        clinique: [
          { text: 'SAED sert pour une demande d’avis (infirmier–médecin, junior–senior…), une communication urgente (aggravation, complication), un transfert intra ou interétablissement, un staff.', claimIds: ['ql-has-saed-origin'] },
          { text: 'Aide cognitive SFAR « gestion d’une situation de crise » : appeler tôt à l’aide ; un leader désigné ; aides cognitives ; répartir les rôles ; communiquer en boucle fermée (SAED) ; éviter interruptions et focalisation ; évoquer tous les diagnostics ; tenir compte de la fatigue et du stress.', claimIds: ['cr-fr-ac-crisis-principles'] },
          { text: 'Normes OMS-FMSA : lors d’un transfert, toutes les informations utiles sont transmises ; le professionnel d’anesthésie accompagne le patient en salle de réveil, en garde la responsabilité et reste disponible. ASA : transmission orale à l’infirmier responsable.', claimIds: ['dr-handover-wfsa-transfer', 'dr-handover-asa-pacu'] },
          { text: 'Avant une gestion difficile des voies aériennes, les experts suggèrent un briefing avec tous les acteurs et si possible le patient.', claimIds: ['aw-fr-briefing'] },
        ],
        preuves: [
          { text: 'Une revue systématique des transmissions au sortir du bloc soutient un processus standardisé, la réalisation des tâches urgentes avant la transmission, la présence de tous les acteurs et la formation au travail d’équipe.', claimIds: ['dr-handover-structure-evidence'] },
          { text: 'La HAS donne à SAED trois buts : prévenir les erreurs de compréhension, rendre la communication claire et concise, éviter les oublis. La RBP HAS/SFAR 2026 recommande un programme de simulation pour les internes et les étudiants infirmiers anesthésistes (voies aériennes, grade 2).', claimIds: ['ql-has-saed-origin', 'aw-fr-simulation'] },
          { text: 'SMMU/SMAAR 2023 : en catastrophe, l’équipe d’accueil du traumatisé est fonctionnelle et pas trop nombreuse ; un « Trauma Leader » senior coordonne, communique et décide.', claimIds: ['ql-smmu-trauma-leader'] },
        ],
      },
      worked: {
        title: 'Appeler le réanimateur pour un patient qui se dégrade en SSPI',
        steps: [
          'S : « Bonjour Docteur B., ici l’IADE de SSPI. M. K., 64 ans, box 3 : SpO₂ 88 % sous 6 L/min, FR 30/min, PA 85/50. »',
          'A : « Colectomie ce matin sous anesthésie générale, BPCO, allergie à la pénicilline. Stable jusqu’à il y a 20 minutes. »',
          'E : « Je pense à une détresse respiratoire, peut-être un bronchospasme ou une inhalation ; je suis inquiète. »',
          'D : « Pouvez-vous venir dans les 5 minutes ? Que dois-je faire d’ici là ? » L’appelé reformule et décide.',
        ],
        claimIds: ['ql-has-saed-steps', 'ql-has-saed-readback'],
      },
      exercises: [],
      task: { module: 'M9', text: 'Dans la salle des crises, jouez une crise à deux : l’un appelle en SAED, l’autre reformule avant de décider ; désignez le leader dès l’appel à l’aide.' },
      mastery: ['q-ql-com-saed', 'q-ql-com-saed-a', 'q-ql-com-readback', 'q-ql-com-saed-when', 'q-ql-com-crisis', 'q-ql-com-handover', 'q-ql-com-debrief'],
      reflect: ['Pensez à un appel où l’on ne vous a pas compris : quelle lettre de SAED manquait ?'],
    },

    // ── 5 ────────────────────────────────────────────────────────────────────────────────────────
    {
      id: 'ql-hygiene',
      title: 'Hygiène des mains et accident d’exposition au sang',
      objectives: ['Placer les 5 moments de l’hygiène des mains dans le geste d’anesthésie', 'Choisir entre friction et lavage, et utiliser les gants à bon escient', 'Conduire les premières heures d’un AES jusqu’au traitement post-exposition'],
      jalons: [9, 17, 14],
      pretest: ['q-ql-hy-moment2', 'q-ql-hy-tpe'],
      levels: {
        essentiel: [
          { text: 'OMS, les 5 moments : 1 avant de toucher le patient ; 2 avant un geste aseptique (intubation, cathéter, ouverture d’un circuit, préparation des médicaments) ; 3 après un risque d’exposition à un liquide biologique, et après le retrait des gants ; 4 après avoir touché le patient ; 5 après avoir touché son environnement.', claimIds: ['ql-who-hh-moments'] },
          { text: 'La friction hydro-alcoolique est le moyen préféré quand les mains ne sont pas visiblement souillées ; elle dure 20 à 30 secondes. Mains souillées de sang ou de liquides biologiques : lavage à l’eau et au savon, 40 à 60 secondes.', claimIds: ['ql-who-hh-rub'] },
          { text: 'AES (INRS) : piqûre, coupure, contact sur peau lésée ou projection sur une muqueuse. Ne pas faire saigner ; laver à l’eau et au savon, rincer ; désinfecter au moins 5 minutes (Dakin, eau de Javel diluée au 1/5e…). Muqueuse : rincer au moins 5 minutes au sérum physiologique ou à l’eau.', claimIds: ['ql-inrs-aes-first-aid'] },
        ],
        clinique: [
          { text: 'Les gants ne remplacent pas l’hygiène des mains : on les retire quand une indication survient, on les jette après chaque tâche, on ne les porte que selon les précautions standard et contact.', claimIds: ['ql-who-hh-gloves'] },
          { text: 'Dans l’heure, avis médical : risque VIH, VHB, VHC selon le statut de la source (avec son accord, test rapide VIH), le type d’exposition et l’immunité VHB de l’exposé. Dans les 24 heures : hiérarchie informée, accident du travail déclaré, médecin du travail informé, qui analyse les causes.', claimIds: ['ql-inrs-aes-timeline'] },
          { text: 'HAS 2024 : le TPE est débuté le plus tôt possible, idéalement dans les 4 h et jusqu’à 48 h ; au-delà, de 48 à 72 h, pas de protection montrée. Il dure 30 jours.', claimIds: ['ql-has-tpe-timing'] },
          { text: 'Exposé non immunisé contre l’hépatite B : vaccination débutée immédiatement, si possible sur place. Vacciné avec Ac anti-HBs < 10 UI/L : rappel possible, contrôle à 4 semaines.', claimIds: ['ql-has-tpe-hbv'] },
        ],
        preuves: [
          { text: 'HAS 2024 : pas de TPE si la source est sous antirétroviraux depuis plus de 6 mois avec une charge virale < 50 copies/mL dans les 6 derniers mois ; si la charge est quantifiable, TPE après aiguille IV, IM ou SC, aiguille pleine, bistouri, ou contact cutanéo-muqueux de plus de 15 min.', claimIds: ['ql-has-tpe-blood'] },
          { text: 'Le contrôle de l’infection fait partie des protocoles exigés par la déclaration d’Helsinki, reprise par la SMAR en 2016.', claimIds: ['ql-smar-helsinki-protocols'] },
          { text: 'L’INRS fixe l’objectif « au mieux dans les 4 heures » et la HAS une limite de 48 h : la première heure sert à l’avis médical, pour ne pas perdre ce délai.', claimIds: ['ql-inrs-aes-timeline', 'ql-has-tpe-timing'], derived: true },
        ],
      },
      worked: {
        title: 'Piqûre en retirant le mandrin d’un cathéter, à 22 h',
        steps: [
          'Ne pas faire saigner ; laver à l’eau et au savon, rincer, puis Dakin au moins 5 minutes.',
          'Avant 23 h : avis du médecin référent ; statut du patient source demandé avec son accord (test rapide VIH) ; statut vaccinal VHB de l’exposé.',
          'Si le TPE est indiqué, le débuter au mieux avant 2 h du matin (4 h) et jamais au-delà de 48 h ; durée 30 jours.',
          'Le lendemain : déclaration d’accident du travail, information du médecin du travail qui analyse les causes.',
        ],
        claimIds: ['ql-inrs-aes-first-aid', 'ql-inrs-aes-timeline', 'ql-has-tpe-timing'],
      },
      exercises: ['qlTpeHours'],
      task: { module: 'M13', text: 'Dans la chambre des erreurs, repérez chaque moment où l’hygiène des mains manque autour de la préparation de l’appareil et des seringues (moment 2 de l’OMS).' },
      mastery: ['q-ql-hy-moment2', 'q-ql-hy-gloves', 'q-ql-hy-rub', 'q-ql-hy-wash', 'q-ql-hy-aes', 'q-ql-hy-tpe', 'q-ql-hy-source', 'q-ql-hy-hbv'],
      reflect: ['Savez-vous, dans votre hôpital, qui appeler la nuit après un AES et où se trouve le kit de TPE ?'],
    },

    // ── 6 ────────────────────────────────────────────────────────────────────────────────────────
    {
      id: 'ql-secourisme',
      title: 'Secourisme : arrêt cardiaque, étouffement, PLS, hémorragie',
      objectives: ['Reconnaître l’arrêt et alerter selon l’affiche marocaine et l’ERC 2025', 'Réaliser des compressions de qualité et utiliser un DAE', 'Traiter un étouffement, choisir la PLS et arrêter une hémorragie'],
      jalons: [2, 3, 18],
      pretest: ['q-ql-bls-call', 'q-ql-bls-depth', 'q-ql-fa-choking'],
      levels: {
        essentiel: [
          { text: 'Affiche SMMU/SMAAR (2021), « 3 réflexes = une vie » : la victime ne bouge pas, ne répond pas, ne parle pas, ne respire pas ou respire anormalement. 1, alerter le 15 (PC) ou le 141 (SAMU), ramener un défibrillateur, haut-parleur, attendre les instructions avant de raccrocher ; 2, masser bras tendus au milieu de la poitrine, 100 à 120 par minute, 30 compressions pour 2 insufflations si l’on sait le faire ; 3, défibriller en suivant les signaux vocaux.', claimIds: ['ql-ma-arret-poster'] },
          { text: 'ERC 2025 : appeler dès qu’une personne ne répond pas, puis évaluer la respiration pendant l’appel. Une respiration lente, laborieuse ou agonique (gasps) est un signe d’arrêt ; en cas de doute, débuter la RCP.', claimIds: ['ql-erc25-bls-recognition'] },
          { text: 'Compressions : talon de la main sur la moitié inférieure du sternum, au moins 5 cm sans dépasser 6 cm, 100 à 120 par minute, relâchement complet. Dans un lit, ne pas descendre la personne au sol : comprimer plus profondément.', claimIds: ['ql-erc25-bls-compressions'] },
          { text: 'Étouffement (ERC 2025, chapitre Premiers secours) : encourager la toux ; si elle est inefficace, jusqu’à 5 claques dans le dos, puis jusqu’à 5 compressions abdominales, en alternance. Pas de doigt à l’aveugle. Si la personne ne répond plus et ne respire pas normalement : RCP.', claimIds: ['ql-erc25-choking'] },
        ],
        clinique: [
          { text: 'Formé : 30 compressions pour 2 insufflations, juste assez d’air pour soulever le thorax, interruption de moins de 10 s ; non formé : compressions continues. DAE dès qu’il arrive ; on masse pendant la pose des électrodes ; personne ne touche la victime pendant l’analyse et le choc ; reprise immédiate des compressions.', claimIds: ['ql-erc25-bls-breaths-aed'] },
          { text: 'PLS : altération de conscience non traumatique avec respiration normale. On surveille et on remet sur le dos pour la RCP si la respiration se dégrade. Pas de PLS en cas de respiration agonique ni de traumatisme : le traumatisé reste sur le dos.', claimIds: ['ql-erc25-recovery'] },
          { text: 'Hémorragie menaçant la vie : compression manuelle directe, pansement (hémostatique si possible) dans la plaie puis compression, pansement compressif. Membre qui saigne malgré la compression : garrot dès que possible, heure notée dessus.', claimIds: ['ql-erc25-bleeding'] },
        ],
        preuves: [
          { text: 'Ce qui change en 2025 : on n’attend plus d’avoir confirmé une respiration anormale pour appeler, et l’obstruction des voies aériennes par un corps étranger passe du chapitre RCP de base au chapitre Premiers secours.', claimIds: ['ql-erc25-bls-recognition', 'ql-erc25-choking'] },
          { text: 'La personne qui s’étouffe et perd connaissance reçoit des compressions thoraciques : elles génèrent des pressions plus élevées dans les voies aériennes que les compressions abdominales.', claimIds: ['ql-erc25-choking'] },
          { text: 'PLS du traumatisé : l’ERC 2025 (premiers secours) garde le traumatisé sur le dos ; le texte SMMU/SMAAR 2023 sur le triage en catastrophe met la victime rouge en PLS avec collier cervical. Les contextes diffèrent (secouriste isolé, afflux de victimes) : suivez le protocole de votre équipe.', claimIds: ['ql-erc25-recovery', 'ql-smmu-triage-actions'] },
          { text: 'SMMU/SMAAR 2023 : une formation certifiante de type BLS pour tous les intervenants en catastrophe, PHTLS et ATLS pour le personnel de soins.', claimIds: ['ql-smmu-bls-training'] },
        ],
      },
      worked: {
        title: 'Un visiteur s’effondre dans le hall de l’hôpital',
        steps: [
          'Zone sûre ; il ne répond pas : appel immédiat au 141 (SAMU), haut-parleur, quelqu’un va chercher le défibrillateur.',
          'Pendant l’appel, la respiration : quelques gasps. C’est un arrêt : compressions au milieu de la poitrine, 5 à 6 cm, 100 à 120 par minute.',
          'Formé : 30 compressions pour 2 insufflations, pause de moins de 10 s.',
          'Le second sauveteur pose les électrodes du DAE sans arrêter le massage ; personne ne touche pendant l’analyse ; après le choc, reprise immédiate des compressions.',
        ],
        claimIds: ['ql-ma-arret-poster', 'ql-erc25-bls-recognition', 'ql-erc25-bls-compressions', 'ql-erc25-bls-breaths-aed'],
      },
      exercises: ['qlCompressions'],
      task: { module: 'M9', text: 'Dans la salle des crises, lancez le scénario d’arrêt cardiaque et tenez une fréquence de 100 à 120 compressions par minute ; changez de masseur à chaque analyse du rythme.' },
      mastery: ['q-ql-bls-call', 'q-ql-bls-gasps', 'q-ql-bls-depth', 'q-ql-bls-bed', 'q-ql-bls-ratio', 'q-ql-bls-pause', 'q-ql-bls-aed', 'q-ql-bls-ma', 'q-ql-fa-choking', 'q-ql-fa-choking-unresp', 'q-ql-fa-pls', 'q-ql-fa-bleeding'],
      reflect: ['Où est le défibrillateur le plus proche de votre service, et combien de temps faut-il pour l’apporter ?'],
    },

    // ── 7 ────────────────────────────────────────────────────────────────────────────────────────
    {
      id: 'ql-catastrophes',
      title: 'Catastrophes et afflux massif de victimes',
      objectives: ['Trier les victimes selon le code couleur SMMU/SMAAR et faire le geste qui suit', 'Décrire le plan d’urgence et le plan d’urgence hospitalier', 'Prendre en charge le traumatisé qui saigne et l’écrasé'],
      jalons: [2, 16, 20],
      pretest: ['q-ql-cat-red', 'q-ql-cat-puh'],
      levels: {
        essentiel: [
          { text: 'SMMU/SMAAR 2023 : on trie dès que les victimes graves sont plus nombreuses que les secouristes présents. Noir : décès indiscutable, ou inconscient qui ne respire pas après libération des voies aériennes. Rouge : inconscient qui respire, conscient en détresse vitale (adulte : FR > 30/min ou FC > 120/min), ou hémorragie. Jaune : conscient, sans détresse, ne peut pas marcher. Vert : conscient, sans détresse, marche seul ou aidé.', claimIds: ['ql-smmu-triage-colours'] },
          { text: 'Gestes : noir, laisser sur place ; rouge, libérer les voies aériennes, PLS ± collier cervical, arrêter le saignement ; jaune, aider à sortir du danger ; vert, vers le point de rassemblement des victimes (PRV).', claimIds: ['ql-smmu-triage-actions'] },
          { text: 'Le plan d’urgence (plan ORSEC, circulaire de 1983) est établi par province ; le wali ou gouverneur est le seul responsable de son déclenchement, de la conduite et de l’arrêt des opérations. Les experts recommandent de le déclencher sans délai pour un événement majeur.', claimIds: ['ql-smmu-plan-urgence'] },
        ],
        clinique: [
          { text: 'Au poste médico-chirurgical avancé (PMCA), une fiche simple fondée sur les signes vitaux : rouge si GCS < 9, FR > 30 ou < 10, FC > 150 ou < 40, arrêt, choc, écrasement ; jaune si 9 ≤ GCS < 12, FR ≥ 25, FC > 130 ou < 55 ; vert si GCS ≥ 12, FR < 25 et 55 < FC < 130.', claimIds: ['ql-smmu-pmca-sheet'] },
          { text: 'Plan d’urgence hospitalier : directeur et équipe de crise aux rôles définis ; circuits patients avec un outil de triage validé ; lits d’aval redéployés ; report de la chirurgie programmée et des consultations ; communication avec canaux de secours ; plan d’évacuation ; inventaire des ressources ; exercices de simulation.', claimIds: ['ql-smmu-puh'] },
          { text: 'Équipe d’accueil : un « Trauma Leader », senior urgentiste ou anesthésiste-réanimateur, qui coordonne et décide ; un médecin technicien ; un infirmier référent et un assistant ; les chirurgiens présents dès l’arrivée des blessés.', claimIds: ['ql-smmu-trauma-leader'] },
          { text: 'Traumatisé qui saigne : hémostase dès les secouristes (pansements compressifs, garrots, gazes hémostatiques) ; acide tranexamique 1 g IV en 10 min puis 1 g sur 8 h ; PAM > 60–65 mmHg (≥ 80 chez le traumatisé crânien), noradrénaline précoce ; température 35–37 °C ; GCS < 8 : contrôle des voies aériennes.', claimIds: ['ql-smmu-haemostasis'] },
        ],
        preuves: [
          { text: 'La moitié des décès traumatiques surviennent dans l’heure et 80 % dans les 24 premières heures ; le saignement est la principale cause de décès des 48 premières heures.', claimIds: ['ql-smmu-pmca-sheet', 'ql-smmu-haemostasis'] },
          { text: 'Écrasement : garrot probablement maintenu si la compression dure plus de 4–6 h, pour transporter et dialyser à la levée ; pas de succinylcholine ; hyperkaliémie : insuline 10 U dans 100 mL de G30 %, chlorure de calcium seulement s’il y a des signes ECG ; l’alcalinisation ne baisse pas la kaliémie en urgence.', claimIds: ['ql-smmu-crush'] },
          { text: 'Le texte SMMU/SMAAR décrit deux outils : un code couleur préhospitalier, puis au PMCA une fiche dérivée du WHO Emergency Unit Form. Le seuil de FR diffère entre les deux (> 30/min pour le rouge préhospitalier ; ≥ 25/min pour le jaune au PMCA).', claimIds: ['ql-smmu-triage-colours', 'ql-smmu-pmca-sheet'], derived: true },
        ],
      },
      worked: {
        title: 'Trier cinq victimes à la sortie d’un immeuble effondré',
        steps: [
          'Victime A, consciente, marche, plaie du bras : vert, vers le PRV.',
          'Victime B, consciente, FR 34/min : rouge. Victime C, inconsciente, respire après LVA : rouge, PLS ± collier.',
          'Victime D, consciente, sans détresse, fracture de jambe, ne peut pas marcher : jaune, aidée hors du danger. Victime E, inconsciente, ne respire pas après LVA : noir, laissée sur place.',
          'B saigne d’une cuisse malgré la compression : garrot, heure notée ; dès que possible, acide tranexamique 1 g en 10 min puis 1 g sur 8 h.',
        ],
        claimIds: ['ql-smmu-triage-colours', 'ql-smmu-triage-actions', 'ql-erc25-bleeding', 'ql-smmu-haemostasis'],
      },
      exercises: ['qlTxaRate'],
      task: { module: 'M9', text: 'Dans la salle des crises, ouvrez le scénario d’hémorragie massive et appliquez les cibles du texte SMMU/SMAAR : PAM > 60–65 mmHg, acide tranexamique, température 35–37 °C.' },
      mastery: ['q-ql-cat-red', 'q-ql-cat-black', 'q-ql-cat-breathing', 'q-ql-cat-green', 'q-ql-cat-pmca', 'q-ql-cat-puh', 'q-ql-cat-orsec', 'q-ql-cat-leader', 'q-ql-cat-txa', 'q-ql-cat-crush'],
      reflect: ['Votre hôpital a-t-il un plan d’urgence hospitalier ? Savez-vous quel est votre rôle s’il est déclenché ?'],
    },
  ],
};
