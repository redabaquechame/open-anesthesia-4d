/**
 * Claims behind the curriculum, one file per course. They follow the same rule as the core registry
 * (claimRegistry.ts): `sourced` only after the source was opened. They live apart so that the first
 * screen does not download them; allClaims.ts joins the two.
 */
import type { ClinicalClaim } from '../claimRegistry';

/** A course claim carries its French wording with it. */
export interface CourseClaim extends ClinicalClaim {
  fr: string;
}

export interface CourseClaimSet {
  course: string;
  title: string;
  claims: CourseClaim[];
}

export const COURSE_CLAIM_SETS: CourseClaimSet[] = [];

export const COURSE_CLAIMS: CourseClaim[] = COURSE_CLAIM_SETS.flatMap((s) => s.claims);
