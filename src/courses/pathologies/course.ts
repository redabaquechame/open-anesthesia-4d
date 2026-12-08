/**
 * Course — « Pathologies médicales, infectieuses et chirurgicales » (7 lessons, in French), for ISPITS IAR16
 * (pathologies médicales et infectieuses) and IAR17 (pathologies chirurgicales).
 *
 * Every block cites claims with status « sourced » (src/standards/courseClaims/pathologies.ts). The Moroccan text
 * (SMMU/SMAAR 2023) and the French texts (SFAR RFE/RPP, ANSM labels) come first where they exist; the European,
 * British, American and international texts fill the gaps and are named as such. Where they disagree, the lesson
 * says so. Cardiac, diabetic, obese, elderly, pregnant and paediatric patients are in the « terrain » course;
 * sepsis, shock, ARDS and electrolytes in the « réanimation » course; hygiene in the « qualité » course.
 * Not yet reviewed by clinicians: the screen says so.
 */
import type { Course } from '../types';

export const PATHOLOGIES_COURSE: Course = {
  id: 'pathologies',
  title: 'Pathologies médicales, infectieuses et chirurgicales',
  summary: 'Hypertension, insuffisance cardiaque, asthme, BPCO, insuffisance rénale, cirrhose, endocardite, tuberculose et VIH ; puis abdomen aigu, occlusion, polytraumatisé et brûlé : ce que la maladie change à l’anesthésie, avec le texte marocain ou français d’abord, et les écarts entre sources signalés.',
  tracks: ['IAR', 'MAR'],
  ispits: ['iar16', 'iar17'],
  lessons: [
    // ── 1 ──────────────────────────────────────────────────────────────────
    {
      id: 'pa-hta-ic',
      title: 'Hypertension artérielle et insuffisance cardiaque',
      objectives: [
        'Décider, d’après les chiffres de ville et de consultation, si une chirurgie programmée a lieu',
        'Prévoir la labilité tensionnelle de l’hypertendu à l’induction',
        'Gérer bêtabloquants, IEC et ARA2 autour de l’intervention',
        'Reconnaître l’insuffisance cardiaque décompensée qui fait reporter',
      ],
      jalons: [1, 7, 8],
      pretest: ['q-pa-hta-clinic-170', 'q-pa-esc-hf-decomp'],
      levels: {
        essentiel: [
          { text: 'AAGBI/BHS 2016 : le médecin traitant adresse pour chirurgie programmée un patient dont la pression moyenne en ville, sur 12 mois, est inférieure à 160/100 mmHg. Un patient qui reste hypertendu malgré un traitement optimal, ou qui refuse le traitement, peut tout de même être adressé.', claimIds: ['pa-aagbi-htn-primary'] },
          { text: 'Sans chiffres de ville, on mesure en consultation. Sous 180/110 mmHg, l’intervention programmée a lieu. Au-dessus de 180 de systolique ou de 110 de diastolique, le patient retourne à son médecin traitant. Entre 140/90 et 180/110, on informe le médecin traitant sans reporter (AAGBI/BHS 2016).', claimIds: ['pa-aagbi-htn-clinic'] },
          { text: 'L’hypertendu, contrôlé ou non, a une hémodynamique plus labile. La laryngoscopie peut provoquer une forte poussée tensionnelle et une tachycardie ; la baisse des résistances vasculaires juste après l’induction entraîne souvent une hypotension (AAGBI/BHS 2016).', claimIds: ['pa-aagbi-htn-labile'] },
          { text: 'ESC 2022 : il n’est pas recommandé de faire une chirurgie non cardiaque programmée en insuffisance cardiaque décompensée. Le traitement recommandé est optimisé avant l’intervention, et le traitement de fond est poursuivi pendant toute la période périopératoire.', claimIds: ['pa-esc-heart-failure'] },
        ],
        clinique: [
          { text: 'Bêtabloquant pris au long cours : on le poursuit en périopératoire (ESC 2022). Une interruption de plus de 2 jours après l’intervention peut doubler le risque de fibrillation atriale. Débuter un bêtabloquant juste avant l’intervention n’apporte pas de bénéfice net dans la plupart des analyses.', claimIds: ['pa-esc-betablockers'] },
          { text: 'IEC et ARA2 : leur poursuite expose à plus d’hypotension périopératoire. Ne pas les donner le matin de l’intervention n’est pas associé à la mortalité ni aux événements cardiaques majeurs, et réduit l’hypotension. On les reprend dès que possible (ESC 2022).', claimIds: ['pa-esc-raas'] },
          { text: 'Insuffisance cardiaque : la mortalité périopératoire augmente, d’autant plus que la fonction systolique est basse (ESC 2022). C’est la décompensation qui fait reporter une intervention programmée.', claimIds: ['pa-esc-heart-failure'] },
        ],
        preuves: [
          { text: 'Les seuils AAGBI/BHS sont britanniques ; aucun texte marocain ou français sur ce point n’a été ouvert pour ce cours. Ils séparent deux décisions : 160/100 en ville (adresser), 180/110 en consultation (opérer ou renvoyer).', claimIds: ['pa-aagbi-htn-primary', 'pa-aagbi-htn-clinic'], derived: true },
          { text: 'ESC 2022, section 5.2.4 : dans une cohorte de 4802 patients, l’arrêt des IEC/ARA2 dans les 24 h avant l’intervention s’accompagnait de moins d’hypotension peropératoire et de moins de décès, AVC et infarctus. Ce sont des données d’observation : l’ESC en tire un arrêt possible le matin, puis une reprise rapide.', claimIds: ['pa-esc-raas'] },
        ],
      },
      worked: {
        title: 'Une hernie programmée chez un hypertendu',
        steps: [
          'Aucun chiffre de ville. En consultation : 172/104 mmHg. C’est sous 180/110 : l’intervention a lieu, et on informe le médecin traitant (AAGBI/BHS 2016).',
          'Il prend du bisoprolol et du ramipril. Le bisoprolol est poursuivi ; le ramipril n’est pas donné le matin et sera repris dès que possible (ESC 2022).',
          'À l’induction, on attend une poussée à la laryngoscopie puis une hypotension : vasopresseur prêt, induction dosée.',
          'S’il avait eu une orthopnée récente et des œdèmes, on n’aurait pas opéré : pas de chirurgie programmée en insuffisance cardiaque décompensée.',
        ],
        claimIds: ['pa-aagbi-htn-clinic', 'pa-esc-betablockers', 'pa-esc-raas', 'pa-aagbi-htn-labile', 'pa-esc-heart-failure'],
      },
      exercises: [],
      task: { module: 'M10', text: 'En consultation préopératoire, prenez un hypertendu sous IEC et bêtabloquant : notez vos chiffres de pression, votre décision (opérer, informer, renvoyer) et la consigne écrite pour chaque traitement le matin de l’intervention.' },
      mastery: ['q-pa-hta-clinic-170', 'q-pa-hta-clinic-185', 'q-pa-hta-primary', 'q-pa-hta-labile', 'q-pa-esc-bb', 'q-pa-esc-raas', 'q-pa-esc-hf-decomp', 'q-pa-esc-hf-risk'],
      reflect: ['Dans votre service, qui décide du report d’un hypertendu à 185/105, et sur quel texte ?', 'Comment la consigne « pas d’IEC ce matin » arrive-t-elle jusqu’à l’infirmier du service ?'],
    },
    // ── 2 ──────────────────────────────────────────────────────────────────
    {
      id: 'pa-asthme-bpco',
      title: 'Asthme et BPCO',
      objectives: [
        'Préparer un asthmatique : contrôle, corticoïdes inhalés, hydrocortisone',
        'Estimer le risque pulmonaire postopératoire du BPCO',
        'Savoir quand reporter : exacerbation, symptômes non traités',
        'Fixer une cible de SpO₂ chez le bronchitique chronique',
      ],
      jalons: [4, 7, 8],
      pretest: ['q-pa-gina-ocs', 'q-pa-gold-site'],
      levels: {
        essentiel: [
          { text: 'GINA 2026 : si possible, on opère quand l’asthme est bien contrôlé. Les corticoïdes inhalés sont poursuivis pendant toute la période périopératoire.', claimIds: ['pa-gina-surgery'] },
          { text: 'Corticoïdes inhalés à forte dose au long cours, ou corticoïdes oraux plus de 2 semaines au cours des 6 derniers mois : hydrocortisone pendant l’intervention, pour réduire le risque d’insuffisance surrénale aiguë (GINA 2026).', claimIds: ['pa-gina-surgery'] },
          { text: 'BPCO (GOLD 2026) : les complications pulmonaires postopératoires sont aussi fréquentes et graves que les complications cardiaques. Ce sont l’infection pulmonaire, l’atélectasie et l’aggravation de l’obstruction, qui peuvent mener à l’insuffisance respiratoire aiguë.', claimIds: ['pa-gold-ppc'] },
          { text: 'Le premier facteur de risque est le site opératoire : plus l’incision est proche du diaphragme, plus le risque augmente (GOLD 2026). S’y ajoutent tabagisme, mauvais état général, âge, obésité et sévérité de la BPCO.', claimIds: ['pa-gold-site-technique', 'pa-gold-ppc'] },
        ],
        clinique: [
          { text: 'Un BPCO symptomatique ou à capacité d’effort limitée reçoit un traitement médical intensif avant l’intervention ; ses comorbidités, cardiaques surtout, sont évaluées et traitées avant une chirurgie majeure. En cas d’exacerbation, on reporte (GOLD 2026).', claimIds: ['pa-gold-optimise'] },
          { text: 'Technique : la plupart des travaux trouvent un risque plus faible avec la rachianesthésie ou la péridurale qu’avec l’anesthésie générale, sans unanimité. L’intubation, et même la simple manipulation des voies aériennes, peut déclencher une exacerbation (GOLD 2026).', claimIds: ['pa-gold-site-technique'] },
          { text: 'Texte marocain SMMU/SMAAR 2023 (traumatisé grave) : oxygène dès que la SpO₂ est inférieure ou égale à 92 %, ou 90 % chez le bronchitique chronique connu. Objectif SpO₂ 95 %, 92 % chez le bronchitique chronique, et PaO₂ supérieure à 60 mmHg ; capnographie fortement recommandée.', claimIds: ['pa-smaar-spo2-targets'] },
        ],
        preuves: [
          { text: 'Résection pulmonaire (GOLD 2026) : le risque augmente si le VEMS ou la DLCO postopératoires prédits sont inférieurs à 30-40 % de la théorique, ou si la VO₂ pic est inférieure à 10 mL/kg/min (35 % de la théorique).', claimIds: ['pa-gold-optimise'] },
          { text: 'Pourquoi l’exacerbation fait reporter : des taux d’exacerbation jusqu’à 8,4 % ont été rapportés après de simples bronchoscopies simulées (GOLD 2026).', claimIds: ['pa-gold-site-technique', 'pa-gold-optimise'] },
        ],
      },
      worked: {
        title: 'Une cholécystectomie chez un asthmatique et un BPCO',
        steps: [
          'Asthmatique sous corticoïde inhalé à forte dose : on poursuit l’inhalateur jusqu’au matin, et on prévoit de l’hydrocortisone pendant l’intervention (GINA 2026).',
          'BPCO de 68 ans, ancien fumeur, chirurgie sus-mésocolique : l’incision est proche du diaphragme, le risque pulmonaire est élevé (GOLD 2026).',
          'À la visite, il crache purulent depuis 4 jours : exacerbation, on reporte et on traite (GOLD 2026).',
          'Après traitement, on le revoit ; on discute une ALR quand elle est possible, et l’on limite la manipulation des voies aériennes.',
        ],
        claimIds: ['pa-gina-surgery', 'pa-gold-site-technique', 'pa-gold-optimise'],
      },
      exercises: [],
      task: { module: 'M10', text: 'En consultation préopératoire, préparez un BPCO pour une chirurgie sus-ombilicale : citez les facteurs de risque relevés, ce qui ferait reporter, et la cible de SpO₂ que vous noterez sur la feuille.' },
      mastery: ['q-pa-gina-ocs', 'q-pa-gina-ics', 'q-pa-gold-site', 'q-pa-gold-ppc', 'q-pa-gold-technique', 'q-pa-gold-exacerb', 'q-pa-gold-ppo', 'q-pa-smaar-spo2'],
      reflect: ['Chez vos derniers asthmatiques opérés, la corticothérapie orale des 6 derniers mois était-elle notée ?', 'Quelle cible de SpO₂ notez-vous pour un BPCO en salle de réveil ?'],
    },
    // ── 3 ──────────────────────────────────────────────────────────────────
    {
      id: 'pa-irc-cirrhose',
      title: 'Insuffisance rénale chronique et cirrhose',
      objectives: [
        'Choisir les curares et les morphiniques chez l’insuffisant rénal',
        'Connaître les contre-indications du suxaméthonium liées au potassium',
        'Classer un cirrhotique (Child-Pugh, MELD) et estimer son risque',
        'Ne pas corriger un INR « pour le chiffre » chez le cirrhotique',
      ],
      jalons: [6, 7, 8],
      pretest: ['q-pa-sux-renal', 'q-pa-child-pugh', 'q-pa-cirrh-inr'],
      levels: {
        essentiel: [
          { text: 'Morphine (RCP, France) : chez l’insuffisant rénal, on débute à posologie réduite. Un métabolite actif, le 6-glucuronide, est éliminé surtout par les urines.', claimIds: ['pa-rcp-morphine-renal'] },
          { text: 'Cisatracurium (RCP Nimbex) : dégradé par la réaction d’Hofmann, processus chimique au pH et à la température du corps ; élimination en majorité indépendante des organes. Aucune adaptation de dose chez l’insuffisant rénal ni chez l’insuffisant hépatique sévère.', claimIds: ['pa-rcp-cisatracurium-organ'] },
          { text: 'Suxaméthonium (RCP Célocurine) : contre-indiqué en cas d’hyperkaliémie ou de maladie exposant à une fuite potassique majeure. La sortie de potassium à la dépolarisation peut être grave dans l’insuffisance rénale.', claimIds: ['pa-rcp-sux-potassium'] },
          { text: 'Child-Pugh (revue WJES 2018) : albumine, bilirubine, temps de prothrombine, ascite, encéphalopathie, en classes A, B, C. MELD : bilirubine, créatinine, INR ; souvent préféré hors transplantation.', claimIds: ['pa-cirrh-child-pugh', 'pa-cirrh-meld-risk'] },
        ],
        clinique: [
          { text: 'Rocuronium (RCP) : éliminé par voie urinaire et biliaire. Chez l’insuffisant rénal ou hépatique, une action prolongée a été observée après 0,6 mg/kg. En séquence rapide, la dose est de 1,0 mg/kg ; 0,6 mg/kg peut être envisagée si l’on attend une action prolongée, mais l’intubation peut alors ne pas être optimale à 90 secondes.', claimIds: ['pa-rcp-rocuronium-organ'] },
          { text: 'Cirrhose et coagulation (revue WJES 2018) : pas de plasma pour corriger un INR seul ; plaquettes si saignement actif sous 50 000/mm³ ; cryoprécipité si fibrinogène inférieur ou égal à 100 mg/dL. Un INR élevé ne protège pas de la thrombose : thromboprophylaxie chez la plupart des patients.', claimIds: ['pa-cirrh-coagulation'] },
          { text: 'Le cirrhotique élimine lentement morphiniques et benzodiazépines. Une ascite abondante expose à l’inhalation. Après l’intervention, devant une encéphalopathie, on évite les benzodiazépines et on préfère l’halopéridol si une sédation est nécessaire (revue WJES 2018).', claimIds: ['pa-cirrh-drugs-airway'] },
          { text: 'Suxaméthonium : effet prolongé possible dans l’affection hépatique sévère, la malnutrition, les brûlures et l’anémie grave, par baisse d’activité des pseudocholinestérases (RCP Célocurine). Dose d’intubation de l’adulte : 1 mg/kg.', claimIds: ['pa-rcp-sux-dose-prolonged'] },
        ],
        preuves: [
          { text: 'Risque opératoire du cirrhotique (revue WJES 2018) : morbidité 30,1 % et mortalité 11,6 % dans une revue systématique ; l’hypertension portale double la mortalité. Mortalité prédite par Child-Pugh : environ 10 % en A, 30 % en B, jusqu’à 80 % en C. L’urgence est un facteur de risque majeur.', claimIds: ['pa-cirrh-meld-risk', 'pa-cirrh-child-pugh'] },
          { text: 'Ces chiffres viennent d’une revue de la littérature, pas d’une recommandation française ou marocaine. Le Child-Pugh a ses limites : variabilité entre observateurs et trois classes seulement.', claimIds: ['pa-cirrh-child-pugh'] },
        ],
      },
      worked: {
        title: 'Une fistule thrombosée chez un hémodialysé',
        steps: [
          'Kaliémie 6,4 mmol/L : le suxaméthonium est contre-indiqué (RCP Célocurine).',
          'Si un curare est nécessaire : cisatracurium, sans adaptation de dose, ou rocuronium en sachant que son action peut être prolongée (RCP).',
          'Analgésie : morphine à dose réduite au départ, puis adaptée (RCP morphine).',
          'Même raisonnement chez le cirrhotique : demi-vies prolongées, pas de plasma pour le seul INR, attention à l’ascite à l’induction.',
        ],
        claimIds: ['pa-rcp-sux-potassium', 'pa-rcp-cisatracurium-organ', 'pa-rcp-rocuronium-organ', 'pa-rcp-morphine-renal', 'pa-cirrh-coagulation', 'pa-cirrh-drugs-airway'],
      },
      exercises: ['paRocuRsi', 'paSuxDose'],
      task: { module: 'M5', text: 'Dans la salle des curares, comparez rocuronium et cisatracurium : lequel garde la même durée d’action chez l’insuffisant rénal, et pourquoi ?' },
      mastery: ['q-pa-morphine-renal', 'q-pa-cisatracurium', 'q-pa-rocu-renal', 'q-pa-sux-renal', 'q-pa-child-pugh', 'q-pa-child-c', 'q-pa-cirrh-inr', 'q-pa-cirrh-ascites', 'q-pa-sux-prolonged'],
      reflect: ['Le dernier hémodialysé que vous avez endormi : sa kaliémie du jour était-elle connue avant l’induction ?', 'Dans votre service, demande-t-on du plasma pour « corriger l’INR » d’un cirrhotique qui ne saigne pas ?'],
    },
    // ── 4 ──────────────────────────────────────────────────────────────────
    {
      id: 'pa-infectieux',
      title: 'Maladies infectieuses : endocardite, tuberculose, VIH',
      objectives: [
        'Identifier le patient à haut risque d’endocardite et le geste à risque',
        'Prescrire l’antibioprophylaxie de l’ESC 2023, y compris en cas d’allergie',
        'Organiser l’anesthésie d’un patient tuberculeux contagieux',
        'Éviter l’interaction ritonavir-midazolam',
      ],
      jalons: [7, 14, 16],
      pretest: ['q-pa-ie-amox', 'q-pa-tb-filter'],
      levels: {
        essentiel: [
          { text: 'ESC 2023, haut risque d’endocardite : antécédent d’endocardite ; prothèse valvulaire chirurgicale ou percutanée, ou matériel de réparation valvulaire ; cardiopathie congénitale cyanogène non opérée, ou opérée avec du matériel prothétique (conduits valvés, shunts systémico-pulmonaires) ; assistance ventriculaire implantée à titre définitif.', claimIds: ['pa-esc-ie-high-risk'] },
          { text: 'Gestes dentaires à risque : extractions, chirurgie buccale, gestes qui manipulent la gencive ou la région périapicale (ESC 2023).', claimIds: ['pa-esc-ie-dental'] },
          { text: 'ESC 2023, dose unique 30 à 60 min avant le geste : amoxicilline 2 g per os chez l’adulte, 50 mg/kg chez l’enfant. Par voie IM ou IV : ampicilline 2 g, ou céfazoline ou ceftriaxone 1 g.', claimIds: ['pa-esc-ie-regimen'] },
          { text: 'Tuberculose contagieuse (CDC 2005) : la chirurgie non urgente est reportée jusqu’à ce que le patient ne soit plus contagieux. Sinon : en dernier du programme, le moins de personnes présentes, réveil en chambre d’isolement aérien.', claimIds: ['pa-cdc-tb-schedule'] },
        ],
        clinique: [
          { text: 'Allergie à la pénicilline (ESC 2023) : céfalexine 2 g per os ou céfazoline ou ceftriaxone 1 g IM ou IV, azithromycine ou clarithromycine 500 mg, ou doxycycline 100 mg per os. Pas de céphalosporine après une anaphylaxie, un angio-œdème ou une urticaire à la pénicilline ou à l’ampicilline. La clindamycine n’est plus recommandée.', claimIds: ['pa-esc-ie-regimen'] },
          { text: 'Au bloc, pour un tuberculeux (CDC 2005) : filtre antibactérien sur la sonde ou sur la branche expiratoire du circuit, efficace sur les particules de 0,3 µm à au moins 95 %. L’équipe porte au minimum un N95 sans valve : une valve ne protège pas le champ stérile.', claimIds: ['pa-cdc-tb-filter-mask'] },
          { text: 'Ritonavir (RCP européen) : le midazolam oral est contre-indiqué, par risque de sédation extrême et de dépression respiratoire. Le midazolam IV est possible avec précaution : en réanimation ou structure équivalente, surveillance étroite, dose adaptée si plus d’une dose. Avec d’autres inhibiteurs de protéase, ses taux ont été multipliés par 3 à 4.', claimIds: ['pa-ema-ritonavir-midazolam'] },
        ],
        preuves: [
          { text: 'Gestes non dentaires (ESC 2023) : aucune preuve convaincante ne relie la bactériémie de ces gestes à l’endocardite. Le groupe de travail ne formule plus de recommandation de classe III (contre) ; l’asepsie du geste doit être assurée. Chez le patient à haut risque seulement, une antibioprophylaxie systémique peut être envisagée avant un geste invasif respiratoire, digestif, génito-urinaire, cutané ou musculo-squelettique (classe IIb, niveau C).', claimIds: ['pa-esc-ie-dental'] },
          { text: 'Ces repères sont européens (ESC) et américains (CDC) ; aucun texte marocain ou français équivalent n’a été ouvert pour ce cours. Le protocole d’hygiène du service et la qualité de l’air du bloc restent à vérifier sur place.', claimIds: ['pa-esc-ie-regimen', 'pa-cdc-tb-filter-mask'], derived: true },
        ],
      },
      worked: {
        title: 'Une extraction dentaire sous anesthésie générale',
        steps: [
          'Le patient porte une valve aortique posée par voie percutanée : haut risque (ESC 2023).',
          'L’extraction est un geste à risque : prophylaxie en dose unique, 30 à 60 min avant.',
          'Pas d’allergie : amoxicilline 2 g per os. Anaphylaxie à la pénicilline : azithromycine 500 mg, pas de céphalosporine.',
          'Il est aussi sous ritonavir : pas de midazolam oral en prémédication (RCP).',
        ],
        claimIds: ['pa-esc-ie-high-risk', 'pa-esc-ie-dental', 'pa-esc-ie-regimen', 'pa-ema-ritonavir-midazolam'],
      },
      exercises: ['paAmoxChild'],
      task: { module: 'M16', text: 'Dans la salle des médicaments, ouvrez la carte du midazolam et notez les concentrations disponibles au Maroc. La carte ne traite pas du ritonavir : avec cette leçon, dites ce que ce traitement change pour la voie orale et pour la voie IV.' },
      mastery: ['q-pa-ie-amox', 'q-pa-ie-allergy', 'q-pa-ie-highrisk', 'q-pa-tb-filter', 'q-pa-tb-mask', 'q-pa-ritonavir'],
      reflect: ['Dans votre bloc, où sont les filtres et les N95 sans valve, et qui pense à les sortir ?', 'Comment repérez-vous un traitement antirétroviral à la consultation ?'],
    },
    // ── 5 ──────────────────────────────────────────────────────────────────
    {
      id: 'pa-abdomen-aigu',
      title: 'Abdomen aigu : péritonite et occlusion',
      objectives: [
        'Ne pas retarder la chirurgie ni les antibiotiques d’une péritonite',
        'Choisir l’antibiothérapie et sa durée selon la RFE SFAR 2015',
        'Reconnaître ce qui interdit le traitement non opératoire d’une occlusion',
        'Conduire l’induction d’une laparotomie en urgence : sonde gastrique, séquence rapide',
      ],
      jalons: [2, 9, 10],
      pretest: ['q-pa-iia-delay', 'q-pa-eras-rsi'],
      levels: {
        essentiel: [
          { text: 'RFE SFAR/SRLF/SPILF 2015 : l’éradication de la source infectieuse est systématique et urgente. On opère le plus vite possible une péritonite par perforation, surtout en choc septique (R3). Chez le patient grave, pas d’imagerie si elle retarde la chirurgie (R1).', claimIds: ['pa-sfar-iia-principles'] },
          { text: 'On ne retarde jamais les antibiotiques pour faire les prélèvements péritonéaux ; le spectre couvre toujours les anaérobies (SFAR 2015).', claimIds: ['pa-sfar-iia-principles'] },
          { text: 'Occlusion du grêle sur bride (WSES 2017) : traitement non opératoire par mise à jeun, sonde nasogastrique et apports IV d’eau et d’électrolytes. Péritonite, strangulation ou ischémie l’interdisent.', claimIds: ['pa-bologna-asbo'] },
          { text: 'Laparotomie en urgence (ERAS 2023) : risque particulièrement élevé de régurgitation et d’inhalation. Intubation rapide avec un curare d’action rapide : suxaméthonium 1 à 2 mg/kg ou rocuronium 0,9 à 1,2 mg/kg ; pression cricoïdienne selon les recommandations nationales.', claimIds: ['pa-eras-el-rsi'] },
        ],
        clinique: [
          { text: 'Péritonite communautaire (SFAR 2015) : amoxicilline-clavulanate + gentamicine, ou céfotaxime ou ceftriaxone + imidazolé (R17). Allergie avérée aux bêtalactamines : lévofloxacine + gentamicine + métronidazole (R18). Patient grave : pipéracilline-tazobactam ± gentamicine (R20). Ni clindamycine ni céfoxitine en probabiliste (R13).', claimIds: ['pa-sfar-iia-antibiotics'] },
          { text: 'Durée (SFAR 2015) : 2 à 3 jours si la péritonite communautaire est localisée, 5 à 7 jours si elle est généralisée, 5 à 15 jours si elle est nosocomiale ou postopératoire.', claimIds: ['pa-sfar-iia-duration'] },
          { text: 'Avant l’induction (ERAS 2021) : on envisage une sonde nasogastrique selon la distension et le risque d’inhalation, car vider l’estomac peut réduire l’inhalation. Pas de prémédication sédative : micro-inhalation, hypoventilation, confusion.', claimIds: ['pa-eras-el-preop'] },
          { text: 'Hypnotiques choisis et dosés pour garder la stabilité : le propofol peut provoquer une hypotension (ERAS 2023). Le suxaméthonium reste soumis à son RCP : infection intra-abdominale prolongée et sérieuse et insuffisance rénale exposent à la hausse du potassium.', claimIds: ['pa-eras-el-rsi', 'pa-rcp-sux-potassium'] },
        ],
        preuves: [
          { text: 'Péritonite grave (SFAR 2015) : au moins deux signes sans autre cause, parmi hypotension liée au sepsis, lactate élevé, diurèse < 0,5 mL/kg/h plus de 2 h malgré le remplissage, PaO₂/FiO₂ < 250 mmHg sans pneumopathie, créatinine > 2 mg/dL, bilirubine > 2 mg/dL, plaquettes < 100 000/mm³.', claimIds: ['pa-sfar-iia-severe'] },
          { text: 'Occlusion : une période d’environ 72 h de traitement non opératoire est jugée sûre (WSES 2017). Complications médicales : déshydratation avec insuffisance rénale, troubles ioniques, dénutrition, inhalation.', claimIds: ['pa-bologna-asbo'] },
        ],
      },
      worked: {
        title: 'Une occlusion qui part au bloc',
        steps: [
          'Occlusion sur bride depuis 2 jours ; apparition d’une défense : péritonite, le traitement non opératoire s’arrête (WSES 2017).',
          'Abdomen distendu, vomissements : sonde nasogastrique avant l’induction, pas de sédatif (ERAS 2021).',
          'Séquence rapide : rocuronium 0,9 à 1,2 mg/kg (ERAS 2023) ; hypnotique dosé pour éviter l’hypotension.',
          'Antibiotiques sans attendre les prélèvements : amoxicilline-clavulanate + gentamicine, ou céfotaxime + imidazolé ; 5 à 7 jours si la péritonite est généralisée (SFAR 2015).',
        ],
        claimIds: ['pa-bologna-asbo', 'pa-eras-el-preop', 'pa-eras-el-rsi', 'pa-sfar-iia-antibiotics', 'pa-sfar-iia-duration'],
      },
      exercises: ['paRocuRsi', 'paSuxDose'],
      mastery: ['q-pa-iia-delay', 'q-pa-iia-samples', 'q-pa-iia-abx', 'q-pa-iia-severe-abx', 'q-pa-iia-duration', 'q-pa-iia-severe', 'q-pa-asbo-nonop', 'q-pa-asbo-ci', 'q-pa-eras-ngt', 'q-pa-eras-rsi', 'q-pa-eras-premed'],
      reflect: ['Pour votre dernière péritonite, combien de temps entre le diagnostic et la première dose d’antibiotique ?', 'Qui pose la sonde gastrique avant une laparotomie en urgence dans votre bloc ?'],
    },
    // ── 6 ──────────────────────────────────────────────────────────────────
    {
      id: 'pa-polytrauma',
      title: 'Le polytraumatisé qui saigne',
      objectives: [
        'Fixer les objectifs de pression avec et sans traumatisme crânien',
        'Donner l’acide tranexamique au bon moment et à la bonne dose',
        'Déclencher et conduire le protocole de transfusion massive',
        'Reconnaître la stratégie de damage control et le crush syndrome',
      ],
      jalons: [2, 9, 16],
      pretest: ['q-pa-txa-window', 'q-pa-trauma-tbi', 'q-pa-crush-sux'],
      levels: {
        essentiel: [
          { text: 'Texte marocain SMMU/SMAAR 2023 : on tolère une hypotension jusqu’à l’hémostase chirurgicale ou radiologique. PAS de 80 à 90 mmHg (PAM de 60 à 65 mmHg), sauf traumatisme crânien : PAM ≥ 80 mmHg. Cristalloïdes en première intention, 30 mL/kg au maximum ; noradrénaline précoce, d’emblée si la PAD est inférieure à 45 mmHg.', claimIds: ['pa-smaar-trauma-bp'] },
          { text: 'Acide tranexamique, dès que possible : 1 g IV en 10 min puis 1 g sur 8 heures (SMMU/SMAAR 2023). Rossaint 2023 précise : dans les 3 heures après le traumatisme, si possible pendant le transport, sans attendre les tests viscoélastiques.', claimIds: ['pa-smaar-trauma-haemostasis', 'pa-rossaint-txa'] },
          { text: 'Protocole SMAAR/SMMUC (figure 4 du texte 2023) : transfusion massive = plus de 10 CGR en 24 h ou plus de 4 CGR en moins d’une heure. Déclenchement sur hémorragie non contrôlée avec choc et/ou coagulopathie, ou TASH > 18. Packs de 4 CGR, 4 PFC, 4 CP.', claimIds: ['pa-smaar-massive-transfusion'] },
          { text: 'Rossaint 2023 : compression locale et garrot pour un saignement de membre menaçant ; intubation sans délai si obstruction des voies aériennes, GCS ≤ 8, hypoventilation ou hypoxémie ; réchauffement précoce jusqu’à la normothermie.', claimIds: ['pa-rossaint-damage-control'] },
        ],
        clinique: [
          { text: 'Objectifs biologiques (SMMU/SMAAR 2023) : hémoglobine 7 g/dL, 9 g/dL chez le traumatisé crânien et le coronarien. Saignement sous AVK : CCP 25 U/kg et vitamine K 10 mg sans délai. Le pantalon antichoc n’est pas recommandé.', claimIds: ['pa-smaar-trauma-haemostasis'] },
          { text: 'Rossaint 2023 : Hb cible 70 à 90 g/L. Hémorragie massive attendue : fibrinogène ou cryoprécipité avec les CGR, ou plasma avec un rapport PFC/CGR d’au moins 1/2. Plaquettes au-dessus de 50 G/L si le saignement continue, de 100 G/L en cas de traumatisme crânien. Calcium ionisé maintenu normal.', claimIds: ['pa-rossaint-transfusion'] },
          { text: 'Damage control (Rossaint 2023, R19) : choc hémorragique, saignement persistant, coagulopathie, lésions vasculaires abdominales et pancréatiques associées ; aussi hypothermie, acidose, lésion inaccessible ou geste long.', claimIds: ['pa-rossaint-damage-control'] },
          { text: 'Crush syndrome (SMMU/SMAAR 2023) : hyperkaliémie rapide, souvent présente à l’arrivée. Estomac plein : séquence rapide, mais sans succinylcholine. Hyperkaliémie : insuline 10 U dans 100 mL de G30 % ; chlorure de calcium (10 mL en 10 min) seulement devant des signes ECG. Expansion volémique massive, si possible avant la levée de la compression.', claimIds: ['pa-smaar-crush'] },
        ],
        preuves: [
          { text: 'Les sources diffèrent sur la PAM. Texte SMMU/SMAAR 2023 : PAS 80 à 90 mmHg avec PAM 60 à 65 mmHg. Rossaint 2023 (R13, 1B) : PAS 80 à 90 mmHg avec PAM 50 à 60 mmHg ; figure 4 du même texte marocain : PAS 80 mmHg, PAM 50 à 60 mmHg. Traumatisme crânien grave : PAM ≥ 80 mmHg (Rossaint, texte SMMU/SMAAR) ou PAS 120 / PAM 90 mmHg (figure 4).', claimIds: ['pa-smaar-trauma-bp', 'pa-rossaint-bp', 'pa-smaar-massive-transfusion'], derived: true },
          { text: 'Plaquettes : le texte SMMU/SMAAR 2023 vise au moins 100 G/L, la figure 4 plus de 50 000/mm³ ; Rossaint 2023 vise 50 G/L si le saignement continue et 100 G/L en cas de traumatisme crânien. Le protocole du service tranche.', claimIds: ['pa-smaar-trauma-haemostasis', 'pa-smaar-massive-transfusion', 'pa-rossaint-transfusion'], derived: true },
          { text: 'Objectifs initiaux de la figure 4 SMAAR/SMMUC : Hb 7 à 9 g/dL, fibrinogène > 2 g/L, calcémie > 1 mmol/L. Rossaint 2023 (R14, 1C) : noradrénaline en plus du remplissage si la cible de pression n’est pas atteinte.', claimIds: ['pa-smaar-massive-transfusion', 'pa-rossaint-bp'] },
        ],
      },
      worked: {
        title: 'Un accident de la route à 2 heures du matin',
        steps: [
          'Homme de 70 kg, PAS 70 mmHg, abdomen distendu, GCS 14. Acide tranexamique 1 g en 10 min, puis 1 g sur 8 h : il est à 1 h de l’accident, dans les 3 h (Rossaint 2023 ; SMMU/SMAAR 2023).',
          'Cristalloïdes, 30 mL/kg au maximum, soit 2 100 mL ; noradrénaline tôt ; objectif PAS 80 à 90 mmHg jusqu’à l’hémostase (SMMU/SMAAR 2023).',
          'Saignement non contrôlé avec choc : on déclenche la transfusion massive, packs 4 CGR / 4 PFC / 4 CP, calcémie et fibrinogène suivis (protocole SMAAR/SMMUC).',
          'Au bloc : 34,5 °C, pH 7,15, saignement diffus. Chirurgie écourtée (damage control) et réchauffement (Rossaint 2023).',
        ],
        claimIds: ['pa-rossaint-txa', 'pa-smaar-trauma-haemostasis', 'pa-smaar-trauma-bp', 'pa-smaar-massive-transfusion', 'pa-rossaint-damage-control'],
      },
      exercises: ['paTraumaCrystalloidMax', 'paTxaRate'],
      task: { module: 'M9', text: 'Dans la salle des crises, jouez l’hémorragie massive : quand déclenchez-vous le protocole, quelle pression visez-vous, et à quelle minute l’acide tranexamique est-il passé ?' },
      mastery: ['q-pa-txa-window', 'q-pa-trauma-pas', 'q-pa-trauma-tbi', 'q-pa-trauma-nora', 'q-pa-mtp-def', 'q-pa-mtp-ratio', 'q-pa-trauma-dcs', 'q-pa-trauma-avk', 'q-pa-crush-sux', 'q-pa-trauma-texts'],
      reflect: ['Votre hôpital a-t-il un protocole de transfusion massive écrit, et qui peut le déclencher la nuit ?', 'Le séisme de 2023 : qu’auriez-vous changé à votre induction pour une victime dégagée après des heures ?'],
    },
    // ── 7 ──────────────────────────────────────────────────────────────────
    {
      id: 'pa-brule',
      title: 'Le brûlé grave',
      objectives: [
        'Mesurer la surface brûlée et reconnaître le brûlé grave',
        'Calculer et conduire le remplissage des premières heures',
        'Décider de l’intubation et la préparer',
        'Savoir quand le suxaméthonium devient dangereux et quand penser au cyanure',
      ],
      jalons: [2, 9, 10],
      pretest: ['q-pa-burn-method', 'q-pa-burn-parkland', 'q-pa-burn-sux'],
      levels: {
        essentiel: [
          { text: 'RPP SFAR 2019 : la surface brûlée se mesure avec la table de Lund et Browder, chez l’adulte comme chez l’enfant. On ne compte que les 2e et 3e degrés. La règle des 9 de Wallace surestime nettement la surface et ne convient pas à l’enfant. La main ouverte du patient vaut 1 %.', claimIds: ['pa-sfar-burn-tbsa'] },
          { text: 'Brûlé grave adulte (SFAR 2019) : plus de 20 % de surface, plus de 5 % de brûlure profonde, inhalation de fumées, brûlure profonde du visage, des mains, des pieds ou du périnée, électrisation à haut voltage. Chez l’enfant : plus de 10 %, plus de 5 % profonde, nourrisson de moins d’un an, entre autres.', claimIds: ['pa-sfar-burn-severity'] },
          { text: 'Remplissage (SFAR 2019) : 20 mL/kg de cristalloïde dans la première heure, cristalloïdes balancés, Ringer lactate en première intention. Ensuite une formule tenant compte du poids et de la surface brûlée ; les formules donnent 2 à 4 mL/kg/% sur 24 h.', claimIds: ['pa-sfar-burn-fluids'] },
          { text: 'Formule de Parkland (COBIS) : 4 mL/kg/% sur 24 h comptées depuis la brûlure, la moitié dans les 8 premières heures, l’autre moitié sur les 16 suivantes. Le débit s’ajuste sur une diurèse de 0,5 à 1 mL/kg de poids idéal par heure.', claimIds: ['pa-cobis-parkland'] },
        ],
        clinique: [
          { text: 'Voies aériennes (SFAR 2019) : une brûlure du visage ou du cou n’impose pas une intubation systématique. On la discute pour une brûlure de tout le visage avec brûlure profonde et circulaire du cou, signes d’obstruction (voix, stridor, dyspnée laryngée) ou brûlure très étendue ; on prévoit une intubation difficile. Détresse respiratoire sévère, hypoxie ou hypercapnie sévère, coma : intubation sans délai.', claimIds: ['pa-sfar-burn-airway'] },
          { text: 'COBIS : sonde d’intubation la plus grosse possible, non recoupée ; sonde nasogastrique si le patient est intubé ; une brûlure isolée du visage demande une évaluation experte, répétée si besoin, avant d’intuber.', claimIds: ['pa-cobis-airway-sux'] },
          { text: 'Fumées (SFAR 2019) : incendie en espace clos, suie sur le visage, dysphonie, dyspnée, sibilants, crachats noirs. La fibroscopie ne doit pas retarder le transfert. Hydroxocobalamine seulement sur forte suspicion d’intoxication cyanhydrique grave : 5 g chez l’adulte, 10 g en cas d’arrêt cardiaque.', claimIds: ['pa-sfar-burn-smoke'] },
          { text: 'SFAR 2019 : analgésie multimodale titrée, kétamine IV possible ; refroidir les brûlures de moins de 20 % (adulte) ou 10 % (enfant) en l’absence de choc ; pas d’antibioprophylaxie systématique ; nutrition dans les 12 heures, orale ou entérale ; thromboprophylaxie systématique.', claimIds: ['pa-sfar-burn-care'] },
        ],
        preuves: [
          { text: 'Suxaméthonium : le RCP français (Célocurine) le contre-indique dans les brûlures étendues, maladie à fuite potassique majeure ; le protocole écossais COBIS l’accepte jusqu’à 48 heures après la brûlure. Le texte français est plus strict : il s’applique à vos patients.', claimIds: ['pa-rcp-sux-potassium', 'pa-cobis-airway-sux'], derived: true },
          { text: 'Les formules de remplissage n’ont jamais été rigoureusement validées (SFAR 2019) : elles donnent un point de départ, que l’on ajuste tôt (R2.3). Albumine après la 6e heure au-delà de 30 % de surface brûlée ; hydroxyéthylamidons contre-indiqués.', claimIds: ['pa-sfar-burn-fluids'] },
          { text: 'Exemple de calcul (Parkland) : 70 kg, 30 % → 4 × 70 × 30 = 8 400 mL sur 24 h, dont 4 200 mL dans les 8 premières heures. Si le patient arrive à la 3e heure, ces 4 200 mL (moins ce qui a déjà été passé) se donnent sur les 5 heures restantes.', claimIds: ['pa-cobis-parkland'], derived: true },
        ],
      },
      worked: {
        title: 'Un brûlé de 30 % à l’accueil',
        steps: [
          'Homme de 70 kg, brûlé dans un local fermé il y a 1 h. Table de Lund et Browder : 30 % de 2e et 3e degrés. Brûlé grave (SFAR 2019).',
          'Première heure : 20 mL/kg, soit 1 400 mL de Ringer lactate (SFAR 2019). Puis Parkland : 8 400 mL sur 24 h, 4 200 mL avant la 8e heure depuis la brûlure (COBIS).',
          'Voix rauque et suie sur le visage : intubation préparée comme difficile, grosse sonde non recoupée ; à cette heure, le suxaméthonium entre dans la fenêtre COBIS, mais le RCP français le contre-indique dans les brûlures étendues.',
          'Lactate à 11 mmol/L et hypotension : on discute l’hydroxocobalamine 5 g (SFAR 2019). Diurèse visée 0,5 à 1 mL/kg/h.',
        ],
        claimIds: ['pa-sfar-burn-tbsa', 'pa-sfar-burn-severity', 'pa-sfar-burn-fluids', 'pa-cobis-parkland', 'pa-sfar-burn-airway', 'pa-cobis-airway-sux', 'pa-rcp-sux-potassium', 'pa-sfar-burn-smoke'],
      },
      exercises: ['paBurnFirstHour', 'paParkland8h', 'paParklandRate', 'paBurnUrine'],
      mastery: ['q-pa-burn-method', 'q-pa-burn-palm', 'q-pa-burn-severe', 'q-pa-burn-parkland', 'q-pa-burn-timezero', 'q-pa-burn-urine', 'q-pa-burn-sux', 'q-pa-burn-face', 'q-pa-burn-stridor', 'q-pa-burn-cyanide'],
      reflect: ['Avez-vous une table de Lund et Browder affichée aux urgences de votre hôpital ?', 'À partir de quelle heure comptez-vous la formule de Parkland, et qui note l’heure de la brûlure ?'],
    },
  ],
};
