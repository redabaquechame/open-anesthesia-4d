/**
 * Course 6 — airway management in the adult (6 lessons, in French): assessment, oxygenation, intubation (the
 * HAS-labelled SFAR guideline of Sept 2026 first, then the DAS 2025 plans), front-of-neck access, confirming
 * tracheal placement, and extubation. The French text does not cover predictors, preoxygenation or extubation;
 * those lessons say so and keep their foreign sources.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/airway.ts, generated from the
 * dossier of opened sources). The DAS 2025 detail comes from the official DAS algorithms and slides: the
 * journal full text could not be opened, and the screen says so.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const AIRWAY_COURSE: Course = {
  id: 'airway',
  title: 'Les voies aériennes de l’adulte',
  summary: 'Évaluer, oxygéner, intuber, ne pas se tromper de trachée, retirer la sonde : la recommandation HAS/SFAR 2026 d’abord, les plans de la DAS 2025 en complément, et ce que disent les audits.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar15', 'iar23'],
  lessons: [
    {
      id: 'aw-evaluation',
      title: 'Évaluer les voies aériennes : ce que valent les tests',
      objectives: ['Citer la valeur limitée des tests au lit', 'Repérer les prédicteurs de ventilation au masque difficile', 'Garder un plan écrit pour chaque patient'],
      jalons: [10, 7],
      pretest: ['q-aw-eval-tests', 'q-aw-eval-history', 'q-aw-eval-langeron'],
      levels: {
        essentiel: [
          { text: 'En France, la recommandation HAS/SFAR de septembre 2026 sur les voies aériennes de l’adulte au bloc ne traite pas des critères prédictifs d’intubation difficile ni de ventilation au masque difficile : elle renvoie aux recommandations SFAR de 2017, que cette application n’a pas encore ouvertes. Elle demande que toute stratégie parte d’une évaluation du rapport bénéfice-risque : patient, contexte, compétences et moyens disponibles.', claimIds: ['aw-fr-2026-scope'] },
          { text: 'Une revue Cochrane de 133 études (844 206 adultes sans anomalie anatomique évidente) montre que les tests cliniques des voies aériennes ont une sensibilité faible et variable, et une spécificité plus élevée : ce ne sont pas de bons tests de dépistage de l’intubation difficile.', claimIds: ['aw-airway-tests-poor-screening'] },
          { text: 'Un antécédent de difficulté prédit mieux que l’examen. Le groupe canadien demande une stratégie documentée pour chaque patient, car une difficulté imprévue peut survenir même quand le dépistage est négatif.', claimIds: ['aw-airway-history-beats-exam'] },
          { text: 'Chez 1 502 adultes, la ventilation au masque difficile est survenue dans 5 % des cas, et l’anesthésiste l’avait anticipée dans 17 % seulement.', claimIds: ['aw-langeron-dmv-incidence'] },
        ],
        clinique: [
          { text: 'Quand l’évaluation fait prévoir une difficulté, les experts français suggèrent un briefing avec tous les acteurs de l’intervention, et si possible le patient (R3.3), ainsi qu’une préparation mentale (R3.4).', claimIds: ['aw-fr-briefing'] },
          { text: 'Échographie gastrique : le texte français de 2026 ne permet pas de conclure sur son intérêt pour décider d’une induction en séquence rapide (R1.4, absence de recommandation).', claimIds: ['aw-fr-gastric-us'] },
          { text: 'Cinq facteurs indépendants de ventilation au masque difficile (Langeron) : âge supérieur à 55 ans, IMC supérieur à 26 kg/m², barbe, édentation, antécédent de ronflement. Deux facteurs ou plus indiquent une forte probabilité (sensibilité 0,72, spécificité 0,73).', claimIds: ['aw-langeron-dmv-predictors'] },
          { text: 'Prédicteurs publiés selon le groupe canadien : âge de 46 ans ou plus, IMC de 35 ou plus, sexe masculin, ronflement, apnée du sommeil, pilosité faciale, radiothérapie cervicale, cou épais ou court, absence de dents, Mallampati 3-4, protrusion mandibulaire limitée, antécédent d’intubation difficile, absence de curarisation.', claimIds: ['aw-mask-ventilation-predictors-cafg'] },
          { text: 'L’audit NAP4 (Royaume-Uni, un an) rapporte 46 complications majeures des voies aériennes par million d’anesthésies générales (1 sur 22 000), dont 16 décès. L’inhalation du contenu gastrique était la première cause de décès (50 % des décès) et une mauvaise planification dominait.', claimIds: ['aw-nap4-incidence', 'aw-nap4-aspiration'] },
        ],
        preuves: [
          { text: 'Valeurs groupées de Cochrane : pour la laryngoscopie difficile, sensibilité de 0,22 (ouverture de bouche) à 0,67 (morsure de la lèvre supérieure), spécificité de 0,80 à 0,95 ; pour l’intubation difficile, sensibilité de 0,24 (distance thyromentonnière) à 0,51 (Mallampati modifié) ; pour la ventilation au masque difficile, Mallampati modifié : sensibilité 0,17, spécificité 0,90.', claimIds: ['aw-airway-tests-sensitivity-values'] },
          { text: 'Une sensibilité de 0,5 veut dire qu’un patient difficile sur deux échappe au test : un test négatif ne suffit pas à exclure une difficulté. D’où le plan documenté pour chaque patient.', claimIds: ['aw-airway-tests-sensitivity-values', 'aw-airway-history-beats-exam'], derived: true },
          { text: 'Les chiffres viennent d’études aux définitions différentes : l’incidence de Langeron (centre unique, France, 2000) ne se compare pas à celle d’autres séries ; le seuil de deux facteurs donne beaucoup de fausses alertes.', claimIds: ['aw-langeron-dmv-incidence', 'aw-langeron-dmv-predictors'] },
        ],
      },
      worked: {
        title: 'Un homme de 58 ans, IMC 28, barbu, qui ronfle',
        steps: [
          'Facteurs de Langeron : âge supérieur à 55 ans, IMC supérieur à 26, barbe, ronflement : 4 facteurs sur 5.',
          'Deux facteurs ou plus indiquent une forte probabilité de ventilation au masque difficile.',
          'Un test normal ne l’exclurait pas : on documente un plan pour ce patient, qui couvre les plans A à D.',
          'La DAS demande le matériel des plans A à D immédiatement disponible partout où les voies aériennes sont gérées.',
        ],
        claimIds: ['aw-langeron-dmv-predictors', 'aw-airway-history-beats-exam', 'aw-das-2025-assessment-planning'],
      },
      exercises: ['awLangeron'],
      task: { module: 'M8', text: 'Dans la salle des voies aériennes, comparez ce qui est visible à l’endoscope et ce que prédirait un examen au lit : que manque-t-on ?' },
      mastery: ['q-aw-eval-tests', 'q-aw-eval-history', 'q-aw-eval-langeron', 'q-aw-eval-sens', 'q-aw-eval-nap4', 'q-aw-eval-aspiration'],
      reflect: ['Quels tests utilisez-vous, et que décidez-vous quand ils sont normaux ?', 'Où est écrit le plan de voies aériennes de vos patients ?'],
    },
    {
      id: 'aw-oxygenation',
      title: 'Oxygéner : haut débit nasal, peroxygénation, masque',
      objectives: ['Savoir quand le texte français de 2026 demande l’oxygène nasal à haut débit', 'Définir la peroxygénation', 'Choisir l’oxygénation apnéique selon la situation', 'Ventiler doucement au masque'],
      jalons: [10, 9],
      pretest: ['q-aw-fr-hfno', 'q-aw-ox-def', 'q-aw-ox-nmb'],
      levels: {
        essentiel: [
          { text: 'Intubation difficile prévue chez un patient a priori ventilable, y compris obèse ou à estomac plein : après une préoxygénation bien conduite, la recommandation HAS/SFAR 2026 demande une oxygénation nasale à haut débit pendant la laryngoscopie, pour prolonger le temps sans désaturation (R2.1.1). En obstétrique, les experts suggèrent de garder une oxygénation nasale, à bas ou à haut débit, pendant l’apnée (R2.1.2).', claimIds: ['aw-fr-hfno-difficult'] },
          { text: 'Le texte français de 2026 ne traite pas de la préoxygénation elle-même : il renvoie aux recommandations SFAR de 2017. La DAS 2025 sert ici de complément.', claimIds: ['aw-fr-2026-scope'] },
          { text: 'La DAS 2025 définit la peroxygénation comme l’administration continue d’oxygène avant l’induction, pendant l’apnée et tout au long des tentatives sur les voies aériennes. Les curares sont utilisés systématiquement pour l’intubation, et la curarisation n’est pas retardée pour tester la ventilation au masque.', claimIds: ['aw-das-2025-peroxygenation-nmb'] },
          { text: 'DAS 2025 : la capnographie avec courbe est vérifiée avant l’induction et utilisée en continu pendant toutes les phases de la gestion des voies aériennes ; les tonalités de SpO₂ sont activées avant l’induction ; le monitorage neuromusculaire quantitatif confirme un bloc adéquat avant les tentatives, quand c’est possible.', claimIds: ['aw-das-2025-monitoring-capnography'] },
        ],
        clinique: [
          { text: 'Sédation procédurale sans sonde ni dispositif supraglottique, à risque de désaturation : haut débit nasal plutôt que bas débit (R1.5, grade 2). En ventilation spontanée, capnographie pour dépister l’apnée, y compris sous haut débit (R1.7.1, grade 2). Sous haut débit en apnée, on écourte l’apnée même sans désaturation, à cause de l’hypercapnie (R1.7.2, avis d’experts).', claimIds: ['aw-fr-hfno-sedation'] },
          { text: 'L’oxygénation apnéique, par lunettes nasales à 5-15 L/min ou par oxygène nasal à haut débit à 40-70 L/min, peut prolonger le temps d’apnée sûr. Elle n’agit qu’avec des voies aériennes supérieures libres, et l’élimination du CO₂ est réduite. Elle est recommandée au minimum en cas d’intubation difficile ou prolongée prévue ou d’intolérance à l’apnée.', claimIds: ['aw-apnoeic-oxygenation-cafg'] },
          { text: 'Après l’induction, une ventilation douce au masque (pression inspiratoire inférieure à 20 cmH₂O) en attendant l’effet du curare est recommandée pour prolonger le temps d’apnée sûr avant la laryngoscopie. Des pressions plus élevées augmentent le risque d’insufflation gastrique.', claimIds: ['aw-gentle-mask-ventilation-cafg'] },
          { text: 'Une méta-analyse de 16 essais randomisés (1 148 patients) montre qu’une préoxygénation par oxygène nasal à haut débit donne une PaO₂ plus élevée et un temps d’apnée sûr plus long qu’au masque (différence moyenne de 131 s), sans différence de désaturation péri-intubation.', claimIds: ['aw-apnoeic-oxygenation-evidence'] },
        ],
        preuves: [
          { text: 'R2.1.1 est classée « avis d’experts » alors que le texte écrit « il est recommandé » : sa force repose sur l’accord des experts, pas sur des essais concluants.', claimIds: ['aw-fr-hfno-difficult', 'aw-fr-2026-grades'], derived: true },
          { text: 'Un temps d’apnée sûr plus long ne prouve pas moins d’hypoxémie : les essais portent surtout sur la chirurgie programmée, et la méta-analyse chez l’obèse est de faible qualité.', claimIds: ['aw-apnoeic-oxygenation-evidence'] },
          { text: 'On évite l’oxygène à haut débit sous un masque très étanche (distension gastrique, barotraumatisme).', claimIds: ['aw-apnoeic-oxygenation-cafg'] },
          { text: 'La ventilation douce au masque est citée dans la section césarienne de la recommandation canadienne : on ne présume pas qu’elle vaille telle quelle dans d’autres situations.', claimIds: ['aw-gentle-mask-ventilation-cafg'], derived: true },
        ],
      },
      worked: {
        title: 'Intubation difficile prévue chez un patient qui désature vite',
        steps: [
          'Préoxygénation maximale.',
          'Oxygène nasal à haut débit (40 à 70 L/min) maintenu pendant l’apnée, voies aériennes supérieures libres.',
          'Curarisation sans attendre le test de ventilation au masque.',
          'Avant la ventilation douce au masque, on retire l’oxygène nasal à haut débit (pas de haut débit sous un masque étanche) ; pression inférieure à 20 cmH₂O pendant l’effet du curare, capnographie avec courbe en continu.',
        ],
        claimIds: ['aw-apnoeic-oxygenation-cafg', 'aw-das-2025-peroxygenation-nmb', 'aw-gentle-mask-ventilation-cafg'],
      },
      exercises: [],
      task: { module: 'M8', text: 'Dans la salle des voies aériennes, comparez la PaO₂ avant et après une période d’apnée selon la FiO₂ : combien de temps gagnez-vous ?' },
      mastery: ['q-aw-fr-hfno', 'q-aw-ox-def', 'q-aw-ox-nmb', 'q-aw-ox-pressure', 'q-aw-ox-flow', 'q-aw-ox-evidence', 'q-aw-ox-monitor'],
      reflect: ['Disposez-vous d’oxygène nasal à haut débit au bloc ?', 'Qui curarise, et à quel moment, dans votre service ?'],
    },
    {
      id: 'aw-das',
      title: 'Intuber : le texte français de 2026, puis les plans de la DAS',
      objectives: ['Appliquer la recommandation HAS/SFAR 2026 : vidéolaryngoscope, curare, dispositif supraglottique de 2e génération', 'Dérouler le plan A avec trois tentatives plus une', 'Passer au plan B puis au plan C au bon moment', 'Savoir ce qu’on ne fait pas'],
      jalons: [10, 2, 9],
      pretest: ['q-aw-fr-vl', 'q-aw-das-planA', 'q-aw-das-planB'],
      levels: {
        essentiel: [
          { text: 'En France, le texte de référence est la recommandation de bonne pratique SFAR labellisée par la HAS en septembre 2026. Chaque consigne porte un grade : 1 (forte), 2 (faible), AE (avis d’experts) ou ABS (pas de recommandation).', claimIds: ['aw-fr-2026-grades', 'aw-fr-2026-scope'] },
          { text: 'Sans critère prédictif d’intubation difficile : vidéolaryngoscope en première intention plutôt que laryngoscope direct, pour réussir plus souvent du premier coup (R1.1.1, grade 1) et avoir moins de complications (R1.1.2, grade 2) ; avec un curare (R1.2, avis d’experts).', claimIds: ['aw-fr-vl-first'] },
          { text: 'Anesthésie générale programmée sous ventilation mécanique, sans risque d’estomac plein, quand l’installation et la chirurgie le permettent : dispositif supraglottique de 2e génération plutôt qu’intubation, y compris en laparoscopie (R1.3.1 et R1.3.2, grade 2). Pas de dispositif supraglottique chez la femme enceinte après 16 semaines d’aménorrhée (R1.3.4, avis d’experts).', claimIds: ['aw-fr-sga2-scheduled'] },
          { text: 'Au Royaume-Uni, les recommandations DAS 2025 sur l’intubation trachéale difficile imprévue de l’adulte sont celles en vigueur et remplacent celles de 2015. Elles gardent un algorithme linéaire : plan A (intubation), plan B (dispositif supraglottique), plan C (ventilation au masque), plan D (accès cervical antérieur d’urgence).', claimIds: ['aw-das-2025-in-force'] },
          { text: 'Plan A : vidéolaryngoscope, curarisation assurée, au plus trois tentatives plus une dernière par un collègue plus expérimenté (3+1), mandrin, bougie ou bronchoscope souple avec une lame hyperangulée ; double contrôle par capnographie avec courbe et confirmation visuelle ; puis on déclare l’échec de l’intubation.', claimIds: ['aw-das-2025-plan-a'] },
          { text: 'Plan B : après l’échec déclaré, un dispositif supraglottique de deuxième génération, au plus trois tentatives d’insertion, ventilation confirmée par capnographie avec courbe ; une fois le patient oxygéné, on s’arrête, on réfléchit et on communique.', claimIds: ['aw-das-2025-plan-b'] },
        ],
        clinique: [
          { text: 'Intubation difficile et ventilation au masque difficile, y compris chez la femme enceinte : dispositif supraglottique de 2e génération en première intention, pas un dispositif de 1re génération ni un Fastrach (R2.3.1, grade 2) ; si l’intubation reste indispensable, on la guide au fibroscope à travers le dispositif, pas à l’aveugle (R2.3.2, grade 2).', claimIds: ['aw-fr-dmv-sga2'] },
          { text: 'Patient a priori non ventilable, ventilation spontanée gardée : vidéolaryngoscope ou fibroscope, indifféremment, si l’ouverture de bouche le permet, si l’opérateur est expérimenté et si le fibroscope est immédiatement disponible (R2.2, grade 2).', claimIds: ['aw-fr-awake-vl-fibro'] },
          { text: 'En cas de difficulté, on poursuit l’oxygénation et l’anesthésie, et l’on envisage : mandrin ou bougie, manipulation laryngée externe, relâchement de la force cricoïdienne, optimisation de la position, de la lame, des adjuvants, de la sonde, de la curarisation, aspiration, ergonomie, ou changement d’opérateur.', claimIds: ['aw-das-2025-plan-a-optimise'] },
          { text: 'Après succès du plan B : réveiller le patient si la poursuite n’est pas indispensable ; poursuivre avec le dispositif si elle est indispensable et la ventilation satisfaisante ; si l’intubation est indispensable, une tentative à travers le dispositif avec un bronchoscope souple, ou un accès cervical antérieur. L’intubation à l’aveugle à travers un dispositif supraglottique n’est pas recommandée ; si la ventilation est difficile, on prépare l’accès cervical antérieur.', claimIds: ['aw-das-2025-plan-b-options'] },
          { text: 'Plan C : après échec de la ventilation par dispositif supraglottique, une dernière tentative au masque avec O₂ à 100 %, curarisation adéquate, position optimale, canules oro- et nasopharyngées, technique à deux personnes et profondeur d’anesthésie adéquate ; puis on s’arrête, on réfléchit et on envisage, avec l’avis d’un médecin expérimenté, l’antagonisation de la curarisation et le réveil, ou l’accès cervical antérieur.', claimIds: ['aw-das-2025-plan-c'] },
          { text: 'La DAS exige une stratégie couvrant la difficulté anticipée des plans A à D ; l’intubation vigile est envisagée si l’un d’eux est difficile. Le matériel des plans A à D doit être immédiatement disponible partout où les voies aériennes sont gérées.', claimIds: ['aw-das-2025-assessment-planning'] },
        ],
        preuves: [
          { text: 'Les deux textes convergent : vidéolaryngoscope en première intention, curare, dispositif supraglottique de 2e génération en secours, fibroscope plutôt qu’intubation à l’aveugle à travers ce dispositif. Le texte français ne fixe pas de nombre de tentatives : le « 3+1 » vient de la DAS.', claimIds: ['aw-fr-vl-first', 'aw-fr-dmv-sga2', 'aw-das-2025-plan-a', 'aw-das-2025-plan-b-options'], derived: true },
          { text: 'Une revue Cochrane de 222 essais (26 149 adultes) conclut que la vidéolaryngoscopie réduit probablement les échecs d’intubation et augmente la réussite à la première tentative ; les lames hyperangulées réduisent probablement l’intubation œsophagienne et davantage les échecs en cas de voies aériennes difficiles connues ou prévues (RR 0,29). Les preuves sont de certitude faible à modérée, et l’appareil exige une formation.', claimIds: ['aw-videolaryngoscopy-cochrane'] },
          { text: 'Le détail du plan vient des diapositives et algorithmes officiels de la DAS : le texte intégral de la revue n’a pas pu être consulté. Le plan C vient de l’image de l’algorithme.', claimIds: ['aw-das-2025-in-force', 'aw-das-2025-plan-c'] },
        ],
      },
      worked: {
        title: 'Trois tentatives, plus une',
        steps: [
          'Vidéolaryngoscope, curarisation assurée, bougie prête : première tentative.',
          'En cas d’échec, optimisation (position, lame, manipulation laryngée) puis deuxième et troisième tentatives.',
          'Une dernière tentative, au plus, peut être faite par un collègue plus expérimenté : c’est le « +1 ». Ensuite on déclare l’échec de l’intubation.',
          'On passe au plan B : dispositif supraglottique de deuxième génération, trois insertions au plus, capnographie avec courbe, puis on s’arrête et on réfléchit.',
        ],
        claimIds: ['aw-das-2025-plan-a', 'aw-das-2025-plan-a-optimise', 'aw-das-2025-plan-b'],
      },
      exercises: [],
      task: { module: 'M9', text: 'Dans la salle des crises, déroulez le scénario « voies aériennes difficiles » : à quelle tentative déclarez-vous l’échec, et que faites-vous ensuite ?' },
      mastery: ['q-aw-fr-vl', 'q-aw-fr-sga-pregnancy', 'q-aw-das-planA', 'q-aw-das-planB', 'q-aw-das-blind', 'q-aw-das-plan-c', 'q-aw-das-inforce', 'q-aw-das-vl', 'q-aw-das-equipment'],
      reflect: ['Où sont rangés les matériels des plans A à D de votre bloc ?', 'Qui est le « collègue plus expérimenté » à appeler chez vous ?'],
    },
    {
      id: 'aw-fona',
      title: 'Accès cervical antérieur : la cricothyroïdotomie SMS',
      objectives: ['Reconnaître l’impossibilité d’intuber et d’oxygéner', 'Décrire la technique SMS du texte français et la technique bistouri-bougie de la DAS', 'Citer pourquoi l’entraînement est indispensable'],
      jalons: [10, 2, 3],
      pretest: ['q-aw-fr-sms', 'q-aw-fona-material', 'q-aw-fona-incision'],
      levels: {
        essentiel: [
          { text: 'Intubation impossible et ventilation impossible malgré un dispositif supraglottique de 2e génération, y compris chez la femme enceinte : la recommandation HAS/SFAR 2026 demande en première intention une cricothyroïdotomie par la technique SMS (Scalpel, Mandrin long béquillé, Sonde d’intubation), qui réussit plus souvent et plus vite que les autres abords sous-glottiques d’urgence (R2.4, grade 2).', claimIds: ['aw-fr-cico-sms'] },
          { text: 'Plan D (impossibilité d’intuber et d’oxygéner) : accès cervical antérieur d’urgence avec un bistouri n° 10, une bougie et une sonde à ballonnet de 6,0 mm, cou en extension maximale, curarisation complète et aspiration disponible, en poursuivant l’O₂ à 100 % par les voies aériennes supérieures ; ventilation confirmée par capnographie avec courbe.', claimIds: ['aw-das-2025-plan-d-equipment'] },
          { text: 'Si la membrane cricothyroïdienne est impalpable ou si sa palpabilité n’a pas été évaluée, on fait par défaut une incision cutanée verticale de 8 à 10 cm ; si elle a été jugée palpable (ou repérée par échographie), une incision transversale par ponction peut être utilisée.', claimIds: ['aw-das-2025-efona-incision'] },
        ],
        clinique: [
          { text: 'Technique bistouri-bougie après l’incision cutanée : repérer la membrane avec l’index, incision transversale par ponction, rotation de la lame de 90° (tranchant vers les pieds), glisser une bougie à bout coudé le long de la lame et l’avancer de 10 à 15 cm, enfiler une sonde à ballonnet de taille 6 avec rotation, retirer la bougie, gonfler le ballonnet, confirmer par capnographie avec courbe, vérifier la profondeur et fixer.', claimIds: ['aw-das-2025-efona-technique'] },
          { text: 'Le bistouri est tenu de la main dominante, et les incisions sont faites à distance de la main non dominante.', claimIds: ['aw-das-2025-efona-incision'] },
        ],
        preuves: [
          { text: 'Le « mandrin long béquillé » de la technique SMS joue le rôle de la bougie de la DAS : les deux textes décrivent le même geste, bistouri puis guide puis sonde.', claimIds: ['aw-fr-cico-sms', 'aw-das-2025-efona-technique'], derived: true },
          { text: 'Le texte français recommande un programme de simulation des voies aériennes pour les internes et les étudiants infirmiers anesthésistes, et en formation continue pour les médecins et les IADE (R3.1, grade 2), et suggère de pratiquer régulièrement ces gestes (R3.2).', claimIds: ['aw-fr-simulation'] },
          { text: 'Après une gestion difficile compliquée d’un événement indésirable : « defusing » immédiat (R3.5), debriefing avec tous les acteurs (R3.6) et revue de morbidité et de mortalité (R3.7), selon les experts.', claimIds: ['aw-fr-after-event'] },
          { text: 'Dans NAP4, la cricothyroïdotomie d’urgence faite par des anesthésistes n’a réussi que dans 36 % des cas, avec des problèmes de technique, de formation et de matériel. C’était avant que la technique bistouri-bougie devienne la règle.', claimIds: ['aw-nap4-cricothyroidotomy-failure'] },
          { text: 'Ces étapes sont un aide-mémoire pédagogique, pas une dispense d’entraînement en simulation : la technique repose sur le toucher, car le sang masque le champ.', claimIds: ['aw-das-2025-efona-technique'], derived: true },
          { text: 'Cette consigne vient de la fiche d’action officielle de la DAS ; le texte de la revue n’a pas été consulté.', claimIds: ['aw-das-2025-efona-incision'], derived: true },
        ],
      },
      worked: {
        title: 'La liste du plan D à voix haute',
        steps: [
          'Reconnaître et annoncer l’impossibilité d’intuber et d’oxygéner (plan D).',
          'Cou en extension maximale, curarisation complète, aspiration prête, O₂ à 100 % maintenu par les voies aériennes supérieures.',
          'Membrane cricothyroïdienne impalpable ou non évaluée : incision verticale de 8 à 10 cm ; sinon incision transversale par ponction.',
          'Bistouri n° 10, bougie (le « mandrin long béquillé » de la technique SMS), sonde à ballonnet de 6,0 mm ; capnographie avec courbe pour confirmer.',
        ],
        claimIds: ['aw-fr-cico-sms', 'aw-das-2025-plan-d-equipment', 'aw-das-2025-efona-incision'],
      },
      exercises: [],
      task: { module: 'M9', text: 'Refaites le scénario des voies aériennes difficiles jusqu’au plan D : quelle est la première chose que vous annoncez à voix haute ?' },
      mastery: ['q-aw-fr-sms', 'q-aw-fona-material', 'q-aw-fona-incision', 'q-aw-fona-nap4', 'q-aw-fona-bougie', 'q-aw-fona-co2', 'q-aw-fona-oxygen'],
      reflect: ['Quand avez-vous pratiqué ce geste pour la dernière fois, même sur mannequin ?', 'Où est le kit d’accès cervical dans votre bloc ?'],
    },
    {
      id: 'aw-confirmation',
      title: 'Confirmer la sonde dans la trachée',
      objectives: ['Appliquer les critères de CO₂ soutenu', 'Retirer la sonde quand le CO₂ n’est pas soutenu', 'Ne pas se fier à l’auscultation'],
      jalons: [10, 3, 9],
      pretest: ['q-aw-conf-criteria', 'q-aw-conf-default', 'q-aw-conf-exam'],
      levels: {
        essentiel: [
          { text: 'La capnographie avec courbe est la référence pour détecter une intubation trachéale correcte et une intubation œsophagienne accidentelle. Un capnogramme plat après une tentative d’intubation indique une intubation œsophagienne jusqu’à preuve du contraire, y compris en arrêt cardiaque, où une trace atténuée persiste si la sonde est dans la trachée.', claimIds: ['aw-aoa-capnography-gold-standard'] },
          { text: 'PUMA 2022 : le CO₂ expiré « soutenu » exige tous les critères suivants : amplitude qui monte à l’expiration et descend à l’inspiration ; amplitude constante ou croissante sur au moins sept cycles ; pic supérieur de plus de 1 kPa (7,5 mmHg) à la ligne de base ; valeur cliniquement cohérente.', claimIds: ['aw-puma-sustained-co2-criteria'] },
          { text: 'Si le CO₂ soutenu n’est pas démontré, la conduite par défaut est de retirer la sonde et de ventiler à l’O₂ à 100 % au masque ou par dispositif supraglottique, même si l’intubation paraissait facile.', claimIds: ['aw-puma-default-tube-removal'] },
        ],
        clinique: [
          { text: 'L’examen clinique (auscultation, ampliation thoracique, buée dans la sonde, distension abdominale, butée de la bougie, radiographie thoracique) ne doit pas servir à exclure une intubation œsophagienne ; l’oxymétrie ne l’exclut pas non plus, et une saturation conservée après une bonne préoxygénation peut induire en erreur.', claimIds: ['aw-puma-no-clinical-examination'] },
          { text: 'Un CO₂ expiré inférieur à 1 kPa (7,5 mmHg) est très improbable après une intubation trachéale avec un débit cardiaque spontané ; en cas d’arrêt cardiaque, on vérifie le débit et on débute les compressions d’abord. Un bronchospasme seul n’explique pas l’absence de CO₂.', claimIds: ['aw-puma-low-co2-cardiac-arrest'] },
          { text: 'Dans NAP4, l’absence de capnographie était impliquée dans 82 % des événements survenus en réanimation et ayant causé un décès ou une lésion cérébrale, et la lecture d’un tracé plat comme un arrêt cardiaque a conduit à une réanimation inefficace. Les patients d’IMC supérieur à 30 avaient un risque au moins doublé de complications graves.', claimIds: ['aw-nap4-obesity-capnography'] },
        ],
        preuves: [
          { text: 'La recommandation française de 2026 ne traite pas de la confirmation de la sonde. Elle demande la capnographie pendant la sédation procédurale en ventilation spontanée (R1.7.1) ; les critères de CO₂ soutenu de cette leçon viennent de PUMA 2022.', claimIds: ['aw-fr-hfno-sedation', 'aw-puma-sustained-co2-criteria'], derived: true },
          { text: 'Le minimum de l’OMS et de la Fédération mondiale (2018) s’appuie sur l’auscultation, ce que PUMA 2022 déconseille pour exclure une intubation œsophagienne : l’enseignement ancien et le consensus récent divergent.', claimIds: ['aw-puma-no-clinical-examination'], derived: true },
          { text: 'On ne diffère le retrait de la sonde que si le retrait est jugé plus dangereux, avec exclusion active d’une intubation œsophagienne. L’absence des critères ne prouve pas un placement œsophagien, mais le risque est jugé inacceptable.', claimIds: ['aw-puma-default-tube-removal', 'aw-puma-sustained-co2-criteria'] },
        ],
      },
      worked: {
        title: 'Le capnogramme est plat après l’intubation',
        steps: [
          'Capnographie avec courbe : aucune amplitude qui monte à l’expiration.',
          'Un tracé plat n’est pas à prendre pour un arrêt cardiaque ni pour un bronchospasme sans avoir écarté l’intubation œsophagienne ; on vérifie en même temps le débit cardiaque.',
          'Le CO₂ soutenu n’est pas démontré : on retire la sonde et on ventile à l’O₂ à 100 % au masque ou par dispositif supraglottique.',
          'En cas d’arrêt cardiaque, on vérifie le débit et on débute les compressions d’abord ; une trace atténuée peut persister si la sonde est dans la trachée.',
        ],
        claimIds: ['aw-aoa-capnography-gold-standard', 'aw-puma-default-tube-removal', 'aw-puma-low-co2-cardiac-arrest', 'aw-nap4-obesity-capnography'],
      },
      exercises: [],
      task: { module: 'M1_M2', text: 'Sur l’appareil simulé, observez le capnogramme d’une intubation correcte puis celui d’un circuit déconnecté : comment les distinguez-vous d’une intubation œsophagienne ?' },
      mastery: ['q-aw-conf-criteria', 'q-aw-conf-default', 'q-aw-conf-exam', 'q-aw-conf-flat', 'q-aw-conf-arrest', 'q-aw-conf-nap4'],
      reflect: ['Votre bloc dispose-t-il de la capnographie avec courbe partout, y compris aux urgences et en réanimation ?', 'Qui décide de retirer la sonde en cas de doute ?'],
    },
    {
      id: 'aw-extubation',
      title: 'Profondeur de sonde, ballonnet et extubation à risque',
      objectives: ['Placer la sonde et contrôler le ballonnet', 'Préparer une extubation à risque', 'Connaître les précautions du guide échangeur'],
      jalons: [10, 12],
      pretest: ['q-aw-ext-depth', 'q-aw-ext-cuff', 'q-aw-ext-aec'],
      levels: {
        essentiel: [
          { text: 'En France, la recommandation HAS/SFAR de 2026 ne traite pas de l’extubation : elle renvoie aux recommandations SFAR de 2017, que cette application n’a pas encore ouvertes. Ce qui suit vient de textes canadien, britannique et italien et d’essais publiés.', claimIds: ['aw-fr-2026-scope'] },
          { text: 'Dans un essai de 160 adultes (ASA I-II, 19 à 75 ans), la profondeur moyenne correcte d’insertion était de 21 cm aux dents chez la femme et de 23 cm chez l’homme, mais l’extrémité se trouvait à moins de 2,5 cm de la carène chez 20 % des femmes et 18 % des hommes ; les auteurs proposent 20-21 cm chez la femme et 22-23 cm chez l’homme.', claimIds: ['aw-tube-depth-adults'] },
          { text: 'L’Association of Anaesthetists (2021) demande de surveiller la pression des ballonnets avec un manomètre, de ne pas dépasser le maximum du fabricant et de gonfler les sondes trachéales avec le volume d’air minimal évitant la fuite (pour les dispositifs supraglottiques sans maximum indiqué, éviter plus de 60 cmH₂O) ; le protoxyde d’azote diffuse dans le ballonnet et augmente la pression.', claimIds: ['aw-cuff-manometry-aoa'] },
          { text: 'Pour l’extubation à risque, le groupe canadien propose d’évaluer la tolérance au retrait du support ventilatoire et la difficulté d’une réintubation, et d’envisager : sugammadex, extubation vigile plutôt que profonde, position proclive, passage précoce à la CPAP, la ventilation non invasive ou l’oxygène nasal à haut débit, extubation sur guide échangeur creux, ou report.', claimIds: ['aw-extubation-cafg-at-risk'] },
        ],
        clinique: [
          { text: 'Chez 200 patients dont le ballonnet avait été réglé à 25 cmH₂O après l’intubation, la pression a augmenté significativement après le passage en décubitus ventral, latéral et en position gynécologique (moyenne de 34,3 cmH₂O en décubitus ventral) : revérifiez la pression après chaque changement de position.', claimIds: ['aw-cuff-pressure-position-change'] },
          { text: 'Un guide échangeur creux (11 ou 14 Fr) laissé après l’extubation doit rester au-dessus de la carène (le groupe canadien cite environ 23 cm aux dents chez l’adulte : mesurez la longueur propre à chaque patient). L’oxygène à travers lui n’est pas recommandé en routine ; s’il est inévitable en urgence, il est limité à 2 L/min, de façon temporaire, avec évacuation des gaz assurée ; des barotraumatismes et des décès ont été rapportés avec l’insufflation ou la ventilation jet. Le laisser en place est une utilisation hors autorisation de mise sur le marché. La société AIDAA diverge sur l’oxygène en urgence.', claimIds: ['aw-aec-cafg-cautions'] },
          { text: 'Avec un guide échangeur dans la sonde avant l’extubation, la société AIDAA recommande de mesurer la longueur d’insertion pour que l’extrémité reste au-dessus de la carène, de le fixer à la bouche et d’administrer l’oxygène par lunettes nasales ou masque, pas par le guide.', claimIds: ['aw-aec-aidaa-staged-extubation'] },
        ],
        preuves: [
          { text: 'Une méta-analyse de 6 essais randomisés (917 adultes) trouve moins de maux de gorge et d’enrouement avec des sondes plus petites, sans différence significative de lésions des voies aériennes, avec un niveau de preuve très faible à modéré. Aucune source consultée ne donne de diamètre interne recommandé : on n’enseigne pas de tailles fixes.', claimIds: ['aw-tube-size-smaller-sore-throat'] },
          { text: 'La limite de 30 cmH₂O souvent enseignée vient d’un travail de 1984 sur quatre modèles de ballonnets de l’époque ; l’Association of Anaesthetists (2021) ne trouve aucun maximum généralisable pour les sondes d’anesthésie. Suivez le maximum du fabricant.', claimIds: ['aw-cuff-pressure-seegobin-30', 'aw-cuff-manometry-aoa'] },
          { text: 'Un test de fuite du ballonnet quantitatif peut être envisagé en cas de suspicion d’œdème des voies aériennes : ballonnet dégonflé, une fuite (volume insufflé moins volume expiré) inférieure à 110-130 mL ou à 25 % (avec 8 mL/kg de poids idéal) prédit le stridor postextubation ; un test négatif écarte mieux le stridor qu’il ne le prédit. Les seuils varient beaucoup selon les études.', claimIds: ['aw-extubation-cuff-leak-test'] },
        ],
      },
      worked: {
        title: 'Un homme adulte, sonde à 23 cm aux dents',
        steps: [
          'Les auteurs de l’essai proposent 22-23 cm aux dents chez l’homme et 20-21 cm chez la femme.',
          'La profondeur moyenne n’est pas la profondeur sûre pour chacun : chez 18 % des hommes, l’extrémité était à moins de 2,5 cm de la carène.',
          'On surveille la pression du ballonnet au manomètre, sans dépasser le maximum du fabricant.',
          'On revérifie la pression du ballonnet après chaque changement de position.',
        ],
        claimIds: ['aw-tube-depth-adults', 'aw-cuff-manometry-aoa', 'aw-cuff-pressure-position-change'],
      },
      exercises: [],
      task: { module: 'M8', text: 'Dans la salle des voies aériennes, faites varier la profondeur de la sonde à double lumière : que se passe-t-il quand l’extrémité migre de quelques millimètres ?' },
      mastery: ['q-aw-ext-depth', 'q-aw-ext-cuff', 'q-aw-ext-aec', 'q-aw-ext-position', 'q-aw-ext-leak', 'q-aw-ext-risk'],
      reflect: ['Avez-vous un manomètre de ballonnet dans votre salle ?', 'Qui prépare une extubation à risque dans votre service, et avec quel matériel ?'],
    },
  ],
};
