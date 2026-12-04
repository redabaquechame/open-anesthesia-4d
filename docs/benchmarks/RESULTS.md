# Banc d’essai public des modèles

Généré par `npm run benchmark`. Ne pas modifier à la main.

**40 mesures sur 52 dans la tolérance.** Les écarts sont publiés tels quels.
Un accord avec un autre modèle n’est pas une validation sur des patients.

| Banc | Référence | Dans la tolérance |
|---|---|---|
| M3 — Montée et élimination alvéolaires, sévoflurane et isoflurane (7 volontaires) | humain | 4/4 |
| M3 — Montée et élimination alvéolaires, desflurane, isoflurane et halothane (8 volontaires) | humain | 5/6 |
| M3 — Sévoflurane comparé au moteur Gas Man (circuit semi-fermé) | autre modèle | 12/16 |
| M3 — Temps de décroissance après 1 h à 1 CAM (Gas Man 4.2) | autre modèle | 3/6 |
| M4 — Propofol : délai du pic au site d’effet (Schnider) et paramètres d’Eleveld | humain | 2/3 |
| M5 — Rocuronium 0,6 mg/kg : durée, récupération et sugammadex 2 mg/kg | humain | 3/4 |
| M5 — Sugammadex : temps jusqu’au TOF 0,9 simulés par l’article source | autre modèle | 1/3 |
| M8 — Oxygénation en ventilation unipulmonaire (essai randomisé, bras propofol) | humain | 2/2 |
| M1 — Retrouver la résistance et la compliance à partir des courbes affichées | analytique | 8/8 |

## M3 — Montée et élimination alvéolaires, sévoflurane et isoflurane (7 volontaires)

