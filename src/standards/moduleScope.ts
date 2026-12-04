/**
 * Honest scope of each module (audit 2026-11-27, recovery plan Gate 0).
 *
 * A module stays « prototype » until it has passed its gates: credibility plan, adversarial tests,
 * two named clinical reviewers recorded in the claim registry, and a learner check. The line
 * « notModelled » is shown on screen at all times, so a learner never mistakes an illustration
 * for a validated simulation. Update it in the same pull request that fixes the limitation.
 */
export type ModuleStatus = 'prototype' | 'reviewed';

export interface ModuleScope {
  status: ModuleStatus;
  /** One short sentence: the most important thing this module does NOT model yet. */
  notModelled: { fr: string; en: string };
}

export const MODULE_SCOPE: Record<string, ModuleScope> = {
  M1_M2: {
    status: 'prototype',
    notModelled: {
      fr: 'Capacité de la chaux, azote libéré par le patient, captation propre à chaque halogéné, modes assistés (VS-AI, PRVC). Constantes du circuit pédagogiques.',
      en: 'Absorbent capacity, nitrogen released by the patient, agent-specific uptake, assisted modes (PSV, PRVC). Circuit constants are teaching values.',
    },
  },
  M3: {
    status: 'prototype',
    notModelled: {
      fr: 'Élimination tardive plus lente que les références (voir le banc d’essai public) ; plusieurs paramètres tissulaires non vérifiés ; patient isolé.',
      en: 'Several tissue parameters are unverified; isolated patient, not linked to the other rooms.',
    },
  },
  M4: {
    status: 'prototype',
    notModelled: {
      fr: 'EEG et DSA synthétiques ; contrôleur AIVOC heuristique, pas l’algorithme d’une pompe réelle. (Le temps des médicaments peut être accéléré : la vitesse est affichée.)',
      en: 'Synthetic EEG and DSA; heuristic TCI controller, not a real pump algorithm. (Drug time can be accelerated: the speed is shown.)',
    },
  },
  M5: {
    status: 'prototype',
    notModelled: {
      fr: 'Pharmacocinétique et TOF publiés (Kleijn 2011) associés à une réponse T1 d’une autre étude : association non validée. Compte de réponses, PTC et sourcil illustratifs ; patient moyen, sans variabilité ; la recurarisation est peu marquée.',
      en: 'Published pharmacokinetics and TOF (Kleijn 2011) combined with a T1 response from another study: not validated together. Response count, PTC and eyebrow illustrative; typical patient only; recurarisation is weak.',
    },
  },
  M6: {
    status: 'prototype',
    notModelled: {
      fr: 'Image échographique illustrative (pas une sonde calibrée), plexus schématique ; pression d’injection en valeurs fixes par zone (pas une simulation de pression) ; la diffusion de l’anesthésique n’est pas modélisée.',
      en: 'Illustrative ultrasound image (not a calibrated probe), schematic plexus; injection pressure uses fixed values per zone (not a pressure simulation); anaesthetic spread is not modelled.',
    },
  },
  M7: {
    status: 'prototype',
    notModelled: {
      fr: 'Leçon de trajectoire : pas de perte de résistance au toucher ; la trajectoire proposée par défaut donne la réponse.',
      en: 'Trajectory lesson: no tactile loss of resistance; the default trajectory gives the answer.',
    },
  },
  M8: {
    status: 'prototype',
    notModelled: {
      fr: 'Échanges gazeux à l’équilibre seulement (pas de délai), sans espace mort de l’appareillage ni modification du débit cardiaque ; tailles de lumière illustratives.',
      en: 'Steady-state gas exchange only (no time course), no apparatus dead space or cardiac output change; illustrative lumen sizes.',
    },
  },
  M9: {
    status: 'prototype',
    notModelled: {
      fr: 'Scénarios scriptés : les gestes et les doses suivent les aides cognitives SFAR et les protocoles marocains (vérifiés le 3 décembre 2026, non encore relus par un clinicien) ; l’évolution des constantes est un modèle pédagogique, pas une courbe réelle.',
      en: 'Scripted scenarios: steps and doses follow the SFAR cognitive aids and Moroccan protocols (checked 3 December 2026, not yet reviewed by a clinician); the vital-sign course is a teaching model, not a real curve.',
    },
  },
  M10: {
    status: 'prototype',
    notModelled: {
      fr: 'Scores sur cas fictifs ; jeûne limité à l’adulte en chirurgie programmée.',
      en: 'Scores on fictional cases; fasting limited to adults having elective surgery.',
    },
  },
  M16: {
    status: 'prototype',
    notModelled: {
      fr: 'Trente et un médicaments du bloc courant ; RCP français (ANSM), le produit marocain peut différer. Calculateur réservé à l’adulte, sans lidocaïne adrénalinée ; il additionne des repères de RCP, ce n’est pas une formule publiée. Non relu par un clinicien.',
      en: 'Thirty-one everyday theatre drugs; French labels (ANSM), the Moroccan product may differ. Calculator for adults only, without lidocaine with adrenaline; it adds label limits, not a published formula. Not reviewed by a clinician.',
    },
  },
  M15: {
    status: 'prototype',
    notModelled: {
      fr: 'Fiches tirées de textes déjà vérifiés (aides cognitives SFAR, fiches du CHU Hassan II de Fès, SMAAR, OMS, HAS) ; non relues par un clinicien. Le référentiel douleur marocain ouvert couvre l’orthopédie seulement.',
      en: 'Sheets drawn from texts already checked (SFAR cognitive aids, CHU Hassan II Fès sheets, SMAAR, WHO, HAS); not reviewed by a clinician. The Moroccan pain text opened covers orthopaedics only.',
    },
  },
  M14: {
    status: 'prototype',
    notModelled: {
      fr: 'Cursus en construction : la carte de couverture montre ce qui manque. Aucun cours n’est relu par des anesthésistes ni évalué auprès d’apprenants ; réussite et maîtrise sont des règles du simulateur.',
      en: 'Curriculum in progress: the coverage map shows what is missing. No course is reviewed by anaesthetists nor tested with learners; pass and mastery rules are the simulator’s.',
    },
  },
  M13: {
    status: 'prototype',
    notModelled: {
      fr: 'Contrôles décrits par écrit (sauf l’essai sur poumon test) : pas de gestes à réaliser ; formulation non relue ; seuil de réussite non validé.',
      en: 'Checks are described in text (except the test-lung run): no hands-on actions; wording not reviewed; pass rule not validated.',
    },
  },
  M12: {
    status: 'prototype',
    notModelled: {
      fr: 'Questions fondées sur des sources citées mais pas encore relues par deux anesthésistes ; concours blanc non étalonné sur des candidats.',
      en: 'Questions rest on cited sources but are not yet reviewed by two anaesthetists; the mock exam is not calibrated on candidates.',
    },
  },
  M11: {
    status: 'prototype',
    notModelled: {
      fr: 'Progression déclarée par l’apprenant : ce n’est pas une certification.',
      en: 'Progress is self-declared by the learner: it is not a certification.',
    },
  },
};

export function scopeFor(moduleId: string): ModuleScope | undefined {
  return MODULE_SCOPE[moduleId];
}
