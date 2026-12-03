/**
 * Sanity checks for the « Médicaments » room (M16): every card line resolves to one sourced text, every card
 * has the core label sections, the groups cover each card once, no label claim is orphaned, and the local
 * anaesthetic calculator uses the numbers of its claims and the Moroccan presentations.
 */
import { CLAIM_BY_ID, ALL_CLAIM_FR } from '../../src/standards/allClaims';
import { resolveLine } from '../../src/standards/sheetLine';
import { OFFICIAL_RESOURCES } from '../../src/standards/officialResources';
import { DRUG_CLAIMS } from '../../src/standards/courseClaims/drugs';
import { DRUG_CARDS, DRUG_GROUPS, RCP_SECTIONS, rcpLines } from '../../src/modules/m16-drugs/drugCards';
import { LA_AGENTS, LA_LIMITS, TECHNIQUES, laFractions } from '../../src/modules/m16-drugs/laLimits';

type Check = (name: string, ok: boolean, detail: string) => void;

const frNum = (n: number) => String(n).replace('.', ',');

export function runDrugChecks(check: Check) {
  // Moroccan lines: each resolves to exactly one key point of a sourced resource.
  const badMa = DRUG_CARDS.flatMap((d) => d.ma.filter((l) => !resolveLine(l)?.sourced).map((l) => `${d.id}: ${JSON.stringify(l)}`));
  check('M16 every Moroccan line resolves to one sourced key point', badMa.length === 0, badMa.join('; ') || `${DRUG_CARDS.reduce((n, d) => n + d.ma.length, 0)} lines`);
  const noMa = DRUG_CARDS.filter((d) => !d.ma.some((l) => 'resource' in l && l.resource === 'ma-ammps-liste-medicaments'));
  check('M16 every card says what AMMPS lists', noMa.length === 0, noMa.map((d) => d.id).join(', ') || 'all cards');

  // French label lines: core sections present, every line sourced, quote kept.
  const core = ['presentation', 'dose', 'contraindications'] as const;
  const missing = DRUG_CARDS.flatMap((d) => core.filter((c) => !rcpLines(d.id).some((s) => s.cat === c)).map((c) => `${d.id}/${c}`));
  check('M16 every card has presentation, dose and contraindications from the label', missing.length === 0, missing.join(', ') || `${DRUG_CARDS.length} cards`);
  const badRcp = DRUG_CARDS.flatMap((d) =>
    rcpLines(d.id).flatMap((s) =>
      s.lines.filter((l) => !resolveLine(l)?.sourced || !('claim' in l && ALL_CLAIM_FR[l.claim]?.note?.includes('«'))).map((l) => JSON.stringify(l))
    )
  );
  check('M16 every label line is sourced and keeps its quoted label text', badRcp.length === 0, badRcp.join('; ') || 'all lines');

  // Every rx- claim belongs to a card and a known section (no orphan claim).
  const cats = RCP_SECTIONS.map((s) => s.cat).join('|');
  const re = new RegExp(`^rx-(${DRUG_CARDS.map((d) => d.id).join('|')})-(${cats})-\\d+$`);
  const orphans = DRUG_CLAIMS.filter((c) => c.id !== 'rx-la-calc-method' && !re.test(c.id)).map((c) => c.id);
  check('M16 every label claim belongs to a card and a section', orphans.length === 0, orphans.join(', ') || `${DRUG_CLAIMS.length} claims`);

  // Groups: each card exactly once.
  const grouped = DRUG_GROUPS.flatMap((g) => g.ids);
  const off = DRUG_CARDS.filter((d) => grouped.filter((id) => id === d.id).length !== 1).map((d) => d.id);
  const unknown = grouped.filter((id) => !DRUG_CARDS.some((d) => d.id === id));
  check('M16 each card sits in exactly one group', off.length === 0 && unknown.length === 0, [...off, ...unknown].join(', ') || `${grouped.length} cards`);

  // Calculator: each limit is in its claim's French text; concentrations are the Moroccan presentations.
  const badLimits: string[] = [];
  for (const id of LA_AGENTS) {
    for (const t of TECHNIQUES) {
      const lim = LA_LIMITS[id].limits[t.id];
      if (!lim) continue;
      const fr = ALL_CLAIM_FR[lim.claim]?.claim ?? '';
      if (CLAIM_BY_ID.get(lim.claim)?.status !== 'sourced' || !fr.includes(`${lim.mg} mg`)) badLimits.push(`${id}/${t.id}`);
    }
  }
  check('M16 calculator limits appear in their sourced claims', badLimits.length === 0, badLimits.join(', ') || 'all limits');
  const ammpsLa = OFFICIAL_RESOURCES.find((r) => r.id === 'ma-ammps-liste-medicaments')?.keyPoints?.find((k) => k.startsWith('Anesthésiques locaux')) ?? '';
  const pctText: Record<number, string> = { 10: '1 %', 20: '2 %', 2.5: '0,25 %', 5: '0,5 %' };
  const badConc = LA_AGENTS.flatMap((id) =>
    LA_LIMITS[id].concentrations.filter((c) => !(id === 'ropivacaine' ? ammpsLa.includes(frNum(c)) : ammpsLa.includes(pctText[c] ?? '?'))).map((c) => `${id} ${c}`)
  );
  check('M16 calculator concentrations are those marketed in Morocco (AMMPS)', badConc.length === 0, badConc.join(', ') || 'all concentrations');
  check('M16 calculator method claim is labelled illustrative', CLAIM_BY_ID.get('rx-la-calc-method')?.status === 'illustrative', String(CLAIM_BY_ID.get('rx-la-calc-method')?.status));

  // Arithmetic: 10 ml lidocaine 2 % (200 mg of 400) + 15 ml bupivacaine 0,5 % (75 mg of 150) = 100 % for a block.
  const r = laFractions('bloc', { lidocaine: { mgPerMl: 20, ml: 10 }, bupivacaine: { mgPerMl: 5, ml: 15 }, ropivacaine: { mgPerMl: 7.5, ml: 0 } });
  check('M16 calculator adds fractions (lido 200/400 + bupi 75/150 = 100 %)', Math.abs(r.total - 1) < 1e-9, `${(r.total * 100).toFixed(1)} %`);
  const inf = laFractions('infiltration', { lidocaine: { mgPerMl: 10, ml: 0 }, bupivacaine: { mgPerMl: 5, ml: 0 }, ropivacaine: { mgPerMl: 7.5, ml: 20 } });
  check('M16 calculator does not count an agent without a limit', inf.total === 0 && inf.parts.find((p) => p.id === 'ropivacaine')!.mg === 150, `${inf.total}`);
}
