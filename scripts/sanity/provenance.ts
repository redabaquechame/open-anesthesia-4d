/**
 * Provenance: the share of teaching that rests on French or Moroccan texts may only go up, and every
 * « opened on » date must be a real past date. Sources opened more than 12 months ago are listed so
 * that « à jour » stays a rule, not a promise.
 */
import { ALL_CLAIMS } from '../../src/standards/allClaims';
import { ageMonths, checkedOnOf } from '../../src/standards/provenance';
import { courseProvenance } from '../../src/standards/provenanceStats';

type Check = (name: string, ok: boolean, detail: string) => void;

/**
 * Blocks with a French or Moroccan source, per course (added 3 Dec 2026; déroulement raised to 15, airway to 19 and crises to 23 the same day).
 * Raise a number when a course is re-based on French texts; never lower it. soins-rea added 8 Dec 2026 (29 of 37 blocks); liquides the same day (36 of 44), raised 9 Dec 2026 with part B (54 of 78) and 10 Dec 2026 with part C (78 of 111).
 */
const FLOOR: Record<string, number> = { machine: 11, volatils: 16, iv: 12, deroulement: 15, airway: 19, crises: 24, rea: 38, 'soins-rea': 29, liquides: 78, terrain: 45, douleur: 69, pathologies: 28, qualite: 55 };

export function runProvenanceChecks(check: Check) {
  const courses = courseProvenance();
  const below = courses.filter((c) => c.localBlocks < (FLOOR[c.id] ?? 0));
  const total = courses.reduce((s, c) => s + c.blocks, 0);
  const local = courses.reduce((s, c) => s + c.localBlocks, 0);
  check(
    'Provenance: French/Moroccan share does not fall',
    below.length === 0 && courses.every((c) => c.id in FLOOR),
    below.length ? below.map((c) => `${c.id} ${c.localBlocks} < ${FLOOR[c.id]}`).join(', ') : `${local}/${total} blocks rest on a French or Moroccan text`,
  );

  const now = new Date();
  const badDates = ALL_CLAIMS.filter((c) => {
    const d = checkedOnOf(c);
    return d !== undefined && (Number.isNaN(new Date(d + 'T00:00:00Z').getTime()) || ageMonths(d, now) < -0.1);
  });
  check('Provenance: opened-on dates are real past dates', badDates.length === 0, badDates.map((c) => c.id).join(', ') || 'ok');

  const stale = ALL_CLAIMS.filter((c) => { const d = checkedOnOf(c); return d !== undefined && ageMonths(d, now) > 12; });
  const dated = ALL_CLAIMS.filter((c) => checkedOnOf(c)).length;
  check('Provenance: sources opened > 12 months ago listed', true, `${stale.length} stale${stale.length ? ': ' + stale.slice(0, 6).map((c) => c.id).join(', ') : ''}; ${dated}/${ALL_CLAIMS.length} carry an opened-on date`);
}
