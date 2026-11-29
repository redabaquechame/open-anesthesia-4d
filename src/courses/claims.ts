/** What the course screen's reliability panel lists: exactly the claims the courses rely on. */
import { ALL_CLAIM_FR, ALL_CLAIMS } from '../standards/allClaims';
import { courseClaimIds } from '.';

const used = new Set(courseClaimIds());
export const CURRICULUM_CLAIMS = ALL_CLAIMS.filter((c) => used.has(c.id));
export { ALL_CLAIM_FR };
