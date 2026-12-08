/**
 * Chambre des erreurs, salle « Box de réanimation »: checking an ICU bed space while a ventilated, tracheostomised
 * patient with a chest drain and norepinephrine is being installed. Same engine as the machine room
 * (roomOfErrors.ts): 3 to 5 hidden faults, at least two vital, the same number always gives the same box.
 *
 * Pure TypeScript (tested by `npm run sanity`, scripts/sanity/room.ts). Every criterion cites course claims of the
 * « Soins infirmiers en réanimation » course (courseClaims/soinsRea.ts). Readings are written observations; their
 * numbers fall on the right side of the cited criterion. No alarm limit is given: alarms are judged on being on,
 * at the unit's validated preset, not on a number. The checklist wording is the application's own and has not been
 * reviewed by clinicians; it does not replace the unit's checklist.
 */
import type { Check, Rng } from './roomOfErrors';

export type BoxStationId = 'lit' | 'ventilateur' | 'chariot' | 'seringues' | 'trach' | 'drain';

export const BOX_STATIONS: { id: BoxStationId; title: string }[] = [
  { id: 'lit', title: 'Au lit : BAVU et aspiration' },
  { id: 'ventilateur', title: 'Respirateur et alarmes' },
  { id: 'chariot', title: 'Chariot d’urgence' },
  { id: 'seringues', title: 'Pousse-seringues' },
  { id: 'trach', title: 'Trachéotomie' },
  { id: 'drain', title: 'Drain thoracique' },
];

const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const one = <T>(r: Rng, xs: T[]) => xs[Math.floor(r() * xs.length)];
const fr1 = (v: number) => v.toFixed(1).replace('.', ',');

/** 400 mmHg, the Fès thesis figure, in millibars (1 mmHg = 1,333 mbar). */
const MBAR_400_MMHG = Math.round(400 * 1.333);
/** Norepinephrine running in the scenario: 0,5 mg/mL (Marrakech protocol book) at 4 mL/h. */
const NORE_RATE = 4;

