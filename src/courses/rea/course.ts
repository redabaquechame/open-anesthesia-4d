/**
 * Course « Réanimation : gaz du sang, choc, sepsis, SDRA, intoxications » (9 lessons, in French).
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/rea.ts). Moroccan and French
 * texts come first where they exist (SMAAR 2025 sepsis expert opinion, CNR/SMAAR 2024 nutrition, AMAREN 2018
 * hyperglycaemia, CAPM posters for scorpion, snake and carbon monoxide, Moroccan ICU series for PPD,
 * aluminium phosphide and methanol; SRLF/SFMU 2019 metabolic acidosis, SRLF 2019 ARDS, HAS 2025 sepsis,
 * HAS 2014 transfusion, SRLF-SFMU 2020 poisoning),
 * then the European and international texts (ESICM, Surviving Sepsis Campaign 2026, Sepsis-3, global ARDS
 * definition 2024, ARDSNet, European hyponatraemia guideline, Eddleston 2008 for organophosphates, EXTRIP
 * 2015 for methanol, UK Kidney Association for hyperkalaemia, for
 * want of an opened French text). Where they disagree, the lesson says which is the French or Moroccan one.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const REA_COURSE: Course = {
  id: 'rea',
  title: 'Réanimation : gaz du sang, choc, sepsis, SDRA, intoxications',
  summary: 'Lire un gaz du sang, reconnaître et classer un état de choc, traiter un sepsis dans l’heure, ventiler un SDRA sans nuire, corriger kaliémie et natrémie sans danger, transfuser et nourrir au bon seuil, prendre en charge les intoxications et les envenimations : à partir des textes marocains (SMAAR, AMAREN, CNR, centre antipoison CAPM) et français (SRLF, SFMU, HAS), comparés à la Surviving Sepsis Campaign 2026 et aux recommandations européennes.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar24', 'iar27'],
  lessons: [
    // ── 1 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-gds',
      title: 'Gaz du sang et équilibre acide-base',
      objectives: [
        'Calculer la PaCO₂ attendue et reconnaître une acidose mixte',
        'Calculer le trou anionique corrigé par l’albumine et en tirer les causes',
        'Interpréter un lactate : prélèvement, gravité, types A et B',
        'Citer les indications du bicarbonate, de l’épuration et du réglage ventilatoire selon la SRLF/SFMU 2019',
      ],
      jalons: [2, 3],
      pretest: ['q-rea-winter', 'q-rea-ag-albumin'],
      levels: {
        essentiel: [
          { text: 'SRLF/SFMU 2019 : devant des bicarbonates bas, un gaz du sang artériel élimine une alcalose respiratoire, confirme l’acidose métabolique et cherche une acidose mixte. PaCO₂ attendue = 1,5 × [HCO₃⁻] + 8 ± 2 mmHg. Une PaCO₂ mesurée plus haute que l’attendue, avec pH < 7,38 et HCO₃⁻ < 20 mmol/L, signe une acidémie mixte.', claimIds: ['rea-acid-abg-winter'] },
          { text: 'Trou anionique (TA) = Na⁺ − (Cl⁻ + HCO₃⁻) = 12 ± 4 mmol/L. La SRLF/SFMU 2019 préfère le TA corrigé par l’albumine : TA + (40 − albuminémie en g/L) × 0,25 ; au-delà de 12 mmol/L, il est élevé.', claimIds: ['rea-acid-ag'] },
          { text: 'Un TA élevé signe l’accumulation d’un acide dont l’anion n’est pas le chlore : lactate, acétoacétate, hydroxybutyrate, oxalate, glycolate, formiate, salicylate, sulfate. Un TA normal avec hyperchlorémie évoque, entre autres, le remplissage au sérum salé.', claimIds: ['rea-acid-ag-anions'] },
          { text: 'Toute hyperlactatémie, quelle que soit sa valeur, est un marqueur de gravité (SRLF/SFMU 2019, R2.2) ; le pH seul ne suffit pas à repérer le patient grave. On suit le lactate dans les premières heures.', claimIds: ['rea-acid-lactate-severity'] },
        ],
        clinique: [
          { text: 'Prélèvement du lactate (SRLF/SFMU 2019) : un lactate veineux normal écarte l’hyperlactatémie ; élevé, on le confirme sur sang artériel ; le lactate capillaire ne sert pas au diagnostic.', claimIds: ['rea-acid-lactate-sampling'] },
          { text: 'Type A (hypoxie tissulaire) : chocs septique, hémorragique ou cardiogénique, anémie sévère, intoxication au CO, ischémie d’organe, convulsions. Type B : insuffisance hépatique, metformine, bêta-adrénergiques, propofol, linézolide, carence en thiamine…', claimIds: ['rea-acid-lactate-severity'] },
          { text: 'Bicarbonate de sodium (SRLF/SFMU 2019) : probablement indiqué si pH ≤ 7,20, PaCO₂ < 45 mmHg et insuffisance rénale aiguë modérée à sévère ; pas systématique dans l’arrêt cardiaque (sauf hyperkaliémie préexistante ou intoxication aux stabilisants de membrane) ; probablement pas dans l’acidocétose. SSC 2026 : pas de bicarbonate pour la seule acidose lactique d’hypoperfusion ; bicarbonate suggéré si pH ≤ 7,2 avec IRA AKIN 2 ou 3.', claimIds: ['rea-acid-bicarb', 'rea-ssc26-bicarb'] },
          { text: 'Patient ventilé (SRLF/SFMU 2019, R3.14) : compenser en montant la fréquence jusqu’à 35 cycles/min sans PEP intrinsèque et/ou le Vt jusqu’à 8 mL/kg, sous surveillance de la pression de plateau ; on ne vise pas un pH normal, une cible ≥ 7,15 paraît raisonnable.', claimIds: ['rea-acid-ventilation-rrt'] },
        ],
        preuves: [
          { text: 'La formule du TA corrigé ajoute 0,25 mmol/L par g/L d’albumine manquant sous 40 g/L : une albuminémie à 20 g/L ajoute 5 mmol/L. Un TA « normal » à 11 devient 16, donc élevé : c’est l’hypoalbuminémie qui masquait le lactate ou l’acétoacétate.', claimIds: ['rea-acid-ag'], derived: true },
          { text: 'La compensation respiratoire d’une acidose métabolique aiguë ne ramène jamais le pH au-delà de 7,40 (SRLF/SFMU 2019). Un pH alcalin avec des bicarbonates bas oriente donc vers un trouble respiratoire primitif (alcalémie respiratoire : pH > 7,42 et PaCO₂ < 38 mmHg).', claimIds: ['rea-acid-ag-anions', 'rea-acid-abg-winter'] },
          { text: 'Épuration extrarénale (SRLF/SFMU 2019) : en cas de choc et/ou d’insuffisance rénale aiguë, si pH ≤ 7,15 malgré le traitement et sans acidose respiratoire sévère ; dans l’intoxication au méthanol ou à l’éthylène glycol, si TA > 20 mEq/L, insuffisance rénale ou troubles visuels.', claimIds: ['rea-acid-ventilation-rrt'] },
        ],
      },
      worked: {
        title: 'Un gaz du sang lu en quatre temps',
        steps: [
          'pH 7,10, HCO₃⁻ 12 mmol/L, PaCO₂ 38 mmHg : acidémie, bicarbonates bas, l’acidose est métabolique.',
          'PaCO₂ attendue = 1,5 × 12 + 8 = 26 ± 2 mmHg. La PaCO₂ mesurée (38) est plus haute : acidose mixte, le patient ne compense pas.',
          'Na⁺ 138, Cl⁻ 100 : TA = 138 − (100 + 12) = 26 mmol/L ; avec une albuminémie à 28 g/L, TA corrigé = 26 + 12 × 0,25 = 29 mmol/L : TA élevé.',
          'On cherche un lactate (artériel si le veineux est haut), une cétonémie capillaire, un toxique ; toute hyperlactatémie est un signe de gravité.',
        ],
        claimIds: ['rea-acid-abg-winter', 'rea-acid-ag', 'rea-acid-lactate-sampling', 'rea-acid-lactate-severity'],
      },
      exercises: ['reaWinter', 'reaAnionGap'],
      lab: 'blood-gas',
      mastery: ['q-rea-winter', 'q-rea-mixed', 'q-rea-ag-albumin', 'q-rea-ag-anions', 'q-rea-compensation', 'q-rea-lactate-sampling', 'q-rea-lactate-severity', 'q-rea-bicarb-aki'],
      reflect: ['Votre laboratoire rend-il l’albuminémie en urgence, pour corriger le trou anionique ?', 'Où se prélève le lactate dans votre service : artériel, veineux, capillaire ?'],
    },
    // ── 2 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-choc',
      title: 'États de choc',
      objectives: [
        'Reconnaître un choc sans exiger d’hypotension (ESICM 2025)',
        'Classer un choc en quatre mécanismes et choisir le premier examen',
        'Évaluer la perfusion avec des moyens simples (SMAAR 2025, ESICM 2025)',
        'Fixer une cible de pression selon la situation et tester la réponse au remplissage sans cible de PVC',
      ],
      jalons: [2, 11],
      pretest: ['q-rea-shock-hypotension', 'q-rea-smaar-perfusion'],
      levels: {
        essentiel: [
          { text: 'ESICM 2025 : les signes typiques du choc sont l’hypotension, la tachycardie et l’hypoperfusion (peau mal perfusée, baisse de la diurèse, état mental altéré). L’hypotension est fréquente mais n’est pas exigée pour parler de choc.', claimIds: ['rea-esicm-shock-diagnosis'] },
          { text: 'Le mécanisme (conférence ESICM de 2014, dont les définitions restent la base) : le choc est une défaillance circulatoire aiguë avec utilisation cellulaire inadéquate de l’oxygène, d’où un lactate élevé. Quatre mécanismes, parfois associés : trois à bas débit (hypovolémique, cardiogénique, obstructif) et un hyperkinétique (distributif). Trois fenêtres : la peau, le rein, le cerveau.', claimIds: ['rea-esicm-shock-def'] },
          { text: 'ESICM 2025 : la perfusion cutanée se surveille par le temps de recoloration capillaire (TRC), complété si besoin par la température de la peau et les marbrures. SMAAR 2025 : là où les moyens manquent, on juge la perfusion sur la conscience, la diurèse, le TRC et le score de marbrures ; le TRC exige une méthode standardisée et les marbrures se lisent mal sur peau foncée.', claimIds: ['rea-esicm-shock-diagnosis', 'rea-ma-smaar-perfusion'] },
        ],
        clinique: [
          { text: 'ESICM 2025 : l’échocardiographie est suggérée comme premier examen d’imagerie pour identifier le type de choc. Cathéter artériel si le choc ne répond pas au traitement initial ou requiert un vasopresseur ; débit cardiaque ou volume d’éjection surveillés si le patient ne répond pas.', claimIds: ['rea-esicm-shock-diagnosis', 'rea-esicm-shock-map', 'rea-esicm-shock-fluids'] },
          { text: 'Cible de pression individualisée (ESICM 2025). Traumatisé qui saigne, sans traumatisme crânien avec coma : PAS 80 à 90 mmHg (PAM 50 à 60) jusqu’à l’arrêt du saignement majeur ; traumatisme crânien avec Glasgow ≤ 8 : PAM ≥ 80 mmHg. Choc cardiogénique : PAM ≥ 65 mmHg à discuter. Choc septique (SSC 2026) : PAM de 65 mmHg, et de 60 à 65 mmHg à partir de 65 ans ; plus haut chez l’hypertendu chronique s’il s’améliore (ESICM 2025).', claimIds: ['rea-esicm-shock-map', 'rea-ssc26-map'] },
          { text: 'Remplissage (ESICM 2025) : on pèse le bénéfice attendu contre le risque. Épreuve de remplissage = 200 à 500 mL en 5 à 10 min, en jugeant l’effet sur le TRC, les marbrures, la ScvO₂ et le lactate. Pour savoir si le patient répondra : indices dynamiques, lever de jambes passif (recommandation forte), test d’occlusion télé-expiratoire chez le patient ventilé sans respiration spontanée. La PVC se mesure mais n’est jamais une cible.', claimIds: ['rea-esicm-shock-fluids'] },
          { text: 'SSC 2026 : vasopresseur débuté sur voie périphérique plutôt que d’attendre une voie centrale ; lactates répétés, mais remplissage individualisé après le bolus initial et non poursuivi jusqu’à normalisation du lactate ; TRC en complément ; indices dynamiques plutôt que paramètres statiques.', claimIds: ['rea-ssc26-perfusion'] },
        ],
        preuves: [
          { text: 'Le TRC proposé par la SMAAR, par l’ESICM 2025 et par la SSC 2026 (en complément) s’appuie sur l’essai ANDROMEDA-SHOCK ; Sepsis-3 admet aussi un diagnostic de travail de choc septique sur l’hypotension et des signes d’hypoperfusion (TRC allongé) quand le lactate n’est pas disponible.', claimIds: ['rea-ma-smaar-perfusion', 'rea-esicm-shock-diagnosis', 'rea-ssc26-perfusion', 'rea-sepsis3-qsofa'] },
          { text: 'Les recommandations ESICM 2025 (50 énoncés) remplacent la conférence de 2014. Le texte intégral est payant : la plateforme ne cite que les énoncés lus dans le résumé PubMed et dans le résumé visuel officiel de l’ESICM.', claimIds: ['rea-esicm-shock-diagnosis', 'rea-esicm-shock-fluids'] },
        ],
      },
      worked: {
        title: 'Un choc sans hypotension',
        steps: [
          'Homme de 60 ans, PAM 70 mmHg, confus, marbré, oligurique, TRC allongé : les trois fenêtres sont anormales.',
          'Lactate artériel à 4 mmol/L avec des signes d’hypoperfusion : c’est un choc, même sans hypotension (ESICM 2025 ; lactate élevé de la dysoxie : définition de 2014).',
          'Échocardiographie en premier : ventricule gauche hyperkinétique, veine cave fine ; on évoque un choc distributif, peut-être associé à une hypovolémie.',
          'Lever de jambes passif, puis épreuve de remplissage de 200 à 500 mL en 5 à 10 min si le patient répond, en jugeant TRC, marbrures et lactate ; pas de cible de PVC ; vasopresseur sur voie périphérique si l’hypotension s’installe.',
        ],
        claimIds: ['rea-esicm-shock-def', 'rea-esicm-shock-diagnosis', 'rea-esicm-shock-fluids', 'rea-ssc26-perfusion'],
      },
      exercises: [],
      task: { module: 'M6', text: 'Dans la salle d’hémodynamique, ouvrez les boucles pression-volume : baissez la précharge, puis la contractilité, puis la post-charge. Lequel de ces réglages reproduit un choc hypovolémique, cardiogénique, distributif ? Comparez avec le tableau « Vasopresseurs selon le type de choc ».' },
      mastery: ['q-rea-shock-def', 'q-rea-shock-hypotension', 'q-rea-shock-types', 'q-rea-shock-echo', 'q-rea-shock-bleeding', 'q-rea-shock-cvp', 'q-rea-shock-plr', 'q-rea-smaar-perfusion', 'q-rea-peripheral-vaso'],
      reflect: ['Comment mesure-t-on le TRC dans votre service : quel doigt, quelle pression, combien de secondes ?', 'Combien de temps faut-il pour obtenir une échocardiographie chez vous la nuit ?'],
    },
    // ── 3 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-sepsis',
      title: 'Sepsis et choc septique',
      objectives: [
        'Définir sepsis et choc septique (Sepsis-3, HAS 2025) et dire où les formulations diffèrent',
        'Citer les délais des hémocultures et des antimicrobiens (SSC 2026)',
        'Conduire remplissage, vasopresseurs et corticoïdes en indiquant où la HAS diverge de la SSC',
        'Contrôler le foyer et prévenir le sepsis nosocomial (HAS 2025, SMAAR 2025)',
      ],
      jalons: [2, 14],
      pretest: ['q-rea-atb-shock', 'q-rea-fluids-divergence'],
      levels: {
        essentiel: [
          { text: 'Sepsis-3 : le sepsis est une dysfonction d’organe menaçant la vie, causée par une réponse dérégulée de l’hôte à une infection ; dysfonction = hausse aiguë du SOFA ≥ 2 points (mortalité d’environ 10 %). Choc septique : vasopresseur pour maintenir une PAM ≥ 65 mmHg et lactate > 2 mmol/L malgré un remplissage adéquat (mortalité > 40 %).', claimIds: ['rea-sepsis3-def'] },
          { text: 'HAS 2025, texte français : SOFA « > 2 points » ; choc septique avec lactatémie « ≥ 2 mmol/L » ; qSOFA coté PAS < 100 mmHg, FR > 22/min, Glasgow < 15. Sepsis-3 écrit variation ≥ 2, lactate > 2, PAS ≤ 100 et FR ≥ 22 : la différence est de formulation.', claimIds: ['rea-has-sepsis-def', 'rea-sepsis3-def'] },
          { text: 'SSC 2026 : hémocultures dès que possible, idéalement avant l’antimicrobien, en général deux sites, 10 mL par flacon ; antimicrobiens immédiatement, idéalement dans l’heure, pour un choc septique possible, probable ou certain et pour un sepsis probable ou certain.', claimIds: ['rea-ssc26-cultures-atb'] },
          { text: 'SSC 2026 : noradrénaline en première ligne (forte), plutôt que dopamine, adrénaline, sélépressine, vasopressine ou angiotensine II.', claimIds: ['rea-ssc26-vasopressors'] },
        ],
        clinique: [
          { text: 'Repérage : le qSOFA (FR ≥ 22/min, altération de la conscience, PAS ≤ 100 mmHg) n’est pas une définition, et un qSOFA négatif ne retarde rien (Sepsis-3). SSC 2026 : NEWS, NEWS2, MEWS ou SIRS plutôt que le qSOFA comme outil unique ; doser le lactate ; aucun biomarqueur isolé n’affirme ni n’écarte le sepsis.', claimIds: ['rea-sepsis3-qsofa', 'rea-ssc26-screening'] },
          { text: 'Remplissage : SSC 2026, au moins 30 mL/kg de cristalloïde dans les 3 premières heures (poids réel, ou ajusté ou idéal si IMC > 30 kg/m²). HAS 2025 (reco 23, forte) : cristalloïdes dans les 3 h selon une stratégie individualisée (anamnèse, foyer, examen, échographie) plutôt que 30 mL/kg. En France, c’est la HAS qui s’applique.', claimIds: ['rea-ssc26-fluids-30', 'rea-has-fluids-individual'] },
          { text: 'Vasopressine : HAS 2025 (reco 27), 0,02 à 0,04 UI/min si la PAM reste < 65 mmHg après initiation de la noradrénaline, quelle que soit la dose. SSC 2026 : vasopressine quand les doses de noradrénaline augmentent, puis adrénaline si la PAM reste insuffisante ; dobutamine ajoutée (ou adrénaline seule) si dysfonction cardiaque avec hypoperfusion persistante.', claimIds: ['rea-has-vasopressin', 'rea-ssc26-vasopressors'] },
          { text: 'Corticoïdes : SSC 2021, hydrocortisone IV 200 mg/j (50 mg toutes les 6 h ou en continu), débutée pour une noradrénaline ou adrénaline ≥ 0,25 µg/kg/min au moins 4 h après l’initiation ; SSC 2026 garde une suggestion conditionnelle ; HAS 2025 (reco 45) : hydrocortisone IV (hors AMM) si fortes doses de vasopresseurs.', claimIds: ['rea-ssc-hydrocortisone', 'rea-has-vasopressin'] },
          { text: 'Foyer (SSC 2021 validée par la HAS 2025) : identifier ou exclure vite un foyer à contrôler, et le traiter dès que possible ; retirer rapidement un dispositif intravasculaire suspect une fois un autre accès posé ; réévaluer chaque jour la désescalade. HAS 2025 : 7 jours d’antibiotique au plus après contrôle adéquat du foyer ; si haut risque de BMR, tests rapides et deux antimicrobiens probabilistes.', claimIds: ['rea-has-source-control', 'rea-has-bmr'] },
        ],
        preuves: [
          { text: 'Sepsis seulement possible, sans choc (SSC 2026) : bilan rapide limité dans le temps, puis antimicrobiens dans les 3 h si le doute persiste. Le délai d’1 h vaut pour le choc et pour le sepsis probable ou certain.', claimIds: ['rea-ssc26-cultures-atb'] },
          { text: 'SMAAR 2025 : le seuil de 48 h entre sepsis communautaire et nosocomial est arbitraire, la gravité est comparable ; en réanimation à faibles ressources, la prévention passe par la limitation stricte des sondes urinaires et des cathéters, la réévaluation quotidienne et le retrait précoce, et par l’arrêt à temps des antibiotiques.', claimIds: ['rea-ma-smaar-prevention'] },
          { text: 'Pourquoi les textes divergent : la SSC 2026 garde 30 mL/kg (suggestion conditionnelle, à individualiser) ; la HAS 2025 a jugé préférable une stratégie individualisée dès le départ, et laisse au clinicien le choix d’une stratégie libérale ou restrictive si l’hypoperfusion persiste.', claimIds: ['rea-ssc26-fluids-30', 'rea-has-fluids-individual'] },
        ],
      },
      worked: {
        title: 'La première heure d’un choc septique',
        steps: [
          'Femme de 70 kg, pyélonéphrite, PAS 82 mmHg, FR 26/min, confuse : qSOFA à 3, lactate 4,5 mmol/L.',
          'Deux paires d’hémocultures (10 mL par flacon) puis antibiotique dans l’heure, sans attendre l’échographie rénale.',
          'Cristalloïde balancé : la SSC 2026 propose au moins 30 × 70 = 2 100 mL en 3 h ; la HAS 2025 préfère un volume individualisé, guidé par l’examen et l’échographie.',
          'PAM toujours < 65 mmHg : noradrénaline, sur voie périphérique s’il le faut ; drainage de l’obstacle urinaire dès que possible.',
        ],
        claimIds: ['rea-ssc26-cultures-atb', 'rea-ssc26-fluids-30', 'rea-has-fluids-individual', 'rea-ssc26-vasopressors', 'rea-has-source-control'],
      },
      exercises: ['reaFluid30', 'reaNoradDose'],
      task: { module: 'M6', text: 'Dans la salle d’hémodynamique, réglez une post-charge basse avec une contractilité conservée : c’est le profil distributif du choc septique. Lisez dans le tableau des vasopresseurs l’agent de première ligne et comparez avec la SSC 2026.' },
      mastery: ['q-rea-sepsis-def', 'q-rea-septic-shock-def', 'q-rea-qsofa', 'q-rea-atb-shock', 'q-rea-cultures', 'q-rea-fluids-divergence', 'q-rea-norad-first', 'q-rea-source-control'],
      reflect: ['Combien de temps s’écoule chez vous entre la suspicion de choc septique et la première dose d’antibiotique ?', 'Votre service a-t-il une écologie bactérienne écrite pour choisir l’antibiothérapie probabiliste ?'],
    },
    // ── 4 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-sdra',
      title: 'SDRA et ventilation protectrice',
      objectives: [
        'Poser le diagnostic de SDRA et sa sévérité (définition mondiale 2024), y compris sans gazométrie',
        'Calculer le poids prédit et régler un Vt de 6 mL/kg avec une Pplat ≤ 30 cmH₂O',
        'Citer PEP, curares, décubitus ventral et ECMO selon la SRLF 2019, et ce que change la SSC 2026',
      ],
      jalons: [4, 2],
      pretest: ['q-rea-vt', 'q-rea-prone'],
      levels: {
        essentiel: [
          { text: 'Définition mondiale 2024 : facteur de risque aigu (pneumonie, infection extrapulmonaire, traumatisme, transfusion, inhalation, choc) ; début ou aggravation en moins d’1 semaine ; opacités bilatérales à la radiographie ou au scanner, ou lignes B et/ou condensations bilatérales à l’échographie ; œdème non principalement cardiogénique.', claimIds: ['rea-ards-global-criteria'] },
          { text: 'Patient intubé : léger 200 < PaO₂/FiO₂ ≤ 300 mmHg, modéré 100 < P/F ≤ 200, sévère P/F ≤ 100 (équivalents SpO₂/FiO₂ : 315, 235, 148, seulement si SpO₂ ≤ 97 %). Non intubé : P/F ≤ 300 ou S/F ≤ 315 sous haut débit ≥ 30 L/min ou VNI/PPC ≥ 5 cmH₂O.', claimIds: ['rea-ards-global-severity'] },
          { text: 'SRLF 2019 : Vt d’environ 6 mL/kg de poids prédit, même dans le SDRA léger (grade 1+), et même approche chez tout patient ventilé et sédaté ; pression de plateau surveillée en continu, sans dépasser 30 cmH₂O (grade 1+).', claimIds: ['rea-srlf-vt-pplat'] },
          { text: 'Poids prédit (ARDSNet) : homme 50 + 2,3 × (taille en pouces − 60), femme 45,5 + 2,3 × (taille en pouces − 60). En centimètres : 50 ou 45,5 + 0,91 × (taille − 152,4). Le poids réel n’entre pas dans le calcul.', claimIds: ['rea-ardsnet-pbw'], derived: true },
        ],
        clinique: [
          { text: 'ARDSNet : débuter à 8 mL/kg de poids prédit et descendre de 1 mL/kg au plus toutes les 2 h jusqu’à 6 ; Pplat avec une pause de 0,5 s ; si Pplat > 30 cmH₂O, baisser le Vt par paliers de 1 mL/kg (minimum 4) ; objectif de pH 7,30-7,45 ; PEP minimale 5 cmH₂O.', claimIds: ['rea-ardsnet-pbw'] },
          { text: 'PEP (SRLF 2019) : au-dessus de 5 cmH₂O dans tout SDRA ; PEP élevée probablement en SDRA modéré ou sévère, pas léger, si l’oxygénation s’améliore sans perte marquée de compliance ni dégradation hémodynamique. HAS 2025 : PEP élevée après avoir éliminé une défaillance cardiaque droite ; pas de manœuvres de recrutement (forte).', claimIds: ['rea-srlf-peep', 'rea-has-ards'] },
          { text: 'P/F < 150 mmHg (SRLF 2019) : décubitus ventral par séances d’au moins 16 h consécutives (grade 1+) ; curare à envisager en perfusion continue, précoce (dans les 48 h), pas plus de 48 h, réévalué chaque jour.', claimIds: ['rea-srlf-nmba-prone'] },
          { text: 'SSC 2026, sepsis avec SDRA : 6 mL/kg plutôt que > 10 mL/kg, Pplat ≤ 30 cmH₂O, PEP plus élevée si modéré-sévère, pas de titration incrémentale de la PEP, décubitus ventral plus de 12 h par jour, curares en bolus intermittents plutôt qu’en continu. Sur la durée du décubitus et le mode de curarisation, le texte français (SRLF) diffère.', claimIds: ['rea-ssc26-ards', 'rea-srlf-nmba-prone'] },
        ],
        preuves: [
          { text: 'SpO₂/FiO₂ sans gazométrie (définition mondiale 2024) : FiO₂ estimée = 0,21 + 0,03 × débit d’O₂ (L/min) ; mesure au repos, au moins 30 min après un changement ; non valide au-dessus de 97 % ; correction par pression barométrique/760 au-delà de 1 000 m. En milieu à ressources limitées, S/F ≤ 315 suffit, sans PEP ni débit minimal.', claimIds: ['rea-ards-global-fio2', 'rea-ards-global-severity'] },
          { text: 'SRLF 2019 : réévaluer au moins toutes les 24 h ; ECMO veino-veineuse à envisager si P/F < 80 mmHg et/ou ventilation dangereuse malgré PEP élevée, curares et décubitus ventral, avec un centre expert contacté tôt ; NO inhalé possible avant l’ECMO ; pas d’oscillation à haute fréquence ; pas de réglage sur la seule pression motrice.', claimIds: ['rea-srlf-ecmo', 'rea-srlf-peep', 'rea-srlf-vt-pplat'] },
          { text: 'Pourquoi le poids prédit : la taille fixe le volume pulmonaire, pas le poids. Un homme de 175 cm a un poids prédit d’environ 70,6 kg qu’il pèse 60 ou 120 kg ; 6 mL/kg font environ 420 mL dans les deux cas.', claimIds: ['rea-ardsnet-pbw', 'rea-srlf-vt-pplat'], derived: true },
        ],
      },
      worked: {
        title: 'Régler le ventilateur d’une femme de 160 cm en SDRA',
        steps: [
          'Poids prédit = 45,5 + 0,91 × (160 − 152,4) = 52,4 kg (son poids réel, 85 kg, ne compte pas).',
          'Vt de départ 8 mL/kg ≈ 420 mL, puis 6 mL/kg ≈ 315 mL, en paliers de 1 mL/kg espacés de 2 h au plus (ARDSNet).',
          'Pplat mesurée à 32 cmH₂O avec une pause de 0,5 s : Vt baissé à 5 mL/kg ≈ 260 mL ; fréquence augmentée pour le pH.',
          'P/F à 120 mmHg : décubitus ventral par séances d’au moins 16 h (SRLF 2019), curare à discuter en perfusion continue sur 48 h au plus.',
        ],
        claimIds: ['rea-ardsnet-pbw', 'rea-srlf-vt-pplat', 'rea-srlf-nmba-prone'],
      },
      exercises: ['reaPbwVt', 'reaPfRatio', 'reaSfEstimated'],
      task: { module: 'M1_M2', text: 'Au poste de ventilation, réglez un Vt à 6 mL/kg du poids prédit d’un patient de 170 cm, puis faites une pause inspiratoire : lisez la pression de plateau. Que changez-vous si la Pplat dépasse 30 cmH₂O ?' },
      mastery: ['q-rea-ards-def', 'q-rea-ards-moderate', 'q-rea-ards-sf', 'q-rea-vt', 'q-rea-pplat', 'q-rea-prone', 'q-rea-recruitment', 'q-rea-nmba'],
      reflect: ['La taille de vos patients ventilés est-elle notée sur la feuille de surveillance ?', 'Combien de soignants faut-il chez vous pour retourner un patient en décubitus ventral, et qui coordonne ?'],
    },
    // ── 5 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-hydro',
      title: 'Liquides et électrolytes',
      objectives: [
        'Choisir le soluté de remplissage (SSC 2026) et connaître les solutés à éviter',
        'Traiter une hyperkaliémie dans l’ordre : protéger le cœur, faire entrer le potassium, surveiller',
        'Traiter une hyponatrémie symptomatique sans dépasser les limites de correction',
        'Conduire l’insulinothérapie d’une acidocétose selon AMAREN et la SRLF/SFMU 2019',
      ],
      jalons: [2, 6],
      pretest: ['q-rea-k-calcium', 'q-rea-hypona-limit'],
      levels: {
        essentiel: [
          { text: 'SSC 2026 : cristalloïdes en première ligne (forte), balancés plutôt que sérum salé à 0,9 % ; cristalloïdes seuls plutôt qu’avec albumine (albumine possible après de grands volumes ou chez le cirrhotique, à éviter dans le traumatisme crânien) ; pas d’amidons (forte) ni de gélatines.', claimIds: ['rea-ssc26-crystalloids'] },
          { text: 'Hyperkaliémie (UKKA, faute de texte français ouvert) : légère 5,5-5,9, modérée 6,0-6,4, sévère ≥ 6,5 mmol/L. Signes ECG : calcium IV 6,8 mmol, soit 30 mL de gluconate de calcium à 10 % en 10 min ou 10 mL de chlorure à 10 % en 5 min ; chlorure dans l’arrêt ou le péri-arrêt.', claimIds: ['rea-ukka-severity-calcium'] },
          { text: 'Hyponatrémie (recommandation européenne 2014) : < 135 mmol/L ; profonde < 125. Symptômes sévères (vomissements, détresse cardiorespiratoire, somnolence profonde, convulsions, coma) : 150 mL de salé à 3 % en 20 min, contrôle à 20 min, jusqu’à deux répétitions, objectif + 5 mmol/L.', claimIds: ['rea-eje-hypona-def', 'rea-eje-hypona-treatment'] },
          { text: 'Protocole AMAREN (Maroc) : pas d’insuline si K⁺ < 3,5 mmol/L, réhydratation seule. Acidocétose : HCO₃⁻ < 15 mmol/L et pH < 7,3 ; gravité si pH < 7,10, K < 3 ou > 6 mmol/L, osmolarité > 350.', claimIds: ['rea-ma-amaren-insulin'] },
        ],
        clinique: [
          { text: 'Faire entrer le potassium (UKKA) : 10 UI d’insuline rapide dans 25 g de glucose IV (recommandé si sévère, suggéré si modéré) ; glycémie de départ < 7,0 mmol/L : glucose 10 % à 50 mL/h pendant 5 h ensuite. Salbutamol nébulisé 10-20 mg en adjuvant, jamais seul. Pas de bicarbonate IV en routine. Kaliémie à 1, 2, 4, 6 et 24 h.', claimIds: ['rea-ukka-shift'] },
          { text: 'Limites de correction (recommandation européenne 2014) : + 10 mmol/L au plus les premières 24 h, puis + 8 par 24 h jusqu’à 130 mmol/L ; dès l’amélioration, arrêter le salé hypertonique ; natrémie à 6 et 12 h puis chaque jour. Symptômes modérément sévères : une seule perfusion de 150 mL à 3 %, objectif + 5 mmol/L par 24 h.', claimIds: ['rea-eje-hypona-treatment'] },
          { text: 'Insuline de l’acidocétose : SRLF/SFMU 2019, IV plutôt que sous-cutanée, sans bolus, 0,1 UI/kg/h sans dépasser 10 UI/h ; cétonémie capillaire plutôt que cétonurie. AMAREN : 0,1 UI/kg/h si glycémie capillaire > 3 g/L ; en dessous, débit en UI/h égal à la glycémie en g/L.', claimIds: ['rea-acid-dka', 'rea-ma-amaren-insulin'] },
          { text: 'Formules AMAREN : Na⁺ corrigée = Na⁺ mesurée + 1,6 × (glycémie en g/L − 1) ; osmolarité = 2 × (Na + K) + glycémie (mg/dL) / 18, hyperosmolarité au-delà de 320 mosm/L.', claimIds: ['rea-ma-amaren-formulas'] },
        ],
        preuves: [
          { text: 'Le sérum salé apporte autant de chlore que de sodium : un remplissage abondant donne une acidose hyperchlorémique à trou anionique normal (approche de Stewart, SRLF/SFMU 2019). C’est un argument pour les cristalloïdes balancés de la SSC 2026.', claimIds: ['rea-acid-ag-anions', 'rea-ssc26-crystalloids'] },
          { text: 'Le calcium ne baisse pas la kaliémie : il protège le myocarde pendant que l’insuline fait entrer le potassium dans les cellules. Le même mécanisme explique la règle AMAREN : sous 3,5 mmol/L, l’insuline aggraverait l’hypokaliémie.', claimIds: ['rea-ukka-severity-calcium', 'rea-ukka-shift', 'rea-ma-amaren-insulin'], derived: true },
          { text: 'Une hyponatrémie à 108 mmol/L ne doit pas dépasser 118 à 24 h ni 126 à 48 h : les limites s’additionnent (10 puis 8 mmol/L).', claimIds: ['rea-eje-hypona-treatment'], derived: true },
        ],
      },
      worked: {
        title: 'Une hyperkaliémie à 7,0 mmol/L avec des QRS larges',
        steps: [
          'Kaliémie 7,0 mmol/L : sévère (≥ 6,5) ; ECG : QRS élargis. Monitorage ECG continu.',
          'Protéger le cœur : 30 mL de gluconate de calcium à 10 % en 10 min (UKKA).',
          'Faire entrer le potassium : 10 UI d’insuline rapide dans 25 g de glucose ; glycémie de départ 5,5 mmol/L, donc glucose 10 % à 50 mL/h pendant 5 h ; salbutamol nébulisé en adjuvant.',
          'Contrôler la kaliémie à 1, 2, 4, 6 et 24 h et la glycémie jusqu’à 6 h ; traiter la cause.',
        ],
        claimIds: ['rea-ukka-severity-calcium', 'rea-ukka-shift'],
      },
      exercises: ['reaNaCorr', 'reaOsm', 'reaInsulinRate', 'reaNaTarget'],
      mastery: ['q-rea-balanced', 'q-rea-k-class', 'q-rea-k-calcium', 'q-rea-k-insulin', 'q-rea-hypona-severe', 'q-rea-hypona-limit', 'q-rea-dka-potassium', 'q-rea-dka-insulin'],
      reflect: ['Le salé hypertonique à 3 % est-il prêt dans votre service, ou faut-il le préparer ? Qui sait le faire ?', 'Quel sel de calcium est dans votre chariot d’urgence ?'],
    },
    // ── 6 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-transfusion-nutrition',
      title: 'Transfusion et nutrition en réanimation',
      objectives: [
        'Citer les seuils transfusionnels de la HAS 2014 et de l’ESICM 2020',
        'Connaître les niveaux d’urgence transfusionnelle et la règle du groupe O',
        'Débuter et conduire une nutrition entérale selon les recommandations marocaines 2024',
        'Comparer les apports de la première semaine entre le texte marocain 2024 et les recommandations françaises SRLF 2025',
      ],
      jalons: [2, 20],
      pretest: ['q-rea-cgr-icu', 'q-rea-en-timing'],
      levels: {
        essentiel: [
          { text: 'HAS 2014, réanimation : seuil de 7 g/dL en l’absence d’insuffisance coronarienne aiguë, même avec une cardiopathie chronique équilibrée ; 10 g/dL en cas d’insuffisance coronarienne aiguë. Traumatisé (hors traumatisme crânien et transfusion massive) et hémorragie digestive : 7 g/dL.', claimIds: ['rea-has-cgr-thresholds'] },
          { text: 'HAS 2014 : urgence vitale immédiate, CGR sans délai ; urgence vitale, en moins de 30 min ; urgence relative, en 2 à 3 h. Le délai prime sur les résultats immuno-hématologiques ; sans groupe ABO, CGR de groupe O ; chaque établissement a sa procédure d’urgence vitale.', claimIds: ['rea-has-cgr-urgency'] },
          { text: 'CNR/SMAAR 2024 : nutrition entérale dans les 48 h si la voie orale est impossible, préférable à la parentérale ; 10 à 15 kcal/kg/j en phase aiguë puis 25 à 30 kcal/kg/j ; protéines 0,8 puis 0,9 à 1,5 g/kg/j.', claimIds: ['rea-ma-nutri-route', 'rea-ma-nutri-targets'] },
        ],
        clinique: [
          { text: 'HAS 2014, périopératoire : 7 g/dL sans antécédent, 8-9 g/dL avec antécédents cardiovasculaires, 10 g/dL si l’anémie est mal tolérée, insuffisance coronarienne aiguë, insuffisance cardiaque avérée ou bêtabloquant. Le seuil se module selon la cinétique du saignement, la volémie et la tolérance.', claimIds: ['rea-has-cgr-thresholds'] },
          { text: 'ESICM 2020 (patient qui ne saigne pas). Recommandé (fort) : 7 g/dL plutôt que 9 en réanimation générale ; 7,5 g/dL après chirurgie cardiaque ; pas de plaquettes prophylactiques au-dessus de 100 × 10⁹/L avant un geste invasif. Suggéré (conditionnel) : 7 g/dL dans le sepsis et au sevrage prolongé ; 9-10 g/dL dans le syndrome coronarien aigu ; plaquettes seulement sous 10 × 10⁹/L ; pas de plaquettes avant voie centrale ou trachéotomie percutanée entre 50 et 100 × 10⁹/L ; pas de plasma prophylactique.', claimIds: ['rea-esicm-transfusion', 'rea-esicm-platelets-plasma'] },
          { text: 'SSC 2026 : stratégie restrictive dans le sepsis (forte) ; SSC 2021 : seuil habituel de 70 g/L, sans décider sur l’hémoglobine seule (ischémie myocardique, hypoxémie sévère, hémorragie aiguë).', claimIds: ['rea-ssc-transfusion'] },
          { text: 'Nutrition entérale (CNR/SMAAR 2024) : indiquée même sous curares, en décubitus ventral, sous ECMO, sans bruits digestifs ; pas de démarrage si choc non contrôlé, hypoxémie, hypercapnie ou acidose menaçantes, hémorragie digestive haute active, ischémie intestinale, occlusion, résidu gastrique > 500 mL par 6 h. Parentérale complémentaire entre J4 et J7.', claimIds: ['rea-ma-nutri-route'] },
          { text: 'SRLF-GFRUP 2025 (France) : support nutritionnel dans les 48 h, entéral ou parentéral la première semaine. Patient ventilé, première semaine : 6 à 8 kcal/kg/j et protéines 0,2 à 0,9 g/kg/j, puis 20 à 30 kcal/kg/j et 1,0 à 1,3 g/kg/j à la fin de la première semaine (poids ajusté à l’IMC). Hypophosphatémie < 0,65 mmol/L : 20 kcal/h (480 kcal/j) pendant deux jours. Pas de parentérale complémentaire avant J7.', claimIds: ['rea-srlf25-nutri-dose'] },
          { text: 'SRLF-GFRUP 2025 : entérale continue plutôt qu’en bolus, poursuivie jusqu’à l’extubation sans jeûne préalable et pendant le décubitus ventral ; pas de mesure systématique du volume gastrique résiduel.', claimIds: ['rea-srlf25-nutri-delivery'] },
        ],
        preuves: [
          { text: 'CNR/SMAAR 2024 : administration continue plutôt qu’en bolus ; au Maroc, le seul macrolide injectable est l’azithromycine (250 mg en perfusion lente, une fois renouvelable après 6 h) comme prokinétique. Insuline au-delà de 1,80 g/L (10 mmol/L), glycémie au moins toutes les 4 h les 48 premières heures.', claimIds: ['rea-ma-nutri-prokinetic-glycaemia'] },
          { text: 'Délai de la nutrition entérale : 48 h pour le texte marocain, 72 h pour la SSC 2026 ; les deux fixent l’insuline à 10 mmol/L (1,80 g/L, 180 mg/dL).', claimIds: ['rea-ma-nutri-route', 'rea-ssc26-nutrition-glucose', 'rea-ma-nutri-prokinetic-glycaemia'] },
          { text: 'Maroc 2024 et France 2025 ne disent pas la même chose. Énergie en phase aiguë : 10 à 15 kcal/kg/j (CNR/SMAAR) contre 6 à 8 kcal/kg/j la première semaine chez le ventilé (SRLF). Protéines : 0,8 contre 0,2 à 0,9 g/kg/j. Parentérale complémentaire : entre J4 et J7 contre pas avant J7. Volume gastrique : seuil de 500 mL par 6 h contre pas de mesure en routine. Les deux s’accordent sur le délai de 48 h, l’entérale continue et la poursuite en décubitus ventral. Le texte de référence est le protocole de votre service.', claimIds: ['rea-ma-nutri-targets', 'rea-ma-nutri-route', 'rea-ma-nutri-prokinetic-glycaemia', 'rea-srlf25-nutri-dose', 'rea-srlf25-nutri-delivery'] },
          { text: 'L’ESICM 2020 suggère aussi (recommandation conditionnelle) des tubes de prélèvement de petit volume et des seuils d’hémoglobine plutôt que des critères physiologiques : chaque prélèvement inutile fait baisser l’hémoglobine.', claimIds: ['rea-esicm-transfusion'] },
        ],
      },
      worked: {
        title: 'J2 d’un choc septique : transfuser ? nourrir ?',
        steps: [
          'Homme de 70 kg, Hb 7,3 g/dL, pas de coronaropathie aiguë, ne saigne pas : pas de transfusion (seuil de 7 g/dL, HAS 2014 et ESICM 2020).',
          'Noradrénaline en baisse, lactate normalisé : le choc est contrôlé, on peut débuter la nutrition entérale (dans les 48 h, CNR/SMAAR 2024).',
          'Phase aiguë : 10 à 15 kcal/kg/j soit 700 à 1 050 kcal/j, protéines 0,8 g/kg/j soit 56 g/j ; progression après J3 (CNR/SMAAR 2024). Avec la SRLF 2025 (ventilé, première semaine) : 6 à 8 kcal/kg/j soit 420 à 560 kcal/j, protéines 0,2 à 0,9 g/kg/j soit 14 à 63 g/j.',
          'Glycémie au moins toutes les 4 h ; insuline au-delà de 1,80 g/L selon le protocole local.',
        ],
        claimIds: ['rea-has-cgr-thresholds', 'rea-esicm-transfusion', 'rea-ma-nutri-route', 'rea-ma-nutri-targets', 'rea-ma-nutri-prokinetic-glycaemia', 'rea-srlf25-nutri-dose'],
      },
      exercises: ['reaProtein', 'reaKcal'],
      task: { module: 'M15', text: 'Ouvrez les fiches « Épargne sanguine » et « Transfusion massive » : notez les cibles de chacune et comparez-les aux seuils de la HAS 2014 pour le patient de réanimation qui ne saigne pas.' },
      mastery: ['q-rea-cgr-icu', 'q-rea-cgr-sca', 'q-rea-cgr-urgency', 'q-rea-platelets', 'q-rea-ssc-transfusion', 'q-rea-en-timing', 'q-rea-en-contra', 'q-rea-kcal', 'q-rea-srlf-nutri', 'q-rea-grv'],
      reflect: ['Quelle est la procédure d’urgence vitale de votre banque de sang, et combien de CGR O sont disponibles ?', 'Qui prescrit la nutrition entérale dans votre service, et à quel jour est-elle débutée en pratique ?'],
    },
    // ── 7 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-intox',
      title: 'Intoxications aiguës : gravité, décontamination, antidotes',
      objectives: [
        'Poser l’indication d’admission en réanimation et d’intubation d’un intoxiqué (SRLF-SFMU 2020)',
        'Citer les indications et les contre-indications du lavage gastrique et du charbon activé',
        'Titrer la naloxone et le flumazénil ; décider de la N-acétylcystéine dans l’intoxication au paracétamol',
        'Traiter un effet stabilisant de membrane et connaître les toxiques qui relèvent de l’épuration extrarénale',
      ],
      jalons: [2],
      pretest: ['q-tox-lavage', 'q-tox-naloxone'],
      levels: {
        essentiel: [
          { text: 'SRLF-SFMU 2020 : admission en réanimation en cas de défaillance d’organe documentée (clinique, biologique ou ECG) ; d’exposition à un cardiotoxique avec un signe objectif anormal ; ou d’exposition à un toxique capable d’entraîner une défaillance d’organe, même pauci- ou asymptomatique, dans les 6 h qui suivent (plus pour les formes à libération prolongée). Dans les cas graves ou complexes, prendre l’avis du centre antipoison : au Maroc, le CAPM répond au 0 801 000 180, 24 h/24 et 7 j/7.', claimIds: ['rea-tox-icu', 'rea-ma-scorpion-classes'] },
          { text: 'Ni le lavage gastrique ni le charbon activé ne sont systématiques (Grade 2−). Le lavage se discute dans l’heure pour une dose toxique d’un produit non adsorbé par le charbon et très lésionnel (alcools, potassium, lithium, fer). Il est contre-indiqué en cas de trouble de conscience sans intubation, de caustique, d’hydrocarbure ou de produit moussant, de risque hémorragique digestif, d’hémodynamique instable ou de détresse respiratoire. Charbon en dose unique dans l’heure : 25 à 100 g chez l’adulte, 1 g/kg chez l’enfant.', claimIds: ['rea-tox-decontamination'] },
          { text: 'Antidotes (SRLF-SFMU 2020) : jamais systématiques. Naloxone dans le coma avec suspicion d’opioïdes, pour éviter l’intubation (Grade 1+) : 0,04 mg (0,01 mg/kg chez l’enfant) toutes les 60 s jusqu’au réveil. Flumazénil pour les benzodiazépines (Grade 2+) : 0,1 mg toutes les 30 s ; contre-indiqué avec un proconvulsivant ou une épilepsie connue.', claimIds: ['rea-tox-antidotes'] },
        ],
        clinique: [
          { text: 'Intubation en séquence rapide si la défaillance hémodynamique, neurologique ou respiratoire ne cède pas à un antidote. Le seuil « Glasgow < 8 » vient du traumatisme crânien : aucune étude publiée ne le soutient chez l’intoxiqué.', claimIds: ['rea-tox-icu'] },
          { text: 'La naloxone agit 20 à 30 min : pour la méthadone ou un opioïde à libération prolongée, perfusion continue à une dose horaire égale à la moitié de la dose de titration. Après le flumazénil, perfusion horaire égale à la dose de titration, sous surveillance continue. Dosages obligatoires : paracétamol, aspirine, acide valproïque, digoxine, lithium (Grade 1+).', claimIds: ['rea-tox-antidotes'] },
          { text: 'Paracétamol : dose déclarée ≥ 8 g (150 mg/kg après 6 ans, 250 mg/kg avant) ; N-acétylcystéine si la paracétamolémie après la 4e heure est au-dessus de la ligne de Rumack et Matthew (150 mg/L à H4) (Grade 1+), et sans attendre le nomogramme si l’heure est inconnue, avec facteurs de risque, après H24 avec ALAT élevées ou après des prises répétées. Schéma de Prescott : 150 mg/kg en 1 h, 50 mg/kg en 4 h, 100 mg/kg en 16 h.', claimIds: ['rea-tox-paracetamol'] },
          { text: 'Cardiotoxiques : remplissage d’abord, puis catécholamine (Grade 1+) ; adrénaline si la fréquence est basse ou s’il y a des troubles de conduction, noradrénaline si elle est rapide. QRS ≥ 120 ms : bicarbonate de sodium à 8,4 %, 1 à 2 mL/kg, en surveillant la kaliémie. Émulsion lipidique à 20 % (1,5 mL/kg puis 0,25 mL/kg/min, 10 mL/kg au plus) pour les anesthésiques locaux, et après échec des mesures habituelles pour un cardiotoxique liposoluble, avant l’ECMO veino-artérielle.', claimIds: ['rea-tox-cardiotoxic'] },
        ],
        preuves: [
          { text: 'Épuration extrarénale (hémodialyse intermittente de préférence) dans les intoxications graves au lithium, à la metformine, aux salicylés, au phénobarbital, à l’acide valproïque ou à la théophylline, après avis d’un centre expert ou antipoison. Un toxique est dialysable s’il pèse idéalement moins de 500 Da, avec un volume de distribution < 1 L/kg, une liaison protéique < 60 % et une clairance endogène < 4 mL/min/kg. Salicylés symptomatiques : diurèse alcaline, pH urinaire > 7,5.', claimIds: ['rea-tox-elimination'] },
          { text: 'Force des recommandations SRLF-SFMU 2020 : lavage et charbon « probablement pas systématiques » (Grade 2−) ; naloxone, N-acétylcystéine et dosages obligatoires en Grade 1+ ; flumazénil et émulsion lipidique en Grade 2+ ; admission en réanimation, centre expert et ECMO en avis d’experts. Le texte exclut l’éthanol et les produits chimiques : les intoxications fréquentes au Maroc sont dans la leçon suivante.', claimIds: ['rea-tox-decontamination', 'rea-tox-antidotes', 'rea-tox-cardiotoxic', 'rea-tox-icu'] },
        ],
      },
      worked: {
        title: 'Paracétamol : faut-il la N-acétylcystéine ?',
        steps: [
          'Femme de 60 kg, 10 g de paracétamol avalés à une heure connue, arrivée à H4. La dose dépasse 8 g : on dose la paracétamolémie (dosage obligatoire, Grade 1+).',
          'Arrivée après la première heure : ni lavage ni charbon en dose unique, qui se discutent dans l’heure (SRLF-SFMU 2020).',
          'Paracétamolémie à H4 : 200 mg/L, au-dessus de la ligne (150 mg/L à H4) : N-acétylcystéine (R6.2.1, Grade 1+).',
          'Schéma de Prescott pour 60 kg : 150 mg/kg = 9 000 mg en 1 h, puis 50 mg/kg = 3 000 mg en 4 h, puis 100 mg/kg = 6 000 mg en 16 h, soit 18 g sur 21 h.',
        ],
        claimIds: ['rea-tox-paracetamol', 'rea-tox-antidotes', 'rea-tox-decontamination'],
      },
      exercises: ['reaNac'],
      task: { module: 'M9', text: 'Dans le simulateur de crises, ouvrez « Intoxication aux anesthésiques locaux » : comparez la dose d’émulsion lipidique du scénario avec celle de la SRLF-SFMU 2020 (1,5 mL/kg puis 0,25 mL/kg/min, 10 mL/kg au plus).' },
      mastery: ['q-tox-icu', 'q-tox-glasgow', 'q-tox-lavage', 'q-tox-charcoal', 'q-tox-naloxone', 'q-tox-nac', 'q-tox-bicar'],
      reflect: ['Qui appelle le centre antipoison dans votre service, et à quel moment ?', 'Le charbon activé et la N-acétylcystéine IV sont-ils disponibles aux urgences de votre hôpital ?'],
    },
    // ── 8 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-intox-maroc',
      title: 'Intoxications fréquentes au Maroc : PPD, phosphure d’aluminium, organophosphorés, méthanol, CO',
      objectives: [
        'Reconnaître l’œdème cervico-facial de la paraphénylène-diamine et libérer les voies aériennes à temps',
        'Connaître le pronostic et la prise en charge symptomatique du phosphure d’aluminium',
        'Titrer l’atropine et dépister le syndrome intermédiaire dans l’intoxication aux organophosphorés',
        'Traiter le méthanol sans fomépizole et poser l’indication d’hémodialyse (EXTRIP 2015)',
        'Conduire l’oxygénothérapie du CO et poser l’indication d’oxygénothérapie hyperbare (CAPM)',
      ],
      jalons: [2],
      pretest: ['q-tox-ppd', 'q-tox-op-atropine'],
      levels: {
        essentiel: [
          { text: 'Paraphénylène-diamine (PPD, « takaout »), Fès : 26 % des intoxications admises en réanimation. Après un intervalle libre d’environ 2 h, œdème cervico-facial (56,5 %) avec détresse respiratoire. Pas d’antidote, PPD non dialysable : libérer les voies aériennes (intubation ; trachéotomie de sauvetage si l’œdème empêche l’intubation).', claimIds: ['rea-ma-ppd'] },
          { text: 'Organophosphorés (Eddleston 2008) : atropine 1 à 3 mg IV ; à 5 min, sans amélioration, doubler la dose, et doubler toutes les 5 min jusqu’à FC > 80/min, PAS > 80 mmHg et poumons libres. Les pupilles ne sont pas un critère. Puis perfusion de 10 à 20 % par heure de la dose totale qui a stabilisé le patient.', claimIds: ['rea-op-atropine'] },
          { text: 'Monoxyde de carbone (CAPM) : O2 normobare quelle que soit la gravité, humidifié, au masque à réservoir étanche, 8 à 12 L/min pendant 3 à 6 h ; prélever la carboxyhémoglobine (5 mL sur anticoagulant, tube à ras, + 4 °C, dosage dans l’heure).', claimIds: ['rea-ma-co'] },
          { text: 'Méthanol au Maroc : le fomépizole n’est pas disponible, l’antidote est l’éthanol (Fès 2023 : 0,6 g/kg en dose de charge puis 100 mg/kg/h), avec l’acide folique et l’hémodialyse.', claimIds: ['rea-ma-methanol'] },
        ],
        clinique: [
          { text: 'PPD : rhabdomyolyse (60,8 %) et urines « porto » chez tous, insuffisance rénale, anomalies ECG et myocardite. Remplissage précoce et massif, diurèse alcaline pour un pH urinaire > 7 ; hémodialyse si oligoanurie persistante ou hyperkaliémie menaçante.', claimIds: ['rea-ma-ppd'] },
          { text: 'Phosphure d’aluminium (Phostoxin) : la phosphine libérée donne une hypotension profonde et réfractaire et des troubles du rythme. Pas d’antidote spécifique connu : remplissage et vasoactifs sous monitorage invasif ; décontamination seulement avec des voies aériennes protégées, dans les 1 à 2 h. Rabat : choc 79 %, anomalies ECG 72 %, mortalité 61 %.', claimIds: ['rea-ma-phosphide'] },
          { text: 'Organophosphorés : pralidoxime 2 g IV en 20 à 30 min puis 0,5 à 1 g/h, jusqu’à 12 à 24 h sans atropine et l’extubation. Intuber si Vt < 5 mL/kg, CV < 15 mL/kg, apnées ou PaO2 < 60 mmHg sous FiO2 > 60 %. Tester régulièrement les fléchisseurs de la nuque (syndrome intermédiaire). Pas d’ipéca ; décontamination après stabilisation. Trop d’atropine : agitation, fièvre, abolition des bruits intestinaux, rétention d’urine.', claimIds: ['rea-op-atropine'] },
          { text: 'Méthanol, EXTRIP 2015 (grade 1D) : épuration si coma, convulsions, troubles visuels nouveaux, pH ≤ 7,15, acidose persistante ou trou anionique > 24 mmol/L, ou méthanolémie > 600 mg/L sous éthanol (> 500 sans inhibiteur), ou insuffisance rénale. Hémodialyse intermittente ; poursuivre éthanol et acide folique pendant la séance ; arrêt sous 200 mg/L avec amélioration clinique.', claimIds: ['rea-methanol-extrip'] },
          { text: 'CO : formes graves (syncope, confusion, convulsions, coma, troubles du rythme, OAP, choc) en réanimation et oxygénothérapie hyperbare à 2 à 3 atmosphères. OHB aussi après une perte de connaissance même brève, des céphalées ou une hyperréflexie qui persistent après 2 à 4 h d’O2, une pathologie cardio-pulmonaire, un ECG altéré, une grossesse, chez tout enfant même asymptomatique.', claimIds: ['rea-ma-co'] },
        ],
        preuves: [
          { text: 'PPD, Fès 2003-2010 : ventilation mécanique 40 %, létalité 47,8 %. Le charbon activé adsorbe la PPD, mais il n’était pas disponible dans les hôpitaux marocains en 2011.', claimIds: ['rea-ma-ppd'] },
          { text: 'Méthanol, ville du Nord-Ouest 2025 : 202 patients, mortalité globale 5 % ; 22 hémodialysés sous éthanol oral, aucun décès, mais 3 cécités définitives. À Fès en 2023, le trou osmolaire ne pouvait pas être mesuré.', claimIds: ['rea-ma-methanol'] },
          { text: 'Oximes : l’OMS les conseille chez tout patient symptomatique qui reçoit de l’atropine ; la revue Cochrane ne trouve ni bénéfice ni nocivité nets. Létalité de 15 à 30 % dans les hôpitaux ruraux ; les carbamates donnent le même tableau.', claimIds: ['rea-op-atropine'] },
          { text: 'Phosphure : mortalité de 30 à 100 % selon les séries, dose létale 150 à 500 mg chez l’adulte ; le sulfate de magnésium reste discuté. CO : syndrome neurologique post-intervallaire souvent 2 à 3 semaines après ; consultation à 3 semaines, suivi à 3 et 6 mois.', claimIds: ['rea-ma-phosphide', 'rea-ma-co'] },
        ],
      },
      worked: {
        title: 'Méthanol : un homme de 70 kg, pH 7,10, vision floue',
        steps: [
          'pH ≤ 7,15 et troubles visuels nouveaux : indication d’hémodialyse intermittente (EXTRIP 2015, grade 1D), même sans méthanolémie disponible.',
          'Pas de fomépizole au Maroc : éthanol, dose de charge 0,6 g/kg = 42 g, puis entretien 100 mg/kg/h = 7 g/h (Fès 2023), poursuivi pendant la dialyse.',
          'Acide folique 50 mg IV toutes les 4 h pendant 24 h (Fès 2023).',
          'Arrêter l’épuration quand la méthanolémie passe sous 200 mg/L avec une amélioration clinique (EXTRIP 2015).',
        ],
        claimIds: ['rea-methanol-extrip', 'rea-ma-methanol'],
      },
      exercises: ['reaAtropine', 'reaEthanolLoad'],
      mastery: ['q-tox-ppd', 'q-tox-ppd-urine', 'q-tox-op-atropine', 'q-tox-op-is', 'q-tox-phosphide', 'q-tox-methanol', 'q-tox-co', 'q-tox-co-ohb'],
      reflect: ['Quel éthanol médical votre pharmacie peut-elle fournir pour une intoxication au méthanol, et sous quelle forme ?', 'Où se trouve le caisson hyperbare le plus proche de votre service, et comment y transférer un patient ?'],
    },
    // ── 9 ───────────────────────────────────────────────────────────────
    {
      id: 'rea-envenimations',
      title: 'Envenimations : piqûre de scorpion et morsure de serpent (CAPM)',
      objectives: [
        'Classer une piqûre de scorpion (classes I à III) et repérer les signes de gravité du CAPM',
        'Conduire la réanimation d’une classe III : dobutamine, remplissage prudent, ventilation',
        'Grader une morsure de vipère, faire le test sur tube sec et poser l’indication d’antivenin',
        'Reconnaître et traiter le syndrome cobraïque',
      ],
      jalons: [2],
      pretest: ['q-tox-scorp-class', 'q-tox-snake-dont'],
      levels: {
        essentiel: [
          { text: 'Scorpion (CAPM 2013) : classe I, signes locaux (douleur, rougeur, œdème, fourmillement) : traiter, éduquer, surveiller jusqu’à 4 h après la piqûre, puis sortie. Classe II, signes généraux (constantes modifiées, hypersudation, douleur abdominale) : rechercher les signes de gravité, âge ≤ 15 ans, fièvre > 39 °C, hypersudation, vomissements, priapisme ; un seul suffit pour la mise en condition et le transfert en réanimation. Classe III, détresse vitale : réanimation.', claimIds: ['rea-ma-scorpion-classes'] },
          { text: 'Serpent (CAPM 2012) : rassurer, décubitus dorsal, immobiliser le membre, retirer bagues et chaussures, désinfecter, voie veineuse, transférer. À ne pas faire : garrot, incision, succion, cautérisation, produits chimiques ou plantes, injections IM, corticoïdes, antihistaminiques, héparine.', claimIds: ['rea-ma-snake'] },
          { text: 'Sans laboratoire, test de coagulation sur tube sec : 5 mL de sang veineux laissés 20 à 30 min sans agiter ; un caillot fragmenté ou absent signe un syndrome hémorragique.', claimIds: ['rea-ma-snake'] },
        ],
        clinique: [
          { text: 'Classe III en réanimation (CAPM) : dobutamine 7 µg/kg/min à la seringue autopulseuse, + 2 µg toutes les 15 min jusqu’à 20 µg/kg/min selon PA, FC et diurèse ; remplissage prudent au sérum salé, 5 mL/kg chez l’enfant, 250 mL chez l’adulte, en 30 min ; ventilation (CPAP, VNI ou intubation) en cas de détresse. Convulsions : diazépam 0,5 mg/kg en intrarectal (10 mg au plus). HTA menaçante : nicardipine 1 à 2 mg IV. Surveiller SpO2, Glasgow et diurèse horaire (> 0,5 mL/kg/h).', claimIds: ['rea-ma-scorpion-icu'] },
          { text: 'Vipère : grade 0 traces de crochets ; 1 œdème ne dépassant pas le coude ou le genou ; 2 œdème au-delà, phlyctènes, nécrose, saignement modéré, hématurie, gingivorragies ; 3 œdème au-delà de la racine du membre, nécrose étendue, épistaxis, hémoptysies, saignement digestif. Grades 0-1 : 24 h d’hospitalisation ; grades 2-3 : réanimation.', claimIds: ['rea-ma-snake'] },
          { text: 'Antivenin pour les grades 2 et 3, et le grade 1 en cas de grossesse, de lésion potentiellement hémorragique, de morsure du visage ou du cou ou de poids < 25 kg : 1 à 2 ampoules dans 250 mL en 1 h (même dose chez l’enfant, liquide 5 à 10 mL/kg sans dépasser 250 mL), adrénaline prête ; réévaluer à la 2e heure puis toutes les 4 h pendant 24 h.', claimIds: ['rea-ma-snake'] },
          { text: 'Syndrome cobraïque : peu de signes locaux, ptosis bilatéral, atteinte des paires crâniennes, troubles de la déglutition et de la phonation, paralysie ascendante jusqu’à l’arrêt respiratoire. Réanimation, 2 ampoules d’antivenin en injection directe lente sur 5 min, néostigmine 40 µg/kg avec atropine titrée par bolus de 5 µg/kg.', claimIds: ['rea-ma-snake'] },
        ],
        preuves: [
          { text: 'Les piqûres de scorpion représentent 30 à 50 % des cas déclarés au centre antipoison marocain (Soulaymani Bencheikh 2008).', claimIds: ['rea-ma-scorpion-classes'] },
          { text: 'Réanimation pédiatrique de Marrakech, 606 enfants (2010-2015) : âge moyen 6,3 ans, 74 % ruraux, 78,4 % de piqûres nocturnes, plus de 2 h avant l’évaluation dans 83 % des cas. Facteurs indépendants de décès : diarrhée, marbrures, détresse respiratoire, Glasgow de 3 à 9.', claimIds: ['rea-ma-scorpion-children'] },
          { text: 'L’affiche du CAPM donne deux doses de départ de dobutamine : 7 µg/kg/min à la seringue en réanimation, 5 µg/kg/min au goutte-à-goutte (250 mg dans 250 mL) dans sa note pour le transfert. Suivez le protocole de votre service.', claimIds: ['rea-ma-scorpion-icu'] },
        ],
      },
      worked: {
        title: 'Enfant de 20 kg, piqûre de scorpion classe III avec œdème pulmonaire',
        steps: [
          'Détresse vitale (OAP : polypnée > 30/min, sueurs, crépitants, SaO2 < 90 %) : classe III, réanimation (CAPM). Oxygène, ventilation si la détresse persiste.',
          'Dobutamine 7 µg/kg/min = 140 µg/min = 8,4 mg/h ; à 1 mg/mL (250 mg dans 250 mL), la seringue démarre à 8,4 mL/h.',
          'Paliers de 2 µg/kg/min toutes les 15 min selon PA, FC et diurèse, jusqu’à 20 µg/kg/min = 400 µg/min, soit 24 mL/h au plus.',
          'Remplissage prudent : 5 mL/kg = 100 mL de sérum salé en 30 min. Convulsions : diazépam 0,5 mg/kg = 10 mg en intrarectal (le maximum par injection).',
          'Objectif de diurèse > 0,5 mL/kg/h, soit plus de 10 mL/h ; Glasgow répété : un score de 3 à 9 est un facteur de décès à Marrakech.',
        ],
        claimIds: ['rea-ma-scorpion-icu', 'rea-ma-scorpion-children'],
      },
      exercises: ['reaScorpDobu'],
      task: { module: 'M9', text: 'Dans la salle de crise, jouez « Piqûre de scorpion grave de l’enfant (classe III) » : un garçon de 20 kg en œdème pulmonaire. Classez-le, ventilez, lancez la dobutamine à la bonne dose et gardez le remplissage prudent ; le débriefing compare vos gestes à l’affiche du CAPM.' },
      mastery: ['q-tox-scorp-class', 'q-tox-scorp-grav', 'q-tox-scorp-dobu', 'q-tox-scorp-child', 'q-tox-snake-dont', 'q-tox-snake-av', 'q-tox-tcts'],
      reflect: ['Votre hôpital dispose-t-il d’antivenin, où est-il stocké et qui le délivre la nuit ?', 'Combien de temps faut-il pour transférer un enfant piqué de votre province vers la réanimation pédiatrique la plus proche ?'],
    },
  ],
};
