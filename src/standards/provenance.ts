/**
 * Where a claim comes from (country or body of the text) and when the text was last opened.
 *
 * Both are read from the claim itself: an explicit `origin` / `checkedOn` field wins; otherwise the
 * origin is recognised from the issuing body named in `source`, and the date from an « opened /
 * checked YYYY-MM-DD » mention in `source` or `note`. Nothing is guessed: a claim with no such
 * mention shows « date de vérification non notée ».
 */
import type { ClinicalClaim } from './claimRegistry';

export type Origin = 'FR' | 'MA' | 'EU' | 'INT' | 'UK' | 'US' | 'CA' | 'AU' | 'LIT' | 'MODEL';

export const ORIGIN_LABEL: Record<Origin, string> = {
  FR: 'France',
  MA: 'Maroc',
  EU: 'Europe',
  INT: 'International',
  UK: 'Royaume-Uni',
  US: 'États-Unis',
  CA: 'Canada',
  AU: 'Australie',
  LIT: 'Publication scientifique',
  MODEL: 'Modèle du simulateur',
};

/** Texts that French and Moroccan teams follow first. */
export const LOCAL_ORIGINS: Origin[] = ['FR', 'MA'];

/** Issuing bodies, most specific first. The first match wins. */
const BODIES: [Origin, RegExp][] = [
  ['MA', /\b(SMAAR|SMAR|Maroc|Morocc|marocain|sante\.gov\.ma|ISPITS|Bulletin officiel|adala\.justice)/i],
  ['FR', /\b(SFAR|HAS\b|Haute Autorit|has-sante|L[ée]gifrance|d[ée]cret|arr[êe]t[ée]|Code de la sant|JORF|Journal officiel de la R|INRS|CNEAR|CNGOF|SFMU|SPILF|SFA\b|ANSM|Vidal|RCP\b|r[ée]sum[ée] des caract|base-donnees-publique\.medicaments|CARO\b|ADARPEF|SRLF|SFNEP|Ann Fr Anesth|Anaesth Crit Care Pain Med|ACCPM|Anesth[ée]sie (et|&) R[ée]animation)/i],
  ['EU', /\b(ESAIC|ESA\b|European Society|European guideline|Regulation \(EU\)|EUR-Lex|UEMS|ERC\b|European Resuscitation|EMHG|European Malignant|EMA\b|European Medicines|ESRA|EAACI|Eur J Anaesthesiol|ISO\b|EN ISO|CE marking)/i],
  ['INT', /\b(WHO|World Health Organi|OMS\b|WFSA|ILCOR|IPCC|GIEC|Lifebox|ICH\b)/i],
  ['UK', /\b(DAS\b|Difficult Airway Society|Association of Anaesthetists|AAGBI|NAP[0-9]|National Audit Project|Royal College(?! of Physicians and Surgeons of Canada)|RCoA|RCUK|Resuscitation Council UK|QRH|NICE\b|MHRA|BCGA|OAA\b|BNF\b|NHS\b)/i],
  ['US', /\b(ASA\b|American Society of Anesthesiologists|FDA\b|CFR\b|eCFR|US label|U\.S\.|DailyMed|AHA\b|American Heart|APSF|ASRA|MHAUS|USP\b|CDC\b|ACOG)/i],
  ['CA', /\b(CAFG|Canadian Airway|SOGC|J Obstet Gynaecol Can|Coll[èe]ge royal|Royal College of Physicians and Surgeons of Canada|Soci[ée]t[ée] canadienne|Coll[èe]ge des m[ée]decins du Qu[ée]bec|Choisir avec soin|CAS\b|Canadian Anesthesiologists|Health Canada)/i],
  ['AU', /\b(ANZCA|Australian and New Zealand|TGA\b)/i],
];

const DATE = /(\d{4}-\d{2}-\d{2})/;
const CHECKED = /(opened|checked|re-?checked|accessed|consulted|ouvert|v[ée]rifi[ée]|consult[ée])[^0-9\n]{0,40}(\d{4}-\d{2}-\d{2})/i;

export function originOf(c: Pick<ClinicalClaim, 'source' | 'status'> & { origin?: Origin }): Origin {
  if (c.origin) return c.origin;
  if (!c.source) return 'MODEL';
  for (const [o, re] of BODIES) if (re.test(c.source)) return o;
  return c.status === 'illustrative' ? 'MODEL' : 'LIT';
}

export function checkedOnOf(c: Pick<ClinicalClaim, 'source' | 'note'> & { checkedOn?: string }): string | undefined {
  if (c.checkedOn && DATE.test(c.checkedOn)) return c.checkedOn;
  for (const text of [c.source, c.note]) {
    const m = text?.match(CHECKED);
    if (m) return m[2];
  }
  return undefined;
}

/** « 3 déc. 2026 » */
export function frDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Months between an ISO date and `now`. */
export function ageMonths(iso: string, now = new Date()): number {
  const t = new Date(iso + 'T00:00:00Z').getTime();
  return (now.getTime() - t) / (1000 * 60 * 60 * 24 * 30.44);
}