export const BOX_CHECKS: Check[] = [
  // ── Au lit
  {
    id: 'bavu', station: 'lit', vital: true, claimIds: ['sr-box-ma-protocoles', 'sr-box-srlf-intubation'],
    title: 'Ballon de ventilation manuelle (BAVU)',
    action: 'Chercher le BAVU du box, son masque et son branchement à l’oxygène.',
    criterion: 'BAVU stérile sous sachet, présent en permanence dans le box, branché sur l’oxygène avec un masque adapté.',
    consequence: 'Si la canule se bouche ou le respirateur tombe en panne, il est impossible de ventiler le patient.',
    normal: (r) => ({ text: one(r, ['BAVU stérile sous sachet accroché à la tête du lit, tubulure branchée sur le débitmètre d’O₂, masque adulte à côté.', 'BAVU sous sachet, raccordé à l’oxygène mural, masque de taille adaptée dans le même sachet.']) }),
    faulty: (r) => ({ text: one(r, ['Aucun BAVU dans le box : il a été prêté au box 6.', 'Le BAVU est là, mais sa tubulure d’oxygène pend, branchée nulle part.', 'Le sachet du BAVU est ouvert depuis le patient précédent et le masque manque.']) }),
  },
  {
    id: 'aspiration', station: 'lit', vital: true, claimIds: ['sr-asp-srlf', 'sr-asp-aarc'],
    title: 'Aspiration murale',
    action: 'Ouvrir l’aspiration, pincer le tuyau et lire le vacuomètre (en millibars).',
    criterion: 'Le vide s’établit, réglé dans la plage du service : 80 à 200 mbar selon la fiche SRLF n°4 (sous −200 mmHg, soit 267 mbar, pour l’AARC 2022).',
    consequence: 'Une canule ou une sonde encombrée ne peut pas être libérée, ou la muqueuse est aspirée à une dépression excessive.',
    normal: (r) => { const v = int(r, 10, 20) * 10; return { value: v, text: `Tuyau pincé : le vacuomètre monte à ${v} mbar ; bocal fermé, sondes stériles à portée.` }; },
    faulty: (r) => one(r, [
      { value: 0, text: 'Tuyau pincé : l’aiguille ne bouge pas, le régulateur n’est pas enclenché sur la prise murale.' },
      { value: MBAR_400_MMHG, text: `Le vacuomètre est réglé à ${MBAR_400_MMHG} mbar (400 mmHg), « comme dans l’ancien protocole ».` },
    ]),
  },
  // ── Respirateur et alarmes
  {
    id: 'respirateur', station: 'ventilateur', vital: true, claimIds: ['sr-box-srlf-intubation', 'sr-box-ma-protocoles'],
    title: 'Respirateur branché et testé',
    action: 'Vérifier le branchement au secteur et l’écran de l’autotest du respirateur.',
    criterion: 'Respirateur branché et testé avant de le connecter au patient (fiche SRLF n°2, livret de Marrakech).',
    consequence: 'Une fuite ou une panne découverte une fois le patient branché.',
    normal: () => ({ text: 'Respirateur sur le secteur ; l’écran indique l’autotest réussi ce matin, circuit en place.' }),
    faulty: (r) => ({ text: one(r, ['L’écran indique « Test non effectué » : le circuit a été changé sans refaire l’autotest.', 'Le respirateur n’est pas branché au secteur : il tourne sur sa batterie.']) }),
  },
  {
    id: 'humidification', station: 'ventilateur', vital: false, claimIds: ['sr-box-srlf-intubation', 'sr-trach-srlf2018'],
    title: 'Humidification',
    action: 'Regarder le circuit : réchauffeur ou filtre humidificateur.',
    criterion: 'Réchauffeur fonctionnel ou filtre d’humidification en place.',
    consequence: 'Sécrétions qui sèchent et bouchent la canule.',
    normal: (r) => ({ text: one(r, ['Filtre humidificateur en place entre le circuit et la canule.', 'Réchauffeur allumé, cuve remplie.']) }),
    faulty: () => ({ text: 'Ni filtre humidificateur ni réchauffeur sur le circuit.' }),
  },
  {
    id: 'alarmes', station: 'ventilateur', vital: true, claimIds: ['sr-box-alarms'],
    title: 'Alarmes du respirateur et du moniteur',
    action: 'Afficher l’état des alarmes sur le respirateur et le moniteur.',
    criterion: 'Alarmes en service, au préréglage validé et documenté du service ; une pause a une durée définie, un arrêt n’en a pas.',
    consequence: 'Une désaturation ou un débranchement ne déclenche aucun signal.',
    normal: () => ({ text: 'Alarmes actives au préréglage « adulte » du service ; aucune pause en cours.' }),
    faulty: (r) => ({ text: one(r, ['Le volume sonore des alarmes du respirateur est arrêté (et non en pause) depuis le transport.', 'Les limites affichées sont celles du patient précédent, un enfant, et non le préréglage du service.']) }),
  },
  {
    id: 'capnographie', station: 'ventilateur', vital: false, claimIds: ['sr-box-gpics'],
    title: 'Capnographie',
    action: 'Chercher la courbe de CO₂ expiré sur le moniteur.',
    criterion: 'Capnographie (courbe) branchée et suivie en continu chez le patient ventilé (GPICS 2026).',
    consequence: 'Un déplacement de la canule passe inaperçu.',
    normal: () => ({ text: 'Courbe de capnographie régulière à chaque cycle.' }),
    faulty: () => ({ text: 'Le capteur de CO₂ est resté dans le sac de transport : pas de courbe.' }),
  },
  // ── Chariot d’urgence
  {
    id: 'scelle', station: 'chariot', vital: false, claimIds: ['sr-box-trolley-2004', 'sr-box-trolley-2026'],
    title: 'Scellé et liste du chariot',
    action: 'Regarder le scellé et la date de la dernière vérification.',
    criterion: 'Chariot scellé, vérifié avec sa liste après chaque utilisation (SFAR 2004, HAS 2026).',
    consequence: 'Le jour de l’urgence, il manque le médicament ou le matériel utilisé la dernière fois.',
    normal: () => ({ text: 'Scellé intact ; vérification signée après la dernière utilisation.' }),
    faulty: () => ({ text: 'Le scellé est cassé : le chariot a servi hier soir et n’a pas été vérifié depuis.' }),
  },
  {
    id: 'defibrillateur', station: 'chariot', vital: true, claimIds: ['sr-box-trolley-2004'],
    title: 'Défibrillateur',
    action: 'Vérifier la présence du défibrillateur et son état.',
    criterion: 'Défibrillateur présent sur le chariot et en état de marche, selon sa procédure de maintenance écrite.',
    consequence: 'Un arrêt cardiaque sur rythme choquable sans choc possible.',
    normal: () => ({ text: 'Défibrillateur sur le chariot, sur le secteur, voyant de bon fonctionnement allumé.' }),
    faulty: (r) => ({ text: one(r, ['Le défibrillateur n’est pas sur le chariot : parti en maintenance, sans appareil de remplacement.', 'L’écran du défibrillateur affiche un défaut de son autotest.']) }),
  },
  {
    id: 'bouteille-o2', station: 'chariot', vital: true, claimIds: ['sr-box-trolley-2004'],
    title: 'Bouteille d’oxygène du chariot',
    action: 'Ouvrir la bouteille et lire son manodétendeur.',
    criterion: 'Bouteille d’oxygène à manodétendeur intégré, vérifiée et prête à l’emploi.',
    consequence: 'Pas d’oxygène pour un transport ou une panne du réseau.',
    normal: () => ({ text: 'Bouteille à manodétendeur intégré : l’aiguille est dans la zone verte, la bouteille est refermée.' }),
    faulty: () => ({ text: 'Bouteille à manodétendeur intégré : l’aiguille est dans la zone rouge, elle a servi au transport et n’a pas été changée.' }),
  },
  // ── Pousse-seringues
  {
    id: 'etiquette', station: 'seringues', vital: true, claimIds: ['sr-pse-label'],
    title: 'Étiquette de la seringue de noradrénaline',
    action: 'Lire l’étiquette de la seringue en cours.',
    criterion: 'Étiquette sans cacher les graduations : patient, médicament et dose, diluant et concentration, date, heure, préparateur, voie, débit. Une seringue sans étiquette est jetée.',
    consequence: 'Erreur de médicament ou de concentration, débit impossible à vérifier.',
    normal: () => ({ text: 'Étiquette complète : noradrénaline 16 mg/32 mL, 0,5 mg/mL, SG 5 %, date, heure, préparateur, voie et débit ; graduations visibles.' }),
    faulty: (r) => ({ text: one(r, ['La seringue de noradrénaline n’a pas d’étiquette : « c’est la dilution habituelle ».', 'L’étiquette porte le nom du médicament mais ni la concentration ni le patient.']) }),
  },
  {
    id: 'relais', station: 'seringues', vital: false, claimIds: ['sr-pse-relay-srlf', 'sr-pse-ma-dilution'],
    title: 'Relais de la noradrénaline',
    action: `Lire le volume restant ; la seringue passe à ${NORE_RATE} mL/h.`,
    criterion: 'Le relais se prépare au moins 1 h avant la fin de la seringue (fiche SRLF n°8).',
    consequence: 'Une seringue vide sans relais : la pression artérielle chute en quelques minutes.',
    normal: (r) => { const left = int(r, 12, 30); return { value: left / NORE_RATE, text: `Il reste ${left} mL à ${NORE_RATE} mL/h, soit ${fr1(left / NORE_RATE)} h ; la seringue de relais, à la même concentration, sera prête à temps.` }; },
    faulty: (r) => { const left = int(r, 1, 3); return { value: left / NORE_RATE, text: `Il reste ${left} mL à ${NORE_RATE} mL/h, soit ${fr1(left / NORE_RATE)} h, et aucune seringue de relais n’est préparée.` }; },
  },
  {
    id: 'voie', station: 'seringues', vital: false, claimIds: ['sr-pse-relay-srlf'],
    title: 'Voie de la noradrénaline',
    action: 'Suivre la tubulure de la noradrénaline jusqu’au cathéter.',
    criterion: 'Catécholamines seules sur leur voie, de préférence la voie proximale du cathéter central.',
    consequence: 'Un bolus de noradrénaline à chaque injection sur la même voie.',
    normal: () => ({ text: 'Noradrénaline seule sur la voie proximale du cathéter central.' }),
    faulty: () => ({ text: 'Un antibiotique est branché en Y sur la voie de la noradrénaline.' }),
  },
  // ── Trachéotomie
  {
    id: 'trach-materiel', station: 'trach', vital: true, claimIds: ['sr-trach-ics'],
    title: 'Matériel de trachéotomie au lit',
    action: 'Chercher le matériel de rechange de la trachéotomie.',
    criterion: 'Au lit : canule de rechange, chemise interne de rechange, aspiration, manomètre de ballonnet, ciseaux ; affiche à la tête du lit (ICS 2020).',
    consequence: 'Une canule bouchée ou arrachée sans rien pour la remplacer.',
    normal: () => ({ text: 'Canule de rechange, chemise interne, ciseaux et manomètre dans le bac de la tête du lit ; affiche « trachéotomie » posée.' }),
    faulty: (r) => ({ text: one(r, ['Pas de canule de rechange au lit : elle est « restée au bloc ».', 'Ni chemise interne de rechange ni manomètre de ballonnet dans le box.']) }),
  },
  {
    id: 'ballonnet', station: 'trach', vital: false, claimIds: ['sr-trach-skr'],
    title: 'Pression du ballonnet',
    action: 'Mesurer la pression du ballonnet au manomètre.',
    criterion: 'Entre 20 et 30 cmH₂O (SKR/SRLF 2026).',
    consequence: 'Trop haute : lésion de la trachée. Trop basse : inhalation et pneumonie.',
    normal: (r) => { const v = int(r, 22, 28); return { value: v, text: `Manomètre : ${v} cmH₂O.` }; },
    faulty: (r) => { const v = one(r, [int(r, 35, 45), int(r, 10, 15)]); return { value: v, text: `Manomètre : ${v} cmH₂O.` }; },
  },
  // ── Drain thoracique
  {
    id: 'drain-clamp', station: 'drain', vital: true, claimIds: ['sr-drain-ptx', 'sr-drain-bts'],
    title: 'Drain clampé ?',
    action: 'Suivre le drain du thorax au bocal et chercher une pince.',
    criterion: 'Un drain qui bulle ne se clampe jamais, et aucun drain ne se clampe sous ventilation en pression positive.',
    consequence: 'Surpression dans le thorax d’un patient ventilé : le risque que citent les recommandations françaises 2023.',
    normal: () => ({ text: 'Aucune pince sur le drain ; il bulle à l’expiration et oscille.' }),
    faulty: () => ({ text: 'Une pince ferme le drain depuis le transport ; avant, il bullait.' }),
  },
  {
    id: 'drain-bocal', station: 'drain', vital: false, claimIds: ['sr-drain-bts', 'sr-drain-ma'],
    title: 'Position du bocal',
    action: 'Regarder où est posé le bocal et le niveau de la garde d’eau.',
    criterion: 'Bocal debout, plus bas que l’orifice (environ 40 à 50 cm sous le patient), eau couvrant l’extrémité du tube.',
    consequence: 'Le drain ne draine plus correctement.',
    normal: () => ({ text: 'Bocal debout au sol, sous le lit, garde d’eau à son repère.' }),
    faulty: (r) => ({ text: one(r, ['Le bocal est posé sur le lit, à hauteur du thorax.', 'Le bocal est couché au sol, la garde d’eau a coulé.']) }),
  },
];

