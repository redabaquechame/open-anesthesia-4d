import type { AppModuleId } from '../../standards/programmeTypes';

const JALONS = 'https://smaar.ma/wp-content/uploads/2023/12/SMAAR-MBACC-Referentiel-de-competences-en-Anesthesie-et-Reanimation-Jalons-_compressed.pdf';

const SOURCES = {
  ispits: {
    label: 'Ministère de la Santé · cadre des ISPITS',
    scope: 'Cadre institutionnel. Maquette actuelle de l’option IAR à confirmer.',
    url: 'https://www.sante.gov.ma/Pages/Org%20sous-tutelle/ISPITS.aspx',
  },
  agadir: {
    label: 'ISPITS Agadir · dossier 2017',
    scope: 'Demande de renouvellement historique hébergée par un tiers.',
    url: 'https://fr.slideshare.net/slideshow/inf-anesthesie_agadir_vf-pdf-yyyyyyyyyyyyyyyyyyyyy/283679502',
  },
  mar: {
    label: 'SMAAR / MBACC · jalons 2023',
    scope: 'Référentiel professionnel de compétences. Les phases décrivent une progression.',
    url: JALONS,
  },
  checkout: {
    label: 'Amechghal et al. · étude marocaine sur la préparation du ventilateur',
    scope: 'Pilote in situ dans un centre. La fiche ci-dessous est un exercice original.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13716458/',
  },
  preop: {
    label: 'SMAR · sécurité en anesthésie, édition 2016',
    scope: 'Document de société savante daté. Section historique sur l’étape pré-anesthésique.',
    url: 'https://smaar.ma/wp-content/uploads/2023/05/Referentiels-SMAR-2016-1.pdf#page=30',
  },
  echo: {
    label: 'SMAAR / MBACC · explorations échographiques, jalon 11',
    scope: 'Repère de progression des résidents dans le référentiel de 2023.',
    url: `${JALONS}#page=25`,
  },
  icu: {
    label: 'SMAAR / MBACC · gestion respiratoire en réanimation, jalon 4',
    scope: 'Repère de progression des résidents dans le référentiel de 2023.',
    url: `${JALONS}#page=10`,
  },
  research: {
    label: 'SMAAR / MBACC · activités d’érudition, jalon 14',
    scope: 'Repère de progression des résidents dans le référentiel de 2023.',
    url: `${JALONS}#page=31`,
  },
} as const;

type SourceId = keyof typeof SOURCES;

type Entry = {
  id: string;
  title: string;
  context: string;
  description: string;
  sources: readonly SourceId[];
  modules: readonly { id: AppModuleId; label: string }[];
  fields: readonly string[];
};

