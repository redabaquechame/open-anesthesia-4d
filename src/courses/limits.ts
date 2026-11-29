/** Misses of the public benchmark that a lab must repeat next to its model. Pure TypeScript. */
import type { Benchmark, Point } from '../benchmarks/suite';

export function missedPoints(all: Benchmark[], ids: string[]): (Point & { title: string })[] {
  return all.filter((b) => ids.includes(b.id)).flatMap((b) => b.points.filter((p) => !p.pass).map((p) => ({ ...p, title: b.title })));
}

export const fmtNumber = (v: number) => String(v).replace('.', ',');
