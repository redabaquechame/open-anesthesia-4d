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
