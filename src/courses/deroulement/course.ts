/**
 * Course 5 — conduct of a general anaesthetic (5 lessons, in French): safety checklist, monitoring
 * standards, induction, maintenance and emergence.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/deroulement.ts, generated
 * from the dossier of opened sources). Standards differ between organisations and countries: the course
 * says which one it quotes and tells the learner to follow the local protocol.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const DEROULEMENT_COURSE: Course = {
  id: 'deroulement',
  title: 'Conduire une anesthésie générale',
  summary: 'De la liste de vérification au réveil : sécurité, monitorage, induction, entretien, extubation et transmission.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar15', 'iar22', 'iar23'],
  lessons: [
    {
      id: 'dr-securite',
      title: 'Ce que la loi impose, et la check-list HAS',
      objectives: ['Citer les étapes que la loi française impose à toute anesthésie', 'Citer les trois temps de la check-list HAS et le GO / NO GO', 'Dire ce qu’on vérifie avant l’induction', 'Savoir que faire sans oxymètre de pouls'],
      jalons: [7, 9, 16],
      pretest: ['q-dr-loi-consultation', 'q-dr-sec-three', 'q-dr-sec-before-induction'],
      levels: {
        essentiel: [
          { text: 'En France, la loi impose quatre garanties à toute anesthésie générale ou locorégionale : une consultation préanesthésique pour l’intervention programmée, les moyens de réaliser l’anesthésie, une surveillance continue après l’intervention et une organisation capable de traiter une complication à tout moment.', claimIds: ['dr-fr-csp-four-guarantees'] },
          { text: 'La consultation préanesthésique a lieu plusieurs jours avant, par un anesthésiste-réanimateur, et elle est écrite dans le dossier ; elle ne remplace pas la visite préanesthésique des 24 heures précédentes. L’anesthésie suit ensuite une stratégie écrite.', claimIds: ['dr-fr-csp-consultation-visit'] },
          { text: 'La check-list HAS « Sécurité du patient au bloc opératoire » (version 2018) compte 11 items en trois temps : avant l’induction anesthésique, avant l’incision (time-out) et avant la sortie de salle. On vérifie ensemble, à voix haute ; toute réponse « non » marquée d’un astérisque impose une décision d’équipe motivée.', claimIds: ['dr-has-checklist-structure'] },
          { text: 'Avant l’induction : identité, intervention et site, documents, installation, préparation cutanée, matériel chirurgical et anesthésique vérifié et adapté au poids et à la taille ; puis trois risques à annoncer : allergie, inhalation ou intubation et ventilation au masque difficiles, saignement important.', claimIds: ['dr-has-checklist-before-induction'] },
          { text: 'Avant l’incision, l’équipe décide : GO, l’incision est autorisée ; NO GO, pas d’incision (retard ou annulation), une décision d’équipe tracée sur la check-list.', claimIds: ['dr-has-checklist-go-after'] },
          { text: 'Sans oxymètre de pouls fonctionnel avant l’induction, le chirurgien et l’anesthésiste évaluent le degré d’urgence et envisagent de reporter l’intervention. Cette exigence ne se lève qu’en cas d’urgence vitale ou de sauvetage d’un membre.', claimIds: ['dr-who-checklist-pulse-oximeter'] },
        ],
        clinique: [
          { text: 'Le mode d’emploi HAS précise : la vérification de sécurité de l’appareil d’anesthésie se fait selon la réglementation ; si le saignement peut dépasser 500 mL (7 mL/kg chez l’enfant), on confirme la carte de groupe, les RAI, les accès veineux et les produits de transfusion ; on vérifie le protocole des anticoagulants et antiagrégants.', claimIds: ['dr-has-checklist-before-induction', 'dr-fr-csp-records-check'] },
          { text: 'Avant la sortie de salle : intervention enregistrée, compte final juste, prélèvements étiquetés, événements indésirables déclarés, prescriptions et seuils d’alerte postopératoires écrits ensemble par chirurgiens et anesthésistes.', claimIds: ['dr-has-checklist-go-after'] },
          { text: 'La HAS encourage chaque équipe à adapter la check-list générique : la version affichée dans votre bloc est celle que vous appliquez. La liste de l’OMS (2009), dont elle dérive, compte aussi trois temps.', claimIds: ['dr-has-checklist-local-adaptation', 'dr-who-checklist-three-pauses'] },
          { text: 'Si une intubation difficile ou un risque d’inhalation est prévu, l’induction ne commence qu’avec le matériel et l’aide présents au chevet. Si la perte sanguine peut dépasser 500 mL (7 mL/kg chez l’enfant), au moins deux voies veineuses de gros calibre ou un cathéter central sont fortement recommandés avant l’incision.', claimIds: ['dr-who-checklist-airway-blood-loss'] },
          { text: 'Avant l’incision, toute l’équipe confirme les noms et fonctions, le patient, l’intervention, le site d’incision, l’antibioprophylaxie, les événements critiques anticipés et l’affichage de l’imagerie essentielle.', claimIds: ['dr-who-checklist-before-incision'] },
          { text: 'Avant la sortie de salle : nom de l’intervention, compte des instruments, compresses et aiguilles, étiquetage des prélèvements lu à voix haute, problèmes de matériel, et préoccupations principales pour le réveil et la suite, partagées par le chirurgien, l’anesthésiste et l’infirmier.', claimIds: ['dr-who-checklist-before-leaving'] },
        ],
        preuves: [
          { text: 'Dans une étude avant-après de 8 hôpitaux (chirurgie non cardiaque, 16 ans et plus), l’introduction de la liste à 19 items a été associée à une baisse de la mortalité de 1,5 % à 0,8 % et des complications hospitalières de 11,0 % à 7,0 %.', claimIds: ['dr-who-checklist-outcomes-haynes'] },
          { text: 'Cette étude est observationnelle : elle montre une association, pas une causalité. L’adaptation locale de la liste est encouragée, mais supprimer des étapes de sécurité est fortement déconseillé.', claimIds: ['dr-who-checklist-outcomes-haynes', 'dr-who-checklist-three-pauses'], derived: true },
        ],
      },
      worked: {
        title: 'Pas d’oxymètre de pouls avant l’induction',
        steps: [
          'Avant l’induction, l’infirmier et l’anesthésiste vérifient les points de la liste ; l’oxymètre n’est pas fonctionnel.',
          'Le chirurgien et l’anesthésiste évaluent le degré d’urgence.',
          'S’il n’y a pas d’urgence vitale ni de sauvetage d’un membre, ils envisagent de reporter l’intervention.',
          'On n’induit pas tant que l’exigence n’est pas levée par cette décision commune.',
        ],
        claimIds: ['dr-who-checklist-pulse-oximeter'],
      },
      exercises: [],
      task: { module: 'M13', text: 'Dans la chambre des erreurs, faites le tour de la salle avec la liste en tête : quelles anomalies empêcheraient de passer la première pause ?' },
      mastery: ['q-dr-loi-consultation', 'q-dr-has-nogo', 'q-dr-sec-three', 'q-dr-sec-oximeter', 'q-dr-sec-before-induction', 'q-dr-sec-airway', 'q-dr-sec-incision', 'q-dr-sec-haynes'],
      reflect: ['Qui dirige la liste dans votre bloc, et que se passe-t-il quand quelqu’un hésite à parler ?', 'Quel point est le plus souvent sauté chez vous ?'],
    },
    {
      id: 'dr-monitorage',
      title: 'Les standards de monitorage',
      objectives: ['Citer le monitorage minimal d’une anesthésie générale', 'Savoir pourquoi la capnographie est exigée', 'Connaître les règles du curare et de l’EEG traité'],
      jalons: [3, 9],
      pretest: ['q-dr-mon-minimum', 'q-dr-mon-nmb', 'q-dr-mon-nibp'],
      levels: {
        essentiel: [
          { text: 'En France, la loi exige des moyens de surveillance continue de la fréquence cardiaque et de l’ECG, de la pression artérielle, de l’oxygène délivré, de la saturation en oxygène, des pressions et volumes ventilatoires et, chez le patient intubé, du CO₂ expiré ; ainsi que de quoi intuber et ventiler.', claimIds: ['dr-fr-csp-monitoring'] },
          { text: 'Normes minimales de l’OMS et de la Fédération mondiale des sociétés d’anesthésiologie (très fortement recommandées) : présence continue d’un professionnel d’anesthésie formé et vigilant ; surveillance clinique et oxymétrie de pouls continues ; signal sonore de pouls et alarmes audibles ; pression artérielle non invasive en général au moins toutes les 5 minutes.', claimIds: ['dr-wfsa-anaesthetist-presence-oximetry-nibp'] },
          { text: 'Association of Anaesthetists 2021 : l’anesthésie générale exige au minimum ECG, SpO₂, pression artérielle non invasive et capnographie, vérifiés et mis en route avant l’induction puis poursuivis pendant le transfert et le réveil.', claimIds: ['dr-aoa-minimum-monitoring-ga'] },
          { text: 'Si les normes très fortement recommandées ne sont pas respectées, l’OMS et la Fédération mondiale jugent une anesthésie pour chirurgie programmée dangereuse et inacceptable.', claimIds: ['dr-wfsa-minimum-not-met'] },
        ],
        clinique: [
          { text: 'Normes ASA 2025 : personnel qualifié en présence permanente ; analyseur d’O₂ avec alarme basse ; oxymétrie de pouls ; CO₂ expiré quantitatif en continu avec sonde trachéale ou dispositif supraglottique ; alarme de débranchement ; ECG continu ; pression artérielle et fréquence cardiaque au moins toutes les 5 minutes.', claimIds: ['dr-asa-basic-monitoring-2025'] },
          { text: 'Selon l’Association of Anaesthetists (2021), la température est mesurée avant l’anesthésie puis toutes les 30 minutes jusqu’à la fin de la chirurgie ; sous anesthésie générale, on ajoute l’oxygène inspiré et expiré ; en ventilation mécanique, les pressions des voies aériennes, le volume courant et la fréquence.', claimIds: ['dr-aoa-gas-temperature-ventilation'] },
          { text: 'Selon l’Association of Anaesthetists, un monitorage neuromusculaire quantitatif s’utilise depuis avant l’injection du curare, jusqu’à la confirmation d’un rapport du train de quatre supérieur à 0,9, avant le réveil et l’extubation.', claimIds: ['dr-aoa-quantitative-nmb'] },
          { text: 'Selon l’Association of Anaesthetists (norme du Royaume-Uni et d’Irlande ; l’OMS et la Fédération mondiale ne le classent que comme suggéré), l’EEG traité s’utilise quand l’anesthésie intraveineuse totale est associée à un curare, depuis avant l’induction jusqu’à la récupération complète du bloc, et s’envisage pour les autres techniques et les patients à haut risque.', claimIds: ['dr-aoa-processed-eeg'] },
          { text: 'Selon l’Association of Anaesthetists, sur une feuille manuelle, fréquence cardiaque, pression artérielle, SpO₂, EtCO₂ et EEG traité (si utilisé) sont notés au moins toutes les 5 minutes.', claimIds: ['dr-aoa-record-and-intraop-handover'] },
        ],
        preuves: [
          { text: 'Les sources divergent sur la capnographie : l’OMS et la Fédération mondiale (2018) rendent très fortement recommandée la détection du CO₂ pour confirmer la position de la sonde, mais seulement recommandée la capnographie continue avec courbe ; l’Association of Anaesthetists (2021) et le consensus PUMA (2022) exigent la courbe, et l’auscultation ne doit pas être la seule méthode de confirmation.', claimIds: ['dr-wfsa-capnography-level', 'dr-aoa-minimum-monitoring-ga', 'aw-puma-no-clinical-examination'] },
          { text: 'Ces recommandations ne sont pas identiques d’un pays à l’autre : l’ASA (États-Unis) autorise d’omettre certains éléments en circonstances exceptionnelles ; le monitorage de la température en continu ou toutes les 15 minutes est demandé par la recommandation allemande. Appliquez le standard de votre établissement et de votre pays. L’Association of Anaesthetists (2021) exige ECG et capnographie avec courbe en anesthésie générale, et l’ASA un CO₂ expiré quantitatif en continu.', claimIds: ['dr-asa-basic-monitoring-2025', 'dr-aoa-gas-temperature-ventilation', 'dr-aoa-minimum-monitoring-ga'], derived: true },
        ],
      },
      worked: {
        title: 'Avant d’induire un patient en anesthésie générale',
        steps: [
          'ECG, oxymètre de pouls et pression artérielle non invasive posés et vérifiés (Association of Anaesthetists, 2021).',
          'Capnographie en place et vérifiée avant l’induction, puis maintenue pendant le transfert et le réveil (Association of Anaesthetists, 2021).',
          'Analyseur d’O₂ avec alarme basse et alarme de débranchement (ASA 2025) ; signal sonore de pouls et alarmes audibles actives (OMS et Fédération mondiale).',
          'Si un curare est prévu : monitorage neuromusculaire quantitatif avant l’injection (Association of Anaesthetists).',
        ],
        claimIds: ['dr-aoa-minimum-monitoring-ga', 'dr-asa-basic-monitoring-2025', 'dr-aoa-quantitative-nmb', 'dr-wfsa-anaesthetist-presence-oximetry-nibp'],
      },
      exercises: [],
      task: { module: 'M1_M2', text: 'Sur l’appareil simulé, retirez la ligne de prélèvement du capnographe puis déconnectez le circuit : quelles alarmes et quelles courbes vous le disent ?' },
      mastery: ['q-dr-mon-minimum', 'q-dr-mon-nmb', 'q-dr-mon-nibp', 'q-dr-mon-capno', 'q-dr-mon-not-met', 'q-dr-mon-eeg', 'q-dr-mon-temp'],
      reflect: ['Quel monitorage manque le plus souvent dans votre bloc ?', 'Que faites-vous quand l’alarme sonore est coupée ?'],
    },
    {
      id: 'dr-induction',
      title: 'Préoxygénation, séquence rapide et antibioprophylaxie',
      objectives: ['Préoxygéner efficacement et vérifier l’objectif', 'Connaître l’état des preuves sur la pression cricoïdienne', 'Respecter le moment de l’antibioprophylaxie'],
      jalons: [8, 9, 10],
      pretest: ['q-dr-ind-preox-target', 'q-dr-ind-preox-tech', 'q-dr-ind-abx'],
      levels: {
        essentiel: [
          { text: 'Les critères d’une préoxygénation maximale sont une fraction télé-expiratoire en oxygène de 90 % ou une fraction télé-expiratoire en azote de 5 %.', claimIds: ['dr-preox-endpoints'] },
          { text: 'Selon le consensus canadien (2021), chez le patient à risque faible à modéré de désaturation : oxygène à 100 % pendant 3 minutes en ventilation courante, ou 8 inspirations à la capacité vitale en 60 secondes, ou jusqu’à une FeO₂ supérieure à 0,9, avec un masque bien étanche et un débit d’oxygène d’au moins 10 L/min.', claimIds: ['dr-preox-techniques-cafg'] },
          { text: 'DAS 2025 : tout patient est préoxygéné avant une anesthésie générale, en proclive et, si possible, avec une technique permettant une pression positive ; chez l’obèse, au moins 30° de proclive.', claimIds: ['dr-preox-position-positive-pressure'] },
        ],
        clinique: [
          { text: 'Le risque d’inhalation est évalué avec les voies aériennes avant l’induction ; en cas de reflux symptomatique actif ou d’estomac plein, la stratégie est adaptée, par exemple par une induction en séquence rapide avec un aide pour la pression cricoïdienne, dont les preuves sont contestées (voir IRIS ci-dessous). Texte du manuel OMS de 2009.', claimIds: ['dr-rsi-aspiration-risk-who'] },
          { text: 'Force cricoïdienne décrite par le groupe canadien : 10 N avant l’induction et 30 N après la perte de conscience, par une personne formée. Selon la DAS 2025, si la vision laryngoscopique est mauvaise, on relâche la force cricoïdienne : elle peut gêner l’intubation et l’insertion d’un dispositif supraglottique, et une force ou un moment inadaptés peuvent nuire.', claimIds: ['dr-rsi-cricoid-force-removal'] },
          { text: 'Antibioprophylaxie (SFAR/SPILF 2024) : la céphalosporine se donne au plus tôt 60 minutes avant l’incision et au plus tard avant l’incision ; la vancomycine se perfuse sur 60 minutes, à débuter entre 60 et 30 minutes avant. Le choix de la molécule suit le tableau de la chirurgie et le protocole de votre établissement.', claimIds: ['dr-sfar-abp-timing'] },
          { text: 'Céfazoline 2 g IV chez l’adulte ; si l’intervention se prolonge, 1 g toutes les 4 heures. On ne prolonge pas l’antibioprophylaxie après la fin de l’intervention, sauf exceptions des tableaux.', claimIds: ['dr-sfar-abp-redose-duration'] },
        ],
        preuves: [
          { text: 'Essai randomisé IRIS (3 472 patients en séquence rapide) : inhalation de 0,6 % avec pression cricoïdienne et de 0,5 % avec une pression simulée ; la non-infériorité de la pression simulée n’a pas été démontrée. On ne l’enseigne pas comme preuve que la pression cricoïdienne est inutile.', claimIds: ['dr-rsi-iris-cricoid'] },
          { text: 'Les textes divergent sur le délai : 60 minutes au plus pour la SFAR/SPILF 2024 (GRADE 1) et la liste de l’OMS (2009), 120 minutes pour la recommandation OMS de 2016. En France, appliquez la SFAR/SPILF ; la réinjection se fait toutes les deux demi-vies, à moitié dose.', claimIds: ['dr-sfar-abp-timing', 'dr-sfar-abp-redose-duration', 'dr-antibiotic-checklist-60min', 'dr-antibiotic-who-120min'] },
          { text: 'La préoxygénation a aussi des risques (article de synthèse) : retard de détection d’une intubation œsophagienne et atélectasies d’absorption.', claimIds: ['dr-preox-endpoints'] },
        ],
      },
      worked: {
        title: 'Vérifier que la préoxygénation est maximale',
        steps: [
          'Patient en proclive, masque étanche, oxygène à 100 % (au moins 10 L/min).',
          'Respiration courante pendant 3 minutes, ou 8 inspirations profondes en 60 secondes.',
          'On lit la FeO₂ sur le moniteur : l’objectif est 90 % ou plus.',
          'Si elle reste plus basse, on cherche la fuite du masque ; la conduite à tenir si l’objectif n’est pas atteint relève du protocole local.',
        ],
        claimIds: ['dr-preox-techniques-cafg', 'dr-preox-endpoints', 'dr-preox-position-positive-pressure'],
      },
      exercises: [],
      task: { module: 'M8', text: 'Dans la salle des voies aériennes, changez la ventilation et observez la PaO₂ et la PaCO₂ : que vous apprend la durée d’apnée tolérée ?' },
      mastery: ['q-dr-ind-preox-target', 'q-dr-ind-preox-tech', 'q-dr-ind-abx', 'q-dr-ind-iris', 'q-dr-ind-cricoid-view', 'q-dr-ind-head-up'],
      reflect: ['Disposez-vous de la FeO₂ avant l’induction ?', 'Le protocole d’antibioprophylaxie de votre bloc suit-il la SFAR/SPILF 2024, et qui vérifie l’heure de l’injection ?'],
    },
    {
      id: 'dr-entretien',
      title: 'Entretien : température, mémorisation et installation',
      objectives: ['Prévenir et mesurer l’hypothermie', 'Connaître les risques de mémorisation et la surveillance en entretien', 'Installer le patient sans lésion nerveuse'],
      jalons: [8, 9],
      pretest: ['q-dr-ent-hypo', 'q-dr-ent-nap5', 'q-dr-ent-position'],
      levels: {
        essentiel: [
          { text: 'Selon la recommandation allemande S3, l’hypothermie périopératoire non intentionnelle est une température centrale inférieure à 36 °C ; elle concerne 25 à 90 % des opérés programmés et s’associe à plus d’infections du site opératoire, de complications cardiaques et de transfusions.', claimIds: ['dr-hypothermia-definition-harm'] },
          { text: 'Deux tiers des mémorisations de l’audit NAP5 sont survenues à l’induction ou au réveil ; la curarisation résiduelle était une cause fréquente au réveil.', claimIds: ['dr-awareness-nap5-phases-risks'] },
          { text: 'En décubitus dorsal, limitez si possible l’abduction du bras à 90° ; un appui-bras rembourré et une protection du coude peuvent être utilisés (une protection trop serrée est elle-même un risque) ; positionnez le membre pour réduire la pression sur la gouttière ulnaire ; évitez toute pression prolongée sur le nerf fibulaire commun à la tête de la fibula.', claimIds: ['dr-positioning-upper-limb', 'dr-positioning-lower-limb-padding'] },
        ],
        clinique: [
          { text: 'Recommandation allemande : mesurer la température centrale 1 à 2 heures avant l’anesthésie puis en continu ou toutes les 15 minutes ; préréchauffer activement 20 à 30 minutes ; salle d’opération à au moins 21 °C chez l’adulte et 24 °C chez l’enfant ; réchauffer les perfusions et produits sanguins au-delà de 500 mL/h.', claimIds: ['dr-hypothermia-measurement-prewarming', 'dr-hypothermia-environment-fluids'] },
          { text: 'NAP5 : environ 1 anesthésie générale sur 19 600 ; environ 1 sur 8 200 avec curarisation contre 1 sur 135 900 sans ; environ 1 sur 670 pour la césarienne.', claimIds: ['dr-awareness-nap5-incidence'] },
          { text: 'En entretien par halogénés, maintenir la concentration télé-expiratoire au-dessus de 0,7 CAM ajustée à l’âge paraît efficace contre la mémorisation, avec une alarme basse activée. Cela ne couvre ni l’induction ni le réveil.', claimIds: ['dr-awareness-etac-alarm'] },
          { text: 'Évitez si possible de placer le brassard sous le pli du coude, examinez simplement la fonction nerveuse des membres après l’intervention et tracez les mesures de positionnement.', claimIds: ['dr-positioning-cuff-assessment-record'] },
        ],
        preuves: [
          { text: 'Les recommandations sur la température diffèrent : l’Association of Anaesthetists demande une mesure au moins toutes les 30 minutes, la recommandation allemande continue ou toutes les 15 minutes ; cette dernière date de la littérature d’août 2014.', claimIds: ['dr-hypothermia-measurement-prewarming', 'dr-hypothermia-definition-harm'] },
          { text: 'Les consignes d’installation de l’ASA 2018 reposent surtout sur des données observationnelles et l’opinion d’experts : ce n’est pas une norme. L’incidence des lésions nerveuses après anesthésie générale est inférieure à 1 % au total.', claimIds: ['dr-positioning-upper-limb', 'dr-positioning-cuff-assessment-record'] },
        ],
      },
      worked: {
        title: 'Une alarme basse d’halogéné pour l’entretien',
        steps: [
          'Patient de 60 ans, sévoflurane : CAM de la notice dans l’oxygène seul 1,7 % (elle est plus basse avec du protoxyde d’azote).',
          '0,7 CAM ajustée à l’âge : 0,7 × 1,7 = 1,19 %, soit environ 1,2 %.',
          'On règle l’alarme basse de concentration télé-expiratoire sur cette valeur (exemple du consensus : sous 0,7 CAM ajustée à l’âge).',
          'Cette alarme protège l’entretien ; elle ne remplace pas la vigilance à l’induction et au réveil.',
        ],
        claimIds: ['dr-awareness-etac-alarm', 'vol-mac-sevoflurane-by-age'],
      },
      exercises: [],
      task: { module: 'M10', text: 'Dans la consultation préanesthésique, repérez parmi les cas ceux qui cumulent des facteurs de risque de mémorisation ou d’hypothermie.' },
      mastery: ['q-dr-ent-hypo', 'q-dr-ent-nap5', 'q-dr-ent-position', 'q-dr-ent-etac', 'q-dr-ent-temp', 'q-dr-ent-room'],
      reflect: ['Comment réchauffez-vous un patient dans votre bloc ?', 'Qui vérifie l’installation avant l’incision ?'],
    },
    {
      id: 'dr-reveil',
      title: 'Réveil : NVPO, extubation et transmission',
      objectives: ['Évaluer le risque de nausées et vomissements postopératoires', 'Suivre la stratégie d’extubation de la DAS', 'Transmettre le patient en salle de réveil'],
      jalons: [12, 16],
      pretest: ['q-dr-rev-apfel', 'q-dr-rev-extubation', 'q-dr-rev-handover'],
      levels: {
        essentiel: [
          { text: 'En France, la surveillance continue commence en salle, se poursuit pendant le transfert et dure jusqu’au retour d’une respiration, d’une circulation et d’un état neurologique stables, en salle de surveillance postinterventionnelle (SSPI). La sortie de SSPI est décidée par un anesthésiste-réanimateur.', claimIds: ['dr-fr-csp-postop-sspi'] },
          { text: 'Chaque poste de SSPI dispose de fluides et d’aspiration, d’un ECG et d’une oxymétrie avec alarmes, de la pression artérielle et du réchauffement ; défibrillateur et monitorage de la curarisation sont à portée. Au moins un infirmier formé est présent en permanence, deux soignants dès 6 postes occupés.', claimIds: ['dr-fr-csp-postop-sspi'] },
          { text: 'La stratégie anesthésique et toutes les données de l’intervention et de la SSPI sont tracées dans le dossier ; les consignes au service qui reçoit le patient sont transmises par écrit.', claimIds: ['dr-fr-csp-records-check'] },
          { text: 'Le score d’Apfel simplifié de l’adulte compte quatre facteurs : sexe féminin, antécédent de NVPO ou de mal des transports, non-fumeur, opioïdes postopératoires. De 0 à 4 facteurs, le risque est d’environ 10, 20, 40, 60 et 80 %.', claimIds: ['dr-ponv-apfel-risk'] },
          { text: 'La stratégie d’extubation de la DAS comporte quatre étapes : planifier, préparer, réaliser, surveiller après l’extubation. Un patient à bas risque est à jeun, sans particularité des voies aériennes ni facteur de risque général.', claimIds: ['dr-extubation-das-four-steps'] },
          { text: 'Lors d’un transfert de soins, toutes les informations utiles (antécédents, état médical, situation anesthésique, plan) sont transmises ; le professionnel d’anesthésie accompagne le patient en salle de réveil et en garde la responsabilité globale.', claimIds: ['dr-handover-wfsa-transfer'] },
        ],
        clinique: [
          { text: 'Consensus 2020 (remplacé en 2026 par le 5ᵉ consensus, voir « Mathématiques et preuves ») : l’adulte ayant au moins un facteur de risque reçoit une prophylaxie multimodale, avec deux antiémétiques de classes différentes pour 1 à 2 facteurs de risque.', claimIds: ['dr-ponv-multimodal-prophylaxis'] },
          { text: 'Pour réduire le risque de base : limiter les opioïdes par une analgésie multimodale, préférer l’anesthésie locorégionale, préférer le propofol en perfusion comme agent principal, éviter les halogénés, hydrater suffisamment en ambulatoire.', claimIds: ['dr-ponv-baseline-risk'] },
          { text: 'En cas de NVPO malgré la prophylaxie, traiter avec un médicament d’une autre classe ; répéter la même classe dans les 6 heures n’apporte pas de bénéfice par rapport au placebo.', claimIds: ['dr-ponv-rescue'] },
          { text: 'Extubation vigile (séquence proposée par la DAS, 2011) : préoxygéner à 100 %, aspirer, placer un cale-dents, installer le patient, antagoniser la curarisation, obtenir une ventilation spontanée régulière et suffisante, limiter les mouvements de la tête et du cou, attendre l’ouverture des yeux ou l’obéissance aux ordres, appliquer une pression positive, dégonfler le ballonnet et retirer la sonde, administrer de l’O₂ à 100 %, vérifier la liberté des voies aériennes et la respiration, et poursuivre l’oxygène.', claimIds: ['dr-extubation-das-awake-sequence'] },
          { text: 'Extubation à risque : se demander s’il est sûr de retirer la sonde ; si oui, extubation vigile ou technique avancée nécessitant formation et expérience ; sinon, différer l’extubation ou réaliser une trachéotomie.', claimIds: ['dr-extubation-das-at-risk'] },
        ],
        preuves: [
          { text: 'Les doses de prophylaxie du consensus 2020 chez l’adulte : dexaméthasone 4 à 8 mg IV à l’induction, ondansétron 4 mg IV en fin d’intervention, dropéridol 0,625 mg IV en fin d’intervention. Une erreur de dose peut nuire : suivez le protocole du service et la notice du produit.', claimIds: ['dr-ponv-adult-doses'] },
          { text: 'Le 5ᵉ consensus (2026) remplace l’édition de 2020. Seul un résumé secondaire a été lu : il rapporte deux interventions prophylactiques chez tout adulte à risque, deux médicaments pour 1 à 2 facteurs et trois à quatre pour 3 facteurs ou plus, avec des preuves limitées pour un troisième. Le texte original reste à confirmer.', claimIds: ['dr-ponv-fifth-consensus-secondary'] },
          { text: 'Une revue systématique des transmissions au sortir du bloc soutient un processus standardisé, les tâches urgentes faites avant la transmission, des échanges centrés sur le patient, la présence de tous les membres concernés et la formation au travail d’équipe ; les preuves sont surtout transversales.', claimIds: ['dr-handover-structure-evidence'] },
          { text: 'Normes ASA 2024 : le patient est accompagné en salle de réveil par un membre de l’équipe d’anesthésie qui connaît le patient, surveillé pendant le transport, réévalué à l’arrivée, avec une transmission orale au personnel infirmier responsable.', claimIds: ['dr-handover-asa-pacu'] },
        ],
      },
      worked: {
        title: 'Le risque de NVPO d’une femme non-fumeuse',
        steps: [
          'Femme, non-fumeuse, sans antécédent de NVPO ni de mal des transports ; opioïdes postopératoires prévus.',
          'Facteurs d’Apfel : sexe féminin, non-fumeur, opioïdes : 3 facteurs.',
          'Risque d’environ 60 %.',
          'Au moins un facteur : prophylaxie multimodale, avec des antiémétiques de classes différentes, selon le protocole du service.',
        ],
        claimIds: ['dr-ponv-apfel-risk', 'dr-ponv-multimodal-prophylaxis'],
      },
      exercises: ['drApfel'],
      task: { module: 'M5', text: 'Dans la salle de curarisation, observez le rapport du train de quatre au réveil : pourquoi l’extubation exige-t-elle d’avoir antagonisé le bloc ?' },
      mastery: ['q-dr-rev-apfel', 'q-dr-rev-extubation', 'q-dr-rev-handover', 'q-dr-rev-rescue', 'q-dr-rev-risk-factors', 'q-dr-rev-at-risk', 'q-dr-rev-baseline'],
      reflect: ['Comment votre service évalue-t-il le risque de NVPO avant l’intervention ?', 'Qui reçoit le patient en salle de réveil, et que lui dites-vous ?'],
    },
  ],
};
