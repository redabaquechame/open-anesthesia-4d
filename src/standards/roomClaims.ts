/**
 * The claims behind the rooms whose content lives outside the core registry (courses, revision questions,
 * protocol sheets, drug cards). Loaded lazily by the review chip, so a room never shows « 0 sourcé · 0 à vérifier ».
 * Imports the full claim text: call it from a dynamic import only.
 */
import { ALL_CLAIM_FR, ALL_CLAIMS } from './allClaims';
import { BORROWED_CLAIMS, type ClinicalClaim } from './claimRegistry';


export async function roomClaims(tab: string): Promise<{ claims: ClinicalClaim[]; fr: typeof ALL_CLAIM_FR }> {
  let ids: Set<string>;
  if (tab === 'M14') {
    const { courseClaimIds } = await import('../courses');
    ids = new Set(courseClaimIds());
  } else if (tab === 'M12') {
    const { QUESTIONS } = await import('../revision/questionBank');
    ids = new Set(QUESTIONS.flatMap((q) => q.claimIds));
  } else if (tab === 'M15') {
    const { ROUTINE_SHEETS } = await import('../modules/m15-protocols/routineSheets');
    ids = new Set(ROUTINE_SHEETS.flatMap((s) => s.sections.flatMap((x) => x.lines.flatMap((l) => ('claim' in l ? [l.claim] : [])))));
  } else if (tab === 'M13') {
    // Machine room (core claims) and ICU box room (claims of the « Soins infirmiers en réanimation » course).
    const { BOX_CHECKS } = await import('../lesson/boxRea');
    ids = new Set([...BORROWED_CLAIMS.M13, ...BOX_CHECKS.flatMap((c) => c.claimIds)]);
  } else if (tab === 'M16') {
    const { LA_CALC_CLAIMS } = await import('../modules/m16-drugs/laLimits');
    ids = new Set([...ALL_CLAIMS.filter((c) => c.id.startsWith('rx-')).map((c) => c.id), ...LA_CALC_CLAIMS]);
  } else {
    ids = new Set();
  }
  return { claims: ALL_CLAIMS.filter((c) => ids.has(c.id)), fr: ALL_CLAIM_FR };
}
