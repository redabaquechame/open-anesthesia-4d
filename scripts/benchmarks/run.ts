/**
 * `npm run benchmark`: runs the public benchmark suite and writes
 *  - src/benchmarks/results.json (shown in the app),
 *  - docs/benchmarks/RESULTS.md (readable table).
 * CI regenerates both and fails if they differ, so the published results are always the current ones.
 * A miss never fails the run: it is published.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { runBenchmarks, type Benchmark } from '../../src/benchmarks/suite';

const results = runBenchmarks();
const total = results.reduce((a, b) => a + b.points.length, 0);
const passed = results.reduce((a, b) => a + b.points.filter((p) => p.pass).length, 0);

writeFileSync('src/benchmarks/results.json', JSON.stringify(results, null, 2) + '\n');

const num = (v: number | null) => (v === null ? 'jamais atteint' : String(v).replace('.', ','));
const table = (b: Benchmark) =>
  [
    `## ${b.module} — ${b.title}`,
    '',
    `Référence (${b.kind}) : [${b.source.label}](${b.source.url})`,
    '',
    `Conditions : ${b.settings}. Tolérance : ${b.tolerance}.`,
    `Hypothèses ajoutées : ${b.assumptions.join(' ; ')}.`,
    '',
    '| Mesure | Référence | Simulateur | Intervalle accepté | Résultat |',
    '|---|---|---|---|---|',
    ...b.points.map((p) => `| ${p.label} | ${num(p.expected)} ${p.unit} | ${num(p.got)} ${p.got === null ? '' : p.unit} | ${num(p.low)} – ${num(p.high)} | ${p.pass ? 'dans la tolérance' : '**écart**'} |`),
    '',
  ].join('\n');

const md = [
  '# Banc d’essai public des modèles',
  '',
  'Généré par `npm run benchmark`. Ne pas modifier à la main.',
  '',
  `**${passed} mesures sur ${total} dans la tolérance.** Les écarts sont publiés tels quels.`,
  'Un accord avec un autre modèle n’est pas une validation sur des patients.',
  '',
  '| Banc | Référence | Dans la tolérance |',
  '|---|---|---|',
  ...results.map((b) => `| ${b.module} — ${b.title} | ${b.kind} | ${b.points.filter((p) => p.pass).length}/${b.points.length} |`),
  '',
  ...results.map(table),
].join('\n');

mkdirSync('docs/benchmarks', { recursive: true });
writeFileSync('docs/benchmarks/RESULTS.md', md);

for (const b of results) {
  console.log(`\n${b.module}  ${b.title}`);
  for (const p of b.points) console.log(`  ${p.pass ? 'ok  ' : 'MISS'} ${p.label.padEnd(58)} ref ${p.expected}  got ${p.got}  [${p.low}, ${p.high}] ${p.unit}`);
}
console.log(`\n${passed}/${total} within tolerance.`);
