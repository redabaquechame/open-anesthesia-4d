/** Every claim of the app: the core registry plus the curriculum's. Import this from lazy screens only. */
import { CLAIMS, type ClinicalClaim } from './claimRegistry';
import { CLAIM_FR, type ClaimFr } from './claimFr';
import { COURSE_CLAIMS } from './courseClaims';

export const ALL_CLAIMS: ClinicalClaim[] = [...CLAIMS, ...COURSE_CLAIMS];
export const CLAIM_BY_ID = new Map(ALL_CLAIMS.map((c) => [c.id, c]));
export const ALL_CLAIM_FR: Record<string, ClaimFr> = {
  ...CLAIM_FR,
  ...Object.fromEntries(COURSE_CLAIMS.map((c) => [c.id, { claim: c.fr, ...(c.noteFr ? { note: c.noteFr } : {}) }])),
};
