/**
 * Moroccan studies used as teaching material (room of errors M13, drugs M16, protocols M15).
 * Amechghal 2025 and Harfaoui 2024: full text opened in PubMed Central on 2026-12-03 (Amechghal tables
 * read from the PMC images). Amor 2012: abstract only (PubMed; the full text is behind a paywall).
 * Where a paper contradicts itself, the claim says so and quotes both places.
 */
import type { CourseClaim } from './types';

const AMECHGHAL =
  'Amechghal A, Takhdat K, Naciri A, Lahlou L, Nassik H. Effectiveness of in-situ room-of-error simulation on anesthesia ventilator preparation among nurse anesthetist students: a quasi-experimental study. Tunis Med 2025;103(12):1761-7. doi:10.62438/tunismed.v103i12.6205, PMID 41949928, full text PMC13716458 (opened 2026-12-03)';
const AMOR =
  'Amor M, Bensghir M, Belkhadir Z, Ghannam A, Azendour H, Drissi Kamili N, Maazouzi W. Erreurs médicamenteuses en anesthésie : enquête dans les hôpitaux universitaires marocains. Ann Fr Anesth Reanim 2012;31(11):863-9. doi:10.1016/j.annfar.2012.07.024, PMID 23040790, abstract only (opened 2026-12-03)';
const HARFAOUI =
  'Harfaoui W, Ziani H, Slaihi Z, et al. Compliance with WHO-WFSA standards for general anesthesia at Ibn Sina University Hospital Center, Morocco. Cureus 2024;16(1):e51980. doi:10.7759/cureus.51980, PMID 38344478, full text PMC10853607 (opened 2026-12-03)';

