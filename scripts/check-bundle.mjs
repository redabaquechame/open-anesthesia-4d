// First-load budget for a low-end Android phone (MASTER_PLAN §3.2): the JS and CSS that
// dist/index.html loads before anything is clicked must stay under 365 KiB gzip.
// Lazy chunks (three.js, modules) are not counted: they load when a screen needs them.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const BUDGET_KIB = 365;
const dist = 'dist';
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+\.(?:js|css))"/g)].map((m) => m[1]);
if (refs.length === 0) {
  console.error('check-bundle: no scripts found in dist/index.html');
  process.exit(1);
}
let total = 0;
for (const r of refs) {
  const kib = gzipSync(readFileSync(join(dist, r))).length / 1024;
  total += kib;
  console.log(`${kib.toFixed(1).padStart(7)} KiB  ${r}`);
}
console.log(`${total.toFixed(1).padStart(7)} KiB  first load (budget ${BUDGET_KIB} KiB gzip)`);
if (total > BUDGET_KIB) {
  console.error(`check-bundle: FAIL, first load is ${total.toFixed(1)} KiB, over the ${BUDGET_KIB} KiB budget`);
  process.exit(1);
}
console.log('check-bundle: PASS');
