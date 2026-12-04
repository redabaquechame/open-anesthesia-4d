/**
 * Sanity checks for the trust layer: the page status is computed, never better than the claims allow;
 * no reviewer name exists unless a claim carries it; the corrections log is dated, ordered and names real rooms.
 */
import { ALL_CLAIMS } from '../../src/standards/allClaims';
import { pageRecord } from '../../src/standards/pageRecord';
import { CORRECTIONS } from '../../src/standards/corrections';
import { DRUG_CARDS } from '../../src/modules/m16-drugs/drugCards';

type Check = (name: string, ok: boolean, detail: string) => void;

const ROOMS = new Set(['HOME', 'M1_M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13', 'M14', 'M15', 'M16']);

export function runTrustChecks(check: Check) {
  const today = '2026-12-03';
  const sourced = ALL_CLAIMS.filter((c) => c.status === 'sourced' && !c.reviewedBy).slice(0, 3).map((c) => c.id);
  const memory = ALL_CLAIMS.find((c) => c.status === 'from-memory');
  const a = pageRecord(sourced, today);
  check('Trust: unreviewed sourced page is « sources vérifiées par l’IA », not « relu »', a.status === 'source-ia' && a.reviewers.length === 0, a.status);
  if (memory) {
    const b = pageRecord([...sourced, memory.id], today);
    check('Trust: one value to verify makes the page a « brouillon »', b.status === 'brouillon' && b.toVerify === 1, b.status);
  }
  const later = pageRecord(sourced, '2099-01-01');
  check('Trust: a source opened more than 12 months ago asks for « révision »', !a.oldest || later.status === 'revision', `${a.oldest ?? 'no date'} → ${later.status}`);
  const reviewed = ALL_CLAIMS.filter((c) => c.reviewedBy).length;
  const relu = DRUG_CARDS.filter((d) => pageRecord(ALL_CLAIMS.filter((c) => c.id.startsWith(`rx-${d.id}-`)).map((c) => c.id), today).status === 'relu');
  check('Trust: no page says « relu » while no claim names a reviewer', reviewed > 0 || relu.length === 0, `${reviewed} reviewed claims, ${relu.length} « relu » cards`);

  const badRoom = CORRECTIONS.filter((c) => c.modules.length === 0 || c.modules.some((m) => !ROOMS.has(m)));
  const badDate = CORRECTIONS.filter((c, i) => !/^\d{4}-\d{2}-\d{2}$/.test(c.date) || (i > 0 && c.date > CORRECTIONS[i - 1].date));
  check('Trust: corrections log is dated, newest first, and names real rooms', badRoom.length === 0 && badDate.length === 0, [...badRoom, ...badDate].map((c) => c.what.slice(0, 40)).join('; ') || `${CORRECTIONS.length} corrections`);
}
