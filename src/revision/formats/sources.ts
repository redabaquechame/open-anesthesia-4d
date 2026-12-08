/**
 * Documents that define each exam format, opened on 2026-12-08 (PDFs read in full).
 * Shown under each format on screen so the rule can be checked.
 */
export interface FormatSource {
  id: string;
  label: string;
  url: string;
  /** What the application takes from it, in its own words. */
  used: string;
}

export const FORMAT_SOURCES = {
  cngScoring: {
    id: 'cng-2024-25',
    label: 'Conseil scientifique en médecine (MESR) et COSUI R2C, « Règles générales de notation, épreuves dématérialisées, année 2024-25 », CNG, 5 octobre 2024',
    url: 'https://cng.sante.fr/CONSIGNES_CS_2024-2025',
    used: 'QRM de 4 à 5 propositions, notées 1 / 0,5 / 0,2 / 0 point pour 0, 1, 2, 3 discordances ou plus ; réponse inacceptable cochée ou indispensable oubliée = 0. QROC : 5 mots au plus ; réponse exacte 1 point, acceptable 0,5. Dossier progressif : chaque question notée sur 1 point. TCS : note fondée sur les réponses d’un panel d’experts.',
  },
  ednMemento: {
    id: 'cng-memento-edn-2025',
    label: 'CNG, « Épreuves dématérialisées nationales (EDN), mémento du candidat », octobre 2025 (arrêté du 21 décembre 2021, article 7)',
    url: 'https://www.cng.sante.fr/documents/memento-candidat-edn-octobre-2025',
    used: 'Chaque dossier progressif compte de 3 à 8 questions ; les questions apparaissent au fil de la validation et les réponses ne sont plus modifiables.',
  },
  esaicGuide: {
    id: 'esaic-diploma-guide-2025',
    label: 'ESAIC, « Diploma Guide » 2025, partie I de l’EDAIC',
    url: 'https://esaic.org/wp-content/uploads/2025/02/Diploma-Guide-English-2025.pdf',
    used: 'Deux épreuves de 60 questions ; chaque question est un énoncé suivi de 5 propositions, chacune vraie ou fausse ; une bonne réponse rapporte un point, une réponse fausse ou blanche aucun.',
  },
  fmpcGuide: {
    id: 'fmpc-guide-2021',
    label: 'FMPC Casablanca, « Guide de préparation du concours d’internat et de résidanat, filière médecine », version juin 2021',
    url: 'https://www.fmpc.ac.ma/wp-content/uploads/2025/03/programme-internat-residanat-2021.pdf',
    used: 'Chaque épreuve dure 2 heures pour quatre questions tirées au sort ; épreuve d’admission : quatre questions d’urgence et de conduite à tenir. Plans types et conseils de rédaction (p. 14-17) ; liste des questions d’urgences médicales et chirurgicales (p. 32-36).',
  },
} satisfies Record<string, FormatSource>;