export const MA_STUDY_CLAIMS: CourseClaim[] = [
  {
    id: 'ma-amechghal-design',
    module: 'M14',
    claim: 'Laâyoune, April–June 2024: 39 second-year nurse anaesthetist students enrolled, 37 analysed; 12 errors hidden in the machine, built on the SFAR machine-checkout recommendations.',
    fr: 'Laâyoune, avril à juin 2024 : 39 étudiants infirmiers anesthésistes de 2e année inclus, 37 analysés ; 12 erreurs cachées dans l’appareil, construites sur les recommandations de la SFAR pour la vérification avant usage.',
    location: 'src/modules/m13-room/RoomModule.tsx',
    status: 'sourced',
    source: `${AMECHGHAL}, Methods`,
    note: '« We enrolled 39 second-year undergraduate nurse anesthetist students »; « the total number of participants was 37 »; « from April 1 to June 30, 2024 »; « It included 12 items »; « recommendations of the French society of anesthesia and intensive care ».',
    noteFr: 'Texte de l’article : « We enrolled 39 second-year undergraduate nurse anesthetist students » ; « the total number of participants was 37 » ; « from April 1 to June 30, 2024 » ; « It included 12 items ».',
    origin: 'MA',
  },
  {
    id: 'ma-amechghal-errors',
    module: 'M14',
    claim: 'The 12 errors: ventilator not plugged in; gas hoses wrongly connected to the wall outlets; gauges showing a fall in air pressure and a complete loss of nitrous oxide; empty reserve oxygen cylinder; leak in the main circuit tubing; expired-gas sampling line not connected; exhausted soda lime; wrong manual circuit (paediatric for an adult); no scavenging; empty vaporizer; insufficient suction pressure; electric suction not plugged in.',
    fr: 'Les 12 erreurs : respirateur non branché au secteur ; tuyaux de gaz mal branchés aux prises murales ; manomètres montrant une chute de pression d’air et une perte totale de protoxyde d’azote ; bouteille d’O₂ de réserve vide ; fuite sur le circuit principal ; ligne de prélèvement des gaz expirés non branchée ; chaux sodée épuisée ; circuit manuel inadapté (pédiatrique chez un adulte) ; pas d’évacuation des gaz ; évaporateur d’halogéné vide ; pression d’aspiration insuffisante ; aspiration électrique non branchée.',
    location: 'src/modules/m13-room/RoomModule.tsx',
    status: 'sourced',
    source: `${AMECHGHAL}, Methods, Procedures`,
    note: '« The errors included: anesthesia ventilator not connected to the electrical power supply, gas supply hoses incorrectly connected to the wall outlets, … expired gas sampling line not connected, exhausted soda lime canister, … empty halogenated anesthetic vaporizer, insufficient suction pressure, and electric suction unit not connected »',
    noteFr: 'Texte de l’article (Méthodes) : « The errors included: anesthesia ventilator not connected to the electrical power supply, gas supply hoses incorrectly connected to the wall outlets, … expired gas sampling line not connected, exhausted soda lime canister, … electric suction unit not connected ».',
    origin: 'MA',
  },
  {
    id: 'ma-amechghal-better',
    module: 'M14',
    claim: 'One week after one room-of-errors session, at the real machine, the simulation group checked the oxygen reserve more often (14 of 18 against 5 of 19, p < 0.001) and the scavenging system (12 against 2, p < 0.001); most other items did not differ.',
    fr: 'Une semaine après une séance de chambre des erreurs, devant le vrai appareil, le groupe simulation vérifiait plus souvent la bouteille d’O₂ de réserve (14 sur 18 contre 5 sur 19, p < 0,001) et l’évacuation des gaz (12 contre 2, p < 0,001) ; la plupart des autres points ne différaient pas.',
    location: 'src/modules/m13-room/RoomModule.tsx',
    status: 'sourced',
    source: `${AMECHGHAL}, Table 3`,
    note: 'Table 3 (CG lecture n=19, EG simulation n=18): « 4. Oxygen Reserve Check 5(13.5) 14(37.84) <0.001 »; « 9. Anti-Pollution System 2(5.4) 12(32.43) <0.001 ». Percentages in the table use 37 as the denominator.',
    noteFr: 'Tableau 3 (cours magistral n = 19, simulation n = 18) : « 4. Oxygen Reserve Check 5(13.5) 14(37.84) <0.001 » ; « 9. Anti-Pollution System 2(5.4) 12(32.43) <0.001 ». Les pourcentages du tableau sont calculés sur 37.',
    origin: 'MA',
  },
  {
    id: 'ma-amechghal-suction',
    module: 'M14',
    claim: 'Suction test: the lecture group did better in the paper’s own table (18 against 12, p = 0.04), although the abstract and the discussion count it as a gain of simulation.',
    fr: 'Test de l’aspiration : dans le tableau de l’article, c’est le groupe cours magistral qui fait mieux (18 contre 12, p = 0,04), alors que le résumé et la discussion le comptent comme un gain de la simulation.',
    location: 'src/modules/m13-room/RoomModule.tsx',
    status: 'sourced',
    source: `${AMECHGHAL}, Table 3, Results and Abstract`,
    note: 'Results: « ‘testing the suction device’ (EG: 12 [32.43%] vs. CG: 18 [48.6%], p = 0.04) ». Abstract: « statistically significant differences in only three … procedures: oxygen reserve checks (p< 0.001), anti-pollution system verification (p< 0.001), and suction device testing (p = 0.04) ».',
    noteFr: 'Résultats : « ‘testing the suction device’ (EG: 12 [32.43%] vs. CG: 18 [48.6%], p = 0.04) ». Résumé : « … and suction device testing (p = 0.04) », cité parmi les différences en faveur de la simulation.',
    origin: 'MA',
  },
  {
    id: 'ma-amor-incidence',
    module: 'M14',
    claim: 'Nine hospitals of four Moroccan university hospitals (Rabat, Casablanca, Fès, Marrakech), Oct 2009–June 2010: 9,199 anaesthetics, 16 drug errors, about 1 in 575 (1 in 405 in children).',
    fr: 'Neuf hôpitaux de quatre CHU marocains (Rabat, Casablanca, Fès, Marrakech), octobre 2009 à juin 2010 : 9 199 anesthésies, 16 erreurs médicamenteuses, soit environ 1 sur 575 (1 sur 405 chez l’enfant).',
    location: 'src/modules/m16-drugs/DrugsModule.tsx',
    status: 'sourced',
    source: `${AMOR}, abstract`,
    note: '« nine hospitals affiliated to four university hospitals (Rabat, Casablanca, Fes and Marrakech) from October 2009 to June 2010 »; « 9199 anesthetic procedures »; « Sixteen cases of drug errors were reported (an incidence of 1/575 with 1/405 in a pediatric setting) ».',
    noteFr: 'Résumé (anglais) : « 9199 anesthetic procedures » ; « Sixteen cases of drug errors were reported (an incidence of 1/575 with 1/405 in a pediatric setting) ».',
    origin: 'MA',
  },
  {
    id: 'ma-amor-causes',
    module: 'M14',
    claim: 'Most errors were substitutions (10 of 16), due to labelling mistakes (7 of 16) or to fatigue and stress (7 of 16); hypnotics (6) and morphine (4) dominated; 14 of 16 were made by the less experienced.',
    fr: 'La plupart des erreurs étaient des substitutions (10 sur 16), dues à une erreur d’étiquetage (7 sur 16) ou à la fatigue et au stress (7 sur 16) ; surtout des hypnotiques (6) et de la morphine (4) ; 14 sur 16 commises par les moins expérimentés.',
    location: 'src/modules/m16-drugs/DrugsModule.tsx',
    status: 'sourced',
    source: `${AMOR}, abstract`,
    note: '« mainly due to labeling mistakes (seven cases/16) and to attention deficit due to fatigue and stress (seven other cases) leading to substitution error in most of cases (10 cases/16 »; « hypnotics (six cases/16) and morphine (four cases/16) »; « less experienced practitioners (14 cases/16) ».',
    noteFr: 'Résumé : « labeling mistakes (seven cases/16) » ; « substitution error in most of cases (10 cases/16 » ; « hypnotics (six cases/16) and morphine (four cases/16) » ; « less experienced practitioners (14 cases/16) ».',
    origin: 'MA',
  },
  {
    id: 'ma-amor-adrenaline',
    module: 'M14',
    claim: 'No error caused death; one pulmonary oedema followed an inappropriate administration of adrenaline.',
    fr: 'Aucune erreur n’a causé de décès ; un œdème pulmonaire a suivi une administration inappropriée d’adrénaline.',
    location: 'src/modules/m16-drugs/DrugsModule.tsx',
    status: 'sourced',
    source: `${AMOR}, abstract`,
    note: '« No errors caused death. Pulmonary edema (recognized as a grade III severity incident) was secondary to inappropriate administration of adrenaline. »',
    noteFr: 'Résumé : « No errors caused death. Pulmonary edema (recognized as a grade III severity incident) was secondary to inappropriate administration of adrenaline. »',
    origin: 'MA',
  },
  {
    id: 'ma-harfaoui-standards',
    module: 'M14',
    claim: 'CHU Ibn Sina, Rabat, March–July 2021, 250 general anaesthetics: checklist completed in 89.6 %, pre-anaesthetic consultation in 65.6 %, recovery room present in 58.8 %, capnography absent in 6 %; no neuromuscular monitoring.',
    fr: 'CHU Ibn Sina de Rabat, mars à juillet 2021, 250 anesthésies générales : check-list remplie dans 89,6 % des cas, consultation pré-anesthésique dans 65,6 %, salle de réveil présente dans 58,8 %, capnographie absente dans 6 % ; aucun monitorage de la curarisation.',
    location: 'src/modules/m15-protocols/ProtocolsModule.tsx',
    status: 'sourced',
    source: `${HARFAOUI}, Results and Conclusions`,
    note: '« the checklist was completed in 89.6% (n=224) »; « Pre-anaesthetic consultations were conducted for 65.6% (n=164) »; « A post-anesthesia care unit (PACU) was present in 58.8% (n= 147) »; « Capnography was not used in only 6% (n=15) of cases due to its absence »; « The total absence of neuromuscular monitoring ».',
    noteFr: 'Texte de l’article : « the checklist was completed in 89.6% (n=224) » ; « Pre-anaesthetic consultations were conducted for 65.6% (n=164) » ; « PACU was present in 58.8% (n= 147) » ; « Capnography was not used in only 6% (n=15) … due to its absence » ; « The total absence of neuromuscular monitoring ».',
    origin: 'MA',
  },
];

/** Where each study is shown (StudyBox). The sanity check counts these claims as taught. */
export const STUDY_BOXES = {
  room: ['ma-amechghal-design', 'ma-amechghal-better', 'ma-amechghal-suction'],
  roomErrors: ['ma-amechghal-errors'],
  drugs: ['ma-amor-incidence', 'ma-amor-causes', 'ma-amor-adrenaline'],
  protocols: ['ma-harfaoui-standards'],
} as const;
