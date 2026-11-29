import type { ClinicalClaim } from '../claimRegistry';

/** A course claim carries its French wording (and French note) with it. */
export interface CourseClaim extends ClinicalClaim {
  fr: string;
  noteFr?: string;
}

export interface CourseClaimSet {
  course: string;
  title: string;
  claims: CourseClaim[];
}
