/** Repository hygiene that learners and reusers depend on: licences listed, checks run in CI. */
import { readFileSync } from 'node:fs';

type Check = (name: string, ok: boolean, detail: string) => void;

export function runRepoChecks(check: Check) {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { dependencies: Record<string, string> };
  const notices = readFileSync('THIRD_PARTY_NOTICES.md', 'utf8');
  const software = notices.split('## 2.')[1]?.split('## 3.')[0] ?? '';

  // Every shipped dependency is listed with its licence. react-dom is listed as « react, react-dom ».
  const missing = Object.keys(pkg.dependencies).filter((d) => !software.includes(d));
  check('Repo: every shipped dependency is in THIRD_PARTY_NOTICES', missing.length === 0, missing.join(', ') || `${Object.keys(pkg.dependencies).length} packages`);

  const stale = [...software.matchAll(/@fontsource\/[a-z0-9-]+/g)].map((m) => m[0]).filter((d) => !(d in pkg.dependencies));
  check('Repo: no removed package is still listed', stale.length === 0, stale.join(', ') || 'ok');

  const ci = readFileSync('.github/workflows/ci.yml', 'utf8');
  const required = ['typecheck', 'sanity', 'adversarial', 'benchmark', 'build', 'check:bundle'];
  const absent = required.filter((s) => !ci.includes(`npm run ${s}`));
  check('Repo: pull requests run every gate, including the phone size budget', absent.length === 0, absent.join(', ') || required.join(', '));

  const notice = readFileSync('NOTICE', 'utf8');
  check('Repo: Apache-2.0 NOTICE lists Apache and BodyParts3D', notice.includes('Apache') && notice.includes('BodyParts3D'), 'NOTICE present');

}