Référence (humain) : [Yasuda et al., Anesth Analg 1991;72:316-24 (résumé)](https://doi.org/10.1213/00000539-199103000-00007)

Conditions : FI 1,0 % sévoflurane et 0,6 % isoflurane pendant 30 min, puis arrêt. Tolérance : moyenne ± 2 écarts-types publiés.
Hypothèses ajoutées : concentration inspirée constante sans réinhalation, reproduite par un débit de gaz frais très élevé (200 L/min) ; N₂O 65 % maintenu pendant l’élimination ; ventilation et débit cardiaque par défaut du simulateur (les valeurs individuelles ne figurent pas au résumé).

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| FA/FI sévoflurane à 30 min | 0,85  | 0,868  | 0,814 – 0,886 | dans la tolérance |
| FA/FI isoflurane à 30 min | 0,733  | 0,741  | 0,679 – 0,787 | dans la tolérance |
| FA/FA0 sévoflurane, 5 min après l’arrêt | 0,157  | 0,123  | 0,117 – 0,197 | dans la tolérance |
| FA/FA0 isoflurane, 5 min après l’arrêt | 0,223  | 0,196  | 0,175 – 0,271 | dans la tolérance |

## M3 — Montée et élimination alvéolaires, desflurane, isoflurane et halothane (8 volontaires)

Référence (humain) : [Yasuda et al., Anesthesiology 1991;74:489-98 (résumé)](https://doi.org/10.1097/00000542-199103000-00017)

Conditions : FI 2,0 % desflurane, 0,4 % isoflurane, 0,2 % halothane pendant 30 min, puis arrêt. Tolérance : moyenne ± 2 écarts-types publiés.
Hypothèses ajoutées : concentration inspirée constante sans réinhalation, reproduite par un débit de gaz frais très élevé (200 L/min) ; N₂O 65 % maintenu pendant l’élimination ; ventilation et débit cardiaque par défaut du simulateur (les valeurs individuelles ne figurent pas au résumé) ; le métabolisme hépatique de l’halothane n’est pas modélisé.

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| FA/FI desflurane à 30 min | 0,9  | 0,916  | 0,88 – 0,92 | dans la tolérance |
| FA/FI isoflurane à 30 min | 0,73  | 0,741  | 0,67 – 0,79 | dans la tolérance |
| FA/FI halothane à 30 min | 0,58  | 0,617  | 0,5 – 0,66 | dans la tolérance |
| FA/FA0 desflurane à 5 min | 0,14  | 0,0809  | 0,1 – 0,18 | **écart** |
| FA/FA0 isoflurane à 5 min | 0,22  | 0,196  | 0,18 – 0,26 | dans la tolérance |
| FA/FA0 halothane à 5 min | 0,25  | 0,287  | 0,21 – 0,29 | dans la tolérance |

## M3 — Sévoflurane comparé au moteur Gas Man (circuit semi-fermé)

Référence (autre modèle) : [stanpumpR, inst/validation (licence MIT), commit 59d5b45 — sorties du moteur Gas Man](https://github.com/StevenLShafer/stanpumpR/tree/59d5b45ea7037723e6e46fbc2de10f182ddddac0/inst/validation)

Conditions : 70 kg, VA 4 L/min, DC 5 L/min. Scénario 1 : 2 %, 8 L/min. Scénario 3 : 2 % puis 3 %, 1,5 % à 2 L/min, arrêt à 150 min à 10 L/min. Tolérance : ± 10 % de la valeur de référence.
Hypothèses ajoutées : le circuit du simulateur fait 1,5 L et celui de Gas Man 8 L : des écarts précoces sont attendus ; volumes et répartition des débits du simulateur, différents de Gas Man.

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| S1, 5 min, alvéolaire | 1,17907 % | 1,25 % | 1,06 – 1,3 | dans la tolérance |
| S1, 5 min, organes très perfusés | 0,782796 % | 0,896 % | 0,705 – 0,861 | **écart** |
| S1, 10 min, alvéolaire | 1,41759 % | 1,4 % | 1,28 – 1,56 | dans la tolérance |
| S1, 10 min, organes très perfusés | 1,26181 % | 1,27 % | 1,14 – 1,39 | dans la tolérance |
| S1, 30 min, alvéolaire | 1,58868 % | 1,54 % | 1,43 – 1,75 | dans la tolérance |
| S1, 30 min, organes très perfusés | 1,58071 % | 1,53 % | 1,42 – 1,74 | dans la tolérance |
| S3, 60 min, alvéolaire | 2,38612 % | 2,35 % | 2,15 – 2,62 | dans la tolérance |
| S3, 60 min, organes très perfusés | 2,37724 % | 2,34 % | 2,14 – 2,61 | dans la tolérance |
| S3, 150 min, alvéolaire | 1,21556 % | 1,27 % | 1,09 – 1,34 | dans la tolérance |
| S3, 150 min, organes très perfusés | 1,21392 % | 1,27 % | 1,09 – 1,34 | dans la tolérance |
| S3, 155 min, alvéolaire | 0,384931 % | 0,385 % | 0,346 – 0,423 | dans la tolérance |
| S3, 155 min, organes très perfusés | 0,651393 % | 0,629 % | 0,586 – 0,717 | dans la tolérance |
| S3, 160 min, alvéolaire | 0,237224 % | 0,286 % | 0,214 – 0,261 | **écart** |
| S3, 160 min, organes très perfusés | 0,336739 % | 0,37 % | 0,303 – 0,37 | dans la tolérance |
| S3, 180 min, alvéolaire | 0,139597 % | 0,195 % | 0,126 – 0,154 | **écart** |
| S3, 180 min, organes très perfusés | 0,143587 % | 0,202 % | 0,129 – 0,158 | **écart** |

## M3 — Temps de décroissance après 1 h à 1 CAM (Gas Man 4.2)

Référence (autre modèle) : [Weber et al., J Clin Monit Comput 2021;35:343-54, tableaux 3 et 4 (texte intégral, CC BY 4.0)](https://doi.org/10.1007/s10877-020-00477-z)

Conditions : 70 kg, VA 4 L/min, DC 5 L/min ; 1 CAM alvéolaire pendant 1 h puis circuit ouvert (sans réinhalation), évaporateur fermé. Tolérance : ± 10 % de la valeur de référence.
Hypothèses ajoutées : gaz frais 8 L/min pendant l’entretien (non précisé dans l’article) ; durée de 1 h comptée à partir de l’ouverture de l’évaporateur ; le maintien à 1 CAM est assuré par un réglage proportionnel de l’évaporateur ; circuit ouvert reproduit par un débit de gaz frais de 200 L/min ; Cause de l’écart, surtout pour l’isoflurane (vérifiée le 3 décembre 2026) : le compartiment « tissus peu perfusés » du simulateur (12 L, 9 % du débit cardiaque, coefficient 1,2 pour tous les agents), qui n’a pas de source et n’existe pas dans Gas Man (cerveau et organes 76 %, muscle 18 %, graisse 6 % du débit, Weber 2021 tableau 2). Sans lui, les baisses de 90 % passent à 12,8 min (sévoflurane), 9,0 min (desflurane) et 22 min (isoflurane). Mais l’élimination 5 min après l’arrêt devient alors trop rapide par rapport aux volontaires de Yasuda (sévoflurane et desflurane hors tolérance). Les données humaines passent avant un autre modèle : le compartiment est gardé tant que la question n’est pas tranchée par une source..

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| Sevoflurane : baisse de 67 % | 5,7 min | 5,83 min | 5,13 – 6,27 | dans la tolérance |
| Sevoflurane : baisse de 90 % | 12,7 min | 17,5 min | 11,4 – 14 | **écart** |
| Desflurane : baisse de 67 % | 4,2 min | 4,27 min | 3,78 – 4,62 | dans la tolérance |
| Desflurane : baisse de 90 % | 8,8 min | 11,1 min | 7,92 – 9,68 | **écart** |
| Isoflurane : baisse de 67 % | 7 min | 7,23 min | 6,3 – 7,7 | dans la tolérance |
| Isoflurane : baisse de 90 % | 19,3 min | 47,6 min | 17,4 – 21,2 | **écart** |

## M4 — Propofol : délai du pic au site d’effet (Schnider) et paramètres d’Eleveld

Référence (humain) : [Schnider et al., Anesthesiology 1999;90:1502-16 (résumé) ; Eleveld et al., Br J Anaesth 2018;120:942-59](https://doi.org/10.1097/00000542-199906000-00003)

Conditions : Bolus de 2 mg/kg, homme de 35 ans, 70 kg, 170 cm. Tolérance : pic : 1,7 ± 0,1 min (prédiction publiée) ; Eleveld : ± 1 %.
Hypothèses ajoutées : bolus instantané dans le compartiment central.

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| Schnider : délai du pic après bolus | 1,7 min | 1,5 min | 1,6 – 1,8 | **écart** |
| Eleveld, individu de référence : V1 | 6,28 L | 6,28 L | 6,22 – 6,34 | dans la tolérance |
| Eleveld, individu de référence : ke0 | 0,146 /min | 0,146 /min | 0,145 – 0,147 | dans la tolérance |

## M5 — Rocuronium 0,6 mg/kg : durée, récupération et sugammadex 2 mg/kg

Référence (humain) : [Ishigaki et al., Anesth Analg 2016;122:706-11 ; Blobner et al., Eur J Anaesthesiol 2010;27:874-81 (résumés)](https://doi.org/10.1213/ANE.0000000000001094)

Conditions : Adulte de 75 kg, monitorage à l’adducteur du pouce ; sugammadex à la réapparition de la 2ᵉ réponse. Tolérance : entre les 5ᵉ et 95ᵉ percentiles publiés ; sugammadex : 1,5 ± 0,5 min.
Hypothèses ajoutées : durées comptées à partir de l’injection ; récupération mesurée sur la première réponse du TOF ; la réapparition de la 2ᵉ réponse suit une règle illustrative (T1 à 10 %).

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| Durée clinique (retour de T1 à 25 %) | 31 min | 27 min | 19 – 48 | dans la tolérance |
| Indice de récupération (T1 25 → 75 %) | 10 min | 18,1 min | 7 – 19 | dans la tolérance |
| Récupération totale (TOF 0,9) | 50 min | 59 min | 35 – 93 | dans la tolérance |
| Sugammadex 2 mg/kg à la 2ᵉ réponse → TOF 0,9 | 1,5 min | 2,23 min | 1 – 2 | **écart** |

## M5 — Sugammadex : temps jusqu’au TOF 0,9 simulés par l’article source

Référence (autre modèle) : [Kleijn et al., Br J Clin Pharmacol 2011;72:415-33, tableau 6 (texte intégral, PMC3175511)](https://doi.org/10.1111/j.1365-2125.2011.04000.x)

Conditions : Adulte de 40 ans, 75 kg, clairance 100 mL/min, sans sévoflurane. Tolérance : ± 30 % de la médiane publiée.
Hypothèses ajoutées : équations reconstituées à partir de la structure décrite (elles figurent en images dans l’article) ; dose de rocuronium du scénario modéré non précisée : 0,6 mg/kg.

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| 16 mg/kg, 3 min après rocuronium 1,2 mg/kg | 0,8 min | 0,537 min | 0,56 – 1,04 | **écart** |
| 4 mg/kg, 15 min après rocuronium 0,6 mg/kg | 1,5 min | 1,44 min | 1,05 – 1,95 | dans la tolérance |
| 2 mg/kg à la réapparition de la 2ᵉ réponse | 1,4 min | 2,23 min | 0,98 – 1,82 | **écart** |

## M8 — Oxygénation en ventilation unipulmonaire (essai randomisé, bras propofol)

Référence (humain) : [Cho et al., BMC Anesthesiol 2017;17:9, tableau 2 et résultats (texte intégral)](https://doi.org/10.1186/s12871-017-0302-x)

Conditions : Décubitus latéral, PEP 5. Deux poumons : 8 mL/kg (≈ 530 mL), FiO2 0,5. Un poumon : 6 mL/kg (≈ 400 mL), FiO2 1,0. Tolérance : moyenne ± 1 écart-type publié.
Hypothèses ajoutées : homme de 170 cm ; poumon gauche opéré, en haut ; fréquence 12/min (ajustée dans l’essai pour la PaCO2) ; vasoconstriction hypoxique à 50 % (curseur par défaut) ; débit cardiaque et VO2 du patient simulé, non ceux de l’essai.

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| PaO2, deux poumons | 231 mmHg | 232 mmHg | 171 – 291 | dans la tolérance |
| PaO2 à 30 min d’un seul poumon | 202 mmHg | 187 mmHg | 120 – 284 | dans la tolérance |

## M1 — Retrouver la résistance et la compliance à partir des courbes affichées

Référence (analytique) : [Équation du mouvement ; tolérances annoncées par le poumon d’essai ASL 5000](https://www.ingmarmed.com/product/asl-5000-breathing-simulator/)

Conditions : Volume contrôlé 500 mL, 12/min, PEP 5, ventilateur à piston, après 90 s. Tolérance : compliance ± 5 %, résistance ± 10 %.
Hypothèses ajoutées : ajustement par moindres carrés sur l’inspiration à débit constant.

| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |
|---|---|---|---|---|
| Compliance retrouvée (R 5, C 60) | 60 mL/cmH₂O | 60 mL/cmH₂O | 57 – 63 | dans la tolérance |
| Résistance retrouvée (R 5, C 60) | 5 cmH₂O/L/s | 4,98 cmH₂O/L/s | 4,5 – 5,5 | dans la tolérance |
| Compliance retrouvée (R 10, C 40) | 40 mL/cmH₂O | 40 mL/cmH₂O | 38 – 42 | dans la tolérance |
| Résistance retrouvée (R 10, C 40) | 10 cmH₂O/L/s | 9,97 cmH₂O/L/s | 9 – 11 | dans la tolérance |
| Compliance retrouvée (R 20, C 30) | 30 mL/cmH₂O | 30 mL/cmH₂O | 28,5 – 31,5 | dans la tolérance |
| Résistance retrouvée (R 20, C 30) | 20 cmH₂O/L/s | 20 cmH₂O/L/s | 18 – 22 | dans la tolérance |
| Compliance retrouvée (R 30, C 80) | 80 mL/cmH₂O | 80 mL/cmH₂O | 76 – 84 | dans la tolérance |
| Résistance retrouvée (R 30, C 80) | 30 cmH₂O/L/s | 30 cmH₂O/L/s | 27 – 33 | dans la tolérance |
