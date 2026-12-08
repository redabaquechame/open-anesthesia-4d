/**
 * « Si un médicament ou un matériel manque » : for each crisis, what a CHU has and a provincial or
 * regional hospital (CHP, CHR) may not, and what the sheet still offers without it.
 * The facts are key points of library resources or sourced claims (they hold every number); the
 * `instead` text holds no number of its own, and `steps` points at steps of the same crisis.
 * scripts/sanity checks all three.
 */
import type { Shortage } from './crisisTypes';

const AMMPS = 'ma-ammps-liste-medicaments';
const SMAR = 'ma-smar-referentiels-2016';
const ANTIDOTES = 'ma-antidotes-2021';

export const SHORTAGES: Record<string, Shortage[]> = {
  last: [
    {
      item: 'Émulsion lipidique à 20 %',
      facts: [
        { resource: AMMPS, startsWith: 'Émulsion lipidique seule' },
        { resource: AMMPS, startsWith: 'Poches de nutrition parentérale' },
        { resource: SMAR, startsWith: 'Médicaments signalés indisponibles' },
        { resource: 'ma-fes-aides-cognitives', startsWith: 'Intoxication aux AL' },
      ],
      instead:
        'Le CHU Hassan II de Fès prévoit, à défaut d’Intralipide, la portion lipidique d’une poche de nutrition à la même dose ; la poche citée par sa fiche est aujourd’hui retirée du marché. Avant toute ALR, demandez à la pharmacie quelle émulsion ou quelle poche votre hôpital détient, et où elle est rangée. Sans lipides, les autres gestes de la fiche restent.',
      steps: ['airway', 'benzo', 'epiSmall', 'observe'],
    },
  ],
  mh: [
    {
      item: 'Dantrolène injectable',
      facts: [
        { resource: AMMPS, startsWith: 'Dantrolène :' },
        { resource: ANTIDOTES, startsWith: 'Dantrolène disponible' },
        { resource: SMAR, startsWith: 'Médicaments signalés indisponibles' },
        { resource: SMAR, startsWith: 'Le lieu de stockage' },
      ],
      instead:
        'Avant l’induction, sachez où se trouve le dantrolène injectable le plus proche et comment le faire venir. En l’attendant, tous les autres gestes de la fiche s’appliquent.',
      steps: ['trigger', 'tiva', 'cool', 'monitor', 'bicarb', 'hyperK', 'icu'],
    },
  ],
  anaphylaxis: [
    {
      item: 'Bleu de méthylène, argipressine (vasopressine)',
      facts: [
        { resource: AMMPS, startsWith: 'Anaphylaxie réfractaire' },
        { resource: ANTIDOTES, startsWith: 'Atropine 14/17' },
        { resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' },
      ],
      instead:
        'La fiche laisse le choix du traitement du choc réfractaire « selon l’expertise et la disponibilité locales ». Au Maroc, l’adrénaline et la noradrénaline injectables sont commercialisées.',
      steps: ['infusion', 'refractory'],
    },
  ],
  cico: [
    {
      item: 'Succinylcholine (suxaméthonium)',
      facts: [
        { resource: AMMPS, startsWith: 'Succinylcholine' },
        { resource: SMAR, startsWith: 'Médicaments signalés indisponibles' },
        { resource: AMMPS, startsWith: 'Curare et antagoniste' },
      ],
      instead: 'Le rocuronium et le sugammadex sont commercialisés au Maroc. La fiche demande de s’assurer d’une curarisation complète.',
      steps: ['paralysis'],
    },
    {
      item: 'Chariot d’intubation difficile, capnographe',
      facts: [
        { resource: SMAR, startsWith: 'Chaque bloc opératoire' },
        { resource: SMAR, startsWith: 'Monitorage minimal' },
      ],
      instead:
        'La norme marocaine les exige dans tout bloc, CHU ou hôpital provincial. Avant l’induction, vérifiez que le chariot contient ce que demandent les plans de la fiche : dispositif supraglottique de deuxième génération et matériel de cricothyroïdotomie.',
      steps: ['planB', 'fona', 'confirm'],
    },
  ],
  arrest: [
    {
      item: 'Défibrillateur',
      facts: [{ resource: SMAR, startsWith: 'Chaque bloc opératoire' }],
      instead: 'Exigé dans tout bloc. Le massage commence sans attendre l’appareil.',
      steps: ['cpr', 'pads'],
    },
    {
      item: 'Adrénaline, amiodarone',
      facts: [{ resource: AMMPS, startsWith: 'Vasopresseurs et antiarythmique' }],
      instead: 'Les deux sont commercialisées. Si l’amiodarone manque, la fiche SFAR donne la lidocaïne.',
      steps: ['adrenaline', 'amiodarone'],
    },
  ],
  bleeding: [
    {
      item: 'Concentré de fibrinogène',
      facts: [
        { resource: AMMPS, startsWith: 'Hémorragie :' },
        { resource: 'ma-smaar-transfusion-massive', startsWith: 'T30' },
        { claim: 'cr-trauma-eu-2023-fibrinogen' },
      ],
      instead:
        'Le protocole marocain demande du fibrinogène, mais le concentré est marqué non commercialisé. La recommandation européenne admet le cryoprécipité à la place : demandez à votre banque de sang si elle en prépare. Les autres gestes de la fiche restent.',
      steps: ['surgical', 'goal', 'txa', 'calcium', 'warm'],
    },
  ],
  pph: [
    {
      item: 'Utérotonique de deuxième ligne : méthylergométrine, misoprostol, sulprostone',
      facts: [
        { resource: AMMPS, startsWith: 'Utérotoniques' },
        { resource: SMAR, startsWith: 'Médicaments signalés indisponibles' },
        { resource: 'ma-smaar-hpp', startsWith: 'Stade 1' },
      ],
      instead:
        'Le protocole SMAAR repose sur la méthylergométrine et le misoprostol, que la liste officielle marque non commercialisés ; la sulprostone n’y figure pas. Demandez à la pharmacie de la maternité ce qu’elle détient, avant la garde. Sans utérotonique de deuxième ligne, les autres gestes de la fiche restent, sans attendre.',
      steps: ['txa', 'blood', 'tamponade'],
    },
    {
      item: 'Concentré de fibrinogène',
      facts: [
        { resource: AMMPS, startsWith: 'Hémorragie :' },
        { resource: 'ma-smaar-hpp', startsWith: 'Stade 3' },
        { claim: 'cr-trauma-eu-2023-fibrinogen' },
      ],
      instead:
        'Le concentré est marqué non commercialisé. La recommandation européenne (écrite pour le traumatisé) admet le cryoprécipité à la place : demandez à votre banque de sang si elle en prépare.',
      steps: ['blood'],
    },
    {
      item: 'Banque de sang, laboratoire, embolisation',
      facts: [{ resource: SMAR, startsWith: 'Maternité :' }],
      instead:
        'La banque de sang et le laboratoire sont exigés pour toute maternité. L’embolisation dépend des conditions locales : la fiche prévoit la chirurgie quand elle n’est pas disponible.',
      steps: ['tamponade'],
    },
  ],
  eclampsia: [
    {
      item: 'Labétalol (première intention en France)',
      facts: [
        { resource: AMMPS, startsWith: 'Éclampsie :' },
        { resource: 'ma-preeclampsie', startsWith: 'Forme sévère' },
      ],
      instead: 'Suivez la conduite marocaine : nicardipine injectable (commercialisée) ou nifédipine.',
      steps: ['bp'],
    },
    {
      item: 'Gluconate de calcium (antidote du magnésium)',
      facts: [
        { resource: AMMPS, startsWith: 'Éclampsie :' },
        { resource: ANTIDOTES, startsWith: 'Atropine 14/17' },
      ],
      instead:
        'Il est commercialisé, mais l’enquête ne l’a pas trouvé dans tous les hôpitaux. La fiche demande un antidote toujours disponible : ayez-le près de la patiente avant la dose de charge de magnésium.',
      steps: ['mgLoad', 'calcium'],
    },
    {
      item: 'Bétaméthasone injectable',
      facts: [{ resource: AMMPS, startsWith: 'Bétaméthasone injectable' }],
      instead: 'Une présentation injectable reste commercialisée, les autres non : vérifiez laquelle votre pharmacie détient.',
      steps: ['betamethasone'],
    },
  ],
  scorpion: [
    {
      item: 'Seringue autopulseuse pour la dobutamine',
      facts: [{ claim: 'm9-ma-scorpion-transfer' }],
      instead:
        'L’affiche du CAPM prévoit elle-même la dobutamine diluée au goutte-à-goutte, à une dose de départ plus basse, pour le transfert : comptez les gouttes, surveillez la PA, la FC et la diurèse, et passez à la seringue dès l’arrivée en réanimation. Oxygène, surveillance et remplissage prudent restent.',
      steps: ['oxygen', 'monitor', 'fluids'],
    },
  ],
};
