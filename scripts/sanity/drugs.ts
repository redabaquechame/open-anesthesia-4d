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
import { LA_AGENTS, LA_CALC_CLAIMS, LA_LIMITS, TECHNIQUES, appliedLimit, laFractions } from '../../src/modules/m16-drugs/laLimits';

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

  // « Les sources ne disent pas la même chose »: every number in the note is in the card's lines or the note's own lines.
  const numsOf = (s: string) => (s.match(/\d+(?:[,.]\d+)?/g) ?? []).map((n) => n.replace('.', ','));
  const badCompare = DRUG_CARDS.filter((d) => d.compare).flatMap((d) => {
    const lines = [...d.ma, ...rcpLines(d.id).flatMap((s) => s.lines), ...(d.compare!.lines ?? [])];
    const resolved = lines.map((l) => resolveLine(l));
    if (resolved.some((r) => !r?.sourced)) return [`${d.id}: unresolved line`];
    const pool = resolved.map((r) => r!.text).join(' ').replace(/(\d)\.(\d)/g, '$1,$2');
    return numsOf(d.compare!.text).filter((n) => !pool.includes(n)).map((n) => `${d.id}: ${n}`);
  });
  check('M16 comparison notes hold no number absent from their sourced lines', badCompare.length === 0, badCompare.join(', ') || `${DRUG_CARDS.filter((d) => d.compare).length} notes`);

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
  const badPerKg = LA_AGENTS.filter((id) => {
    const k = LA_LIMITS[id].perKg;
    const fr = ALL_CLAIM_FR[k.claim]?.claim ?? '';
    return CLAIM_BY_ID.get(k.claim)?.status !== 'sourced' || !fr.includes(`${frNum(k.mgPerKg)} mg/kg`) || !fr.includes(`${k.maxMg} mg`);
  });
  check('M16 calculator per-kg maxima and their absolute ceilings appear in their sourced claims', badPerKg.length === 0, badPerKg.join(', ') || 'all per-kg values');
  const missingCalc = LA_CALC_CLAIMS.filter((id) => !CLAIM_BY_ID.has(id) || !ALL_CLAIM_FR[id]?.claim);
  check('M16 calculator: every claim it shows exists with French text', missingCalc.length === 0, missingCalc.join(', ') || `${new Set(LA_CALC_CLAIMS).size} claims`);
  const ammpsLa = OFFICIAL_RESOURCES.find((r) => r.id === 'ma-ammps-liste-medicaments')?.keyPoints?.find((k) => k.startsWith('Anesthésiques locaux')) ?? '';
  const pctText: Record<number, string> = { 10: '1 %', 20: '2 %', 2.5: '0,25 %', 5: '0,5 %' };
  const badConc = LA_AGENTS.flatMap((id) =>
    LA_LIMITS[id].concentrations.filter((c) => !(id === 'ropivacaine' ? ammpsLa.includes(frNum(c)) : ammpsLa.includes(pctText[c] ?? '?'))).map((c) => `${id} ${c}`)
  );
  check('M16 calculator concentrations are those marketed in Morocco (AMMPS)', badConc.length === 0, badConc.join(', ') || 'all concentrations');
  check('M16 calculator method claim is labelled illustrative', CLAIM_BY_ID.get('rx-la-calc-method')?.status === 'illustrative', String(CLAIM_BY_ID.get('rx-la-calc-method')?.status));

  // Arithmetic, 100 kg: lidocaine limit is the US label's 300 mg ceiling (4,5 mg/kg would give 450 mg, French label 400 mg);
  // 15 ml lidocaine 1 % (150 of 300) + 15 ml bupivacaine 0,5 % (75 of 150) = 100 %.
  const none = { mgPerMl: 7.5, ml: 0 };
  const adult = { weightKg: 100, pregnant: false };
  const r = laFractions('bloc', { lidocaine: { mgPerMl: 10, ml: 15 }, bupivacaine: { mgPerMl: 5, ml: 15 }, ropivacaine: none }, adult);
  check('M16 calculator adds fractions (100 kg: lido 150/300 + bupi 75/150 = 100 %)', Math.abs(r.total - 1) < 1e-9, `${(r.total * 100).toFixed(1)} %`);
  // Audit 2026-12-04: the weight limit never exceeds the source's absolute ceiling (ropivacaine block at 100 kg was 300 mg).
  const ropi100 = appliedLimit('ropivacaine', 'bloc', { weightKg: 100, pregnant: false });
  const lido100 = appliedLimit('lidocaine', 'bloc', { weightKg: 100, pregnant: false });
  check('M16 calculator caps the weight limit at the source ceiling (100 kg: ropivacaine 200 mg, lidocaine 300 mg)', ropi100.mg === 200 && ropi100.weightCapped && lido100.mg === 300, `ropi ${ropi100.mg} mg / lido ${lido100.mg} mg`);
  // 45 kg: lidocaine limit is 4,5 × 45 = 202,5 mg, so 300 mg is over the limit although it is under the label's 400 mg.
  const light = laFractions('bloc', { lidocaine: { mgPerMl: 20, ml: 15 }, bupivacaine: { mgPerMl: 5, ml: 0 }, ropivacaine: none }, { weightKg: 45, pregnant: false });
  const lp = light.parts.find((p) => p.id === 'lidocaine')!;
  check('M16 calculator uses weight when lower (45 kg: lidocaine 300 mg > 202,5 mg)', lp.limit.by === 'weight' && Math.abs(lp.limit.mg - 202.5) < 1e-9 && light.total > 1, `${lp.limit.mg} mg, ${(light.total * 100).toFixed(0)} %`);
  // Pregnancy halves the lidocaine epidural label limit (400 -> 200 mg), not the block limit.
  const pe = appliedLimit('lidocaine', 'peridurale', { weightKg: 100, pregnant: true });
  const pb = appliedLimit('lidocaine', 'bloc', { weightKg: 100, pregnant: true });
  check('M16 calculator halves lidocaine epidural in pregnancy only', pe.mg === 200 && pe.label?.claim === 'rx-lidocaine-dose-2' && pb.label?.mg === 400 && !pb.label?.halved, `${pe.mg} / block label ${pb.label?.mg} mg`);
  // Ropivacaine infiltration: capped at 200 mg (la-review-max-per-kg) for heavier patients, per-kg when lower.
  const infLight = appliedLimit('ropivacaine', 'infiltration', { weightKg: 45, pregnant: false });
  const inf70 = laFractions('infiltration', { lidocaine: { mgPerMl: 10, ml: 0 }, bupivacaine: { mgPerMl: 5, ml: 0 }, ropivacaine: { mgPerMl: 7.5, ml: 20 } }, { weightKg: 70, pregnant: false });
  const rp = inf70.parts.find((p) => p.id === 'ropivacaine')!;
  const inf200 = appliedLimit('ropivacaine', 'infiltration', { weightKg: 200, pregnant: false });
  check(
    'M16 calculator caps ropivacaine infiltration at 200 mg and uses per-kg when lower',
    infLight.by === 'weight' && Math.abs(infLight.mg - 135) < 1e-9 && rp.mg === 150 && rp.limit.by === 'label' && rp.limit.mg === 200 && inf200.mg === 200,
    `45 kg ${infLight.mg} mg / 70 kg ${rp.limit.mg} mg / 200 kg ${inf200.mg} mg`
  );
  const zeroWeight = laFractions('bloc', { lidocaine: { mgPerMl: 20, ml: 10 }, bupivacaine: { mgPerMl: 5, ml: 0 }, ropivacaine: none }, { weightKg: 0, pregnant: false });
  check('M16 calculator guards zero weight without Infinity/NaN', zeroWeight.total === 0 && Number.isFinite(zeroWeight.total), `${zeroWeight.total}`);
}
