/**
 * « Historique des corrections »: clinical content that was wrong, unclear or overstated, and what changed.
 * Written from the git history (commit messages and diffs); newest first. Add an entry with every
 * clinical correction. The full technical history is on GitHub (CORRECTIONS_HISTORY_URL).
 */
export interface Correction {
  date: string;
  /** Rooms touched (module tabs). */
  modules: string[];
  what: string;
}

export const CORRECTIONS_HISTORY_URL = 'https://github.com/redabaquechame/open-anesthesia-4d/commits/main';

export const CORRECTIONS: Correction[] = [
  {
    date: '2026-12-10',
    modules: ['M14', 'M12'],
    what: 'Cours « Liquides, électrolytes et équilibre acide-base », partie C (résidanat items 36, 38 et 39), trois leçons : acidoses et alcaloses, anurie et insuffisance rénale aiguë, syndrome de résorption (hystéroscopie et résection de prostate). Textes : SRLF/SFMU 2019, SFAR/SRLF 2015 (IRA), SRLF/SFAR 2015 (épuration extrarénale), KDIGO 2012, SMMU/SMAAR 2023 (crush syndrome), CNGOF 2013 et BSGE/ESGE 2016 (hystéroscopie). L’alcalose métabolique, les troubles respiratoires et le TURP syndrome n’ont pas de recommandation ouverte : deux revues en accès libre, un cours du Collège français des urologues et un cas clinique de Fès, signalés comme tels. Les limites de l’hystéroscopie ne sont pas transposées à la prostate ; la règle « 0,7 » de l’alcalose n’est pas enseignée (les textes ouverts donnent 0,6) ; l’erreur d’unité du texte SMMU/SMAAR (26,5 mmol/L au lieu de µmol/L) est signalée. Six sujets rédactionnels FMPC (items 36 à 41) complétés. 21 affirmations sourcées, 42 questions, 7 questions d’autres formats, un dossier progressif, 6 exercices de calcul. Pas encore relu par un clinicien.',
  },
  {
    date: '2026-12-09',
    modules: ['M14', 'M12'],
    what: 'Cours « Liquides, électrolytes et équilibre acide-base », partie B (résidanat items 37, 40 et 41 ; ISPITS IAR24), trois leçons : hyponatrémie et hypernatrémie, hyperkaliémie et hypokaliémie, calcium-magnésium-phosphore et syndrome de renutrition. Aucune recommandation française n’existe sur ces troubles : textes marocains d’abord (guide des urgences pédiatriques 2018, SMMU/SMAAR 2023, protocole AMAREN 2018, CNR/SMAAR 2024, liste AMMPS revue le 9 décembre), puis Society for Endocrinology 2016, recommandation européenne 2014, UK Kidney Association et Resuscitation Council UK 2025 ; l’hypernatrémie et la correction de l’hypokaliémie reposent sur deux revues en accès libre, signalées comme telles. Les leçons signalent que le chlorure de calcium cité par des textes marocains n’est pas vendu au Maroc (le gluconate à 30 mL le remplace) et que l’affiche AMAREN n’a pas de palier entre 3,5 et 4 ni entre 5 et 5,5 mmol/L de potassium. Aucune formule tirée d’un article non libre (déficit en eau, Adrogué-Madias, calcémie corrigée) ni dose de phosphate IV n’est enseignée. 11 affirmations sourcées, 34 questions, 6 exercices de calcul. Pas encore relu par un clinicien.',
  },
  {
    date: '2026-12-08',
    modules: ['M14', 'M12'],
    what: 'Nouveau cours « Liquides, électrolytes et équilibre acide-base », partie A (ISPITS IAR03, IAR23 et IAR24), quatre leçons : les solutés et ce qui est vendu au Maroc (liste AMMPS, guide du nouveau-né du ministère de la Santé, SFAR/SFMU 2021, ANSM, ESICM 2024, NICE), le remplissage périopératoire de l’adulte (SFAR 2024, ERAS 2018), le remplissage en réanimation et aux urgences (HAS 2025, ESICM 2025, SMMU/SMAAR 2023) et l’enfant (SFAR 2024, SFAR/ADARPEF 2023, HAS 2025, NICE NG29, guide marocain des urgences pédiatriques 2018, plans de l’OMS). Les écarts entre textes sont montrés : bolus de l’enfant à 20 mL/kg au Maroc et 10 mL/kg en France et au Royaume-Uni, plan B à 100 ou 75 mL/kg, classement du Ringer lactate, cible de PAM du traumatisé crânien (80 ou 90 mmHg dans le même texte marocain). 32 questions et 8 exercices de calcul.',
  },
  {
    date: '2026-12-08',
    modules: ['M14', 'M12'],
    what: 'Relecture à l’aveugle de 30 affirmations tirées au hasard : 28 exactes, une incomplète. Endocardite (ESC 2023) : il manquait la recommandation de classe IIb, niveau C : chez le patient à haut risque, une antibioprophylaxie systémique peut être envisagée avant un geste invasif respiratoire, digestif, génito-urinaire, cutané ou musculo-squelettique ; elle est ajoutée au cours et à la source, relue sur le PDF publié. Transfusion en réanimation (ESICM 2020) : la force de chaque recommandation est maintenant écrite ; seuls 7 g/dL en réanimation générale, 7,5 g/dL après chirurgie cardiaque et l’absence de plaquettes au-dessus de 100 × 10⁹/L sont des recommandations fortes ; le sepsis, le sevrage, le syndrome coronarien aigu, les plaquettes sous 10 × 10⁹/L et le plasma sont des suggestions conditionnelles (texte intégral relu). Après une mise à jour, l’application installe la nouvelle version dès l’ouverture, et le bouton « Actualiser » recharge la page à coup sûr.',
  },
  {
    date: '2026-12-08',
    modules: ['M1_M2', 'M14'],
    what: 'Appareil d’anesthésie (M1) : la machine en 3D est retirée, elle n’aidait pas à comprendre. À sa place, un schéma animé par la simulation montre le soufflet (ou le piston), les deux valves et le ballon : à la déconnexion, le soufflet ascendant s’affaisse et le soufflet descendant continue de bouger. Le mode « ECOS à l’aveugle » masque le nom de la panne au lieu d’un capot opaque. Les tâches des cours disent « appareil simulé » au lieu de « machine 3D ».',
  },
  {
    date: '2026-12-08',
    modules: ['M14', 'M13', 'M12'],
    what: 'Nouveau cours « Soins infirmiers en réanimation » (ISPITS IAR24 et IAR27), cinq leçons : préparer le box (livret de la réanimation de l’Hôpital Militaire Avicenne de Marrakech, fiche SRLF n°2, chariot d’urgence HAS 2026 et SFAR 2004, alarmes ANSM 2019), aspiration endotrachéale (SRLF n°4, AARC 2022, SFAR-SRLF 2017), trachéotomie (SKR/SRLF 2026, SRLF/SFAR 2018, ICS 2020, algorithme d’urgence du NTSP), drains thoraciques (recommandations françaises 2023, BTS 2023) et relais de catécholamines (SRLF n°8, dilutions du livret de Marrakech, étiquetage SFAR/SFPC 2016 et OMéDIT 2019, deux études sur le relais). Le « maximum 400 mmHg » d’aspiration d’une thèse marocaine est montré en « attention » et non enseigné : il double la limite adulte de l’AARC 2022. Aucune limite d’alarme chiffrée n’est donnée. Chambre des erreurs : nouvelle salle « Box de réanimation » (16 contrôles, 9 vitaux). 36 questions et 5 exercices de calcul.',
  },
  {
    date: '2026-12-07',
    modules: ['M9', 'M15', 'M14'],
    what: 'Salle de crise : 9e scénario, « Piqûre de scorpion grave de l’enfant (classe III) », d’après l’affiche du centre antipoison marocain (CAPM) et la série pédiatrique de Marrakech : classer, ventiler, dobutamine au poids, remplissage prudent ; trois pièges (remplissage rapide, nicardipine, sortie à 4 h). La fiche correspondante apparaît dans les protocoles, avec « si la seringue autopulseuse manque » d’après la même affiche. Le poids n’est plus limité à l’adulte dans ce scénario (10 à 50 kg). La leçon « Envenimations » renvoie au scénario.',
  },
  {
    date: '2026-12-07',
    modules: ['M14'],
    what: 'Cours « Réanimation » : trois leçons ajoutées. Intoxications aiguës d’après la SRLF-SFMU 2020 (admission en réanimation, intubation, lavage gastrique et charbon activé, naloxone, flumazénil, N-acétylcystéine, cardiotoxiques, épuration). Intoxications fréquentes au Maroc : paraphénylène-diamine (série de Fès), phosphure d’aluminium (série de Rabat), organophosphorés (Eddleston 2008), méthanol sans fomépizole (Fès 2023, EXTRIP 2015), monoxyde de carbone (affiche du CAPM). Envenimations : scorpion et serpent d’après les affiches du CAPM et la série pédiatrique de Marrakech. L’affiche du CAPM sur le scorpion donne deux doses de départ de dobutamine (7 et 5 µg/kg/min) : la leçon le dit. 22 questions et 4 exercices de calcul ajoutés.',
  },
  {
    date: '2026-12-06',
    modules: ['M14'],
    what: 'Cours « Réanimation ». États de choc : la leçon s’appuyait sur la conférence de consensus ESICM de 2014, remplacée par les recommandations ESICM 2025 ; diagnostic (l’hypotension n’est pas exigée, temps de recoloration cutanée, échographie en première intention), cibles de pression (traumatisé, traumatisme crânien, choc cardiogénique) et remplissage (épreuve de 200 à 500 mL en 5 à 10 min, lever de jambes passif, la PVC n’est pas une cible) sont passés à 2025 ; la définition et les quatre mécanismes restent attribués à 2014. Les questions sont mises à jour, la question sur l’inotrope est remplacée par une question sur le lever de jambes passif. Nutrition : les recommandations françaises SRLF-GFRUP 2025 (6 à 8 kcal/kg/j et protéines basses la première semaine chez le ventilé, pas de parentérale complémentaire avant J7, pas de mesure du volume gastrique en routine) sont ajoutées après le texte marocain 2024, et leurs désaccords sont expliqués. Modules ISPITS IAR24 et IAR27 : titres complets de leurs fiches.',
  },
  {
    date: '2026-12-05',
    modules: ['M3', 'M6', 'HOME'],
    what: 'Réalisme (suite). Halogénés (M3) : le cerveau dessiné en forme simple est remplacé par les gyrus, le cervelet et le tronc cérébral réels de BodyParts3D, ajustés à l’intérieur du crâne. Échographie (M6) : les muscles du cou (scalènes antérieur et moyen, sterno-cléido-mastoïdien, omo-hyoïdien) sont ajoutés en 3D et dans l’image ; le plexus apparaît entre les scalènes antérieur et moyen. Un muscle épais projetait une bande sombre jusqu’à la plèvre, absente des vraies images une fois le gain réglé : son atténuation est ramenée près de celle des tissus mous. Les étiquettes de l’image ne se chevauchent plus. Accueil : l’image de la salle des gestes est refaite.',
  },
  {
    date: '2026-12-05',
    modules: ['M3', 'M6'],
    what: 'Réalisme. Halogénés (M3) : le corps dessiné en formes simples est remplacé par la peau, les poumons, le cœur, le foie et les reins réels du modèle de référence HuBMAP (données Visible Human, CC BY 4.0) ; cerveau, muscles et graisse restent schématiques et le disent. Échographie (M6) : le grain était un bruit pixel par pixel ; il suit maintenant la réponse de la sonde (grain allongé en travers, plus fin au foyer). Les vaisseaux n’ont plus de contour à facettes ; leurs parois sont brillantes en haut et en bas et s’effacent sur les côtés, comme sur une vraie image ; la graisse a des cloisons, le muscle des stries, les plans des fascias ondulent. Vue 3D : os moins éblouissants, peau en disque estompé au lieu d’un carré.',
  },
  {
    date: '2026-12-05',
    modules: ['M3', 'M4', 'M5', 'M6', 'M8'],
    what: 'Images 3D et échographie. Bloc sus-claviculaire (M6) : le dôme pleural schématique était placé sous la première côte, si bien que l’ombre de la côte cachait toujours la plèvre et que l’étiquette « Plèvre » montrait une zone noire ; la coupe longeait la côte sur toute sa longueur. Le dôme est replacé dans la courbe de la côte, sous l’artère qui le surplombe, et la sonde est en coupe coronale oblique (Yadav 2016) : artère, côte, plèvre et plexus sont dans la même image. Sous la plèvre, un grain mobile figure le glissement pleural ; sous la côte, une ombre noire (Lichtenstein 2014). Le plexus apparaît en nodules hypoéchogènes (Yang 1998) au lieu de cercles gris. Orientation de l’image : « antéro-médial / postéro-latéral ». Halogénés (M3) : le corps « jouet » sans étiquettes devient un schéma anatomique annoté (organes à leur place, muscles dans les quatre membres, graisse sous la peau). AIVOC (M4) : le spectrogramme n’avait ni axe de fréquence, ni axe de temps, ni échelle de couleur ; les compartiments n’étaient pas nommés. Curares (M5) : la jonction neuromusculaire est annotée (terminaison, vésicules, fente, plis jonctionnels, récepteurs sur les crêtes, capillaire) et marquée « schéma ». Fibroscopie (M8) : étiquettes qui se chevauchaient séparées, flèche de pesanteur nommée. Accueil : deux images montraient d’anciennes versions (appareil avec deux poumons, échographie sans plexus) ; elles sont refaites.',
  },
  {
    date: '2026-12-04',
    modules: ['M9', 'M12', 'M14', 'M15', 'M16'],
    what: 'Sécurité (audits du 4 décembre) : dans les exercices « intoxication aux anesthésiques locaux », « hémorragie massive » et « hémorragie du post-partum », un arrêt cardiaque revenait en rythme normal sans massage ni choc ; une fois l’arrêt survenu, il reste maintenant un arrêt. Carte adrénaline : « soit 0,1 mg » devient « 0,1 mg/mL ». Émulsion lipidique : sous 70 kg, la dose s’affiche comme un débit en mL/min. Question d’anaphylaxie de grade III : alignée sur l’aide cognitive SFAR (100 à 200 µg), l’écart avec le texte britannique (50 µg) est expliqué. Protamine : le texte SMAAR 2019 se contredit (50 mg en 10 min, mais 30 mg/h au plus) ; une note le signale. Calculateur d’anesthésiques locaux : la limite au poids ne dépasse plus le plafond de sa source (ropivacaïne 200 mg, lidocaïne 300 mg, bupivacaïne 175 mg) ; avant, 300 mg de ropivacaïne passaient à 100 kg. « UI » au lieu de « IU ». Bandeau : « relecture clinique en cours » devient « aucune donnée relue par un clinicien à ce jour ». Tâches des leçons césarienne et ritonavir corrigées. Douze affirmations tirées des recommandations ESC 2022, ESC 2023 et hyponatrémie 2014 ont été relues mot à mot sur le PDF publié : onze étaient exactes ; l’antibioprophylaxie de l’endocardite ajoutait un maximum de 2 g chez l’enfant absent du tableau 6 (retiré) et réduisait l’exclusion des céphalosporines à l’anaphylaxie (elle vaut aussi pour l’angio-œdème et l’urticaire) ; la liste des patients à haut risque est complétée.',
  },
  {
    date: '2026-12-04',
    modules: ['M1_M2', 'M3', 'M4', 'M8', 'M9', 'M10', 'M16'],
    what: 'Calculateur d’anesthésiques locaux : la ropivacaïne en infiltration n’avait pas de plafond en milligrammes (jusqu’à 600 mg à 200 kg) ; plafond de 200 mg de la revue de 2018 ; rappels sourcés grossesse et sujet âgé. Jeûne : une prise de la veille au soir était comptée comme du jour même. Dantrolène : la dose répétée est aussi plafonnée à 300 mg (EMHG). Fentanyl : la dose courante (1 à 7 µg/kg) s’affiche avant la forte dose (20 à 100 µg/kg). Ventilation unipulmonaire (M8) : l’équation du shunt minimisait l’hypoxémie (en apnée, PaO₂ restait à 45 mmHg) ; corrigée, l’écart avec l’essai de référence est publié. Ballon manuel vide : le patient ne peut plus y inspirer de gaz. Consommation d’agent (M3) : volume de vapeur FGF × d/(1 − d) ; la CAM affichée ajoute le protoxyde d’azote. Schnider (M4) : la masse maigre de James ne s’effondre plus chez l’obèse sévère.',
  },
  {
    date: '2026-12-03',
    modules: ['M1_M2'],
    what: 'Appareil : les deux poumons dessinés à côté de la machine représentaient les deux compartiments du modèle ; lors d’un bronchospasme, un seul semblait gêné, comme une atteinte d’un seul côté. Ils sont remplacés par un poumon test sur la pièce en Y, qui se remplit avec le volume du poumon simulé ; le bronchospasme se lit sur les courbes.',
  },
  {
    date: '2026-12-03',
    modules: ['M9'],
    what: 'Hyperthermie maligne (exercice) : une fibrillation ventriculaire sans réanimation ne revenait jamais en rythme normal par erreur ; elle reste maintenant une FV. Dose de dantrolène plafonnée selon l’EMHG.',
  },
  {
    date: '2026-12-03',
    modules: ['M9'],
    what: 'Score d’ordre des gestes : il affichait 100 % quand il n’y avait rien à comparer ; il affiche maintenant « non évaluable ».',
  },
  {
    date: '2026-12-03',
    modules: ['M16'],
    what: 'Calculateur d’anesthésiques locaux : le poids est obligatoire ; la limite retenue est la plus basse entre le RCP français et la dose au kilo × le poids. Avant, un patient de 45 kg recevait la limite de 400 mg de lidocaïne.',
  },
  {
    date: '2026-12-03',
    modules: ['M9', 'M6', 'M14'],
    what: 'Émulsion lipidique (toxicité des anesthésiques locaux) : trois schémas différents coexistaient. Le schéma SFAR est la référence partout ; le schéma britannique est présenté comme une autre option.',
  },
  {
    date: '2026-12-03',
    modules: ['M16', 'M15'],
    what: 'Encadrés « Les sources ne disent pas la même chose » : noradrénaline (tartrate ou base, ampoule de Fès), céfazoline, sugammadex et insuffisance rénale, néostigmine et atropine, transfusion massive.',
  },
  {
    date: '2026-12-03',
    modules: ['M12'],
    what: 'Question sur l’anaphylaxie : l’adrénaline IM concerne le patient hors du bloc, sans voie veineuse ; au bloc, l’adrénaline IV est titrée (SFAR/SFA 2025).',
  },
  {
    date: '2026-12-03',
    modules: ['M10'],
    what: 'Scores préopératoires : une réponse enregistrée qui ne correspond à aucune option comptait 0 point ; elle compte maintenant comme non répondue.',
  },
  {
    date: '2026-12-03',
    modules: ['HOME', 'M4', 'M6'],
    what: 'Formulations corrigées : « vérifié » devient « comparé par l’IA, pas encore relu par un clinicien » ; l’image d’échographie est dite illustrative ; les modèles Schnider, Marsh et Minto portent « à vérifier ».',
  },
  {
    date: '2026-12-03',
    modules: ['M15'],
    what: 'Fiches de protocole : disponibilité du dantrolène au Maroc corrigée après relecture de la liste AMMPS.',
  },
  {
    date: '2026-12-03',
    modules: ['M1_M2'],
    what: 'Ventilation en volume sur soufflet : la compensation du débit de gaz frais est maintenant modélisée.',
  },
  {
    date: '2026-12-02',
    modules: ['M14'],
    what: 'Cours « Crises au bloc » : écarts relevés par une relecture indépendante corrigés.',
  },
  {
    date: '2026-11-28',
    modules: ['M14'],
    what: 'Cours « Déroulement d’une anesthésie » et « Voies aériennes » : écarts relevés par une relecture indépendante corrigés.',
  },
];
