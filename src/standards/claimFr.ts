/** Traductions françaises des énoncés du registre des données cliniques (claimRegistry.ts). Les nombres, unités et seuils sont identiques à l'original. */
export interface ClaimFr { claim: string; note?: string }
export const CLAIM_FR: Record<string, ClaimFr> = {
  // ── M1 ─────────────────────────────────────────────────────────────
  'm1-eom': {
    claim: 'Pression des voies aériennes = PEP + V/C + R·débit (équation du mouvement).',
  },
  'm1-two-compartment': {
    claim: 'Poumons modélisés en deux compartiments parallèles (C/2 chacun ; résistance du second augmentée par l’hétérogénéité du bronchospasme).',
    note: 'Structure du modèle du simulateur, pas un jeu de paramètres publié.',
  },
  'm1-vaporizer-dial-max': {
    claim: 'Graduation maximale de l’évaporateur : sévoflurane 8 %, desflurane 18 % (évaporateur électronique chauffé), isoflurane et halothane 5 %. L’enflurane n’est plus proposé sur l’appareil.',
    note: 'De mémoire : à vérifier dans les manuels Dräger Vapor 2000/3000, D-Vapor et GE Tec 7/Tec 6.',
  },
  'm1-mv-alarm': {
    claim: 'Alarme de volume minute bas quand le volume minute expiré tombe sous la moitié du volume minute réglé.',
    note: 'Modèle du simulateur : sur un vrai poste, la limite basse du VM est réglée par l’utilisateur (ou par l’appareil d’après les réglages).',
  },
  'm1-fgf-compensation': {
    claim: 'Les appareils récents compensent le débit de gaz frais en ventilation en volume contrôlé ; la compensation n’est pas immédiate et se fait en quelques cycles. En pression contrôlée sur un soufflet GE Aestiva (banc d’essai, poumon de nourrisson), passer de 1 à 15 L/min de gaz frais a réduit le volume expiré jusqu’à 80 % (PEP involontaire) ; beaucoup moins sur l’Avance CS2, et presque plus avec une PEP ≥ 5 cmH₂O.',
    note: 'Modèle du simulateur : la correction réduit de moitié l’excès mesuré à chaque cycle (environ 4 cycles) ; cette vitesse est un choix du simulateur.',
  },
  'm1-bellows-fgf': {
    claim: 'Avec les ventilateurs à soufflet, le gaz frais s’ajoute au volume courant délivré ; ce n’est pas le cas d’un piston avec découplage du gaz frais.',
  },
  'm1-ascending-disconnect': {
    claim: 'Les soufflets ascendants (debout) s’affaissent lors d’une déconnexion ; les soufflets descendants (suspendus) continuent de se remplir et la masquent.',
  },
  'm1-flush-flow': {
    claim: 'Le by-pass d’O2 délivre un débit élevé d’O2 pur sans traverser les évaporateurs : la SFAR demande au moins 30 L/min ; un poste Dräger actuel (Atlan A100) annonce 25–75 L/min. Le simulateur utilise 45 L/min.',
    note: 'L’ancien texte indiquait 35–75 L/min : valeur introuvable dans les sources ouvertes, corrigée. ISO 80601-2-13 (payante) non consultée.',
  },
  'm1-concentrator-argon': {
    claim: 'L’O2 de concentrateur contient ~95 % d’O2 et ~4,5 % d’argon ; l’argon s’accumule dans un circuit filtre à bas débit.',
    note: 'Les pourcentages exacts varient selon le modèle de concentrateur.',
  },
  'm1-dead-space': {
    claim: 'Espace mort anatomique d’environ 150 mL chez l’adulte sain (près de 30 % d’un volume courant de 500 mL).',
    note: 'StatPearls est sous licence CC BY-NC-ND : texte paraphrasé.',
  },
  'm1-ma-fabius': {
    claim: 'Maroc : un appareil Dräger Fabius était utilisé au bloc de l’Institut National d’Oncologie de Rabat (CHU Ibn Sina, 2013) ; un Dräger Fabius Plus est installé au bloc de l’hôpital Ben M’sick, Casablanca (commande de batteries, 2026). Le Fabius GS a un ventilateur électrique à piston avec découplage du gaz frais.',
  },
  'm1-ma-bellows': {
    claim: 'Maroc : des appareils à soufflet sont installés dans les hôpitaux publics : GE Datex-Ohmeda Avance CS2 (hôpital Essalam, El Kelaa des Sraghna) et Mindray WATO EX-65 / EX-35 / EX-55 (CHP de Sidi Ifni, CHP de Jerada, hôpital Ben M’sick à Casablanca), cités dans des commandes de maintenance et de pièces de 2026. Le soufflet de l’Avance est ascendant (son test d’étanchéité échoue quand le soufflet descend sous le haut du repère). La liste de pièces du WATO EX comprend un soufflet (néoprène, 8 plis) sous un dôme ; le manuel d’utilisation du WATO EX-65 montre qu’il est ascendant : le soufflet est fixé par son anneau inférieur à la base et monte jusqu’en haut quand le bypass d’O₂ le remplit ; un soufflet qui redescend fuit. L’appareil 3D de la salle M1 suit la disposition de ce manuel.',
  },
  'm1-piston-nprv': {
    claim: 'Un ventilateur à piston possède une valve de sécurité de dépression : quand la pression dans le piston descend à −8 cmH2O, elle s’ouvre et l’air ambiant entre. Avec trop peu de gaz frais, le piston garde son volume mais le mélange est dilué par l’air ; un soufflet ascendant n’a pas cette valve et ne se remplit plus, donc le volume courant chute.',
    note: 'Le simulateur compense exactement le déficit de volume par de l’air ambiant (modèle du simulateur) ; sans aucun gaz frais, l’O2 est consommé et le mélange devient hypoxique.',
  },
  'm1-circuit-budget': {
    claim: 'Bilan gazeux du circuit : chaque gaz (O2, N2O, N2, argon, halogéné) est suivi en quantité ; les fractions inspirées valent quantité / total, donc leur somme avec le CO2 fait toujours 100 %. Le gaz frais et l’air ambiant ajoutent du gaz ; la captation, les fuites et la valve d’échappement / APL en retirent. Le soufflet, le sac du piston ou le ballon contiennent ce qui dépasse un volume fixe du circuit ; quand ce réservoir est vide, un soufflet ne délivre plus rien. Une fuite est un orifice, Q = K·√P, dans les deux phases et dans tous les modes. Une valve unidirectionnelle incompétente laisse repartir une partie du débit dans la mauvaise branche : le CO2 réinhalé vient de ce volume calculé. L’évaporateur ajoute l’agent au débit porteur × d/(1 − d), donc sa sortie égale la graduation.',
    note: 'Modèle du simulateur. La conservation et la relation de l’évaporateur sont exactes ; les constantes (volume fixe, taille des réservoirs, K de fuite donnant 6 L/min à 20 cmH2O, volume de branche 0,5 L, moitié du débit à travers une valve incompétente, courbe pression–volume du ballon, captation décroissante de l’halogéné et du N2O) sont des choix pédagogiques, pas des valeurs publiées. Pas encore modélisés : capacité de la chaux, identité de l’agent dans la captation, N2 libéré par le patient.',
  },
  'm1-co2-store': {
    claim: 'La PaCO2 augmente d’environ 8–9 mmHg pendant la première minute d’apnée, puis plus lentement (réservoir de CO2 global).',
    note: 'Ajusté sur l’augmentation pendant l’apnée décrite dans les manuels ; pas une valeur de compartiment publiée.',
  },
  'm1-low-fio2-alarm': {
    claim: 'Le simulateur déclenche l’alarme FiO2 basse sous 25 % (réglage pédagogique, modèle du simulateur). Sur un vrai appareil, ce seuil est réglé par l’utilisateur : la série A de Mindray est livrée à 18 %, son réglage minimal ; un Dräger Julian est réglable à partir de 18 %.',
    note: 'Aucune source ouverte ne donne 25 % comme réglage standard. ISO 80601-2-55 (payante) non consultée.',
  },
  'm1-high-fico2-alarm': {
    claim: 'Le CO2 inspiré doit être proche de zéro en circuit filtre ; une ligne de base qui monte signe une réinhalation (chaux épuisée, valve défaillante). Le simulateur alarme au-dessus de 3 mmHg (réglage pédagogique, modèle du simulateur) ; les seuils réels diffèrent, par exemple 5 mmHg fixe sur un Dräger Julian.',
    note: 'Aucune source ouverte n’indique un seuil de 3 mmHg. Un cas clinique qui définirait la réinhalation au-delà de 2 mmHg (PMID 10754643) n’a pas pu être ouvert et n’est pas cité.',
  },
  'm1-sfar-reserve': {
    claim: 'Vérification SFAR : contenu de la bouteille de réserve (L) = contenance gravée × pression en bars ; la remplacer dès qu’il reste 150 L ou moins, puis la refermer et vérifier que la pression se maintient.',
    note: 'Le texte SFAR date de 1994.',
  },
  'm1-leak-test': {
    claim: 'SFAR (citant l’ancienne norme ISO 5358) : fuite du système d’alimentation en gaz frais ≤ 50 mL/min à 30 cmH2O. En anesthésie à faible débit, une fuite du système anesthésique jusqu’à 100–200 mL/min à 30 cmH2O est tolérée chez l’adulte.',
    note: 'L’ISO 5358 a été remplacée par l’ISO 80601-2-13 (payante, non consultée) : la limite ISO actuelle n’est pas vérifiée.',
  },
  'm1-alarm-mix': {
    claim: 'Vérification SFAR : l’analyseur lit 21 ± 2 % à l’air et plus de 90 % en O2 pur ; régler l’alarme basse à 40 % et afficher O2 2 L/min + N2O 4 L/min (≈ 33 % d’O2) : l’alarme doit sonner.',
    note: '≈ 33 % est un calcul (2/6), non écrit par la SFAR. Sans N2O, ce test ne peut pas être fait tel quel.',
  },
  'm1-asa-2008': {
    claim: 'Vérification ASA 2008 : 15 items chaque jour (les items 2, 4, 7, 11, 12, 13, 14 et 15 avant chaque patient). Item 6 : pressions des réseaux ≥ 50 psig.',
    note: 'Item 6 corrigé de ≈ 50 à ≥ 50 psig. Le PDF de l’ASA n’était pas accessible ; vérifié dans l’article du groupe de travail. Intitulés paraphrasés.',
  },
  'm1-gas-colours': {
    claim: 'Couleurs des bouteilles de gaz médicaux : ISO 32 (O2 blanc, N2O bleu, air blanc + noir) ; États-Unis, 21 CFR 201.328 (O2 vert, air médical jaune, N2O bleu).',
    note: 'Couleurs des bouteilles uniquement.',
  },
  'm1-gas-colours-csa': {
    claim: 'Couleurs canadiennes (CSA Z7396.1) et couleurs des canalisations de vide et d’évacuation (SEGA/WAGD).',
    note: 'Les normes CSA sont payantes et aucune source libre n’a été trouvée ; le vide et l’évacuation restent signalés « non vérifiés » dans le code.',
  },
  'm1-mapleson': {
    claim: 'Efficacité des systèmes de Mapleson : en ventilation spontanée A > D/E/F > C > B ; en ventilation contrôlée D/E/F > B > C > A.',
  },
  'm1-flow-tints': {
    claim: 'Rubans de gaz 3D dans le circuit : bleu pour l’oxygène, rouge pour le CO₂, teinte de l’agent après l’évaporateur, CO₂ retiré après l’absorbeur sauf si la chaux est épuisée. La vitesse des pulsations suit le débit ; une valve bloquée montre un reflux.',
  },
  'm1-soda-lime-indicator': {
    claim: 'L’indicateur de la chaux vire au violet à mesure qu’elle s’épuise, à partir de l’entrée des gaz. Changer l’absorbant selon le CO₂ inspiré, pas sur la seule couleur.',
  },

  // ── M2 ─────────────────────────────────────────────────────────────
  'm2-capno-shapes': {
    claim: 'Ligne de base du capnogramme surélevée = réinhalation ; montée inclinée = obstruction expiratoire ; encoche de curare = effort spontané.',
  },
  'm2-etco2-normal': {
    claim: 'EtCO2 normale d’environ 35–45 mmHg.',
    note: 'Revue narrative, pas une norme.',
  },
  'm2-low-flow-fio2': {
    claim: 'En bas débit, la FiO2 devient inférieure à la fraction d’O2 du gaz frais car le patient continue de consommer de l’O2.',
  },

  // ── M3 ─────────────────────────────────────────────────────────────
  'm3-mac': {
    claim: 'CAM dans l’O2 (adulte) : sévoflurane 2,1 % (40 ans), desflurane 6,0 % (45 ans), isoflurane 1,15 % (44 ans), halothane 0,76 % (42 ans), enflurane 1,68 % (âge non précisé).',
    note: 'Corrigé le 27/11/2026 : sévoflurane était à 2,0, halothane à 0,75, enflurane à 1,7.',
  },
  'm3-blood-gas': {
    claim: 'Coefficient sang/gaz à 37 °C : sévoflurane 0,63–0,69 (simulateur 0,65), desflurane 0,424, isoflurane 1,43, halothane 2,5, enflurane 1,91.',
    note: 'Corrigé le 27/11/2026 : desflurane était à 0,45, halothane à 2,4.',
  },
  'm3-svp': {
    claim: 'Pression de vapeur saturante à 20 °C : sévoflurane 157, desflurane 669, isoflurane 238, halothane 243, enflurane 175 mmHg.',
    note: 'La notice canadienne 2012 de l’enflurane donne 180 mmHg.',
  },
  'm3-brain-blood': {
    claim: 'Coefficient cerveau/sang (tissu humain) : desflurane 1,29, isoflurane 1,57, sévoflurane 1,70, halothane 1,94.',
    note: 'Corrigé le 27/11/2026 : isoflurane était à 2,6, halothane à 2,9.',
  },
  'm3-tissue-partitions': {
    claim: 'Coefficients muscle/sang et graisse/sang de tous les agents, et cerveau/sang de l’enflurane.',
    note: 'Yasuda 1989 a mesuré muscle et graisse, mais les valeurs ne sont que dans le texte intégral payant ; l’enflurane n’y est pas étudié. Valeurs de manuel, toujours signalées.',
  },
  'm3-liquid-data': {
    claim: 'Densité du liquide (g/mL) : sévoflurane 1,52, desflurane 1,465, isoflurane 1,50 (1,496 à 25 °C), halothane 1,875 (1,872–1,877), enflurane 1,52 (1,517 à 25 °C).',
    note: 'Corrigé le 27/11/2026 : halothane était à 1,86.',
  },
  'm3-vapour-yield': {
    claim: 'Vapeur produite par mL de liquide à 20 °C : sévoflurane 183, desflurane 210, isoflurane 195, halothane 228, enflurane 198 mL (modèle du simulateur : densité ÷ masse molaire × 24,06 L/mol).',
    note: 'Aucune notice ne donne ce chiffre ; calculé à partir de la densité et de la masse molaire.',
  },
  'm3-iso5360-colours': {
    claim: 'Codes couleur des agents (ISO 5360) : halothane rouge, enflurane orange, isoflurane violet, desflurane bleu, sévoflurane jaune. Les couleurs à l’écran approchent les références Munsell.',
    note: 'Vérifié dans l’édition 1993 ; l’édition 2016 est payante. Sévoflurane lu via sa référence Munsell (6,25Y, un jaune).',
  },
  'm3-gwp-ar6': {
    claim: 'PRG à 100 ans (GWP100, valeurs IPCC AR6) : des 2590, iso 539, sévo 195, N2O 273.',
    note: 'Lu dans le règlement UE ; le tableau de l’IPCC lui-même (AR6 WG1 Table 7.SM.7) a refusé l’accès automatisé.',
  },
  'm3-gwp-andersen': {
    claim: 'PRG à 100 ans (Sulbaek Andersen 2012, J Phys Chem A) : isoflurane 510, desflurane 2540, sévoflurane 130.',
    note: 'Article complet payant ; vérifié dans le résumé des auteurs. L’article BJA 2010 du même groupe donnait d’autres valeurs (desflurane 1620, sévoflurane 210) : ne pas les mélanger.',
  },
  'm3-eu-desflurane': {
    claim: 'Règlement (UE) 2024/573, art. 13(8) : desflurane interdit à partir du 1er janvier 2026, sauf lorsqu’il est strictement nécessaire et qu’aucun autre anesthésique ne peut être utilisé pour des raisons médicales ; l’établissement conserve la justification.',
  },
  'm3-misfill': {
    claim: 'Mauvais liquide dans un vaporisateur à dérivation variable : la concentration délivrée suit le rapport PVS/(Patm−PVS) ; de l’halothane dans un vaporisateur d’isoflurane donne un % similaire mais davantage de CAM.',
    note: 'Modèle du simulateur dérivé de la physique ; à vérifier dans un ouvrage de physique des vaporisateurs.',
  },
  'm3-compartments': {
    claim: 'Modèle de captation : circuit, poumon, cœur, cerveau, rein, foie, muscle, graisse, tissus peu perfusés ; débits et volumes mis à l’échelle selon W^0,75 / W.',
    note: 'Structure et paramètres sont des choix du simulateur. Le résultat est vérifié par rapport à des données mesurées : voir m3-fafi-yasuda.',
  },
  'm3-fafi-yasuda': {
    claim: 'FA/FI après 30 min de concentration inspirée constante : sévoflurane 0,85, isoflurane 0,73 (volontaires). Le simulateur donne 0,865 et 0,731.',
    note: 'Vérifié automatiquement par npm run sanity (tolérance ±0,06).',
  },
  'm3-second-gas': {
    claim: 'Effet second gaz : la captation précoce du N2O augmente le FA/FI de l’halogéné.',
    note: 'Sens de l’effet correct ; son amplitude est un choix du simulateur.',
  },
  'm3-prices': {
    claim: 'Coût des médicaments par mL en MAD/EUR/CAD/FCFA.',
    note: 'Non sourcé ; étiqueté « illustratif » dans l’interface.',
  },

  // ── M4 ─────────────────────────────────────────────────────────────
  'm4-marsh': {
    claim: 'Propofol Marsh (jeu adulte) : V1 0,228 L/kg, k10 0,119, k12 0,112, k13 0,0419, k21 0,055, k31 0,0033 /min.',
    note: 'Certains logiciels utilisent k12 = 0,114 ; l’article donne 0,112.',
  },
  'm4-marsh-ke0': {
    claim: 'ke0 de Marsh 0,26 /min (valeur du Diprifusor ; ne figure pas dans Marsh 1991).',
    note: 'Aucune source primaire du ke0 du Diprifusor n’a encore été ouverte.',
  },
  'm4-schnider-ke0': {
    claim: 'ke0 du propofol selon Schnider : 0,456 /min.',
  },
  'm4-schnider': {
    claim: 'Équations de covariables de Schnider (propofol) : V1 4,27 L, V2 18,9 − 0,391(âge − 53) L, V3 238 L, CL1 1,89 + 0,0456(P − 77) − 0,0681(MM − 59) + 0,0264(T − 177), CL2 1,29 − 0,024(âge − 53), CL3 0,836 L/min.',
    note: 'Schnider 1998 est payant : seul le résumé a été ouvert. Trois sources secondaires (tivatci, PyTCI, Westover 2015) concordent exactement avec le code. Les planchers Math.max sont des garde-fous du simulateur.',
  },
  'm4-eleveld-ref': {
    claim: 'Individu de référence d’Eleveld 2018 (35 ans, 170 cm, homme de 70 kg, sans médicament associé) : V1 6,28, V2 25,5, V3 273 L ; CL 1,79, Q2 1,75, Q3 1,11 L/min ; ke0 0,146 /min.',
    note: 'Reproduit par le simulateur (npm run sanity), sauf Q2 : les équations complètes donnent 1,83 L/min pour cet individu, car le facteur d’immaturité de Q2 (1 + 1,30(1 − fQ3mat)) n’est pas normalisé à la référence (même résultat dans tivatci). Vérifié sur le texte intégral le 27/11/2026.',
  },
  'm4-eleveld': {
    claim: 'Propofol Eleveld 2018 (artériel ; référence homme 35 ans, 70 kg, 170 cm) : V1 6,28 L × f(P)/f(70), f = P/(P + 33,6) ; V2 25,5 L × P/70 × exp(−0,0156(âge − 35)) ; V3 273 L × MMG/MMGréf (× exp(−0,0138 âge) avec opioïdes) ; CL 1,79 homme / 2,10 femme × (P/70)^0,75 (× exp(−0,00286 âge) avec opioïdes) ; Q2 1,75 et Q3 1,11 L/min avec allométrie, maturation de Q3 et terme d’immaturité de Q2 ; ke0 0,146 × (P/70)^−0,25 ; Ce50 3,08 × exp(−0,00635(âge − 35)) µg/mL.',
    note: 'Corrigé le 27/11/2026 : Q2 et Q3 n’avaient pas leurs termes de maturation (Q2 trop bas de 4,6 % à la référence, Q3 trop haut de 13 % pour l’enfant de 6 ans). La maturation de la clairance reste omise (≈ 1 dès 1 an). Gamma : l’équation de l’article donne 1,47 jusqu’à Ce50 et 1,89 au-delà, mais le tableau 3 les inverse ; le code suit l’équation (à vérifier dans le supplément).',
  },
  'm4-al-sallami': {
    claim: 'Masse maigre d’Al-Sallami, telle que donnée dans Eleveld 2018 : homme [0,88 + 0,12/(1 + (âge/13,4)^−12,7)] × 9270P/(6680 + 216 IMC) ; femme [1,11 − 0,11/(1 + (âge/7,1)^−1,1)] × 9270P/(8780 + 244 IMC). Sert à ajuster le V3 d’Eleveld.',
    note: 'Vérifiée telle qu’imprimée dans les méthodes d’Eleveld 2018 ; l’article original (Clin Pharmacokinet 2015) est en accès fermé.',
  },
  'm4-minto': {
    claim: 'Équations de covariables de Minto (rémifentanil ; âge, masse maigre de James) : V1 5,1 − 0,0201(âge − 40) + 0,072(MM − 55) L ; V2 9,82 − 0,0811(âge − 40) + 0,108(MM − 55) L ; V3 5,42 L ; CL1 2,6 − 0,0162(âge − 40) + 0,0191(MM − 55) ; CL2 2,05 − 0,0301(âge − 40) ; CL3 0,076 − 0,00113(âge − 40) L/min ; ke0 0,595 − 0,007(âge − 40).',
    note: 'Minto 1997 est payant ; le résumé ne donne que le modèle simple. tivatci et PyTCI concordent avec tous les coefficients. Les planchers Math.max et le plancher de 30 kg de masse maigre sont des garde-fous du simulateur.',
  },
  'm4-james-lbm': {
    claim: 'Masse maigre de James : homme 1,1P − 128(P/T)², femme 1,07P − 148(P/T)² (P kg, T cm). D’après la formule elle-même : la masse maigre culmine vers un IMC de 43 (homme) et 36 (femme), puis diminue quand le poids augmente (dérivation du simulateur).',
    note: 'Le rapport James 1976 (HMSO) n’est pas consultable ; Westover 2015 (PMC4517835) cite la même formule. Les pics d’IMC sont un calcul, pas une donnée publiée.',
  },
  'm4-bis-nmb': {
    claim: 'Chez des volontaires éveillés ayant reçu uniquement un bloc neuromusculaire, le BIS est descendu jusqu’à 44 et 47.',
  },
  'm4-eeg-signatures': {
    claim: 'EEG sous propofol : puissance alpha frontale + ondes lentes/delta ; alpha plus faible chez le sujet âgé ; bouffées-suppressions (burst suppression) aux niveaux profonds.',
    note: 'Le profil alpha frontal + ondes lentes est décrit par Purdon 2013 ; les amplitudes du spectre simulé et l’effet de l’âge ne sont pas encore calibrés.',
  },
  'm4-alpha-pain': {
    claim: 'Une nociception non traitée réduit l’alpha frontal (« alpha dropout »).',
    note: 'Nécessite une source primaire avant d’être présenté comme un fait.',
  },
  'm4-2hz-filter': {
    claim: 'Un filtre passe-haut d’affichage à 2 Hz masque les ondes lentes.',
    note: 'Affirmation non vérifiée issue du pack d’origine.',
  },
  'm4-tci-controller': {
    claim: 'Logique du contrôleur d’AIVOC au site effet.',
    note: 'Contrôleur du simulateur, pas un algorithme de pompe commerciale.',
  },

  // ── M5 ─────────────────────────────────────────────────────────────
  'm5-onset-sites': {
    claim: 'Le délai d’action du rocuronium est plus court à l’orbiculaire de l’œil / au corrugateur du sourcil qu’à l’adducteur du pouce.',
  },
  'm5-tof-09': {
    claim: 'Exclure une curarisation résiduelle par un monitorage quantitatif à l’adducteur du pouce ; poursuivre jusqu’à un rapport de TOF > 0,9.',
  },
  'm5-pkpd-kleijn': {
    claim: 'Rocuronium, sugammadex et leur complexe suivent le modèle de population de Kleijn 2011 (tableau 4) : deux compartiments chacun, liaison 1:1 dynamique dans les compartiments centraux (Kd 0,0559 µM, k2 0,034 /min), compartiment d’effet pour le rapport T4/T1 (ke0 0,134 /min, Ce50 1,62 µM, Hill 7,52, E0 1,04) avec élimination dépendant du sugammadex (ks = exp(−3,43) /min/µM).',
    note: 'Tableau 4 vérifié le 28/11/2026. Les équations sont des images dans l’article : le code utilise la forme classique des bilans de masse de la structure décrite. Pharmacocinétique du complexe prise égale à celle du sugammadex ; flux de liaison rapporté au volume central du sugammadex (choix du simulateur).',
  },
  'm5-t1-vega': {
    claim: 'Adducteur du pouce, première réponse : demi-vie de transfert plasma–site d’effet 3,25 min, Ce50 1,24 mg/L, Hill 3,97 (10 adultes, rocuronium 0,3 mg/kg, anesthésie au propofol).',
    note: 'Résumé seulement. Alimenté ici par les concentrations plasmatiques de Kleijn (et non celles de l’étude) ; Ce50 lue en bromure de rocuronium : choix du simulateur.',
  },
  'm5-molar': {
    claim: 'Masses molaires utilisées pour convertir les doses : bromure de rocuronium 609,70 ; sugammadex sodique 2178,01, 100 mg de sugammadex = 108,8 mg de sel de sodium.',
    note: 'Lu par un agent de recherche le 28/11/2026 ; un relecteur doit ouvrir les deux notices.',
  },
  'm5-occupancy': {
    claim: 'L’épuisement (fade) apparaît vers ~75 % d’occupation des récepteurs ; les réponses disparaissent vers 90–95 % (marge de sécurité).',
    note: 'Enseignement classique de Paton & Waud ; les courbes de correspondance sont des choix du simulateur.',
  },
  'm5-sugammadex-doses': {
    claim: 'Sugammadex (adulte) : 4 mg/kg si la récupération a atteint au moins 1–2 PTC ; 2 mg/kg à la réapparition de T2 ; 16 mg/kg pour une décurarisation immédiate (étudiée 3 min après rocuronium 1,2 mg/kg). Obèse : dose calculée sur le poids réel.',
  },
  'm5-sugammadex-mechanism': {
    claim: 'Le sugammadex forme un complexe 1:1 avec le rocuronium (ou le vécuronium) dans le plasma ; la baisse du rocuronium libre plasmatique crée un gradient de concentration qui fait sortir le rocuronium de la jonction neuromusculaire, ce qui réduit la quantité disponible pour les récepteurs nicotiniques. Une assistance ventilatoire est nécessaire jusqu’au retour d’une ventilation spontanée adéquate.',
    note: 'La notice ne nomme pas le plasma ; Kleijn 2011 le fait. La vue 3D place donc les anneaux dorés dans un capillaire. La vitesse de liaison du module est un modèle du simulateur.',
  },
  'm5-sugammadex-renal': {
    claim: 'Sugammadex non recommandé en cas d’insuffisance rénale sévère, y compris en dialyse (clairance de la créatinine < 30 mL/min).',
  },
  'm5-ptc-spacing': {
    claim: 'La stimulation tétanique potentialise les réponses suivantes : il faut espacer les PTC. Le standard de recherche GCRP 2023 sépare les mesures de PTC d’au moins 2 minutes ; le simulateur utilise 2 min.',
    note: 'Corrigé le 27/11/2026 (était 6 min). Standard de recherche, pas une règle clinique.',
  },
  'm5-recurarization': {
    claim: 'Un sugammadex sous-dosé (p. ex. un flacon fixe de 200 mg chez un patient corpulent avec un bloc profond) peut permettre une recurarisation.',
    note: 'Les constantes cinétiques sont des choix du simulateur.',
  },

  // ── M6 ─────────────────────────────────────────────────────────────
  'm6-sono-anatomy': {
    claim: 'Coupe sus-claviculaire, coronale oblique : artère subclavière, première côte, plèvre et plexus dans la même image ; plexus latéral/superficiel à l’artère, en amas de nodules hypoéchogènes ; première côte et plèvre en profondeur.',
    note: 'Clavicule, côtes, artère et veine subclavières, ainsi que les muscles scalènes antérieur, moyen et postérieur, sterno-cléido-mastoïdien et omo-hyoïdien (ajoutés le 2026-12-05) sont de vrais maillages BodyParts3D ; les troncs du plexus, leur position et le dôme pleural sont schématiques (absents de l’archive). La coupe suit Yadav 2016 (PMC4784208, texte intégral ouvert le 2026-12-05 : coupe coronale oblique ; artère « au-dessus de la première côte hyperéchogène » ; artère, côte, plèvre et plexus visibles ensemble avant de piquer). Nodules hypoéchogènes : Yang 1998, AJR 171:1631 (PMID 9843302, résumé lu le 2026-12-05). Choix du simulateur (2026-12-05) : sonde tournée de 18° depuis le petit axe de l’artère vers la clavicule et placée 8 mm en dedans du point où l’artère touche la côte, pour que le faisceau ne longe pas la diaphyse costale ; dôme pleural placé dans la courbe de la première côte, son sommet juste sous l’artère (le plus grand dôme sans aucun sommet d’os ni de vaisseau). Dans ce modèle, l’artère est alors à côté de la côte, pas dessus.',
  },
  'm6-sono-pleura-rib': {
    claim: 'On distingue la côte de la plèvre par ce qui est en dessous : la côte projette une ombre acoustique noire ; la ligne pleurale, ligne horizontale brillante, montre le glissement pleural (va-et-vient à la ligne pleurale, qui s’étend en dessous) et des lignes A (répétitions horizontales de la ligne pleurale).',
    note: 'Texte intégral ouvert le 2026-12-05 (Lichtenstein 2014, Ann Intensive Care 4:1, PMC3895677) : ombres costales sous les côtes ; ligne pleurale horizontale hyperéchogène ; glissement = mouvement de va-et-vient à la ligne pleurale ; lignes A = répétitions horizontales de la ligne pleurale. Le simulateur dessine le glissement comme un grain mobile discret sous la plèvre (amplitude, décroissance et période respiratoire de 4 s illustratives).',
  },
  'm6-anatomy-meshes': {
    claim: 'Les formes des os et des vaisseaux proviennent du modèle BodyParts3D d’homme adulte (côté droit).',
    note: 'Un seul corps d’homme adulte : les vrais patients diffèrent en taille et en position.',
  },
  'm6-us-physics': {
    claim: 'L’image en mode B est calculée : réflexion R = ((Z2 − Z1)/(Z2 + Z1))² à chaque interface, atténuation en dB/cm/MHz, speckle, compensation gain-temps, compression logarithmique. Le cône d’ombre osseux, la ligne pleurale, les lignes A et le renforcement postérieur derrière les vaisseaux découlent de ces règles.',
    note: 'Modèle du simulateur. Les valeurs d’impédance, d’atténuation et de diffusion sont des chiffres typiques de manuels saisis de mémoire ; les règles des lignes A, des réflecteurs forts et du glissement pleural sont des simplifications. Diffusion nerveuse basse avec écho de gaine brillant, pour des troncs hypoéchogènes (2026-12-05). Speckle par modèle de convolution (diffuseurs aléatoires ⊗ réponse impulsionnelle de la sonde, puis enveloppe), démarche décrite par Gao 2009 (doi:10.1109/TUFFC.2009.1051, résumé lu) ; largeurs de faisceau, texture de la graisse et du muscle, écho spéculaire selon l’angle de l’interface et arrondi des contours de vaisseaux (maillages anatomiques facettés) sont des choix du simulateur (2026-12-05). Atténuation du muscle proche de celle des tissus mous (0,7 dB/cm/MHz), pour qu’un scalène épais ne projette pas de bande sombre jusqu’à la plèvre (choix du simulateur, 2026-12-05).',
  },
  'm6-doppler-angle': {
    claim: 'Le Doppler ne mesure que la composante de la vitesse le long du faisceau (Δf = 2·f0·v·cos θ / c) : maximale à 0°, nulle à 90° ; un vaisseau coupé exactement en petit axe n’affiche aucune couleur.',
    note: 'Texte intégral ouvert le 2026-11-27 : équation (2) avec cos θ ; à 90°, pas de décalage Doppler. La convention rouge = vers la sonde / bleu = s’éloigne (BART) est la convention d’affichage habituelle, inversable sur l’appareil ; elle ne provient pas de cet article.',
  },
  'm6-doppler-flow': {
    claim: 'Aspect du Doppler couleur : artère subclavière pulsatile et latérale (vers le bras), veine subclavière plus lente, phasique et médiale ; le filtre de paroi supprime les flux lents ; flux plus lent près de la paroi.',
    note: 'Modèle du simulateur. Vitesses en unités d’affichage, sans chiffre ; flux pris parallèle à l’axe de l’artère au niveau de la 1re côte ; repliement (aliasing) non modélisé ; seules l’artère et la veine subclavières sont colorées.',
  },
  'm6-injection-pressure': {
    claim: 'Pression d’ouverture à l’injection : pointe à 1 mm d’une racine du plexus brachial, pic moyen 8,2 ± 2,4 psi ; au contact aiguille-nerf, 20,9 ± 3,7 psi. Un seuil de 15 psi a détecté le contact dans 35 injections sur 36 (bloc interscalénique, 16 patients). Le simulateur affiche ~8,2 psi à distance du nerf et ~20,9 psi au contact ou en intraneural, et alerte à partir de 15 psi.',
    note: 'Racines en interscalénique, transposées ici aux troncs supraclaviculaires par analogie. La pression par zone de la pointe est un modèle du simulateur (moyennes fixes de l’étude), pas une simulation de pression ; le contact osseux affiche aussi la valeur haute (règle du simulateur).',
  },
  'm6-needle-record': {
    claim: 'Les incidents d’aiguille (ponction artérielle ou veineuse, plèvre franchie, pointe intraneurale, contact osseux, injection intravasculaire ou à haute pression) restent inscrits au relevé après le retrait ; l’anesthésique reste où il a été injecté, et une injection dans un vaisseau ne laisse aucun dépôt visible.',
    note: 'Règles du simulateur pour le débriefing (audit F11, F32). Forme du dépôt : ellipsoïde 2a × a × a contenant le volume, allongé le long de l’artère ; la dynamique de diffusion n’est pas modélisée.',
  },
  'm6-perineural-feedback': {
    claim: 'Repère vert quand la pointe est à ~2 mm d’un tronc du plexus ET dans le plan de l’image (élévation ≤ ~0,6 mm, règle du simulateur) ; alerte orange si la pointe est près du plexus mais hors de l’image (et quand l’anesthésique local s’y étale), avec le principe : aiguille visible en entier, aspirer, petits volumes, sans résistance.',
    note: 'Repère pédagogique sur un plexus schématique : ce n’est pas une zone cible validée et jamais une garantie de bloc sûr ou efficace. La distance de 2 mm est illustrative. Profondeur : Yadav 2016 (PMC4784208) rapporte une poche du coin à 1,7 ± 0,8 cm ; l’artère du modèle est à 1,8 cm (m6-sono-anatomy reste illustratif).',
  },
  'm6-anisotropy': {
    claim: 'L’aiguille n’est brillante que lorsqu’elle est presque perpendiculaire au faisceau ; une inclinaison de la sonde la fait disparaître.',
    note: 'Modèle du simulateur : la brillance diminue selon exp(−(angle/32°)²) et avec la distance à une coupe de ~1,4 mm ; les deux constantes sont illustratives.',
  },
  'm6-vein-compress': {
    claim: 'La pression de la sonde écrase une veine perméable ; l’artère reste ronde, pulsatile et incompressible. En hypotension profonde (PAS < 60 mmHg), l’artère peut aussi s’écraser : vérifier au Doppler couleur en cas de doute.',
  },
  'm6-last-lipid': {
    claim: 'LAST : émulsion lipidique à 20 %. Plus de 70 kg : bolus ~100 mL en 2–3 min, perfusion ~250 mL en 15–20 min. Moins de 70 kg : bolus ~1,5 mL/kg en 2–3 min, perfusion ~0,25 mL/kg/min. Instable : répéter le bolus, doubler la perfusion. Poursuivre ≥ 15 min après stabilisation ; max 12 mL/kg. Adrénaline : commencer à ≤ 1 µg/kg ; éviter vasopressine, bêtabloquants, inhibiteurs calciques, anesthésiques locaux.',
    note: 'L’ASRA indique que la check-list est en cours de révision, mise à jour attendue début 2027. Le texte antérieur indiquait 200–250 mL et le poids idéal ; corrigé selon la formulation de la check-list. PDF de la check-list relu le 2026-11-27 : l’adrénaline est ≤ 1 µg/kg (était écrit < 1). 2026-12-04 : la couche texte du PDF indique « Start with <1 mcg/kg » ; la salle de crise dit « moins de 1 µg/kg », ce qui respecte les deux lectures.',
  },
  'm6-pv-loops': {
    claim: 'Les boucles pression–volume (normale, rétrécissement aortique, insuffisance aortique, rétrécissement mitral, insuffisance mitrale) sont calculées par un ventricule à élastance variable dans le temps, des valves de type orifice et un Windkessel à 3 éléments.',
    note: 'Modèle du simulateur. Les concepts sont sourcés (élastance : Suga 1973 ; Windkessel : Westerhof 2009) ; les valeurs des paramètres (Ees 3,0, surfaces valvulaires, R, C) sont ajustées à la main sur des valeurs adultes typiques et ne proviennent pas de ces articles.',
  },
  'm6-elastance-concept': {
    claim: 'Le rapport pression/volume télésystolique (élastance) est largement indépendant de la charge et augmente avec l’inotropisme.',
    note: 'Étude chez le chien ; résumé non disponible sur PubMed, affirmation fondée sur le titre. Le texte intégral doit être vérifié par un relecteur.',
  },
  'm6-windkessel': {
    claim: 'Postcharge modélisée par un Windkessel à 3 éléments (impédance caractéristique + résistance périphérique + compliance).',
  },
  'm6-shock-matrix': {
    claim: 'Agents de première ligne selon le choc : anaphylaxie, adrénaline (vasoconstricteur, inotrope, inhibe l’activation mastocytaire) ; choc septique, cristalloïdes puis noradrénaline, avec ajout de vasopressine si les doses de noradrénaline augmentent ; hémorragie, arrêter le saignement et transfuser, noradrénaline seulement transitoire si les cibles d’hypotension permissive ne sont pas atteintes.',
    note: 'La ligne « choc cardiogénique » (inotrope selon le contexte) n’a pas été vérifiée dans une recommandation.',
  },

  // ── M7 ─────────────────────────────────────────────────────────────
  'm7-anatomy-meshes': {
    claim: 'Les vertèbres T4–T9, L2–L5, le sacrum et les disques sont de vrais maillages BodyParts3D ; le contact osseux est détecté par lancer de rayons (ray-casting) de l’aiguille sur ces maillages.',
    note: 'Un seul homme adulte en position debout ; le canal rachidien est mesuré à partir de ces os.',
  },
  'm7-shingling': {
    claim: 'Au niveau thoracique moyen, les épineuses sont très inclinées : une aiguille médiane guidée par la pointe de l’épineuse bute souvent sur l’os, on préfère en général un abord paramédian ; en lombaire, elles sont presque horizontales.',
    note: 'Partie thoracique sourcée ; la partie lombaire est sous-entendue, pas écrite, dans les sources ouvertes. La géométrie découle aussi des maillages réels (npm run sanity).',
  },
  'm7-paramedian': {
    claim: 'Abord paramédian : point d’entrée à environ 1 cm en dehors et 1 cm sous l’épineuse (lombaire et thoracique), aiguille orientée d’environ 10–15° vers la ligne médiane (simulateur 12°) ; toucher la lame puis glisser au-dessus de son bord supérieur dans le ligament jaune. Distances et angles varient selon les sources et la morphologie.',
    note: 'Corrigé le 27/11/2026 : l’entrée thoracique est aussi 1 cm plus bas ; angle médial donné en fourchette.',
  },
  'm7-depths': {
    claim: 'La profondeur peau–espace péridural est calculée le long de l’aiguille ; avec 15 mm de tissus mous en regard des apophyses épineuses, le trajet L3–L4 par défaut atteint l’espace péridural à ~44 mm. Référence : médiane 4,7 cm (L3–4 : 4,93 cm) chez 1000 parturientes.',
    note: 'La valeur publiée sert de comparaison ; la profondeur simulée dépend du curseur de tissus mous et de l’anatomie du modèle.',
  },
  'm7-soft-tissue-dims': {
    claim: 'Tissus mous placés à partir du canal mesuré : ligament jaune 4 mm (lombaire) / 2,5 mm (thoracique), espace péridural postérieur 5 / 3 mm, demi-largeur du sac dural 8 / 7 mm, moelle 9 × 7 mm.',
    note: 'VERIFY : à comparer à des mesures IRM/cadavériques. Absent de l’archive anatomique.',
  },
  'm7-flexion': {
    claim: 'La flexion ajoute jusqu’à 6° par segment mobile lombaire et 2° par segment thoracique, en faisant pivoter chaque vertèbre autour de son disque ; cela ouvre les fenêtres interlamaires.',
    note: 'Le centre de rotation et les amplitudes sont des simplifications.',
  },
  'm7-lor': {
    claim: 'La résistance à l’injection est forte dans le ligament jaune et chute brutalement à l’entrée dans l’espace péridural (perte de résistance). Elle peut être faussement positive (ex. espace paravertébral). Les résistances affichées (0–100) sont illustratives.',
    note: 'Énoncé qualitatif sourcé ; l’échelle 0–100 est celle du simulateur.',
  },
  'm7-fluoro': {
    claim: 'Image de l’amplificateur de brillance = projection de Beer–Lambert (I = exp(−Σ μ·L)) des mêmes maillages depuis une source ponctuelle située à 0,6 m ; dense = sombre.',
    note: 'Modèle du simulateur ; les coefficients d’atténuation sont illustratifs, non calibrés pour une tension de tube.',
  },

  // ── M8 ─────────────────────────────────────────────────────────────
  'm8-bronchus-lengths': {
    claim: 'Longueur de la bronche souche : homme 49 ± 8 mm à gauche / 19 ± 6 mm à droite ; femme 44 ± 7 / 15 ± 5 mm. Utilisée pour l’anatomie « Homme moyen / Femme moyenne » (le trajet 3D est remis à l’échelle à ces longueurs). « Bronche souche gauche courte » utilise 38 mm.',
    note: 'La variante « courte » à 38 mm est un choix pédagogique sous le seuil de 40 mm de Yao 2019.',
  },
  'm8-margin': {
    claim: 'Marge de sécurité d’une DLT gauche = longueur de la bronche souche gauche − 30 mm (bord proximal du ballonnet gauche → extrémité de la lumière gauche) ; en moyenne 16–19 mm.',
  },
  'm8-dlt-depth': {
    claim: 'Profondeur moyenne d’une DLT gauche : 29 cm pour une taille de 170 cm ; ±1 cm par tranche de 10 cm de taille, avec le bord supérieur du ballonnet bronchique juste sous la carène. Le simulateur place le bord supérieur du ballonnet 5 mm sous la carène à cette profondeur.',
    note: 'Le décalage de 5 mm utilisé pour calibrer la distance incisives–carène est un choix du simulateur.',
  },
  'm8-roll-shift': {
    claim: 'Le passage du décubitus dorsal au décubitus latéral fait reculer la DLT de 6,3 ± 5,5 mm (orifice trachéal ↔ carène ; 2,4 ± 3,6 mm côté bronchique) ; > 5 mm dans 48 % des cas. Migration par défaut 6,3 mm, réglable de 0 à 20 mm.',
    note: 'Le simulateur déplace toute la sonde en bloc de la valeur mesurée côté trachéal.',
  },
  'm8-short-lmb': {
    claim: 'Une bronche souche gauche < 40 mm est associée à une désaturation pendant la ventilation unipulmonaire (OR 8,087).',
  },
  'm8-left-preferred': {
    claim: 'Les DLT gauches sont préférées car leur marge de sécurité est beaucoup plus large que celle des sondes droites (origine de la bronche lobaire supérieure droite proche de la carène).',
  },
  'm8-alveolar-ventilation': {
    claim: 'À l’équilibre : PaCO2 = K × VCO2 / VA, avec K = 863 (VCO2 et VA en L/min ; on écrit 0,863 si la VCO2 est en mL/min). VA = ventilation-minute moins la ventilation de l’espace mort.',
    note: 'La source écrit la PCO2 alvéolaire, prise comme substitut de la PaCO2. La forme en 0,863 est une conversion d’unités. Dans le simulateur, l’espace mort est seulement anatomique ; la VCO2 de 200 mL/min est une valeur du simulateur.',
  },
  'm8-severinghaus': {
    claim: 'SaO2 à partir de la PaO2 : S = 1 / (23400 / (PO2³ + 150·PO2) + 1).',
  },
  'm8-gas-exchange': {
    claim: 'PaO2 = équation des gaz alvéolaires (PB 760, PH2O 47, PaCO2 40, R 0,8) + mélange par le shunt : CaO2 = Cc′O2 − Qs/Qt · VO2/Qt, avec Hb 13,5 g/dL, VO2 250 mL/min, Qt 5 L/min, shunt de base 5 %.',
    note: 'Modèle du simulateur construit à partir d’équations de manuels ; Hb, VO2, Qt et le shunt de base de 5 % sont des valeurs illustratives fixes.',
  },
  'm8-perfusion': {
    claim: 'Perfusion lobaire ∝ taille du lobe ; le décubitus latéral pondère le poumon déclive ×1,4 et le poumon supérieur ×0,75 ; la vasoconstriction pulmonaire hypoxique (HPV) supprime jusqu’à 80 % du débit vers un lobe non ventilé (curseur 0–100 %).',
    note: 'Le sens des effets est classique (Lumb & Slinger 2015, doi:10.1097/ALN.0000000000000569) ; les pondérations ne sont pas des valeurs mesurées.',
  },
  'm8-lobe-share': {
    claim: 'Taille des lobes = volume de l’enveloppe convexe de l’arbre bronchique segmentaire de chaque lobe dans le spécimen 3D (LSD 13 %, LMD 8 %, LID 28 %, LSG 23 %, LIG 28 %).',
    note: 'Dérivé des voies aériennes d’un seul spécimen, pas de volumes pulmonaires.',
  },
  'm8-mechanics': {
    claim: 'Volume contrôlé, débit carré, I:E 1:2 : Pplat = PEP + VT / C (C 50 mL/cmH2O pour les deux poumons, partagée entre les lobes ventilés) ; Ppic ajoute la chute de pression dans la lumière (la plus grande des valeurs de Poiseuille et de Blasius) et une résistance des voies aériennes de 5 cmH2O/L/s ÷ perméabilité² ; limite de pression 60 cmH2O.',
    note: 'La compliance, la résistance et la longueur de la lumière (0,38 m) sont illustratives.',
  },
  'm8-cuff': {
    claim: 'Ballonnet bronchique : manchon de 15 mm, V = π/4 (D² − d0²) L ; étanche lorsque son diamètre libre atteint celui de la bronche ; la pression augmente de 1 cmH2O par 0,04 mL au-delà du contact ; > 30 cmH2O signalé.',
    note: 'La longueur du ballonnet, sa compliance et l’espacement de 45 mm entre le ballonnet et l’orifice trachéal sont illustratifs.',
  },
  'm8-dlt-od': {
    claim: 'Diamètre externe de la sonde double lumière = Fr / 3 : 35/37/39/41 Fr = 11,7/12,3/13,0/13,7 mm.',
    note: 'Shiley donne un seul diamètre interne limitant par taille : 4,8/5,1/5,3/5,4 mm.',
  },
  'm8-lumen-sizes': {
    claim: 'Diamètres internes par lumière (trachéale 4,5/4,7/4,9/5,4, bronchique 4,3/4,5/4,7/4,8 mm) et diamètre externe du segment bronchique (9,5/10,0/10,1/10,6 mm), utilisés pour la résistance des lumières et la sonde 3D.',
    note: 'Les fabricants ne publient pas de diamètres séparés par lumière ; les dimensions varient selon la marque. Hegland 2019 a mesuré 9,0–11,2 mm pour le segment bronchique.',
  },
  'm8-anatomy': {
    claim: 'Voies aériennes 3D : trachée, bronches souches, lobaires et segmentaires BodyParts3D d’un homme adulte ; lignes centrales, calibres, carène et orifices lobaires mesurés sur les maillages (trachée 110 mm, bronche souche gauche 62 mm, orifice lobaire supérieur droit à 25–34 mm de la carène).',
    note: 'Mesures d’un seul spécimen. La longueur de la trachée est proche de la moyenne masculine de 109,5 ± 8,9 mm (Adhikari 2025, doi:10.1186/s13037-025-00450-2).',
  },
  'm8-scope-optics': {
    claim: 'Image du bronchoscope : objectif grand-angle 120° (fisheye équidistant), lumière à l’extrémité avec décroissance en inverse du carré de la distance, anneaux cartilagineux espacés de 4,2 mm, absents sur la paroi membraneuse postérieure ; la SpO2 suit la PaO2 avec un retard de 30 s.',
    note: 'Choix de rendu ; l’espacement des anneaux et le retard de la SpO2 ne sont pas des valeurs mesurées.',
  },

  // ── M9 ─────────────────────────────────────────────────────────────
  'm9-dynamics': {
    claim: 'Dans les scénarios de crise, les signes vitaux tendent de façon exponentielle (constantes de temps 20–240 s) vers des cibles scriptées : sans traitement → dégradation, étapes conformes aux recommandations → amélioration.',
    note: 'Formes pédagogiques, pas des évolutions temporelles mesurées. Seules les étapes et les doses proviennent des recommandations.',
  },
  'm9-last-steps': {
    claim: 'LAST : appeler à l’aide, apporter le kit LAST, envisager d’alerter l’équipe de CEC, envisager tôt l’émulsion lipidique. Convulsions : assurer la liberté des voies aériennes, benzodiazépine préférée ; si seul le propofol est disponible, petites doses (p. ex. par paliers de 20 mg). Une fois stable, surveiller 2 h après une convulsion et 4–6 h après une instabilité cardiovasculaire.',
    note: '« Arrêter l’injection » ne figure pas sur la check-list et n’est pas utilisé comme étape.',
  },
  'm9-fr-last-ac': {
    claim: 'Aide cognitive SFAR, intoxication aux anesthésiques locaux de l’adulte : appel à l’aide et arrêt de l’injection d’AL ; dans tous les cas, dès la suspicion : arrêt de la chirurgie, FiO₂ = 1 (intubation si arrêt cardiaque ou état de mal convulsif), émulsion lipidique à 20 % en bolus de 100 mL en 2 à 3 min au-dessus de 70 kg (1,5 mL/kg en dessous), répété après 5 min si l’hémodynamique reste instable (3 bolus au plus), puis perfusion de 250 mL en 15 à 20 min au-dessus de 70 kg (0,25 mL/kg/min en dessous), 0,5 mL/kg/min si instable, poursuivie au moins 10 min après le retour à l’équilibre, dose cumulée maximale 12 mL/kg (800 mL pour 70 kg) ; dosage du toxique (tube sec) ; déclaration de l’événement indésirable. Convulsions prolongées : benzodiazépines (éviter le propofol). Arrêt : réanimation prolongée (plus d’une heure), adrénaline titrée en débutant à 50 µg, amiodarone seule en cas d’arythmie ventriculaire, ECMO si arrêt réfractaire. Surveillance d’au moins 2 heures (convulsions) à 6 heures (arrêt). Alternative : Médialipide 20 % 6 à 9 mL/kg en bolus en 2 à 3 min.',
  },
  'm9-fr-acr-fv-ac': {
    claim: 'Aide cognitive SFAR, arrêt cardiaque sur TV ou FV au bloc (hors chirurgie cardiaque) : confirmer par l’absence de pouls, l’effondrement de la capnie ou une PAS < 50 mmHg brutale et résistante aux traitements ; débuter les compressions (100 à 120/min, 5 à 6 cm, rotation toutes les 2 min), appeler à l’aide et approcher le défibrillateur ; désigner un team leader, noter l’heure, arrêter la chirurgie si la cause n’est pas chirurgicale, arrêter les médicaments non nécessaires ; intubation avec capnographie ; vérifier les accès veineux (intra-osseuse si besoin) ; choc électrique externe de 200 J dès que possible, réévaluation du rythme toutes les deux minutes, 200 J toutes les deux minutes tant que le rythme reste choquable ; après le 3e choc, adrénaline 1 mg toutes les 3 à 5 min et amiodarone 300 mg, puis 150 mg après le 5e choc (ou lidocaïne 100 mg puis 50 mg) ; relais d’amiodarone 900 mg/j IVSE après retour d’un rythme efficace. Ventilation : FiO₂ 100 %, FR 10/min, Vc 6 à 8 mL/kg, PEP 0 à 5 cmH₂O. Efficacité : PAD > 30 mmHg, EtCO₂ > 25 mmHg. Causes : hémorragie sévère, bradyarythmie, choc septique, anaphylaxie, embolie pulmonaire ou gazeuse, pneumothorax compressif, tamponnade, toxicité des anesthésiques locaux, cause métabolique, erreur médicamenteuse. Arrêt réfractaire : discuter une coronarographie, envisager une ECMO veino-artérielle dès 15 minutes de réanimation.',
  },
  'm9-fr-choc-hemo-ac': {
    claim: 'Aide cognitive SFAR, choc hémorragique per et/ou post-opératoire : appel à l’aide ; priorité : arrêter le saignement (hémostase chirurgicale, compression, radiologie interventionnelle) ; 2 voies veineuses de 14 ou 16 G (intra-osseuse ou centrale en cas d’échec) ; prélèvements (groupe, Rhésus, RAI, NFS, hémostase, fibrinogène, lactate) ; contact avec l’EFS et activation de la procédure locale de transfusion massive ; remplissage par cristalloïdes à l’accélérateur-réchauffeur, oxygène, noradrénaline IVSE pour l’objectif de pression : PAM 60 à 65 mmHg ou PAS ≥ 80 mmHg (hémorragie incontrôlée) ; CGR (en urgence vitale immédiate si besoin), puis précocement selon les objectifs et la vitesse du saignement : ratio PFC/CGR 1/1 à 1/2, plaquettes et fibrinogène (3 g) précoces ; objectifs Hb 7 à 9 g/dL, rTCA < 1,5, TP > 40 %, plaquettes > 50 G/L (100 si hémorragie incontrôlée), fibrinogène ≥ 1,5 à 2 g/L ; acide tranexamique 1 g IV en 10 min puis 1 g IVSE sur 8 h ; récupération peropératoire ; lutter contre l’hypothermie ; calcium ionisé 1,1 à 1,3 mmol/L (chlorure de calcium 1 g IV) ; rFVIIa en dernier recours ; pas de CCP en dehors de la réversion des anticoagulants.',
  },
  'm9-fr-hm-ac': {
    claim: 'SFAR, hyperthermie maligne : suspecter devant une EtCO₂ élevée, une tachypnée, une tachycardie, des marbrures, une hyperthermie, des sueurs, un trismus ou une rigidité, des CPK élevées, une myoglobinurie, une acidose ; éliminer une anesthésie trop légère, une hypoventilation, une insufflation de CO₂ ou une anomalie du circuit, un choc septique et des causes rares. Déclencheurs : halogénés (dont le méthoxyflurane) et succinylcholine. Appel à l’aide, chariot d’urgence, arrêt de la procédure, obtenir le dantrolène ; arrêter les halogénés et relais par propofol ; FiO₂ 100 %, haut débit de gaz frais, hyperventilation (2 à 3 fois la ventilation minute antérieure), filtres à charbon actif si disponibles ; 2e voie veineuse, kaliémie et gaz du sang artériel ; température centrale ; dantrolène 2,5 mg/kg IVD (Dantrium : flacon de 20 mg dans une seringue de 60 mL ; Agilus : flacon de 120 mg dans une seringue de 20 mL ; 70 kg = 175 mg = 8,75 flacons de Dantrium), sans réponse en quelques minutes répéter 1 mg/kg (Dantrium) ou 2,5 mg/kg (Agilus) jusqu’à 10 mg/kg au total (RPP 2019 : 2 à 3 mg/kg, puis 1 mg/kg sur 4 h) ; refroidir jusqu’à 38 °C ; hyperkaliémie : insuline 30 UI avec 300 mL de glucosé à 30 % ; acidose métabolique : bicarbonate de sodium 1 mEq/kg ; diurèse > 1 mL/kg/h, NaCl 0,9 % si oligurie ; pas d’inhibiteur calcique IV avec le dantrolène ; CPK à 12 h et 24 h, surveillance au moins 48 h ; surveillance intensive au moins 6 h après la disparition des signes (aide cognitive) ou réanimation au moins 24 h (RPP) ; information écrite, centre de référence, pharmacovigilance. Stock d’urgence de 18 flacons de 20 mg ; 36 flacons peuvent être nécessaires.',
  },
  'm9-fr-anaph': {
    claim: 'SFAR, anaphylaxie périopératoire : une baisse de l’EtCO₂ est un signe précoce chez le patient ventilé ; grader selon l’échelle de Ring et Messmer modifiée. Interrompre le produit suspect, appel à l’aide, arrêt de la chirurgie ; voies aériennes, oxygène pur, voie veineuse de bon calibre, Trendelenburg (aide cognitive 2022). Adrénaline sans délai pour les grades II à IV, titrée IV sous ECG et pression artérielle : grade II 10 à 20 µg, grade III 100 à 200 µg toutes les 2 min (aide cognitive : toutes les 1 à 2 min, 1 mg dans 10 mL = 100 µg/mL, PAM ≥ 60 mmHg), grade IV recommandations de l’arrêt cardiaque ; encore instable après trois doses : perfusion de 0,05 à 0,1 µg/kg/min ; pas de noradrénaline en première intention à la place de l’adrénaline. Remplissage avec l’adrénaline : au moins 20 mL/kg de cristalloïde isotonique en 30 min pour les grades III et IV (aide cognitive 2022 : 1 000 mL au grade 3, renouvelable une fois). Réfractaire : après avoir éliminé une hypovolémie et une dysfonction cardiaque (échographie ou débit cardiaque), associer noradrénaline, bleu de méthylène ou argipressine ; pas de sugammadex pour une réaction attribuée au rocuronium ; pas de recommandation sur le glucagon ni sur les corticoïdes (l’aide cognitive 2022 cite l’hydrocortisone 200 mg). Bronchospasme : salbutamol seulement après correction de l’hypotension (aide cognitive). Tryptase 30 min à 2 h après le début et au moins 24 h après la résolution ; histamine avant 30 min (aide cognitive). Grades III et IV : réanimation ou SSPI prolongée, au moins 24 h après la résolution complète ; consultation d’allergo-anesthésie, tests cutanés après 4 semaines, pharmacovigilance.',
  },
  'm9-fr-hpp': {
    claim: 'Hémorragie du post-partum après accouchement par voie basse. Maroc (check-list SMAAR) : stade 1 = 500 à 1 000 mL, ou signes vitaux modifiés de plus de 15 %, saignement continu, gros caillots ou utérus atone ; noter l’heure, appeler obstétricien, sage-femme, IADE et réanimateur ; vidange vésicale, massage utérin continu, délivrance artificielle si le placenta est en place, révision utérine, examen sous valves, 4 T, antibioprophylaxie, anesthésie pour les gestes endo-utérins ; ocytocine 40 UI en perfusion sur 30 min ; sans réponse après 15 min : méthylergométrine 0,2 mg IM, misoprostol 4 comprimés en intrarectal, acide tranexamique 1 g IV lente, calcium 1 g IV lente ; 2 voies veineuses de 14 à 16 G, bilan, oxygène 3 L/min, réchauffement, 1 L de sérum salé ; objectifs Hb > 8 g/dL, plaquettes > 50 G/L, fibrinogène > 2 g/L, PAS 80 à 90 mmHg avant l’hémostase définitive ; transfusion massive PFC/CGR 1/1, fibrinogène 3 g, calcium 1 g pour 4 culots. France, aide cognitive SFAR : saignement > 500 mL ou diagnostic indirect (chute de l’Hb, tachycardie, malaise) ; appel des équipes obstétricale et d’anesthésie, feuille HPP ; délivrance artificielle, révision utérine, massage ; ocytocine 5 à 10 UI IV lente ; cristalloïdes ± éphédrine ou néosynéphrine (PAM 60 à 65) ; éviter les halogénés, séquence rapide si AG ; antibioprophylaxie ; puis sulprostone 0,5 mg dans 50 mL sur 1 h, acide tranexamique 1 g IV en 10 min (renouvelable 1 g sur 4 h), fibrinogène (objectif 2 g/L), calcium 1 g, CGR (Hb > 8 g/dL), PFC 1:1 à 1:2, plaquettes > 50 G/L ; ballon de tamponnement, embolisation ou chirurgie conservatrice, hystérectomie. CNGOF 2014 : tous les acteurs appelés simultanément dès le diagnostic ; délivrance artificielle ou révision utérine puis massage ; ocytocine 5 à 10 UI en IV lente ou IM puis 5 à 10 UI/h pendant 2 h, 40 UI cumulées au plus ; sulprostone dans les 30 min suivant le diagnostic en cas d’échec de l’ocytocine ; misoprostol non recommandé en 2e ligne (grade A) ; CGR sur les signes cliniques sans attendre le laboratoire ; Hb > 8 g/dL, fibrinogène 2 g/L, plaquettes > 50 G/L ; acide tranexamique laissé à l’appréciation du praticien, 1 g en cas d’HPP résistant à la sulprostone, renouvelable une fois.',
  },
  'm9-fr-ma-eclampsie': {
    claim: 'Pré-éclampsie sévère et éclampsie. Maroc (document national de 2014) : décubitus latéral gauche, voie veineuse avec sérum salé, inhibiteur calcique (nifédipine 10 mg ou nicardipine 1 à 6 mg/h), sulfate de magnésium, bétaméthasone 12 mg IM si grossesse < 34 à 36 SA (2e dose 24 h plus tard), transfert ; dose de charge de magnésium 4,5 g (3 ampoules) dans 250 mL de sérum salé en 20 à 30 min, ou en IM avec 1 mL de lidocaïne à 2 % ; surveiller la diurèse, les réflexes ostéotendineux et la respiration ; gluconate de calcium 1 g (10 mL à 10 %) en 5 à 10 min si la respiration s’arrête ; maintenir l’anticonvulsivant 24 h après l’accouchement ; si PAD ≥ 110, baisser lentement la PA, PAD entre 90 et 100 mmHg (une chute brutale risque une hypoperfusion) ; naissance dans les 12 h suivant le début des convulsions en cas d’éclampsie. France (RFE SFAR-CNGOF 2020) : sévère = PAS ≥ 160 et/ou PAD ≥ 110 mmHg ; signes de gravité dont céphalées sévères, troubles visuels persistants, réflexes vifs et diffusés, douleur épigastrique, détresse respiratoire, éclampsie ; traiter une hypertension qui persiste plus de 15 min et la maintenir sous ces seuils (R2.1) ; labétalol IV en 1re intention (R2.3), 0,5 à 1 mg/kg/h, bolus de 20, 40, 80, 80 mg seulement si PAS ≥ 180 ou PAD ≥ 120 ; nicardipine ou urapidil en 2e intention ; sulfate de magnésium devant tout signe de gravité (R2.8) et d’emblée en cas d’éclampsie ; après une éclampsie, sans urgence vitale, stabiliser et commencer le magnésium avant de décider de la naissance (R4.3).',
  },
  'm9-fr-cico-sms': {
    claim: 'Recommandation HAS/SFAR 2026 sur les voies aériennes de l’adulte : sans critère prédictif d’intubation difficile, il est recommandé d’utiliser un vidéolaryngoscope plutôt qu’un laryngoscope direct pour augmenter le succès à la première tentative (R1.1.1, grade 1) ; chez l’adulte, y compris la femme enceinte, en cas d’intubation et de ventilation impossibles malgré un dispositif supraglottique de 2e génération (« cannot intubate, cannot oxygenate »), il est recommandé de réaliser en première intention une cricothyroïdotomie selon la technique SMS (Scalpel, Mandrin long béquillé, Sonde d’intubation) plutôt que les autres abords sous-glottiques d’urgence (R2.4, grade 2).',
  },
  'm9-mh-steps': {
    claim: 'HM : augmentation inexpliquée de l’EtCO2 avec tachycardie et augmentation de la consommation d’O2 (l’élévation de la température est tardive) ; les agents déclenchants sont tous les halogénés et la succinylcholine. Appeler à l’aide, noter l’heure, apporter le dantrolène, viser à terminer la chirurgie ; vaporisateurs fermés et retirés, O2 100 % au débit maximal, ventilation minute × 2–3, filtres à charbon activé (changer la chaux sodée/le circuit n’est pas une priorité) ; passer à une TIVA + curare non dépolarisant ; refroidissement actif (solutés IV froids, glace aux aisselles et aux plis inguinaux) ; monitorage invasif, diurèse > 2 mL/kg/h et pH urinaire > 7 ; gaz du sang artériel, K+, CK (pic à 12–24 h) ; soins critiques et adressage à un centre de référence.',
    note: 'Hopkins PM et al. Anaesthesia 2021;76:655-64 (la recommandation complète de l’Association) n’a pas pu être ouverte (contrôle anti-robot) ; seul son résumé a été lu.',
  },
  'm9-mh-dantrolene-rcp': {
    claim: 'Reconstitution du dantrolène IV. Dantrium intraveineux (RCP français) : reconstituer chaque flacon avec 60 mL d’eau pour préparations injectables et agiter jusqu’à dissolution ; filtrer la solution reconstituée avec le dispositif de filtration à usage unique fourni ; ne pas mélanger avec d’autres médicaments (6.2). Agilus 120 mg (RCP britannique) : 20 mL d’eau pour préparations injectables par flacon (volume final 22,6 mL) ; ne pas mélanger avec d’autres médicaments (6.2), ni avec d’autres solutions, ni l’administrer par la même voie veineuse (6.6). Les deux : pH 9,5, éviter toute injection extravasculaire (nécrose).',
    note: 'Aucun des deux RCP ne nomme le NaCl 0,9 % ni le glucosé 5 % ; ils interdisent le mélange avec d’autres médicaments (Dantrium, Agilus) et d’autres solutions (Agilus). La base publique française indique Dantrium intraveineux « non commercialisée » et porte une alerte de l’ANSM sur le risque d’erreur quand Agilus et Dantrium coexistent dans un même établissement.',
  },
  'm9-mh-qrh-complications': {
    claim: 'QRH 3-8, encadré D, complications de l’HM : acidose métabolique, bicarbonate de sodium 50 mmol (50 mL à 8,4 %) si pH < 7,2 malgré l’hyperventilation ; hyperkaliémie, bicarbonate de sodium 50 mmol (50 mL à 8,4 %), glucosé (50 mL à 50 %) avec 10 UI d’insuline, calcium 0,1 mmol/kg (en extrême urgence) ; myoglobinurie, diurèse alcaline forcée (diurèse > 2 mL/kg/h, pH urinaire > 7) ; éviter les inhibiteurs calciques (interaction avec le dantrolène).',
    note: 'La fiche ne donne le calcium qu’« en extrême urgence », pas en premier geste ; l’aide cognitive SFAR utilisée par le simulateur donne 30 UI d’insuline avec 300 mL de glucosé à 30 %.',
  },
  'm9-mh-causality': {
    claim: 'Modèle du simulateur : tant que l’halogéné déclenchant est administré, le dantrolène ne fait que ralentir la crise et le patient continue de s’aggraver ; la résolution exige l’arrêt du déclencheur et le dantrolène. Baisser l’halogéné n’est pas supprimer le déclencheur.',
    note: 'Supprimer le déclencheur est la première étape du traitement (QRH 3-8). Recrudescence après traitement : 20 % (63/308, en moyenne à 13 h) dans Burkman 2007 (PMID 17457120, résumé seul) ; aucune source ne quantifie l’évolution avec un déclencheur maintenu : la forme est un choix pédagogique.',
  },
  'm9-mh-dantrolene': {
    claim: 'Dantrolène 2–3 mg/kg IV (adulte ~200 mg), puis 1 mg/kg toutes les 5 min jusqu’à EtCO2 < 6 kPa et T < 38,5 °C ; la dose de 10 mg/kg peut être dépassée. Bicarbonate 50 mmol si pH < 7,2 malgré l’hyperventilation ; hyperkaliémie : 50 mL de glucosé à 50 % + 10 UI d’insuline, calcium 0,1 mmol/kg uniquement in extremis ; arythmie : amiodarone ou bêtabloquant, éviter les inhibiteurs calciques.',
    note: 'L’EMHG v2024 diffère : 2–2,5 mg/kg (poids réel, ≤ 300 mg par dose) répétés en dose complète toutes les 10 min jusqu’à PaCO2 < 6 kPa et baisse de la température centrale (contenu obtenu sous forme résumée — à vérifier avant de citer). L’application affiche le schéma du QRH et indique la différence avec l’EMHG.',
  },
  'm9-anaph-steps': {
    claim: 'Anaphylaxie : appeler à l’aide, noter l’heure, arrêter la chirurgie non essentielle ; retirer les déclencheurs probables (antibiotiques, curares, bleu patenté, chlorhexidine, colloïdes) et entretenir l’anesthésie avec un halogéné ; O2 100 %, sécuriser les voies aériennes, surélever les jambes ; bolus d’adrénaline, perfusion après trois bolus ; remplissage rapide par cristalloïdes ; tryptase, soins critiques, signalement de l’allergie et adressage en allergologie. L’hydrocortisone et la chlorphénamine ne font plus partie du traitement aigu.',
  },
  'm9-anaph-adrenaline': {
    claim: 'Grade III (adulte, IV) : adrénaline 50 µg (100 µg en l’absence de réponse aux autres vasopresseurs ou bronchodilatateurs) ; pas de réponse à 2 min → 200 µg toutes les 2 min ; cristalloïde 1 L, à répéter jusqu’à 30 mL/kg. Perfusion 0,05–0,1 µg/kg/min après > 3 bolus. Grade IV : 1 mg selon l’ALS. RCP si PAS < 50 mmHg (à envisager si EtCO2 < 20 mmHg). Réfractaire (> 10 min) : noradrénaline 0,05–0,5 µg/kg/min, vasopressine 1–2 UI, glucagon 1–2 mg si traitement par bêtabloquant, ECLS. Le sugammadex n’a pas de rôle immédiat ; éviter la prométhazine IV. Tryptase à 1 h et à 2–4 h, valeur de base ≥ 24 h ; surveillance ≥ 6 h.',
    note: 'L’ANZAAG 2022 utilise des fourchettes légèrement différentes (grade 3 : 50–100 µg, jusqu’à 200 µg toutes les 1–2 min).',
  },
  'm9-das-plans': {
    claim: 'DAS 2025 (adulte) : Plan A ≤ 3 tentatives + 1 par un collègue plus expérimenté, confirmer par capnographie (courbe) ; déclarer l’échec à la fin de chaque plan ; Plan B DSG de 2e génération (≤ 3 tentatives), pas d’intubation à l’aveugle à travers le DSG, si l’oxygénation est assurée, s’arrêter et réfléchir ; Plan C dernière tentative de ventilation au masque facial, réveiller le patient si elle réussit ; en cas d’échec, assurer une curarisation complète et déclarer la situation CICO ; Plan D scalpel–bougie–sonde (lame n° 10, bougie béquillée, sonde à ballonnet 6,0 mm), cou en extension, poursuivre l’O2 par les voies aériennes supérieures ; incision cutanée verticale par défaut lorsque la membrane n’est pas clairement palpable.',
    note: 'CC BY-NC-ND 4.0 ; les figures de l’algorithme DAS sont exclues de la licence et ne sont pas reproduites. Étapes paraphrasées.',
  },
  'm9-arrest-als': {
    claim: 'Rythme choquable : appeler l’équipe ; chocs uniques avec cycles de RCP de 2 min (premier choc biphasique ≥ 150 J, augmenter en cas d’échec) ; adrénaline 1 mg IV après le 3e choc, puis toutes les 3–5 min (patient monitoré avec un cathéter artériel : paliers de 50–100 µg) ; amiodarone 300 mg après 3 chocs, 150 mg après 5 (ou lidocaïne 100 mg, + 50 mg) ; 10 insufflations/min avec une sonde d’intubation ou un DSG et capnographie (courbe) ; pas de calcium, de bicarbonate ni de corticoïdes en routine.',
    note: 'Adaptation britannique ; le chapitre ALS de l’ERC 2025 lui-même était bloqué par un contrôle anti-robot. À vérifier par rapport au texte de l’ERC avant tout enseignement hors Royaume-Uni.',
  },
  'm9-arrest-timing': {
    claim: 'Rythme choquable : après chaque choc unique, reprendre immédiatement le massage pendant 2 minutes avant l’analyse suivante ; adrénaline et amiodarone se comptent en nombre de chocs (après le 3e). Jusqu’à trois chocs rapprochés sont réservés à un arrêt devant témoin, monitoré, avec défibrillateur immédiatement disponible ; ils comptent alors comme le premier choc pour les médicaments.',
    note: 'Dans le scénario, les électrodes sont posées après l’arrêt (défibrillateur dans le couloir) : c’est donc la séquence standard à choc unique qui s’applique. L’intervalle minimal de 110 s entre deux chocs comptés est une règle du simulateur (2 min moins 10 s de tolérance).',
  },
  'm9-arrest-scenario': {
    claim: 'Script du scénario : la FV se réduit à l’analyse qui suit le troisième choc correctement espacé, à condition que le massage soit en cours. C’est un script pédagogique, pas une prédiction : aucun modèle validé ne prédit le retour d’une circulation spontanée ; le débriefing note le respect de la séquence et des délais.',
    note: 'McEvoy MD et al., Resuscitation 2014 (PMC3886248) : le respect des étapes ACLS et le nombre d’erreurs sont associés au retour de circulation, ce qui justifie de noter l’adhérence plutôt que de modéliser la RACS.',
  },
  'm9-arrest-cpr': {
    claim: 'Compressions 100–120/min, 5–6 cm, relâchement complet, 30:2 sans voie aérienne avancée ; pauses minimales (< 5 s pour le choc et l’intubation). Causes réversibles : hypoxie, hypovolémie, troubles électrolytiques, hypothermie ; tamponnade, pneumothorax sous tension, thrombose, toxiques.',
    note: 'Les chapitres ERC 2025 eux-mêmes n’ont pas été ouverts (adaptation RCUK lue).',
  },
  'm9-bleed-esaic': {
    claim: 'Saignement périopératoire grave (ESAIC 2023) : saignement massif précoce non contrôlé en chirurgie programmée → transfusion massive avec un rapport plasma:CGR ≥ 1:1 (2C) ; passer dès que possible à une stratégie guidée par objectifs (1C) ; CCP plutôt que PFC en cas de déficit en facteurs (1B) ; calcium pendant la transfusion massive pour le maintenir > 0,9 mmol/L ; maintenir la normothermie ; Hb 7–9 g/dL pendant le saignement actif (1B) ; cristalloïdes balancés (2C) ; rFVIIa uniquement pour un saignement incoercible avec correction du pH (2B). Acide tranexamique (TXA) : post-partum 1 g IV dans les 3 h (1B), chirurgie gynécologique 1 g ou 10–15 mg/kg (1C) ; pas de dose générale unique.',
    note: 'Le seuil de fibrinogène ≤ 1,5 g/L de l’ESAIC figure dans la section de chirurgie cardiaque ; il n’est donc pas affiché ici sous forme de nombre.',
  },
  'm9-ecl-steps': { claim: 'Éclampsie (OMS MCPC 2017, S-49–S-58) : appeler à l’aide, ne jamais laisser la femme seule ; si elle convulse, décubitus latéral gauche, la protéger sans la contenir ; voies aériennes, O₂ 4–6 L/min (ballon-masque si elle ne respire pas) ; traiter les convulsions comme une éclampsie tant qu’une autre cause n’est pas trouvée ; pré-éclampsie sévère et éclampsie se traitent de la même façon, mais la naissance doit avoir lieu dans les 12 h suivant le début des convulsions ; sonde urinaire et bilan hydrique strict ; diurèse < 30 ml/h → suspendre le magnésium et perfuser 1 L en 8 h ; crépitants → arrêter les apports, furosémide 40 mg IV une fois.' },
  'm9-ecl-mg': { claim: 'Sulfate de magnésium (OMS MCPC 2017, encadré S-4), médicament de choix des convulsions de la pré-éclampsie sévère et de l’éclampsie. Schéma IM : 4 g de solution à 20 % IV en 5 min, puis 10 g à 50 % IM (5 g dans chaque fesse avec 1 ml de lidocaïne 2 %) ; entretien 5 g IM toutes les 4 h. Schéma IV : charge de 4 g à 50 % IV, puis 1 g/h. Récidive après 15 min : 2 g à 50 % IV en 5 min. Poursuivre 24 h après la naissance ou la dernière convulsion (la plus tardive).', note: 'Les valeurs nationales diffèrent (Maroc 2014 : 4,5 g en 20–30 min) : affichées dans la note locale.' },
  'm9-ecl-tox': { claim: 'Toxicité du magnésium (OMS MCPC 2017, encadré S-5) : avant chaque dose, vérifier FR ≥ 16/min, réflexes rotuliens présents, diurèse ≥ 30 ml/h sur 4 h ; sinon suspendre ou retarder. Arrêt respiratoire : ventilation assistée et gluconate de calcium 1 g (10 ml à 10 %) IV lente en 3 min.' },
  'm9-ecl-bp': { claim: 'Hypertension sévère de la grossesse (OMS MCPC 2017, tableau S-13) : traiter si PAS ≥ 160 et/ou PAD ≥ 110 mmHg ; garder la PA au-dessus des limites basses de la normale. Hydralazine 5 mg IV lente, toutes les 5 min jusqu’à l’objectif, 20 mg/24 h au plus. Labétalol 10 mg IV, 20 mg à 10 min si insuffisant, puis 40 et 80 mg toutes les 10 min, 300 mg au plus (pas en cas d’insuffisance cardiaque, de choc hypovolémique ou d’asthme). Nifédipine LI 5–10 mg per os, à renouveler à 30 min, 30 mg au plus.' },
  "m9-ma-scorpion": { claim: "Piqûre de scorpion (affiche CAPM 2013) : classe I, signes locaux (douleur, rougeur, œdème, fourmillement) : traiter, surveiller jusqu’à 4 h après la piqûre, puis sortie ; classe II, signes généraux (constantes modifiées, hypersudation, douleur abdominale) : rechercher les signes de gravité (âge ≤ 15 ans, fièvre > 39 °C, hypersudation, vomissements, priapisme), et s’il y en a au moins un, mise en condition et transfert en réanimation ; classe III, détresse vitale (état de choc ; OAP avec FR > 30/min, sueurs, cyanose, crépitants, SaO2 < 90 % ; coma avec Glasgow < 9/15) : mise en condition et transfert en réanimation. En réanimation : dobutamine 7 µg/kg/min à la seringue autopulseuse, augmentée de 2 µg toutes les 15 min jusqu’à 20 µg/kg/min selon la PA, la FC et la diurèse ; remplissage prudent au sérum salé à 9 ‰, 5 mL/kg chez l’enfant et 250 mL chez l’adulte en 30 min, sous contrôle de la PA et de la FC ; la ventilation contrôlée sous intubation est un acte décisif en cas de détresse (masque CPAP, VNI ou ventilation mécanique) ; convulsions : diazépam 0,5 mg/kg en intrarectal chez l’enfant, 10 mg au plus par injection ; HTA menaçante : nicardipine 1 à 2 mg IV, à répéter toutes les 5 à 10 min, ou 1 mg/h ; surveillance continue de la SpO2, des constantes, de la diurèse horaire (> 0,5 mL/kg/h) et du score de Glasgow." },
  "m9-ma-scorpion-transfer": { claim: "Piqûre de scorpion (affiche CAPM 2013), note pour le transfert : diluer une ampoule de 250 mg de dobutamine dans 250 mL de sérum salé à 9 ‰ et la passer au goutte-à-goutte ; la dose de départ y est de 5 µg/kg/min. La partie réanimation de la même affiche commence à 7 µg/kg/min à la seringue autopulseuse : les deux doses de départ diffèrent sur l’affiche elle-même." },
  "m9-ma-scorpion-children": { claim: "Réanimation pédiatrique de Marrakech, 606 enfants avec envenimation scorpionique grave (2010-2015) : âge moyen 6,3 ans, 74 % d’origine rurale, 78,4 % de piqûres nocturnes, plus de 2 h entre la piqûre et l’évaluation dans 83 % des cas ; facteurs indépendants de décès : diarrhée, marbrures, détresse respiratoire et Glasgow de 3 à 9." },
  'm9-pph-steps': { claim: 'HPP : stade selon les pertes mesurées quelles que soient les constantes (se fier aux constantes retarde le traitement) ; causes = 4 T (tonus, tissu, traumatisme, thrombine) ; compression bimanuelle en attendant l’effet des médicaments ; vidange vésicale ; évacuer les caillots du segment inférieur ; 2 voies veineuses de gros calibre, O₂ 8–10 L/min, réchauffement de la patiente et des solutés. Check-list SMAR stade 1 (500–1000 ml) : noter l’heure, appeler obstétricien, sage-femme, anesthésie ; 2 VVP 14–16 G ; délivrance artificielle, révision utérine, examen sous valves.' },
  'm9-pph-oxytocin': { claim: 'Ocytocine dans l’HPP (SOGC 431, tableau 3) : 3 UI en IV rapide ou 10 UI IM ; perfusion de 20–40 UI/l, au plus 1 UI/min pendant 4 min, puis 7,5–15 UI/h une fois le tonus obtenu. SMAR : 40 UI en 30 min.', note: 'Les doses nationales diffèrent (CNGOF/SFAR 5–10 UI, ≤ 40 UI cumulées) : affichées côte à côte ; le simulateur utilise le plafond SOGC du bolus IV.' },
  'm9-pph-txa': { claim: 'Acide tranexamique dans l’HPP : 1 g IV dans les 3 h suivant la naissance (ESAIC 2023, 1B ; OMS 2017, recommandation forte, preuves de qualité modérée) ; SOGC : 1 g IV en 30–60 s, renouvelable toutes les 30 min, 2 doses au plus ; OMS et essai WOMAN : 1 g à environ 1 mL/min (10 min), 2e dose de 1 g si le saignement continue après 30 min ou reprend dans les 24 h ; l’OMS ne soutient pas son usage plus de 3 h après la naissance ; associé aux utérotoniques de 2e ligne dans toute HPP active.' },
  'm9-pph-second': { claim: 'Utérotonique de 2e ligne si le premier agent n’a pas rétabli le tonus en 4 min (SOGC). Ergométrine : pas en cas d’hypertension essentielle ou gravidique ni sous inhibiteurs de protéase du VIH. Carboprost : IM ou intramyométrial uniquement, jamais IV ; risque de bronchospasme. Ballonnet de Bakri 300–500 ml : évite d’autres gestes dans 75–95 % des cas ; puis embolisation ou chirurgie, en maintenant la compression bimanuelle.' },
  'm9-monitor-ecg': { claim: 'L’ECG D2 du moniteur suit le modèle ECGSYN : cinq ondes gaussiennes (P, Q, R, S, T) dans la phase cardiaque, angles par défaut −60, −15, 0, 15, 90°, amplitudes 1,2, −5, 30, −7,5, 0,75 et largeurs 0,25, 0,1, 0,1, 0,1, 0,4 rad ; les largeurs varient avec √(FC/60), donc le QT raccourcit quand la fréquence monte.', note: 'Réimplémentation indépendante de l’équation. Le texte de la page PhysioNet donne P et T à −70° et 100° ; le code de référence utilise −60° et 90°, valeurs retenues ici.' },
  'm9-monitor-waves': { claim: 'Tracés de pression artérielle, de pléthysmographie et de capnographie : la forme reproduit les repères classiques (montée systolique, incisure dicrote, décroissance diastolique ; phases I–III du capnogramme et descente inspiratoire, I:E ≈ 1:2), mise à l’échelle des valeurs affichées.', note: 'Forme seulement, pas un modèle physiologique ajusté ; les valeurs viennent du modèle du scénario.' },
  'm9-iso26825': { claim: 'Les boutons de médicaments portent la classe d’étiquette de seringue ISO 26825:2020 : hypnotiques d’induction jaune (RVB 255.255.0), benzodiazépines orange (255.102.0) avec lettres blanches, anesthésiques locaux gris (194.184.171) ; médicaments d’action opposée : rayures diagonales blanches à 45° ; suxaméthonium et adrénaline : barre noire avec lettres blanches dans la moitié supérieure ; noms jamais tout en majuscules (lettrage « tall-man » autorisé).', note: 'Les couleurs des morphiniques, curares et leurs antagonistes, vasopresseurs et antihypertenseurs sont sur des pages absentes de l’aperçu ; elles viennent du guide AAGBI (fiche m9-syringe-classes-aagbi). À l’écran, la couleur est une bande, pas une étiquette entière.' },
  'm9-syringe-classes-aagbi': { claim: 'Les classes absentes de l’aperçu ISO 26825:2020 suivent le tableau AAGBI des étiquettes de seringue : vasopresseurs violet (Pantone 256 ; adrénaline violet sous une barre noire), antihypertenseurs violet à rayures blanches diagonales (exemple : labétalol), curares rouge (Pantone 805 ; suxaméthonium sous une barre noire), leurs antagonistes rouge rayé de blanc, morphiniques bleu (Pantone 297), antagonistes des morphiniques bleu rayé, anticholinergiques vert (Pantone 367), antiémétiques saumon (Pantone 156).', note: 'Le guide repose sur l’ISO 26825:2008 ; l’édition 2020 a supprimé l’option rouge fluorescent, d’où un rouge chaud pour les curares. Les valeurs RVB à l’écran sont des approximations des références Pantone, pas des valeurs imprimées dans une norme. Vasopressine et sugammadex sont rangés dans les classes vasopresseur et antagoniste des curares selon leur classe pharmacologique (non cités dans le tableau).' },
  'm9-alarm-limits': { claim: 'Limites d’alarme pédagogiques du moniteur de crise : FC 45–120 /min, PAS 80–180 mmHg, SpO2 < 90 %, EtCO2 25–50 mmHg, température > 38,5 °C. Absence de débit = alarme de priorité haute ; toute autre limite franchie = priorité moyenne.', note: 'Les vrais moniteurs se règlent par patient et par établissement ; ces limites ne servent qu’à l’affichage et aux sons pédagogiques.' },
  'm9-audio-spo2-pitch': { claim: 'Bip de l’oxymètre : un bip par pouls détecté, plus grave quand la SpO2 baisse (environ 660 Hz à 100 %, 3 % plus grave par point de SpO2).', note: 'La source (résumé) décrit le bip à hauteur variable pour chaque pouls détecté ; les valeurs en Hz et le pas sont un choix du simulateur, pris ni sur un appareil ni dans une norme.' },
  'm9-audio-alarms': { claim: 'Sons d’alarme par priorité : haute = deux salves de 5 notes toutes les 4,5 s, moyenne = 3 notes toutes les 12 s, basse = 2 notes toutes les 22 s ; coupure des alarmes 120 s (le bip de pouls continue).', note: 'Inspiré de l’idée de priorités de la CEI 60601-1-8, norme payante non consultée ; notes, nombre d’impulsions, intervalles et pause de 120 s ne viennent pas de la norme.' },
  'm9-pph-blood': { claim: 'Réanimation de l’HPP (SOGC 431) : Ringer lactate 1–2 ml par ml perdu au début (les grands volumes de cristalloïdes causent une coagulopathie de dilution) ; Hb 70–90 g/l pendant l’hémorragie active ; protocole de transfusion massive 1:1:1 ou 2:1:1 ; fibrinogène à remplacer s’il est < 2 g/l.' },
  'm9-bleed-team': {
    claim: 'En cas d’hémorragie massive : appeler à l’aide et noter l’heure, déclencher le protocole de transfusion massive (une personne dédiée au lien avec la banque de sang), contrôler tout saignement visible et convenir d’un plan avec l’équipe chirurgicale (radiologie interventionnelle si besoin).',
  },

  // ── M10 ────────────────────────────────────────────────────────────
  'm10-asa': {
    claim: 'Classe ASA : I patient normal en bonne santé ; II maladie systémique légère ; III maladie systémique sévère ; IV maladie systémique sévère constituant une menace vitale permanente ; V moribond, ne devant pas survivre sans l’intervention ; VI mort encéphalique déclarée, prélèvement d’organes. Ajouter « E » lorsqu’un délai augmenterait nettement la menace pour la vie ou un membre.',
    note: 'Vérifier que la réédition 2026 garde ces définitions.',
  },
  'm10-rcri': {
    claim: 'RCRI : 6 facteurs, 1 point chacun (chirurgie à haut risque = intrapéritonéale, intrathoracique ou vasculaire sus-inguinale ; cardiopathie ischémique ; insuffisance cardiaque ; maladie cérébrovasculaire ; insuline ; créatinine > 2,0 mg/dL). Taux de complications cardiaques majeures intrahospitalières dans la cohorte de validation : 0 → 0,4 %, 1 → 0,9 %, 2 → 6,6 %, ≥ 3 → 11,0 %.',
    note: 'Cohorte ≥ 50 ans, chirurgie programmée, un seul hôpital.',
  },
  'm10-rcri-esc': {
    claim: 'ESC 2022 : aucun score de risque unique recommandé ; RCRI 0/1/2/≥3 → 4/6/10/15 % de décès, infarctus du myocarde ou arrêt cardiaque à 30 jours ; l’incapacité à monter deux étages apporte une information supplémentaire ; ECG chez les ≥ 65 ans ou en cas de maladie ou de facteurs de risque cardiovasculaires avant une chirurgie à risque intermédiaire/élevé ; troponine hs (classe I) et/ou BNP/NT-proBNP (classe IIa).',
  },
  'm10-stopbang': {
    claim: 'STOP-Bang : 8 items oui/non (ronflement, fatigue, apnées observées, hypertension, IMC > 35, âge > 50 ans, tour de cou ≥ 40 cm, sexe masculin). 0–2 faible, 3–4 intermédiaire, 5–8 élevé ; également élevé si ≥ 2 items STOP + sexe masculin, IMC > 35 ou tour de cou ≥ 40 cm. Score ≥ 3 : sensibilité 93 % (IAH > 15), spécificité 31 %.',
    note: 'Seuil du tour de cou à 40 cm comme sur stopbang.ca ; aucun seuil spécifique au sexe n’a été trouvé dans les sources consultées.',
  },
  'm10-apfel': {
    claim: 'Score simplifié d’Apfel (NVPO) : sexe féminin, antécédent de NVPO ou de mal des transports, non-fumeur, opioïdes postopératoires. 0/1/2/3/4 facteurs → 10/21/39/61/79 % de nausées ou vomissements dans les 24 h (anesthésie par inhalation, sans prophylaxie) ; les auteurs suggèrent une prophylaxie à partir de 2 facteurs.',
    note: 'Le nombre d’agents prophylactiques selon le risque (Gan 2020) n’est pas encore vérifié, donc non affiché.',
  },
  'm10-ariscat': {
    claim: 'ARISCAT : âge (51–80 : 3 ; > 80 : 16), SpO2 (91–95 % : 8 ; ≤ 90 % : 24), infection respiratoire le mois précédent 17, Hb ≤ 10 g/dL 11, incision abdominale haute 15 / intrathoracique 24, durée 2–3 h 16 / > 3 h 23, urgence 8. < 26 faible (1,6 %), 26–44 intermédiaire (13,3 %), ≥ 45 élevé (42,1 %) dans le sous-échantillon de validation.',
    note: 'Taux du sous-échantillon de validation (échantillon de développement : 0,7 / 6,3 / 44,9 %). Le tableau 6 indique Hb ≤ 10.',
  },
  'm10-fasting-adult': {
    claim: 'Adultes : liquides clairs jusqu’à 2 h (thé/café avec jusqu’à ~1/5 de lait comptent comme liquides clairs), solides 6 h ; ne pas annuler pour un chewing-gum, un bonbon ou le tabac. Les adultes en bonne santé peuvent boire des liquides clairs glucidiques (jusqu’à 400 mL) jusqu’à 2 h avant la chirurgie.',
    note: 'La mise à jour adulte de l’ESAIC n’est encore qu’un protocole (2026).',
  },
  'm10-fasting-adult-2026': {
    claim: 'Adultes, chirurgie programmée : aliments solides au moins 6 h ; après un repas copieux ou gras, 8 h ou plus peuvent être nécessaires ; liquides non clairs (lait, produits laitiers, boissons de substitution de repas, nutrition entérale) 6 h ; liquides clairs (eau, thé, café avec sucre ou miel et lait jusqu’à un cinquième du volume, jus clairs, limonade, boissons glucidiques claires) jusqu’à 2 h, sauf protocole d’établissement plus libéral ; pas de limite de volume ; sucettes et chewing-gum jusqu’au transfert. Hors champ : situations qui augmentent nettement le risque d’inhalation ; une vidange retardée (diabète, gastroparésie, insuffisance rénale terminale, agonistes du GLP-1) peut imposer un jeûne solide plus long.',
  },
  'm10-fasting-child': {
    claim: 'Enfants : liquides clairs jusqu’à 1 h, lait maternel 3 h, lait infantile ou lait non humain 4 h avant l’induction.',
  },
  'm10-glp1': {
    claim: 'Agonistes des récepteurs du GLP-1 : décision partagée ; poursuivre en l’absence de critères de haut risque (phase d’augmentation de dose, dose élevée, administration hebdomadaire, symptômes digestifs, autres causes de vidange gastrique retardée). En cas d’interruption : le jour de la chirurgie (traitements quotidiens) ou une semaine avant (hebdomadaires). Régime liquide ≥ 24 h en cas de doute ; envisager une échographie gastrique ; en cas de contenu gastrique résiduel, discuter une induction en séquence rapide ou un report.',
  },
  'm10-cases': {
    claim: 'Les trois cas cliniques sont des cas pédagogiques fictifs ; les corrigés leur appliquent les scores publiés.',
  },
};
