/**
 * Course 7 — crises in theatre (6 lessons, in French): cardiac arrest, anaphylaxis, massive haemorrhage,
 * local anaesthetic toxicity, malignant hyperthermia, bronchospasm and hypotension.
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/crises.ts, generated from
 * the dossier of opened sources). Doses are those of the cited guideline, card or label, with the
 * organisation named: they differ between sources, and the course tells the learner to follow the local
 * protocol and the label of the product in use. The simulator's crisis room (M9) is the practice.
 * French texts come first in each lesson (SFAR aides cognitives, SFAR/SFA 2025 anaphylaxis RFE, SFAR 2019
 * malignant hyperthermia RPP, SFAR LAST page); the UK, European and US texts follow as comparison.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const CRISES_COURSE: Course = {
  id: 'crises',
  title: 'Les crises au bloc opératoire',
  summary: 'Arrêt cardiaque, anaphylaxie, hémorragie, toxicité des anesthésiques locaux, hyperthermie maligne, bronchospasme, hypotension : reconnaître, agir dans l’ordre, savoir où les sources divergent, en partant des aides cognitives et recommandations de la SFAR.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar34', 'iar27', 'iar24'],
  lessons: [
    {
      id: 'cr-arret',
      title: 'L’arrêt cardiaque au bloc',
      objectives: ['Décider de débuter les compressions au bloc', 'Citer les actions propres à l’arrêt périopératoire', 'Connaître les repères de l’ERC 2025 pour l’adrénaline et le choc'],
      jalons: [2, 9, 16],
      pretest: ['q-cr-fr-acr-confirm', 'q-cr-arr-trigger', 'q-cr-arr-adrenaline'],
      levels: {
        essentiel: [
          { text: 'Aide cognitive SFAR (mise à jour en 2026) : on confirme l’arrêt au bloc par l’absence de pouls, l’effondrement de la capnie ou une PAS brutalement inférieure à 50 mmHg qui résiste aux traitements. Appel à l’aide, défibrillateur rapproché, compressions à 100-120/min sur 5 à 6 cm, relais toutes les 2 min ; un team leader, l’heure notée, la chirurgie arrêtée si la cause n’est pas chirurgicale.', claimIds: ['cr-fr-ac-acr-confirm'] },
          { text: 'Rythme choquable : choc de 200 J dès que possible, puis toutes les 2 min ; après le 3e choc, adrénaline 1 mg toutes les 3 à 5 min et amiodarone 300 mg, puis 150 mg après le 5e. Asystolie : adrénaline 1 mg toutes les 3 à 5 min.', claimIds: ['cr-fr-ac-acr-drugs'] },
          { text: 'ERC 2025 (arrêt au bloc) : débuter les compressions thoraciques si la pression artérielle systolique chute brutalement en dessous de 50 mmHg avec une baisse du CO₂ expiré, malgré les mesures appropriées.', claimIds: ['cr-erc2025-periop-arrest-compression-trigger'] },
          { text: 'Appliquer l’algorithme ALS standard et rechercher systématiquement hypoxie, hypovolémie, troubles électrolytiques, hypothermie, tamponnade, pneumothorax sous tension, thrombose et toxiques ; traiter en priorité les causes réversibles, même si les compressions sont brièvement interrompues.', claimIds: ['cr-erc2025-reversible-causes'] },
          { text: 'Au bloc : informer le chirurgien, l’anesthésiste et l’équipe ; compressions de haute qualité avec ajustement de la hauteur de la table ; sécuriser les voies aériennes, vérifier la courbe de CO₂ expiré, ventiler à 100 % d’O₂ et éliminer une intubation œsophagienne méconnue ; échographie pour les causes réversibles dont le pneumothorax sous tension ; envisager tôt, chez des patients sélectionnés et là où elle existe, une RCP extracorporelle si la RCP conventionnelle échoue.', claimIds: ['cr-erc2025-periop-arrest-actions'] },
        ],
        clinique: [
          { text: 'Pendant la réanimation (aide cognitive SFAR) : FiO₂ 100 %, 10 insufflations par minute, Vt 6 à 8 mL/kg, PEP 0 à 5 cmH₂O. Efficace si la PAD dépasse 30 mmHg et l’EtCO₂ 25 mmHg. Arrêt réfractaire : envisager une ECMO veino-artérielle dès 15 minutes.', claimIds: ['cr-fr-ac-acr-confirm'] },
          { text: 'Adrénaline (ERC 2025, ALS adulte) : 1 mg IV dès que possible en rythme non choquable ; en rythme choquable, 1 mg après le 3ᵉ choc ; répéter toutes les 3 à 5 min tant que l’ALS se poursuit. Voie IV d’abord ; voie intra-osseuse si la voie IV n’est pas obtenue en deux tentatives.', claimIds: ['cr-erc2025-adrenaline-timing-dose'] },
          { text: 'Chez l’adulte avec une pression artérielle invasive continue, l’ERC suggère de débuter l’adrénaline par de petites doses (par exemple 50 à 100 µg IV) plutôt que 1 mg en bolus. Cibles pragmatiques : pression diastolique d’au moins 30 mmHg et CO₂ expiré d’au moins 3,3 kPa (25 mmHg).', claimIds: ['cr-erc2025-adrenaline-arterial-line-increments'] },
          { text: 'FV ou TV sans pouls : amiodarone 300 mg IV après trois chocs puis 150 mg après cinq chocs ; la lidocaïne 100 mg IV peut la remplacer si elle n’est pas disponible ou par décision locale.', claimIds: ['cr-erc2025-amiodarone-lidocaine'] },
          { text: 'Ne pas administrer systématiquement calcium, bicarbonate de sodium ou corticoïdes pendant l’arrêt ; ne perfuser pendant la RCP que si l’arrêt est dû à une hypovolémie.', claimIds: ['cr-erc2025-no-routine-calcium-bicarbonate-steroids-fluids'] },
        ],
        preuves: [
          { text: 'Les aides cognitives SFAR de 2026 citent l’ERC 2025 comme référence : les doses d’adrénaline et d’amiodarone y sont les mêmes que celles de l’ERC décrites plus haut.', claimIds: ['cr-fr-ac-acr-drugs', 'cr-erc2025-adrenaline-timing-dose', 'cr-erc2025-amiodarone-lidocaine'], derived: true },
          { text: 'Défibrillation (ERC 2025) : chocs uniques suivis de 2 min de compressions ; jusqu’à trois chocs en série seulement en cas de FV/TV sans pouls témoin et monitorée avec un défibrillateur immédiatement disponible ; premier choc biphasique d’au moins 150 J ; interruption des compressions pour un choc inférieure à 5 s.', claimIds: ['cr-erc2025-defibrillation-energy-single-shock'] },
          { text: 'Après sonde trachéale ou dispositif supraglottique : 10 insufflations par minute sans interrompre les compressions ; en ventilation mécanique, volume contrôlé de 6 à 8 mL/kg de poids idéal théorique ; une courbe de CO₂ soutenue doit exclure une position œsophagienne ; la capnographie sert à juger la qualité de la RCP, mais on n’arrête pas la réanimation sur un CO₂ bas seul.', claimIds: ['cr-erc2025-ventilation-capnography'] },
          { text: 'Les recommandations de l’ERC 2025 sont les plus récentes recommandations européennes ; seuls les résumés des chapitres ont été ouverts, et le détail vient des pages du Resuscitation Council UK, qui peuvent comporter des adaptations britanniques.', claimIds: ['cr-erc2025-guideline-in-force'] },
        ],
      },
      worked: {
        title: 'Un arrêt monitoré au bloc',
        steps: [
          'La pression chute brutalement sous 50 mmHg et le CO₂ expiré s’effondre malgré les mesures : on débute les compressions.',
          'On annonce l’arrêt à l’équipe, on vérifie la courbe de CO₂, on ventile à 100 % d’O₂ et on écarte une intubation œsophagienne.',
          'Rythme non choquable : adrénaline 1 mg IV dès que possible, puis toutes les 3 à 5 min ; rythme choquable : choc, 2 min de compressions, adrénaline après le 3ᵉ choc.',
          'On cherche en parallèle les causes réversibles (hypoxie, hypovolémie, pneumothorax sous tension, tamponnade…), échographie à l’appui. Doses de la recommandation citée : suivez aussi le protocole du service.',
        ],
        claimIds: ['cr-erc2025-periop-arrest-compression-trigger', 'cr-erc2025-periop-arrest-actions', 'cr-erc2025-adrenaline-timing-dose', 'cr-erc2025-reversible-causes'],
      },
      exercises: [],
      task: { module: 'M9', text: 'Dans la salle des crises, jouez l’arrêt cardiaque : à quel moment lancez-vous les compressions, et que faites-vous en parallèle ?' },
      mastery: ['q-cr-fr-acr-confirm', 'q-cr-arr-trigger', 'q-cr-arr-causes', 'q-cr-arr-adrenaline', 'q-cr-arr-amio', 'q-cr-arr-no-routine', 'q-cr-arr-vent'],
      reflect: ['Où est le défibrillateur de votre bloc, et qui le teste ?', 'Qui annonce l’arrêt et qui tient le chronomètre chez vous ?'],
    },
    {
      id: 'cr-anaphylaxie',
      title: 'L’anaphylaxie périopératoire',
      objectives: ['Reconnaître l’anaphylaxie sous anesthésie', 'Citer le traitement par adrénaline et ses différences entre sources', 'Organiser les prélèvements et le suivi allergologique'],
      jalons: [2, 9],
      pretest: ['q-cr-fr-hsi-grade3', 'q-cr-ana-first', 'q-cr-ana-tryptase'],
      levels: {
        essentiel: [
          { text: 'En France, la référence est la RFE SFAR/SFA 2025. On classe la réaction selon Ring et Messmer modifié : I, signes cutanés seuls ; II, plusieurs systèmes sans menace vitale ; III, menace vitale (collapsus, bronchospasme, trouble du rythme) ; IV, arrêt. Chez le patient ventilé, une baisse de l’EtCO₂ est un signe précoce de réaction sévère (R4.2, grade 2).', claimIds: ['cr-fr-hsi-grading-etco2'] },
          { text: 'Adrénaline sans délai dès le grade II, titrée par voie intraveineuse sous ECG et pression artérielle : grade II, 10 à 20 µg ; grade III, 100 à 200 µg ; toutes les 2 minutes chez l’adulte. Grade IV : protocole de l’arrêt cardiaque. Instable après trois doses : perfusion de 0,05 à 0,1 µg/kg/min. La noradrénaline ne remplace pas l’adrénaline en première intention.', claimIds: ['cr-fr-hsi-adrenaline'] },
          { text: 'Remplissage rapide associé à l’adrénaline dès le grade II (R4.4.1, grade 1) : au moins 10 mL/kg au grade II et 20 mL/kg aux grades III et IV dans les 30 premières minutes, en cristalloïde isotonique.', claimIds: ['cr-fr-hsi-fluids'] },
          { text: 'ERC 2025 : reconnaître l’anaphylaxie devant une atteinte des voies aériennes, de la respiration ou de la circulation, avec ou sans signes cutanéo-muqueux ; arrêter ou retirer le déclencheur si possible ; injecter 500 µg d’adrénaline (1 mg/mL) par voie intramusculaire dès la suspicion et répéter si pas d’amélioration en 5 min ; remplissage précoce par cristalloïde IV.', claimIds: ['cr-erc2025-anaphylaxis-im-adrenaline'] },
          { text: 'Fiche QRH 3-1 de l’Association of Anaesthetists : appeler à l’aide et noter l’heure ; arrêter la chirurgie non essentielle ; retirer les agents potentiellement en cause (antibiotiques, curares, bleu patenté, chlorhexidine, colloïdes) et entretenir l’anesthésie par un halogéné ; O₂ à 100 % ; jambes surélevées si hypotension ; RCP si la pression systolique reste inférieure à 50 mmHg ou en cas d’arrêt ; remplissage rapide par cristalloïde 20 mL/kg puis répété jusqu’à correction de l’hypotension. L’hydrocortisone et la chlorphénamine ne font plus partie du traitement aigu.', claimIds: ['cr-qrh-3-1-periop-anaphylaxis-steps'] },
          { text: 'L’audit NAP6 (Royaume-Uni) estime l’incidence à environ 1 pour 10 000 anesthésies ; parmi 199 agents responsables : antibiotiques 94, curares 65, chlorhexidine 18, bleu patenté 9. Aucune anaphylaxie aux anesthésiques locaux ni au latex n’a été rapportée.', claimIds: ['cr-nap6-incidence-and-causes'] },
        ],
        clinique: [
          { text: 'Anaphylaxie réfractaire malgré adrénaline et remplissage, hypovolémie et dysfonction cardiaque exclues : noradrénaline, bleu de méthylène ou argipressine selon l’habitude de l’équipe et ce dont on dispose (R4.5.1). Pas de sugammadex pour traiter une réaction attribuée au rocuronium (R4.5.3).', claimIds: ['cr-fr-hsi-refractory'] },
          { text: 'Tryptase deux fois : entre 30 minutes et 2 heures après le début, puis au moins 24 heures après la résolution (R1.3.1, grade 1). Tests cutanés avec toutes les substances reçues (R1.9.1, grade 1), au moins 4 semaines plus tard (R1.9.4).', claimIds: ['cr-fr-hsi-tryptase-followup'] },
          { text: 'Réaction stabilisée : on n’arrête probablement pas l’intervention par principe (R4.6.1, grade 2). Si l’on poursuit, on ne réutilise pas les classes suspectées, on passe sans latex et on change d’antiseptique (R4.6.2 et R4.6.3).', claimIds: ['cr-fr-hsi-continue-surgery'] },
          { text: 'Signes initiaux les plus fréquents dans NAP6 : hypotension (46 %), bronchospasme (18 %), tachycardie (9,8 %), désaturation (4,7 %), bradycardie (3 %), courbe de capnographie réduite ou absente (2,3 %) ; tous les patients étaient hypotendus. Début rapide avec les curares et les antibiotiques, retardé avec la chlorhexidine et le bleu patenté.', claimIds: ['cr-nap6-presentation-and-outcome'] },
          { text: 'QRH 3-1 : adrénaline de l’adulte 50 µg IV (0,5 mL de 1:10 000) ou 0,5 mg IM (0,5 mL de 1:1000) si la voie IV est impossible ; enfant 1,0 µg/kg IV ; répéter les bolus selon la réponse et envisager une perfusion après trois bolus ; glucagon 1 mg si bêtabloquant ; vasopressine 2 unités.', claimIds: ['cr-qrh-3-1-periop-anaphylaxis-adrenaline'] },
          { text: 'Resuscitation Council UK 2021 : l’adrénaline IV expose à un risque bien plus élevé d’erreur de dilution ou de dose (tachyarythmie, hypertension sévère, infarctus, AVC) ; les praticiens habitués à titrer des vasopresseurs, comme les anesthésistes, peuvent choisir la voie IV ; les voies IM et IV sont toutes deux recommandées pour l’anaphylaxie périopératoire.', claimIds: ['cr-rcuk2021-anaphylaxis-iv-adrenaline-caution'] },
          { text: 'WAO 2020 : l’adrénaline IM dans le vaste externe est le traitement de première intention ; 0,01 mg/kg, au plus 0,5 mg, répétée toutes les 5 à 15 min si les symptômes persistent ; le bolus IV n’est pas recommandé en première intention (arythmies potentiellement fatales).', claimIds: ['cr-wao2020-anaphylaxis-adrenaline-im'] },
        ],
        preuves: [
          { text: 'L’aide cognitive SFAR de 2022 précède la RFE de 2025 et ne donne pas les mêmes doses au grade II (20 µg puis 50 µg) ni le même remplissage (500 mL au grade 2, 1 000 mL au grade 3). Quand une fiche de service s’en inspire, on vérifie qu’elle a été mise à jour sur la RFE.', claimIds: ['cr-fr-ac-anaphylaxis-2022', 'cr-fr-hsi-adrenaline', 'cr-fr-hsi-fluids'], derived: true },
          { text: 'Anaphylaxie réfractaire (Resuscitation Council UK 2021) : perfusion d’adrénaline préparée avec 1 mg dans 100 mL de NaCl 0,9 % au pousse-seringue sur une voie dédiée, débutée à 0,5 à 1,0 mL/kg/h selon la gravité et titrée au débit efficace le plus bas ; l’adrénaline IM est répétée toutes les 5 min jusqu’à ce que la perfusion soit en route.', claimIds: ['cr-rcuk2021-anaphylaxis-iv-adrenaline-infusion'] },
          { text: 'Remplissage : 500 à 1 000 mL chez l’adulte puis volumes supplémentaires jusqu’à 3 à 5 litres en choc sévère, avec un cristalloïde balancé de préférence (Resuscitation Council UK) ; 20 mL/kg selon la fiche QRH et la WAO. Les volumes diffèrent entre sources.', claimIds: ['cr-rcuk2021-anaphylaxis-fluids', 'cr-qrh-3-1-periop-anaphylaxis-steps', 'cr-wao2020-anaphylaxis-adrenaline-im'] },
          { text: 'Tryptase (Resuscitation Council UK) : au minimum un prélèvement, idéalement dans les 2 h suivant le début et au plus tard à 4 h ; idéalement trois prélèvements horodatés (dès que possible, 1 à 2 h après le début, au moins 24 h après la résolution). Une tryptase normale n’exclut pas l’anaphylaxie.', claimIds: ['cr-anaphylaxis-tryptase-sampling-rcuk'] },
          { text: 'Suivi (QRH 3-1) : empêcher toute ré-administration des agents suspects (bracelet, dossier, feuille d’anesthésie), transfert en réanimation, orientation vers un centre d’allergologie, information du patient, du chirurgien et du médecin traitant, déclaration. Il s’agit du parcours britannique ; l’équivalent marocain n’a pas été cherché.', claimIds: ['cr-anaphylaxis-referral-allergy-qrh'] },
        ],
      },
      worked: {
        title: 'Hypotension et bronchospasme après l’induction',
        steps: [
          'Hypotension brutale, pression d’insufflation élevée, rash possible : suspicion d’anaphylaxie. On appelle à l’aide et on note l’heure.',
          'On arrête ce qui peut l’être (chirurgie non essentielle, agents suspects), O₂ à 100 %, anesthésie entretenue par un halogéné.',
          'Adrénaline selon la source du service : IM 500 µg (ERC, 1 mg/mL) ou petits bolus IV titrés (QRH 3-1). On ne confond pas les concentrations : 1 mg/mL pour l’IM, 0,1 mg/mL pour l’IV.',
          'Remplissage rapide, prélèvement de tryptase sans retarder le traitement, orientation vers l’allergologie.',
        ],
        claimIds: ['cr-qrh-3-1-periop-anaphylaxis-steps', 'cr-erc2025-anaphylaxis-im-adrenaline', 'cr-qrh-3-1-periop-anaphylaxis-adrenaline', 'cr-anaphylaxis-tryptase-sampling-rcuk'],
      },
      exercises: [],
      task: { module: 'M9', text: 'Dans la salle des crises, jouez l’anaphylaxie : dans quel ordre agissez-vous, et quelle voie d’adrénaline choisissez-vous ?' },
      mastery: ['q-cr-fr-hsi-grade3', 'q-cr-fr-hsi-fluids', 'q-cr-ana-first', 'q-cr-ana-causes', 'q-cr-ana-tryptase', 'q-cr-ana-steroids', 'q-cr-ana-iv-risk', 'q-cr-ana-signs', 'q-cr-ana-followup'],
      reflect: ['Où est l’adrénaline, et sous quelle concentration, dans votre salle ?', 'Qui prélève la tryptase dans votre service, et à quelle heure ?'],
    },
    {
      id: 'cr-hemorragie',
      title: 'L’hémorragie massive',
      objectives: ['Dérouler la fiche d’hémorragie massive', 'Connaître les objectifs transfusionnels et la place du calcium et de l’acide tranexamique', 'Distinguer chirurgie programmée et traumatisme'],
      jalons: [2, 9, 16],
      pretest: ['q-cr-fr-hem-targets', 'q-cr-hem-steps', 'q-cr-hem-goals'],
      levels: {
        essentiel: [
          { text: 'Aide cognitive SFAR « choc hémorragique per et/ou post-opératoire » (mise à jour en 2024) : la priorité est d’arrêter le saignement (hémostase chirurgicale, compression, radiologie interventionnelle). Deux voies veineuses de 14 ou 16 G, prélèvements (groupe, RAI, NFS, hémostase, fibrinogène, lactate), appel à l’EFS et procédure locale de transfusion massive.', claimIds: ['cr-fr-ac-hemorrhage'] },
          { text: 'Fiche QRH 3-2 de l’Association of Anaesthetists (2018) : appeler à l’aide et noter l’heure ; contrôler un saignement évident ; appeler la banque de sang (un référent unique) et activer le protocole d’hémorragie majeure ; réchauffement actif et réchauffeur-perfuseur rapide ; surveillance par hémoglobine, lactate et hémostase au lit, calcium et fibrinogène au laboratoire ; corriger le calcium et envisager l’acide tranexamique.', claimIds: ['cr-qrh-3-2-massive-blood-loss-steps'] },
          { text: 'Objectifs transfusionnels de la fiche : Hb supérieure à 80 g/L, plaquettes supérieures à 75 × 10⁹/L, TP et TCA inférieurs à 1,5 fois le témoin (plasma frais congelé), fibrinogène supérieur à 1,0 g/L (cryoprécipité). On évite la CIVD en maintenant la pression artérielle, en traitant ou prévenant l’acidose, en évitant l’hypothermie et en traitant hypocalcémie et hyperkaliémie.', claimIds: ['cr-qrh-3-2-transfusion-goals'] },
        ],
        clinique: [
          { text: 'Objectifs de l’aide cognitive SFAR : PAM 60 à 65 mmHg ou PAS ≥ 80 mmHg, avec noradrénaline si besoin ; Hb 7 à 9 g/dL ; plaquettes > 50 G/L (100 si le saignement n’est pas contrôlé) ; fibrinogène ≥ 1,5 à 2 g/L ; plasma/culots de 1/1 à 1/2 ; acide tranexamique 1 g en 10 min puis 1 g en 8 h ; calcium ionisé 1,1 à 1,3 mmol/L ; réchauffement.', claimIds: ['cr-fr-ac-hemorrhage'] },
          { text: 'Doses de la fiche chez l’adulte : calcium, 10 mL de chlorure de calcium à 10 % IV ou 20 mL de gluconate de calcium à 10 % IV (les deux ne sont pas interchangeables mL pour mL) ; acide tranexamique 1 g IV (injecté sur 10 min selon la recommandation traumatologique) puis, hémorragie non obstétricale, 1 g en perfusion sur 8 h.', claimIds: ['cr-qrh-3-2-calcium-tranexamic-doses', 'cr-trauma-eu-2023-txa'] },
          { text: 'Recommandation européenne sur l’hémorragie traumatique (2023), population traumatisée : acide tranexamique le plus tôt possible, dans les 3 h suivant le traumatisme, en dose de charge de 1 g sur 10 min puis 1 g en perfusion sur 8 h ; ne pas attendre les résultats viscoélastiques.', claimIds: ['cr-trauma-eu-2023-txa'] },
          { text: 'Chez le traumatisé, normothermie visée : réduire tôt les pertes thermiques et réchauffer le patient hypotherme ; le commentaire cible 36 à 37 °C pour de bonnes conditions de coagulation.', claimIds: ['cr-trauma-eu-2023-temperature'] },
        ],
        preuves: [
          { text: 'Les objectifs diffèrent selon le texte : l’aide cognitive SFAR vise Hb 7 à 9 g/dL et fibrinogène ≥ 1,5 à 2 g/L, la fiche britannique de 2018 Hb > 80 g/L et fibrinogène > 1,0 g/L.', claimIds: ['cr-fr-ac-hemorrhage', 'cr-qrh-3-2-transfusion-goals'], derived: true },
          { text: 'Traumatisé sans lésion cérébrale ni médullaire : remplissage restrictif avec une pression systolique visée de 80 à 90 mmHg (pression moyenne de 50 à 60 mmHg) jusqu’à l’arrêt de l’hémorragie majeure ; pression moyenne d’au moins 80 mmHg en cas de traumatisme crânien grave ; hémoglobine cible de 70 à 90 g/L si transfusion. Ces cibles ne s’appliquent pas en chirurgie programmée.', claimIds: ['cr-trauma-eu-2023-permissive-hypotension-hb'] },
          { text: 'En traumatologie, la recommandation propose de débuter soit par fibrinogène concentré ou cryoprécipité avec culots globulaires, soit par plasma avec un rapport plasma/culots d’au moins 1:2, puis de se guider sur les examens de coagulation et la viscoélastométrie. En chirurgie programmée, la recommandation ESAIC 2023 sur les saignements périopératoires sévères propose, en cas d’hémorragie massive précoce non contrôlée, un rapport plasma/culots d’au moins 1:1 (grade 2C), puis une stratégie guidée dès que possible, avec une hémoglobine de 7 à 9 g/dL pendant le saignement actif. Les deux textes ne visent pas la même population : nommez toujours la source et la population.', claimIds: ['cr-trauma-eu-2023-ratio-fibrinogen-plasma', 'm9-bleed-esaic'] },
          { text: 'La fiche QRH date de 2018 : elle est plus ancienne que les recommandations de 2023, et son objectif de fibrinogène (supérieur à 1,0 g/L) est plus bas que le seuil de traitement de la recommandation traumatologique (fibrinogène de Clauss inférieur ou égal à 1,5 g/L, dose initiale de 3 à 4 g).', claimIds: ['cr-qrh-3-2-transfusion-goals', 'cr-qrh-3-2-massive-blood-loss-steps', 'cr-trauma-eu-2023-fibrinogen'], derived: true },
        ],
      },
      worked: {
        title: 'Une hémorragie qui continue en chirurgie programmée',
        steps: [
          'On appelle à l’aide, on note l’heure, on contrôle le saignement visible et on prévient la banque de sang (un seul référent).',
          'Réchauffement actif et réchauffeur-perfuseur rapide ; Hb, lactate et hémostase au lit.',
          'On corrige le calcium et on envisage l’acide tranexamique selon le protocole du service.',
          'Les objectifs de la fiche guident la transfusion ; on ne leur applique pas les cibles de pression du traumatisé (80 à 90 mmHg), qui valent pour une autre population.',
        ],
        claimIds: ['cr-qrh-3-2-massive-blood-loss-steps', 'cr-qrh-3-2-transfusion-goals', 'cr-trauma-eu-2023-permissive-hypotension-hb'],
      },
      exercises: [],
      task: { module: 'M9', text: 'Dans la salle des crises, jouez l’hémorragie : quelle est votre première annonce à l’équipe et à la banque de sang ?' },
      mastery: ['q-cr-fr-hem-targets', 'q-cr-hem-steps', 'q-cr-hem-goals', 'q-cr-hem-pop', 'q-cr-hem-calcium', 'q-cr-hem-txa', 'q-cr-hem-temp', 'q-cr-hem-pressure'],
      reflect: ['Quel est le protocole d’hémorragie massive de votre établissement, et qui l’active ?', 'Combien de temps pour obtenir du sang en urgence ?'],
    },
    {
      id: 'cr-last',
      title: 'La toxicité systémique des anesthésiques locaux',
      objectives: ['Reconnaître les signes précoces', 'Traiter par émulsion lipidique selon l’aide cognitive SFAR et la fiche 2023', 'Connaître les limites de dose des notices'],
      jalons: [2, 13],
      pretest: ['q-cr-fr-last-bolus', 'q-cr-last-first', 'q-cr-last-signs'],
      levels: {
        essentiel: [
          { text: 'Aide cognitive SFAR (révisée en 2026) : les signes peuvent être immédiats (injection intravasculaire) ou retardés jusqu’à 60 minutes après un bolus. Dès la suspicion : appel à l’aide, arrêt de l’injection et de la chirurgie, FiO₂ = 1.', claimIds: ['cr-fr-ac-last'] },
          { text: 'Signes précoces possibles (notice de la bupivacaïne) : agitation, anxiété, discours incohérent, sensations ébrieuses, engourdissement et fourmillements péribuccaux, goût métallique, acouphènes, vertiges, vision floue, tremblements, fasciculations, somnolence. Un retard de prise en charge ou une hypoventilation peut conduire à l’acidose, à l’arrêt cardiaque et éventuellement au décès.', claimIds: ['cr-la-label-early-toxicity-signs'] },
          { text: 'Fiche QRH 3-10 (Association of Anaesthetists, 2023) : arrêter l’injection (penser aux pousse-seringues), appeler à l’aide et le kit de sauvetage lipidique, O₂ à 100 % avec ventilation adéquate. Cette fiche est la version de référence et remplace celle de 2010.', claimIds: ['cr-last-qrh-3-10-lipid-regimen', 'cr-last-association-2023-reference-version'] },
        ],
        clinique: [
          { text: 'Référence retenue par la plateforme, l’aide cognitive SFAR (révisée en 2026) : émulsion lipidique à 20 %, au-dessus de 70 kg, bolus de 100 mL en 2 à 3 min puis 250 mL en 15 à 20 min (en dessous, 1,5 mL/kg puis 0,25 mL/kg/min) ; bolus répété après 5 min si instable, 3 au plus ; débit doublé à 0,5 mL/kg/min si besoin ; au plus 12 mL/kg cumulés. Convulsions : benzodiazépine, pas de propofol. Arrêt : adrénaline titrée à partir de 50 µg, réanimation prolongée, ECMO.', claimIds: ['cr-fr-ac-last'] },
          { text: 'Autre schéma, britannique (fiche QRH 3-10) : émulsion lipidique à 20 %, bolus de 1,5 mL/kg en 2 à 3 min (environ 100 mL pour 70 kg) puis perfusion de 15 mL/kg/h ; à 5 et 10 min, bolus identique si la stabilité n’est pas rétablie ; après 5 min, doubler le débit si l’instabilité persiste ; dose cumulée maximale de 12 mL/kg. Le propofol n’est pas un substitut acceptable.', claimIds: ['cr-last-qrh-3-10-lipid-regimen'] },
          { text: 'En cas d’arrêt circulatoire par toxicité : RCP standard avec émulsion lipidique, adrénaline à dose réduite (1 µg/kg au plus au lieu de 1 mg), éviter la vasopressine, récupération parfois supérieure à 1 heure, circulation extracorporelle à envisager. Convulsions : petites doses titrées de benzodiazépine en première intention.', claimIds: ['cr-last-qrh-3-10-arrest-and-seizures', 'cr-last-erc2025-special-circumstances'] },
          { text: 'Doses maximales des notices américaines chez l’adulte sain : lidocaïne 4,5 mg/kg sans épinéphrine et en général pas plus de 300 mg, 7 mg/kg avec épinéphrine et en général pas plus de 500 mg. Bupivacaïne : 400 mg est un total sur 24 heures, pas une dose unique ; la notice demande d’individualiser la dose maximale selon la technique et le patient. Concentration à 0,75 % non recommandée en anesthésie obstétricale ; contre-indication en anesthésie régionale intraveineuse.', claimIds: ['cr-la-label-lidocaine-limits', 'cr-la-label-bupivacaine-limits'] },
          { text: 'RCP français de la lidocaïne sans adrénaline (adulte) : au plus 200 mg en infiltration, au plus 400 mg en anesthésie régionale (péridurale, plexique, tronculaire), sans valeur au kilo. Les 300 mg de la notice américaine et les 400 mg du RCP français ne se contredisent pas : ce sont deux plafonds absolus de deux pays. Chez un patient léger, la limite au kilo (4,5 mg/kg) est plus basse que les deux : 202,5 mg pour 45 kg. Le calculateur de la salle « Médicaments » retient toujours la plus basse.', claimIds: ['rx-lidocaine-maxDose-1', 'rx-lidocaine-maxDose-2', 'cr-la-label-lidocaine-limits'], derived: true },
        ],
        preuves: [
          { text: 'La page « Toxicité aux AL » de la SFAR (mise à jour en 2024) donne un autre schéma : bolus d’Intralipide de 3 mL/kg sans perfusion d’entretien obligatoire, et au moins 6 heures de surveillance. L’aide cognitive révisée en 2026 suit le schéma de 1,5 mL/kg avec perfusion : c’est la plus récente. Les deux demandent une poche d’émulsion disponible au bloc.', claimIds: ['cr-fr-sfar-last-page', 'cr-fr-ac-last'], derived: true },
          { text: 'La check-list de l’ASRA (2020) propose, au-dessus de 70 kg, un bolus d’environ 100 mL en 2 à 3 min puis une perfusion d’environ 250 mL en 15 à 20 min ; en dessous de 70 kg, 1,5 mL/kg puis 0,25 mL/kg/min ; la dose maximale de lipides est de 12 mL/kg ; la perfusion se poursuit plus de 15 min après la stabilisation. Le texte du PDF ne permet pas de vérifier le symbole exact de ce seuil, et l’ASRA indique que la liste est en cours de révision.', claimIds: ['cr-last-asra-2020-checklist'] },
          { text: 'Sous 70 kg, les débits sont identiques : 15 mL/kg/h (fiche 2023) = 0,25 mL/kg/min (ASRA). Les schémas diffèrent ailleurs : au-dessus de 70 kg, l’ASRA passe à des volumes fixes (environ 100 mL puis 250 mL en 15 à 20 min) alors que la fiche reste au poids ; et sans arrêt circulatoire, la fiche dit seulement « envisager » l’émulsion lipidique, l’ASRA « l’envisager tôt ». Les limites de doses viennent de notices américaines ; la notice marocaine ou française peut indiquer d’autres valeurs.', claimIds: ['cr-last-qrh-3-10-lipid-regimen', 'cr-last-asra-2020-checklist', 'cr-la-label-lidocaine-limits'], derived: true },
        ],
      },
      worked: {
        title: 'Un patient devient agité et engourdi après un bloc',
        steps: [
          'Après l’injection, le patient devient agité, parle de façon incohérente et signale un goût métallique : on évoque une toxicité.',
          'On arrête l’injection (et les pousse-seringues), on appelle à l’aide et le kit lipidique, O₂ à 100 % avec ventilation adéquate.',
          'Pas d’arrêt : traitements usuels et surveillance ; on envisage l’émulsion lipidique (fiche QRH 3-10 ; l’ASRA : l’envisager tôt) et on prépare le kit. En cas de toxicité sévère (convulsions, instabilité), bolus de 1,5 mL/kg en 2 à 3 minutes puis perfusion, selon le protocole du service.',
          'S’il y a arrêt : RCP avec adrénaline à dose réduite (1 µg/kg au plus), sans vasopressine.',
        ],
        claimIds: ['cr-la-label-early-toxicity-signs', 'cr-last-qrh-3-10-lipid-regimen', 'cr-last-asra-2020-checklist', 'cr-last-qrh-3-10-arrest-and-seizures'],
      },
      exercises: ['crLipid', 'crLidocaine'],
      task: { module: 'M6', text: 'Dans la salle de l’échographie, repérez sur l’écran la propagation du produit autour du nerf, puis jouez la toxicité aux anesthésiques locaux dans la salle des crises.' },
      mastery: ['q-cr-fr-last-bolus', 'q-cr-last-first', 'q-cr-last-lipid', 'q-cr-last-signs', 'q-cr-last-arrest', 'q-cr-last-propofol', 'q-cr-last-bupi', 'q-cr-last-version'],
      reflect: ['Où est le kit lipidique de votre bloc, et qui en connaît le contenu ?', 'Qui calcule la dose maximale avant un bloc ?'],
    },
    {
      id: 'cr-hm',
      title: 'L’hyperthermie maligne',
      objectives: ['Reconnaître la crise avant l’élévation de température', 'Enchaîner les gestes immédiats', 'Connaître les trois schémas de dantrolène et leurs différences'],
      jalons: [2, 9],
      pretest: ['q-cr-fr-hm-agilus', 'q-cr-hm-signs', 'q-cr-hm-first'],
      levels: {
        essentiel: [
          { text: 'Aide cognitive SFAR (mise à jour en 2025) : arrêter les halogénés et passer au propofol ; FiO₂ 100 %, haut débit de gaz frais, hyperventilation pour contrôler l’EtCO₂ ; dantrolène 2,5 mg/kg IV, répété sans réponse en quelques minutes, jusqu’à 10 mg/kg ; refroidir jusqu’à 38 °C ; traiter l’hyperkaliémie et l’acidose ; surveillance intensive au moins 6 heures.', claimIds: ['cr-fr-ac-hm'] },
          { text: 'Deux présentations du dantrolène, deux reconstitutions : Dantrium, flacon de 20 mg dans une seringue de 60 mL, réinjections de 1 mg/kg ; Agilus, flacon de 120 mg dans une seringue de 20 mL, réinjections de 2,5 mg/kg. L’aide cognitive avertit qu’ils ne sont pas interchangeables.', claimIds: ['cr-fr-ac-hm'] },
          { text: 'EMHG 2024 : agents déclencheurs, tous les halogénés et la succinylcholine. Signes précoces : CO₂ expiré anormalement élevé (tachypnée en ventilation spontanée), consommation d’O₂ accrue, acidose mixte, sueurs et marbrures, tachycardie inappropriée, arythmies, pression instable, spasme des masséters après succinylcholine. Signes tardifs : hyperkaliémie, élévation rapide de la température centrale, CK et myoglobine très élevées, urines foncées, CIVD. Le diagnostic repose sur un ensemble de signes.', claimIds: ['cr-mh-emhg2024-recognition'] },
          { text: 'Fiche QRH 3-8 : suspecter l’hyperthermie maligne devant une élévation inexpliquée du CO₂ expiré, une tachycardie et une consommation d’O₂ accrue ; l’élévation de température est tardive.', claimIds: ['cr-mh-qrh-3-8-dantrolene'] },
          { text: 'Traitement immédiat (EMHG 2024) : arrêter tous les agents déclencheurs ; hyperventiler (ventilation-minute de 2 à 3 fois la normale) en O₂ à 100 % à haut débit ; déclarer l’urgence et appeler à l’aide ; passer à l’anesthésie intraveineuse totale ; informer le chirurgien et demander l’arrêt ou le report ; retirer le vaporisateur sans perdre de temps à changer le circuit ou l’appareil ; filtres à charbon actif sur les branches inspiratoire et expiratoire si disponibles.', claimIds: ['cr-mh-emhg2024-immediate-actions'] },
        ],
        clinique: [
          { text: 'Patient à risque (RPP SFAR 2019) : pas d’halogéné ni de suxaméthonium, capnographie et température centrale, protocole et dantrolène vérifiés avant l’induction. Appareil purgé à 10 L/min pendant 10 à 50 minutes selon le modèle, évaporateurs retirés, risque inscrit dans la check-list.', claimIds: ['cr-fr-hm-rpp-prevention'] },
          { text: 'Dantrolène selon l’EMHG 2024 : 2 à 2,5 mg/kg IV sur le poids réel, au plus 300 mg par dose ; répéter la dose initiale toutes les 10 min jusqu’à ce que la PaCO₂ soit inférieure à 6 kPa (environ 45 mmHg) en ventilation-minute normale avec une température centrale en baisse ; jusqu’à 1 200 mg peuvent être nécessaires chez l’adulte : on cherche un stock complémentaire.', claimIds: ['cr-mh-emhg2024-dantrolene-dose'] },
          { text: 'Traitements des signes secondaires (EMHG 2024) : hyperthermie, 2 000 à 3 000 mL de cristalloïde refroidi (4 à 8 °C) et refroidissement de surface, arrêtés dès que la température est inférieure à 38,5 °C ; acidose, ventilation en normocapnie et bicarbonate si le pH est inférieur à 7,2 ; hyperkaliémie, insuline-glucose, chlorure de calcium, bêta-2 mimétiques, dialyse ; surveillance d’au moins 24 h en soins critiques ou en salle de réveil.', claimIds: ['cr-mh-emhg2024-secondary-treatment'] },
        ],
        preuves: [
          { text: 'La RPP SFAR 2019 donnait 2 à 3 mg/kg puis 1 mg/kg (Dantrium) et une surveillance en réanimation d’au moins 24 heures ; l’aide cognitive de 2025 donne 2,5 mg/kg et ajoute l’Agilus. Suivez la fiche de votre bloc et la notice du produit qui s’y trouve.', claimIds: ['cr-fr-hm-rpp-treatment', 'cr-fr-ac-hm'], derived: true },
          { text: 'Trois documents donnent des schémas différents : EMHG 2024 (2 à 2,5 mg/kg répétés toutes les 10 min), fiche QRH 3-8 (2 à 3 mg/kg puis 1 mg/kg toutes les 5 min jusqu’à CO₂ expiré inférieur à 6 kPa et température inférieure à 38,5 °C) et notices américaines (au moins 1 mg/kg, jusqu’à 10 mg/kg cumulés). Les notices américaines donnent 10 mg/kg comme dose cumulée maximale ; l’EMHG et la fiche QRH 3-8 admettent qu’elle peut être dépassée, avec révision du diagnostic. Appliquez le schéma de votre établissement.', claimIds: ['cr-mh-emhg2024-dantrolene-dose', 'cr-mh-qrh-3-8-dantrolene', 'cr-mh-dantrolene-us-label-dose'] },
          { text: 'La fiche QRH et la notice du dantrolène déconseillent les inhibiteurs calciques (vérapamil) pendant la crise : collapsus cardiovasculaire avec hyperkaliémie rapporté.', claimIds: ['cr-mh-qrh-3-8-dantrolene', 'cr-mh-dantrolene-us-label-dose'] },
        ],
      },
      worked: {
        title: 'Le CO₂ expiré monte sans cause évidente',
        steps: [
          'CO₂ expiré en hausse inexpliquée, tachycardie, consommation d’O₂ accrue : on évoque l’hyperthermie maligne avant que la température monte.',
          'On arrête halogénés et succinylcholine, on passe à l’anesthésie intraveineuse totale, O₂ à 100 % à haut débit et ventilation-minute de 2 à 3 fois la normale.',
          'On déclare l’urgence, on retire le vaporisateur, on place des filtres à charbon, on prévient le chirurgien.',
          'On prépare le dantrolène selon le schéma de l’établissement et on cherche du stock complémentaire.',
        ],
        claimIds: ['cr-mh-emhg2024-recognition', 'cr-mh-emhg2024-immediate-actions', 'cr-mh-emhg2024-dantrolene-dose'],
      },
      exercises: ['crDantrolene'],
      task: { module: 'M9', text: 'Dans la salle des crises, jouez l’hyperthermie maligne : quelle est la première mesure qui concerne l’agent, et laquelle concerne le circuit ?' },
      mastery: ['q-cr-fr-hm-agilus', 'q-cr-hm-signs', 'q-cr-hm-first', 'q-cr-hm-dantrolene', 'q-cr-hm-ccb', 'q-cr-hm-temp', 'q-cr-hm-circuit', 'q-cr-hm-monitor'],
      reflect: ['Où est le dantrolène, et combien de flacons y a-t-il ?', 'Qui prépare le dantrolène pendant que vous ventilez ?'],
    },
    {
      id: 'cr-bronchospasme',
      title: 'Bronchospasme et hypotension',
      objectives: ['Reconnaître un bronchospasme, y compris silencieux', 'Éliminer les diagnostics différentiels', 'Suivre l’algorithme de l’hypotension peropératoire'],
      jalons: [2, 9],
      pretest: ['q-cr-bro-signs', 'q-cr-bro-differential', 'q-cr-hyp-first'],
      levels: {
        essentiel: [
          { text: 'Principes SFAR de gestion de crise : appeler tôt à l’aide, désigner un leader, utiliser l’aide cognitive, répartir les rôles, communiquer en boucle fermée, éviter la focalisation et évoquer tous les diagnostics.', claimIds: ['cr-fr-ac-crisis-principles'] },
          { text: 'QRH 3-4 : signes du bronchospasme : sibilants expiratoires, expiration prolongée, pressions d’insufflation élevées, désaturation, hypercapnie, capnogramme à pente ascendante, silence auscultatoire (l’absence de sibilants peut traduire un bronchospasme sévère sans débit d’air).', claimIds: ['cr-qrh-3-4-bronchospasm-steps'] },
          { text: 'QRH 2-4 : l’hypotension est le plus souvent due à une anesthésie inutilement profonde, aux effets autonomes d’un bloc neuraxial, à l’hypovolémie ou à une association ; on élimine d’abord un problème d’apport d’oxygène, de voies aériennes et de ventilation.', claimIds: ['cr-qrh-2-4-hypotension-algorithm'] },
        ],
        clinique: [
          { text: 'Bronchospasme d’origine anaphylactique (aide cognitive SFAR) : on corrige d’abord l’hypotension, car le salbutamol peut l’aggraver ; puis salbutamol en nébulisation, ou en IV (100 à 200 µg) si besoin.', claimIds: ['cr-fr-ac-anaphylaxis-2022'] },
          { text: 'Conduite devant un bronchospasme : appeler à l’aide, O₂ à 100 %, arrêter la chirurgie ou la stimulation, examiner le thorax, approfondir l’anesthésie avec un halogéné (éviter si possible l’isoflurane et le desflurane, irritants s’ils sont augmentés rapidement), éliminer les diagnostics différentiels (sonde mal positionnée ou obstruée, intubation bronchique ou œsophagienne, obstruction du circuit, pneumothorax, œdème pulmonaire), évoquer l’anaphylaxie ; première ligne : salbutamol en aérosol-doseur ou nébulisation ; ventilation : allonger l’expiration, attention à l’auto-PEP.', claimIds: ['cr-qrh-3-4-bronchospasm-steps'] },
          { text: 'Hypotension : suspendre la chirurgie si possible, augmenter le débit de gaz frais et donner de l’O₂ à 100 %, inspecter le circuit, vérifier la sonde, le capnogramme, le thorax et la pression des voies aériennes, vérifier fréquence et rythme cardiaques, envisager un anticholinergique si la fréquence est inférieure à 60, un vasopresseur, la position tête basse et un remplissage de 250 mL chez l’adulte.', claimIds: ['cr-qrh-2-4-hypotension-algorithm'] },
        ],
        preuves: [
          { text: 'Doses de la fiche QRH 3-4 (adulte) : salbutamol nébulisé 5 mg, ou bolus IV de 250 µg dilué et lent, ou perfusion de 5 à 20 µg/min ; magnésium 2 g IV en 20 min ; hydrocortisone 200 mg ; adrénaline IM 500 µg ou bolus IV lent de 10 à 100 µg. Attention aux unités : milligrammes en nébulisation, microgrammes en IV.', claimIds: ['cr-qrh-3-4-bronchospasm-drug-doses'] },
          { text: 'Doses de la fiche QRH 2-4 pour l’hypotension peropératoire (adulte) : phényléphrine 100 µg, métaraminol 500 µg, éphédrine 3 à 12 mg (en milligrammes, pas en microgrammes), glycopyrrolate 200 à 400 µg, atropine 300 à 600 µg ; adrénaline 10 à 100 µg en urgence uniquement. Ce sont des doses de bolus pour un adulte : suivez la notice et le protocole.', claimIds: ['cr-qrh-2-4-hypotension-drug-doses'] },
          { text: 'Ces fiches sont des listes de contrôle de société savante, pas des recommandations graduées ; elles ne donnent pas de définition chiffrée de l’hypotension.', claimIds: ['cr-qrh-3-4-bronchospasm-steps', 'cr-qrh-2-4-hypotension-algorithm'], derived: true },
        ],
      },
      worked: {
        title: 'Pression d’insufflation qui monte, capnogramme en pente',
        steps: [
          'Pressions d’insufflation élevées, désaturation et capnogramme à pente ascendante : bronchospasme probable.',
          'O₂ à 100 %, arrêt de la stimulation, thorax examiné ; avant de traiter, on élimine sonde obstruée ou mal placée, intubation bronchique, pneumothorax.',
          'On approfondit l’anesthésie avec un halogéné, bronchodilatateur en première ligne, expiration allongée pour limiter l’auto-PEP.',
          'On pense à l’anaphylaxie (fiche 3-1) si l’hypotension s’associe.',
        ],
        claimIds: ['cr-qrh-3-4-bronchospasm-steps'],
      },
      exercises: [],
      task: { module: 'M1_M2', text: 'Sur l’appareil simulé, montez la résistance puis jouez l’hétérogénéité du bronchospasme : quelles courbes changent, et laquelle vous alerte en premier ?' },
      mastery: ['q-cr-bro-signs', 'q-cr-bro-differential', 'q-cr-hyp-first', 'q-cr-bro-silent', 'q-cr-hyp-causes', 'q-cr-hyp-units'],
      reflect: ['Quel vasopresseur avez-vous dans votre salle, et sous quelle dilution ?', 'Qui regarde la courbe de pression quand le patient désature ?'],
    },
  ],
};
