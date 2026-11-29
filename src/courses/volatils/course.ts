/**
 * Course 2 — inhaled anaesthetics, from MAC to emergence (7 lessons, in French).
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/volatils.ts, generated from
 * the dossier of opened sources). A block marked `derived` is arithmetic or reasoning on those claims.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const VOLATILS_COURSE: Course = {
  id: 'volatils',
  title: 'Les halogénés et le protoxyde d’azote',
  summary: 'De la CAM au réveil : comprendre la montée et l’élimination, reconnaître les dangers de chaque agent, calculer la consommation et l’empreinte.',
  tracks: ['IAR', 'MAR'],
  ispits: ['s3-pharmacologie', 's12-pharmacologie'],
  lessons: [
    {
      id: 'vol-cam',
      title: 'La CAM : mesurer la puissance',
      objectives: [
        'Définir la CAM et dire ce qu’elle ne garantit pas',
        'Corriger la CAM selon l’âge et additionner plusieurs agents',
        'Citer les facteurs qui la modifient',
      ],
      jalons: [6, 8],
      pretest: ['q-vol-cam-def', 'q-vol-cam-age', 'q-vol-cam-add'],
      levels: {
        essentiel: [
          { text: 'La CAM est la concentration alvéolaire d’un halogéné qui, à 1 atmosphère et dans de l’oxygène pur, supprime le mouvement à l’incision chez 50 % des patients. À 1 CAM, la moitié des patients bouge donc encore.', claimIds: ['vol-mac-definition'] },
          { text: 'Les CAM de plusieurs agents s’additionnent : 0,5 CAM de sévoflurane et 0,5 CAM de protoxyde d’azote valent 1,0 CAM.', claimIds: ['vol-mac-additive'] },
          { text: 'Au-delà de 1 an, la CAM baisse avec l’âge d’environ 6 % par décennie, au même rythme pour tous les agents.', claimIds: ['vol-mac-age-formula'] },
          { text: 'Selon la notice du sévoflurane, dans l’oxygène, la CAM passe de 2,6 % à 25 ans à 1,4 % à 80 ans.', claimIds: ['vol-mac-sevoflurane-by-age'] },
        ],
        clinique: [
          { text: 'La CAM diminue avec l’avancée en âge, la période néonatale, la grossesse, l’hypothermie, l’hypovolémie, l’hypoxie, l’hypocapnie, l’anémie et l’intoxication alcoolique aiguë.', claimIds: ['vol-mac-factors-decrease'] },
          { text: 'Elle augmente chez le nourrisson (maximum vers 6 mois), avec l’hyperthermie, la consommation chronique d’alcool ou d’opioïdes, l’anxiété et la stimulation sympathique.', claimIds: ['vol-mac-factors-increase'] },
          { text: 'Selon les notices, dans l’oxygène, la CAM du desflurane est de 7,3 % à 25 ans, 6,0 % à 45 ans et 5,2 % à 70 ans ; celle de l’isoflurane de 1,28 %, 1,15 % et 1,05 % pour les tranches 19–30 ans, 31–55 ans et 55–83 ans.', claimIds: ['vol-mac-desflurane-by-age', 'vol-mac-isoflurane-by-age'] },
          { text: 'Le protoxyde d’azote à 50 % réduit les besoins en sévoflurane d’environ 50 % chez l’adulte et d’environ 25 % chez l’enfant.', claimIds: ['vol-mac-n2o-sparing-sevoflurane'] },
          { text: 'Chez l’adulte de 31 à 65 ans, le fentanyl abaisse la CAM du desflurane : 6,3 % sans opioïde, 3,1 % avec 3 µg/kg (−51 %) et 2,3 % avec 6 µg/kg (−64 %). Ce sont des données d’étude, pas une dose à administrer.', claimIds: ['vol-mac-opioid-sparing-desflurane'] },
          { text: 'La CAM-éveil, mesurée chez des patients ASA I (réponse à l’ordre verbal), vaut 0,34 CAM pour le sévoflurane et 0,31 CAM pour l’isoflurane après une élimination lente, et moins (0,22 CAM) après une élimination rapide. Elle ne mesure pas la mémorisation : par prudence, ne la prenez pas pour une garantie d’absence de conscience chez un patient curarisé.', claimIds: ['vol-mac-awake-sevo-iso'], derived: true },
        ],
        preuves: [
          { text: 'CAM(âge) = CAM à 40 ans × 10^(−0,00269 × (âge − 40)). CAM à 40 ans dans la méta-analyse : isoflurane 1,17 %, sévoflurane 1,80 %, desflurane 6,6 %, protoxyde d’azote 104 %.', claimIds: ['vol-mac-age-formula', 'vol-mac40-meta-analysis'] },
          { text: 'Les valeurs des notices (sévoflurane 2,1 % à 40 ans, desflurane 6,0 % à 45 ans) diffèrent de celles de la méta-analyse. Dans un même calcul, n’utilisez qu’une seule série.', claimIds: ['vol-mac40-meta-analysis', 'm3-mac'], derived: true },
          { text: 'CAM totale = somme, pour chaque gaz, de sa concentration télé-expirée divisée par sa CAM (à l’âge du patient).', claimIds: ['vol-mac-additive'], derived: true },
          { text: 'Limite : la méta-analyse n’est lue qu’en résumé, et un article de synthèse cite environ 10 % par décennie au lieu de 6 %. Une CAM corrigée est une estimation de départ, à titrer sur le patient.', claimIds: ['vol-mac-age-formula'], derived: true },
        ],
      },
      worked: {
        title: 'Une patiente de 70 ans : sévoflurane 0,7 % et protoxyde d’azote 50 %',
        steps: [
          'Facteur d’âge : 10^(−0,00269 × 30) = 0,83.',
          'CAM du sévoflurane : 1,80 × 0,83 = 1,49 %. CAM du protoxyde : 104 × 0,83 = 86 %.',
          'Sévoflurane : 0,7 ÷ 1,49 = 0,47 CAM. Protoxyde : 50 ÷ 86 = 0,58 CAM.',
          'Total : 0,47 + 0,58 = 1,05 CAM, soit un peu plus que 1 CAM.',
        ],
        claimIds: ['vol-mac-age-formula', 'vol-mac40-meta-analysis', 'vol-mac-additive'],
      },
      exercises: ['volMacAge', 'volMacSum'],
      task: { module: 'M3', text: 'Dans le simulateur des halogénés, relevez la concentration télé-expirée et la CAM au cerveau pour chaque agent : à concentration égale, lequel donne le plus de CAM ?' },
      mastery: ['q-vol-cam-def', 'q-vol-cam-age', 'q-vol-cam-add', 'q-vol-cam-awake', 'q-vol-cam-fentanyl', 'q-vol-cam-n2o', 'q-vol-cam-factors', 'q-vol-cam-sevo80', 'q-vol-cam-sets'],
      reflect: ['Quelle CAM utilisez-vous au bloc, celle de la notice ou une autre ? Pourquoi ?', 'Quels signes cliniques vérifiez-vous en plus de la CAM ?'],
    },
    {
      id: 'vol-captation',
      title: 'La montée : solubilité, ventilation et débit cardiaque',
      objectives: [
        'Expliquer pourquoi un agent peu soluble monte plus vite',
        'Prévoir l’effet de la ventilation, du débit cardiaque et du protoxyde d’azote',
        'Atteindre une CAM cérébrale en 10 minutes dans l’atelier',
      ],
      jalons: [6, 9],
      pretest: ['q-vol-up-solub', 'q-vol-up-ventil', 'q-vol-up-second'],
      levels: {
        essentiel: [
          { text: 'Le coefficient de partage sang/gaz est le principal déterminant de la captation : moins l’agent est soluble, plus vite montent les pressions alvéolaire et cérébrale, plus l’induction et le réveil sont rapides.', claimIds: ['vol-uptake-blood-gas-solubility'] },
          { text: 'Chez 8 hommes sains (notice du desflurane), après 30 minutes à concentration inspirée constante, FA/FI vaut 1,00 pour le protoxyde d’azote, 0,91 pour le desflurane, 0,74 pour l’isoflurane et 0,58 pour l’halothane. Dans une autre étude chez des volontaires (Yasuda), FA/FI vaut 0,85 pour le sévoflurane et 0,73 pour l’isoflurane.', claimIds: ['vol-uptake-fafi-measured', 'm3-fafi-yasuda'] },
          { text: 'La concentration alvéolaire atteint 50 % de l’inspirée en 4 à 8 minutes pour l’isoflurane et en environ 1 minute pour le sévoflurane.', claimIds: ['vol-sevo-iso-onset'] },
        ],
        clinique: [
          { text: 'Une ventilation alvéolaire plus élevée apporte plus d’agent aux alvéoles et accélère l’induction ; une grande capacité résiduelle fonctionnelle dilue l’agent et ralentit la montée.', claimIds: ['vol-uptake-ventilation-frc'] },
          { text: 'Un débit cardiaque élevé augmente la captation, donc ralentit la montée alvéolaire ; un bas débit l’accélère, mais une hypoperfusion cérébrale peut retarder l’effet. En état de choc, les besoins en agent baissent : ce n’est pas une autorisation d’en donner plus.', claimIds: ['vol-uptake-cardiac-output'] },
          { text: 'Plus la concentration délivrée est élevée, plus l’induction est rapide : elle dépend du débit de gaz frais et du volume du circuit, pas seulement du cadran.', claimIds: ['vol-delivered-conc'] },
          { text: 'Avec le protoxyde d’azote, sa captation rapide concentre l’halogéné associé (effet de concentration, effet deuxième gaz) et accélère son induction.', claimIds: ['vol-uptake-concentration-second-gas'] },
        ],
        preuves: [
          { text: 'FA = FI × (FA/FI). À FI constant, FA/FI traduit la captation : plus il est proche de 1, moins le sang prélève d’agent.', claimIds: ['vol-uptake-fafi-measured'], derived: true },
          { text: 'À bas débit, la concentration dans le circuit suit mal l’évaporateur, car le volume du circuit est lent à remplir. Un réglage plus haut que la cible, au début, compense en partie ; on titre ensuite sur la concentration télé-expirée et on réduit dès que la cible approche. C’est ce que l’atelier permet d’essayer.', claimIds: ['vol-delivered-conc'], derived: true },
          { text: 'Le simulateur reproduit FA/FI à 30 minutes du sévoflurane et de l’isoflurane (0,865 et 0,731 contre 0,85 et 0,73) ; le banc d’essai public montre des écarts pour l’élimination tardive : voir l’encadré « Limites connues » de l’atelier.', claimIds: ['m3-fafi-yasuda'], derived: true },
        ],
      },
      worked: {
        title: 'De la concentration inspirée à la CAM',
        steps: [
          'Sévoflurane, concentration inspirée constante de 2,0 % pendant 30 minutes.',
          'FA/FI = 0,85 : concentration alvéolaire = 0,85 × 2,0 = 1,70 %.',
          'CAM à 40 ans (notice) : 2,1 %. Donc 1,70 ÷ 2,1 = 0,81 CAM.',
          'Même méthode avec le desflurane à 6 % : 0,91 × 6 = 5,46 %, soit 5,46 ÷ 6,0 = 0,91 CAM.',
        ],
        claimIds: ['m3-fafi-yasuda', 'vol-uptake-fafi-measured', 'm3-mac'],
      },
      exercises: ['volFaFi', 'volFaMac'],
      lab: 'vol-washin',
      mastery: ['q-vol-up-solub', 'q-vol-up-fafi', 'q-vol-up-ventil', 'q-vol-up-co', 'q-vol-up-frc', 'q-vol-up-second', 'q-vol-up-onset', 'q-vol-up-delivered', 'q-vol-up-shock'],
      reflect: ['Quel agent utilisez-vous pour une induction inhalatoire, et pourquoi ?', 'Que changez-vous quand la montée est plus lente que prévue ?'],
    },
    {
      id: 'vol-reveil',
      title: 'L’élimination et le réveil',
      objectives: [
        'Comparer la vitesse d’élimination des agents',
        'Expliquer ce que la durée de l’anesthésie change, et ce qu’elle ne change pas',
        'Prévenir l’hypoxémie de diffusion du protoxyde d’azote',
      ],
      jalons: [6, 9, 12],
      pretest: ['q-vol-rev-des-sevo', 'q-vol-rev-n2o', 'q-vol-rev-awake-value'],
      levels: {
        essentiel: [
          { text: 'Avec le desflurane, l’obéissance aux ordres, l’extubation et l’orientation surviennent environ 1 à 2 minutes plus tôt qu’avec le sévoflurane ; la durée de séjour en salle de réveil ne diffère pas significativement.', claimIds: ['vol-recovery-desflurane-vs-sevoflurane'] },
          { text: 'Chez des volontaires, FA/FA0 après 5 minutes d’élimination vaut 0,12 pour le desflurane, 0,22 pour l’isoflurane et 0,25 pour l’halothane.', claimIds: ['vol-washout-5min'] },
          { text: 'Dans les minutes qui suivent l’arrêt du protoxyde d’azote, une hypoxémie de diffusion peut survenir : augmentez la FiO₂ pendant cette période.', claimIds: ['vol-n2o-diffusion-hypoxaemia'] },
        ],
        clinique: [
          { text: 'Par rapport à l’isoflurane, le délai moyen d’extubation est réduit de 34 % avec le desflurane et de 13 % avec le sévoflurane.', claimIds: ['vol-recovery-vs-isoflurane'] },
          { text: 'Dans une simulation, la demi-vie contextuelle de ces agents reste inférieure à 5 minutes ; le temps de décroissance de 80 % du sévoflurane et du desflurane reste inférieur à 8 minutes, celui de l’isoflurane s’allonge après 60 minutes jusqu’à environ 30 minutes.', claimIds: ['vol-recovery-context-sensitive-half-time', 'vol-recovery-80-percent-decrement'] },
          { text: 'Par symétrie avec la montée, un haut débit de gaz frais (moins de réinhalation) et une ventilation alvéolaire plus ample devraient accélérer l’élimination : c’est ce que l’atelier permet d’essayer.', claimIds: ['vol-uptake-ventilation-frc', 'vol-delivered-conc'], derived: true },
          { text: 'Repère de réveil : après une élimination lente, la réponse à l’ordre apparaît vers 0,34 CAM de sévoflurane et 0,31 CAM d’isoflurane, vers 0,22 CAM après une élimination rapide ; ce n’est pas une preuve d’absence de conscience.', claimIds: ['vol-mac-awake-sevo-iso'] },
        ],
        preuves: [
          { text: 'Concentration de réveil = fraction de CAM-éveil × CAM de l’âge. Exemple : 0,34 × 1,7 % (sévoflurane, 60 ans) = 0,58 %.', claimIds: ['vol-mac-awake-sevo-iso', 'vol-mac-sevoflurane-by-age'], derived: true },
          { text: 'Les temps de décroissance sont des simulations à partir de paramètres publiés, pas des mesures sur patients ; les temps cliniques varient avec le débit cardiaque, la ventilation et le circuit.', claimIds: ['vol-recovery-context-sensitive-half-time'] },
          { text: 'Le banc d’essai public montre que le simulateur est trop lent pour le réveil tardif (voir l’encadré « Limites connues ») : lisez ses temps comme un ordre de grandeur.', claimIds: ['vol-recovery-80-percent-decrement'], derived: true },
        ],
      },
      worked: {
        title: 'Quand la patiente de 60 ans atteint-elle la CAM-éveil ?',
        steps: [
          'Sévoflurane, 60 ans : CAM de la notice 1,7 %.',
          'CAM-éveil après une élimination lente : 0,34 × 1,7 = 0,58 % (après une élimination rapide, la valeur apparente est plus basse : 0,22 CAM, soit 0,37 %).',
          'Si la concentration télé-expirée est de 1,2 % à la fermeture : 1,2 ÷ 1,7 = 0,71 CAM.',
          'Il faut donc la diviser par environ 2 (de 1,2 à 0,58 %). Un haut débit de gaz frais et une ventilation plus ample raccourcissent ce délai.',
        ],
        claimIds: ['vol-mac-awake-sevo-iso', 'vol-mac-sevoflurane-by-age'],
      },
      exercises: ['volWakeConc'],
      lab: 'vol-wake',
      mastery: ['q-vol-rev-des-sevo', 'q-vol-rev-washout', 'q-vol-rev-n2o', 'q-vol-rev-iso', 'q-vol-rev-cst', 'q-vol-rev-awake-value', 'q-vol-rev-thresh'],
      reflect: ['Quand arrêtez-vous l’évaporateur avant la fin de l’intervention ?', 'Que surveillez-vous au réveil d’une anesthésie au protoxyde d’azote ?'],
    },
    {
      id: 'vol-halogenes',
      title: 'Les trois agents au lit du patient',
      objectives: [
        'Reconnaître ce qu’il ne faut pas faire avec le desflurane',
        'Expliquer le composé A et ce que disent les sources sur le bas débit',
        'Agir devant un absorbeur desséché ou une hyperthermie maligne',
      ],
      jalons: [6, 9],
      pretest: ['q-vol-hal-des-peds', 'q-vol-hal-co', 'q-vol-hal-mh'],
      levels: {
        essentiel: [
          { text: 'Le desflurane irrite les voies aériennes : en induction, il provoque souvent apnée, blocage respiratoire, laryngospasme, toux et hypersécrétion. L’induction inhalatoire au desflurane est contre-indiquée chez l’enfant.', claimIds: ['vol-desflurane-airway-irritation'] },
          { text: 'Une montée rapide du desflurane élève la fréquence cardiaque, la pression artérielle et les catécholamines : ne l’utilisez pas seul à l’induction chez le coronarien, ni quand tachycardie et hypertension sont à éviter.', claimIds: ['vol-desflurane-coronary-warning'] },
          { text: 'Tous les halogénés puissants peuvent déclencher une hyperthermie maligne. Une prédisposition connue ou suspectée est une contre-indication. Devant une crise, on commence par arrêter l’agent, déposer les évaporateurs, purger le circuit et donner le dantrolène (protocole complet : salle des crises).', claimIds: ['vol-mh-volatile-trigger'] },
        ],
        clinique: [
          { text: 'L’induction inhalatoire à l’isoflurane peut provoquer toux, blocage respiratoire, laryngospasme et bronchospasme, d’autant plus que la concentration est élevée.', claimIds: ['vol-isoflurane-airway-irritation'] },
          { text: 'Chez des volontaires, le passage de 0,55 à 1,66 CAM provoque une hausse transitoire de la pression artérielle et de la fréquence cardiaque, plus marquée avec le desflurane qu’avec l’isoflurane.', claimIds: ['vol-rapid-increase-desflurane-vs-isoflurane'] },
          { text: 'Un absorbeur de CO₂ desséché peut réagir avec les halogénés, produire du monoxyde de carbone et élever la carboxyhémoglobine. Il se dessèche quand un haut débit de gaz frais le traverse longtemps ; au moindre doute, remplacez-le avant l’administration.', claimIds: ['vol-co-desiccated-absorbent'] },
          { text: 'L’indicateur coloré ne vire pas forcément quand l’absorbeur est desséché : l’absence de virage ne prouve pas l’hydratation. De rares cas de chaleur excessive, de fumée ou de combustion ont été rapportés avec le sévoflurane sur absorbeur desséché.', claimIds: ['vol-absorbent-colour-indicator-heat'] },
        ],
        preuves: [
          { text: 'Le composé A vient de la dégradation du sévoflurane par les absorbeurs à base forte : il augmente avec la concentration de sévoflurane, la température et la sécheresse de l’absorbeur, et quand le débit de gaz frais baisse.', claimIds: ['vol-compound-a-factors'] },
          { text: 'La notice américaine limite le sévoflurane à 2 CAM-heures pour des débits de 1 à moins de 2 L/min, et déconseille moins de 1 L/min.', claimIds: ['vol-compound-a-us-flow-limit'] },
          { text: 'La notice française actuelle de Sevorane ne fixe aucun débit minimal chiffré, alors que d’autres notices françaises de 2019 gardent la limite ; l’ASA (2023) ne voit aucune raison de fixer un débit minimal. Les sources divergent : suivez la notice du produit utilisé et le protocole local.', claimIds: ['vol-compound-a-sevorane-fr-no-limit', 'vol-compound-a-asa-2023'] },
          { text: 'En laboratoire, avec un absorbeur sec, le desflurane forme au moins autant de monoxyde de carbone que l’enflurane, devant l’isoflurane ; les notices du sévoflurane en signalent aussi dans des conditions extrêmes.', claimIds: ['vol-co-agent-ranking'] },
        ],
      },
      worked: {
        title: 'Combien de temps à 1,5 L/min avec la limite américaine ?',
        steps: [
          'Limite de la notice américaine : 2 CAM-heures à 1 à moins de 2 L/min.',
          'À 1 CAM maintenue : 2 ÷ 1 = 2 heures.',
          'À 1,5 CAM maintenue : 2 ÷ 1,5 = 1,33 heure, soit 80 minutes.',
          'Ce calcul applique la notice américaine ; d’autres sources ne retiennent pas cette limite : lisez le paragraphe précédent.',
        ],
        claimIds: ['vol-compound-a-us-flow-limit'],
      },
      exercises: ['volMacHours'],
      task: { module: 'M9', text: 'Dans la salle des crises, déroulez l’hyperthermie maligne : notez la première mesure qui concerne l’agent et celle qui concerne le circuit.' },
      mastery: ['q-vol-hal-des-peds', 'q-vol-hal-des-coro', 'q-vol-hal-surge', 'q-vol-hal-compound', 'q-vol-hal-limit', 'q-vol-hal-co', 'q-vol-hal-indicator', 'q-vol-hal-mh', 'q-vol-hal-ranking'],
      reflect: ['Où se trouve le dantrolène dans votre bloc, et qui le prépare ?', 'Quand remplacez-vous la chaux, et d’après quel critère ?'],
    },
    {
      id: 'vol-n2o',
      title: 'Le protoxyde d’azote',
      objectives: [
        'Citer les contre-indications liées aux cavités aériques',
        'Expliquer le risque lié à la vitamine B12',
        'Juger son intérêt à la lumière des essais récents',
      ],
      jalons: [6, 9],
      pretest: ['q-vol-n2o-closed', 'q-vol-n2o-eye', 'q-vol-rev-n2o'],
      levels: {
        essentiel: [
          { text: 'Le protoxyde d’azote d’anesthésie s’administre à 50 à 70 % (50 % chez la femme enceinte), jamais avec moins de 21 % d’oxygène dans le mélange, et pas plus de 24 heures. Surveillez la FiO₂ et gardez la possibilité de passer à l’oxygène pur.', claimIds: ['vol-n2o-dose-limits'] },
          { text: 'Il entre dans les cavités aériques plus vite que l’azote n’en sort : il est notamment contre-indiqué en cas de pneumothorax, d’embolie gazeuse, d’emphysème bulleux, de plongée récente, de traumatisme crânien avec troubles de conscience, de chirurgie des sinus, de l’oreille moyenne ou interne, de distension abdominale importante, entre autres.', claimIds: ['vol-n2o-closed-spaces'] },
          { text: 'Il est contre-indiqué après injection intraoculaire d’un gaz (SF6, C3F8, C2F6), tant qu’une bulle persiste et au moins 3 mois.', claimIds: ['vol-n2o-ophthalmic-gas'] },
        ],
        clinique: [
          { text: 'Le protoxyde inactive la vitamine B12, cofacteur de la méthionine synthase : perturbation du métabolisme des folates et de la synthèse de méthionine (nécessaire à la myéline) et, en cas d’usage prolongé, de l’ADN : anomalies mégaloblastiques, myéloneuropathie, dégénérescence combinée subaiguë de la moelle.', claimIds: ['vol-n2o-b12-mechanism'] },
          { text: 'La notice demande d’évaluer la vitamine B12 avant toute anesthésie au protoxyde : une toxicité neurologique peut survenir malgré un taux normal et après une seule anesthésie en cas de carence infraclinique.', claimIds: ['vol-n2o-b12-precautions'] },
          { text: 'À l’arrêt, une hypoxémie de diffusion apparaît : augmentez la FiO₂ pendant les minutes qui suivent.', claimIds: ['vol-n2o-diffusion-hypoxaemia'] },
        ],
        preuves: [
          { text: 'Chez l’adulte (30 études), éviter le protoxyde réduit les nausées et vomissements postopératoires : risque relatif 0,80 ; 33 % avec contre 27 % sans.', claimIds: ['vol-n2o-ponv-meta-analysis'] },
          { text: 'ENIGMA-II (patients de 45 ans et plus, coronariens connus ou suspectés, chirurgie majeure non cardiaque) : pas d’excès de décès ou de complications cardiovasculaires avec le protoxyde (8 % contre 8 %), ni d’infections du site, mais plus de nausées-vomissements sévères (15 % contre 11 %).', claimIds: ['vol-n2o-enigma-ii'] },
          { text: 'Ces études portent sur des populations précises ; ils ne disent rien d’une anesthésie de plus de 24 heures, que la notice proscrit.', claimIds: ['vol-n2o-enigma-ii', 'vol-n2o-dose-limits'], derived: true },
        ],
      },
      worked: {
        title: 'Le mélange du bloc : O₂ 2 L/min et N₂O 3 L/min',
        steps: [
          'Débit total de gaz frais : 2 + 3 = 5 L/min.',
          'Fraction de protoxyde : 3 ÷ 5 = 60 %, dans la fourchette de 50 à 70 %.',
          'Fraction d’oxygène du gaz frais : 40 % (bien au-dessus de 21 %).',
          'La FiO₂ inspirée peut être plus basse à bas débit : surveillez-la (voir le cours sur l’appareil).',
        ],
        claimIds: ['vol-n2o-dose-limits'],
      },
      exercises: ['volN2oShare'],
      task: { module: 'M1_M2', text: 'Sur la machine 3D, réglez O₂ 2 L/min et N₂O 4 L/min : calculez la fraction d’O₂ du gaz frais, puis lisez la FiO₂ du circuit.' },
      mastery: ['q-vol-n2o-closed', 'q-vol-n2o-eye', 'q-vol-n2o-b12', 'q-vol-n2o-b12-risk', 'q-vol-n2o-limit', 'q-vol-n2o-conc', 'q-vol-n2o-ponv', 'q-vol-n2o-enigma', 'q-vol-rev-n2o'],
      reflect: ['Comment votre service vérifie-t-il la vitamine B12 avant un protoxyde répété ?', 'Quel est votre protocole en cas de pneumothorax suspecté sous protoxyde ?'],
    },
    {
      id: 'vol-evaporateur',
      title: 'Évaporateurs et consommation',
      objectives: [
        'Décrire l’évaporateur à dérivation variable et le Tec 6',
        'Calculer le liquide consommé',
        'Réduire la consommation par le bas débit, dans l’atelier, en gardant la surveillance',
      ],
      jalons: [3, 20],
      pretest: ['q-vol-vap-bypass', 'q-vol-vap-bp', 'q-vol-vap-conso'],
      levels: {
        essentiel: [
          { text: 'Un évaporateur à dérivation variable divise le gaz frais en un petit flux, saturé en vapeur, et un grand flux de dérivation (plus de 80 %) ; le cadran règle le rapport. Il est propre à un agent et se trouve hors du circuit.', claimIds: ['vol-vaporizer-variable-bypass'] },
          { text: 'Le desflurane bout à 22,8 °C, près de la température ambiante ; le Tec 6 est un injecteur chauffé à 39 °C (pression de vapeur d’environ 1 550 mmHg) qui ajoute de la vapeur pure au gaz frais.', claimIds: ['vol-vaporizer-boiling-points', 'vol-vaporizer-tec6-desflurane'] },
          { text: 'Remplissez seulement jusqu’au trait supérieur, de préférence évaporateur fermé. Incliné à plus de 45°, un évaporateur classique peut laisser du liquide obstruer les valves ou gagner la sortie.', claimIds: ['vol-vaporizer-filling-tipping'] },
        ],
        clinique: [
          { text: 'Liquide consommé (mL) = débit de gaz frais (mL/min) × concentration réglée (%) × durée (min) ÷ [100 × vapeur par mL de liquide]. Exemple : sévoflurane 2 %, 2 L/min, 60 min : environ 13 mL.', claimIds: ['vol-consumption-formula', 'vol-consumption-vapour-yield'] },
          { text: 'Chaque mL de liquide donne 184 mL de vapeur pour le sévoflurane, 195 pour l’isoflurane, 210 pour le desflurane et 229 pour l’halothane.', claimIds: ['vol-consumption-vapour-yield'] },
          { text: 'Chez 30 adultes, le sévoflurane à 0,5 L/min a consommé 11,5 mL, contre 19,1 mL calculés à 1 L/min (−39,5 %). Sous 1 L/min, la notice américaine du sévoflurane ne le recommande pas (leçon « Les trois agents ») : surveillez la FiO₂ et la concentration d’agent.', claimIds: ['vol-consumption-low-flow-effect'] },
        ],
        preuves: [
          { text: 'La formule est une approximation : elle ignore le volume de vapeur ajouté au gaz à la sortie de l’évaporateur. À 6 % de desflurane, l’écart est de l’ordre de 6 % du résultat.', claimIds: ['vol-consumption-formula'], derived: true },
          { text: 'Le simulateur calcule la consommation avec ce principe (débit × concentration) ; le simulateur utilise 183 mL de vapeur par mL de sévoflurane, contre 184 mL dans la source.', claimIds: ['vol-consumption-vapour-yield'], derived: true },
          { text: 'L’étude à bas débit est de petite taille et sans groupe comparateur : la comparaison est calculée, non mesurée.', claimIds: ['vol-consumption-low-flow-effect'] },
        ],
      },
      worked: {
        title: 'Une heure de sévoflurane à 2 %',
        steps: [
          'Débit de gaz frais : 2 L/min = 2 000 mL/min ; concentration 2 % ; durée 60 min.',
          'Vapeur : 2 000 × 2 × 60 ÷ 100 = 2 400 mL.',
          'Liquide : 2 400 ÷ 184 = 13 mL.',
          'À 6 L/min, le même réglage consommerait trois fois plus : environ 39 mL.',
        ],
        claimIds: ['vol-consumption-formula', 'vol-consumption-vapour-yield'],
      },
      exercises: ['volConso'],
      lab: 'vol-economy',
      mastery: ['q-vol-vap-bypass', 'q-vol-vap-tec6', 'q-vol-vap-bp', 'q-vol-vap-fill', 'q-vol-vap-conso', 'q-vol-vap-yield', 'q-vol-vap-lowflow', 'q-vol-vap-formula'],
      reflect: ['Quel évaporateur trouvez-vous dans votre salle, et qui le remplit ?', 'À quel débit descendez-vous après la montée ?'],
    },
    {
      id: 'vol-environnement',
      title: 'Environnement, coût et exposition du personnel',
      objectives: ['Estimer l’empreinte de l’agent halogéné d’une anesthésie', 'Citer la règle européenne sur le desflurane', 'Connaître les limites d’exposition et leur incertitude'],
      jalons: [20, 17],
      pretest: ['q-vol-env-gwp', 'q-vol-env-lowflow', 'q-vol-env-eu'],
      levels: {
        essentiel: [
          { text: 'Potentiel de réchauffement à 100 ans (valeurs AR6 du règlement européen) : desflurane 2 590, isoflurane 539, sévoflurane 195, protoxyde d’azote 273.', claimIds: ['m3-gwp-ar6'] },
          { text: 'Le règlement européen 2024/573 (droit de l’Union européenne) interdit le desflurane depuis le 1er janvier 2026, sauf nécessité médicale stricte sans alternative ; l’établissement conserve la justification.', claimIds: ['m3-eu-desflurane'] },
          { text: 'Un système d’évacuation des gaz réduit en moyenne de 71 % les concentrations d’halogénés au bloc : c’est la première protection du personnel.', claimIds: ['vol-exposure-scavenging'] },
        ],
        clinique: [
          { text: 'Quand le desflurane reste autorisé pour motif médical, le règlement recommande de le capter et de conserver la justification. C’est le droit de l’Union européenne : aucune règle marocaine n’a été trouvée.', claimIds: ['vol-eu-desflurane-capture'] },
          { text: 'Chez 30 adultes, passer à 0,5 L/min a réduit la consommation de sévoflurane d’environ 40 % par rapport à un calcul à 1 L/min (surveillez la FiO₂ et la concentration d’agent).', claimIds: ['vol-consumption-low-flow-effect'] },
          { text: 'En France, la circulaire de 1985 fixe à 25 ppm la valeur limite de protoxyde d’azote pendant l’entretien. Le NIOSH recommande 2 ppm pour les halogénés, sur une période de référence d’une heure.', claimIds: ['vol-exposure-n2o-france', 'vol-exposure-halogenated-niosh'] },
        ],
        preuves: [
          { text: 'Empreinte (kg CO₂e) = liquide consommé (mL) × densité (g/mL) ÷ 1 000 × potentiel de réchauffement. Sévoflurane : 13 mL × 1,52 g/mL ÷ 1 000 × 195 = 3,9 kg CO₂e pour une heure à 2 % et 2 L/min (agent halogéné seul, supposé rejeté en totalité).', claimIds: ['vol-consumption-formula', 'm3-liquid-data', 'm3-gwp-ar6'], derived: true },
          { text: 'Les limites d’exposition varient : la limite de 2 ppm du NIOSH date de 1977, n’a pas évalué le desflurane, l’isoflurane ni le sévoflurane, et son libellé diffère selon les sources ; les valeurs de l’Anses sont une proposition. Aucune limite marocaine n’a été trouvée.', claimIds: ['vol-exposure-halogenated-niosh', 'vol-exposure-n2o-france'] },
        ],
      },
      worked: {
        title: 'Une heure de sévoflurane et de desflurane, au même débit',
        steps: [
          'Sévoflurane 2 %, 2 L/min, 60 min : 13,0 mL de liquide soit 19,8 g ; 19,8 g × 195 = 3,9 kg CO₂e.',
          'Desflurane 6 %, 2 L/min, 60 min : 2 000 × 6 × 60 ÷ (100 × 210) = 34,3 mL soit 50,2 g ; 50,2 g × 2 590 = 130 kg CO₂e.',
          'À concentration comparable en CAM, le desflurane pèse environ 34 fois plus que le sévoflurane dans ce calcul.',
          'Passer à 0,5 L/min divise la consommation par 4 environ avec la même formule ; sous 1 L/min, la notice américaine du sévoflurane ne le recommande pas et il faut surveiller la FiO₂ et la concentration d’agent.',
        ],
        claimIds: ['vol-consumption-formula', 'vol-consumption-vapour-yield', 'm3-liquid-data', 'm3-gwp-ar6'],
      },
      exercises: ['volCo2e'],
      task: { module: 'M3', text: 'Dans le simulateur des halogénés, comparez l’empreinte d’une heure au sévoflurane, à haut et à bas débit, puis au desflurane.' },
      mastery: ['q-vol-env-gwp', 'q-vol-env-eu', 'q-vol-env-lowflow', 'q-vol-env-n2o-exp', 'q-vol-env-scav', 'q-vol-env-niosh', 'q-vol-env-co2e'],
      reflect: ['Quel agent votre service utilise-t-il par défaut, et selon quel critère ?', 'Qui contrôle les fuites et l’évacuation des gaz de votre bloc ?'],
    },
  ],
};