export const MOROCCO_REFERENCE: readonly Entry[] = [
  {
    id: 'plan-etudiant-iar',
    title: 'Préparer un semestre ou un stage IAR',
    context: 'ISPITS · S1 à S6 dans le dossier historique d’Agadir',
    description: 'Comparez les objectifs de votre promotion aux repères historiques et organisez vos exercices.',
    sources: ['ispits', 'agadir'],
    modules: [{ id: 'M14', label: 'Voir les cours' }, { id: 'M12', label: 'Ouvrir la révision' }],
    fields: [
      'Établissement, promotion, semestre et version de la maquette',
      'Objectif ou code figurant dans la maquette',
      'Sujet à préparer et support choisi',
      'Exercice du simulateur ou observation à préparer',
      'Retour reçu et prochaine étape',
    ],
  },
  {
    id: 'carnet-jalons-mar',
    title: 'Travailler un jalon de résidanat',
    context: 'MAR · SMAAR / MBACC 2023',
    description: 'Préparez une situation, consignez un retour et fixez le prochain objectif.',
    sources: ['mar'],
    modules: [{ id: 'M14', label: 'Voir les cours' }],
    fields: [
      'Jalon, phase de progression visée et situation d’exercice',
      'Ce que je veux pouvoir démontrer',
      'Observation ou exercice réalisé',
      'Retour sur un point précis',
      'Prochaine situation à travailler',
    ],
  },
  {
    id: 'poste-reserve-evacuation-aspiration',
    title: 'Atelier sur le poste d’anesthésie',
    context: 'IAR21 · S4, dossier historique d’Agadir',
    description: 'Travaillez la réserve d’oxygène, l’évacuation des gaz et l’aspiration dans la chambre des erreurs.',
    sources: ['agadir', 'checkout'],
    modules: [{ id: 'M13', label: 'Chambre des erreurs' }, { id: 'M1_M2', label: 'Poste et ventilation' }],
    fields: [
      'Poste ou profil simulé et version de sa documentation',
      'Réserve d’oxygène : indice observé et explication',
      'Évacuation des gaz : indice observé et explication',
      'Aspiration : indice observé et explication',
      'Information manquante, action essayée en simulation et retour',
    ],
  },
  {
    id: 'cas-preanesthesique',
    title: 'Préparer une consultation préanesthésique simulée',
    context: 'IAR15 historique · MAR, jalon 7',
    description: 'Justifiez les informations à rechercher et les questions à transmettre à l’encadrant.',
    sources: ['mar', 'preop'],
    modules: [{ id: 'M10', label: 'Cas de consultation' }],
    fields: [
      'Identifiant du cas fictif et objectif de l’exercice',
      'Informations fournies, informations manquantes et leur importance',
      'Éléments à discuter avec l’encadrant',
      'Conclusion de l’exercice et source à vérifier',
    ],
  },
  {
    id: 'transmission-sspi',
    title: 'Répéter une transmission en SSPI',
    context: 'MAR · jalons 12 et 16',
    description: 'Préparez une transmission orale en binôme à partir d’un scénario.',
    sources: ['mar'],
    modules: [{ id: 'M14', label: 'Cours et exemples' }],
    fields: [
      'Situation fictive, intervention et objectif pédagogique',
      'Événements importants pendant le scénario',
      'Information à transmettre en premier et justification',
      'Question ou reformulation de la personne qui reçoit',
      'Élément à mieux transmettre au prochain essai',
    ],
  },
  {
    id: 'observation-echographie',
    title: 'Lire une image échographique',
    context: 'MAR · jalon 11, explorations échographiques',
    description: 'Décrivez les repères et l’incertitude avant de révéler les annotations.',
    sources: ['echo'],
    modules: [{ id: 'M6', label: 'Échographie et bloc simulés' }],
    fields: [
      'Origine de l’image et droit de réutilisation si elle est partagée',
      'Type d’image : enregistrée, fantôme ou simulée',
      'Orientation, repères identifiés et repères incertains',
      'Comparaison avec une référence annotée ou un retour enseignant',
      'Observation à reproduire lors du prochain exercice',
    ],
  },
  {
    id: 'debrief-crise',
    title: 'Débriefer une crise en simulation',
    context: 'MAR · jalons 2, 9 et 16',
    description: 'Reconstituez les faits et repérez une décision ou une transmission à retravailler.',
    sources: ['mar'],
    modules: [{ id: 'M9', label: 'Simulations de crise' }],
    fields: [
      'Nom du scénario, version et objectif',
      'Chronologie simplifiée et indices disponibles à chaque étape',
      'Décision et justification au moment où elle a été prise',
      'Coordination, appel à l’aide ou transmission à travailler',
      'Point à vérifier dans une source et objectif du prochain essai',
    ],
  },
  {
    id: 'lecture-ventilation-reanimation',
    title: 'Comparer deux tracés ventilatoires',
    context: 'IAR24 historique · MAR, jalon 4',
    description: 'Repérez ce qui change entre deux états simulés et expliquez le lien entre réglage et mesure.',
    sources: ['agadir', 'icu'],
    modules: [{ id: 'M1_M2', label: 'Ventilation simulée' }],
    fields: [
      'Profil utilisé et origine des tracés : simulés ou enregistrés',
      'Conditions de départ et paramètres modifiés',
      'Unités et variation mesurée sur chaque tracé',
      'Hypothèse, autre explication possible et limite du modèle',
    ],
  },
  {
    id: 'lecture-pharmacologie',
    title: 'Comparer deux modèles en pharmacologie',
    context: 'IAR18 historique · MAR, jalon 6',
    description: 'Expliquez une différence entre des sorties simulées en vérifiant les hypothèses.',
    sources: ['agadir', 'mar'],
    modules: [{ id: 'M3', label: 'Agents inhalés' }, { id: 'M4', label: 'AIVOC et EEG simulés' }, { id: 'M5', label: 'Curares et monitorage' }],
    fields: [
      'Question pédagogique, modèle et version',
      'Profil simulé, entrée et unité de chaque variable',
      'Sortie observée et écart entre les deux essais',
      'Source de référence, hypothèses et domaine de validité',
    ],
  },
  {
    id: 'lecture-critique',
    title: 'Lire un article ou cadrer son projet de fin d’études',
    context: 'IAR30, IAR37 et IAR38 historiques · MAR, jalon 14',
    description: 'Reliez une question au Maroc à une source et examinez ce que les données permettent de conclure.',
    sources: ['agadir', 'research'],
    modules: [],
    fields: [
      'Question précise, contexte et population concernés',
      'Auteur, titre, année et lien vers la source',
      'Type d’étude et méthode de mesure',
      'Résultat, limite et incertitude',
      'Applicabilité au contexte étudié et prochaine source à consulter',
    ],
  },
];

export function sourcesFor(entry: Entry) {
  return entry.sources.map((id) => SOURCES[id]);
}

export const PEDAGOGICAL_USE = 'Fiche pédagogique pour cas fictif, exercice ou préparation de stage supervisé. N’y inscrivez aucune donnée patient.';

export function templateText(entry: Entry) {
  return [
    `# ${entry.title}`,
    '',
    'Open Anesthésie 4D · fiche pédagogique · 2026-12-02',
    entry.context,
    '',
    PEDAGOGICAL_USE,
    '',
    ...entry.fields.flatMap((field) => [`## ${field}`, '', '________________________________________', '']),
    '## Documents de référence',
    '',
    ...sourcesFor(entry).map((source) => `- ${source.label} — ${source.scope} <${source.url}>`),
    '',
  ].join('\n');
}

