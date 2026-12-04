import type { ScoreDef } from './preopTypes';

/**
 * An unanswered item is UNKNOWN, never "absent" (audit F36): scores are only computed once every
 * item has an explicit answer, so missing information is never silently read as a negative finding.
 * (Simulator rule: the original score papers do not define a missing-item policy.)
 */
export type Picks = Record<string, number> | undefined;

/** An answer counts only if it points to a real option: a stale or corrupted index (old saved data,
 *  a score whose options changed) is treated as unanswered, never as 0 points. */
export function answeredCount(def: ScoreDef, picks: Picks): number {
  return def.items.filter((it) => {
    const i = picks?.[it.id];
    return i !== undefined && Number.isInteger(i) && it.options[i] !== undefined;
  }).length;
}

export function isComplete(def: ScoreDef, picks: Picks): boolean {
  return answeredCount(def, picks) === def.items.length;
}

/** Sum of the points of the answered items; null while any item is unanswered. */
export function scoreTotal(def: ScoreDef, picks: Picks): number | null {
  if (!isComplete(def, picks)) return null;
  return def.items.reduce((sum, it) => sum + it.options[picks![it.id]].points, 0);
}

export function bandFor(def: ScoreDef, total: number) {
  return def.bands.find((b) => total >= b.min && (b.max === undefined || total <= b.max));
}

/** Band from the total, unless the source's extra rule says otherwise (e.g. STOP-Bang high-risk rule).
 *  Undefined while the score is incomplete. */
export function bandForPicks(def: ScoreDef, picks: Picks) {
  const total = scoreTotal(def, picks);
  if (total === null) return undefined;
  const byTotal = bandFor(def, total);
  const o = def.bandOverride?.(picks ?? {});
  if (o === undefined) return byTotal;
  const forced = def.bands[o];
  // The override can only raise the class.
  return byTotal && def.bands.indexOf(byTotal) > o ? byTotal : forced;
}

/** Case marking: an unanswered item is wrong, whatever the expected option is. */
export function itemCorrect(expected: number, given: number | undefined): boolean {
  return given !== undefined && given === expected;
}

/**
 * Earliest induction time across recorded fasting intakes: max(intakeTimestamp + requiredHours).
 * `dayOffset` (-1 = yesterday, 0 = today) prevents midnight wrap-around where a 22:00 dinner from
 * yesterday is mistakenly compared as 22:00 today (+6 h = 04:00 tomorrow > 08:00 today).
 */
export function earliestInduction(
  entries: { time: string; dayOffset: -1 | 0; hours: number }[],
  now: Date = new Date()
): { ready: Date; dayDiff: -1 | 0 | 1 | 2 } | null {
  let best: Date | null = null;
  for (const e of entries) {
    if (!e.time) continue;
    const parts = e.time.split(':').map(Number);
    if (parts.length !== 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) continue;
    const [h, m] = parts;
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + e.dayOffset, h, m, 0, 0);
    const ready = new Date(d.getTime() + e.hours * 3600e3);
    if (!best || ready > best) best = ready;
  }
  if (!best) return null;
  const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const bestDay = new Date(best.getFullYear(), best.getMonth(), best.getDate()).getTime();
  const rawDiff = Math.round((bestDay - nowDay) / 86400_000);
  const dayDiff = (rawDiff < -1 ? -1 : rawDiff > 2 ? 2 : rawDiff) as -1 | 0 | 1 | 2;
  return { ready: best, dayDiff };
}
