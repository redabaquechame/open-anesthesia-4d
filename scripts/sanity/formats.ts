/**
 * Sanity checks for the exam formats (src/revision/formats) and the item-writing flaw scan
 * of the question bank (src/revision/flaws.ts).
 */
import { ALL_CLAIMS as CLAIMS } from '../../src/standards/allClaims';
import { QUESTIONS, TOPIC_LABEL } from '../../src/revision/questionBank';
import { FORMAT_ITEMS, PROGRESSIVE_CASES } from '../../src/revision/formats/items';
import { ESSAY_SUBJECTS, FMPC_PLAN_URGENCE } from '../../src/revision/formats/essays';
import { QROC_MAX_WORDS, normaliseAnswer, scoreCase, scoreMtf, scoreOrdering, scoreQrm, scoreQroc, wordCount } from '../../src/revision/formats/scoring';
import type { CaseStep, FormatItem } from '../../src/revision/formats/types';
import { CLINICAL_CASE_FLOOR, FLAW_CHECKS, allOrNoneOfTheAbove, isClinicalCase, type FlawKind } from '../../src/revision/flaws';
import { FLAW_BASELINE } from '../../src/revision/flawBaseline';

type Check = (name: string, ok: boolean, detail: string) => void;

export function runFormatChecks(check: Check) {
  const claimById = new Map(CLAIMS.map((c) => [c.id, c]));
  const steps: CaseStep[] = PROGRESSIVE_CASES.flatMap((c) => c.steps.map((s) => s.q));
  const all: (FormatItem | CaseStep)[] = [...FORMAT_ITEMS, ...steps];

  // ── Scoring, on the worked examples of the CNG 2024-25 document (vowels) ──
  const vowels = { props: [
    { text: 'e', mark: 'indispensable' as const },
    { text: 'z', mark: 'inacceptable' as const },
    { text: 'y', mark: 'vrai' as const },
    { text: 'l', mark: 'faux' as const },
  ] };
  const s = (...i: number[]) => scoreQrm(vowels, new Set(i.map((n) => n - 1)));
  const cng = [s(1, 3), s(1), s(3), s(1, 2, 3), s(1, 3, 4)];
  check('Formats: QRM scoring matches the CNG worked example (1 ; 0,5 ; 0 ; 0 ; 0,5)', cng.join() === '1,0.5,0,0,0.5', cng.join(' ; '));
  const five = { props: ['a', 'b', 'c', 'd', 'e'].map((t, i) => ({ text: t, mark: (i < 2 ? 'vrai' : 'faux') as 'vrai' | 'faux' })) };
  const ladder = [new Set([0, 1]), new Set([0]), new Set([0, 2]), new Set([2, 3, 4])].map((t) => scoreQrm(five, t));
  check('Formats: QRM discordance ladder 0/1/2/3+ → 1 / 0,5 / 0,2 / 0', ladder.join() === '1,0.5,0.2,0', ladder.join(' ; '));
  const qroc = { accept: ['1.5', '1.5 mL/kg'], partial: ['calcium'], unit: 'mL/kg' };
  const qrocRes = [scoreQroc(qroc, '1,5'), scoreQroc(qroc, ' 1,5 mL/kg '), scoreQroc(qroc, 'Calcium'), scoreQroc(qroc, '3'), scoreQroc(qroc, 'un deux trois quatre cinq six')];
  check('Formats: QROC accepts the French decimal comma and the unit, half credit, 5-word limit', qrocRes.join() === '1,1,0.5,0,0', qrocRes.join(' ; '));
  check('Formats: QROC « 100 à 120 » reads as « 100-120 »', normaliseAnswer('100 à 120') === '100-120' && normaliseAnswer('≥ 0,9') === '0.9', `${normaliseAnswer('100 à 120')} / ${normaliseAnswer('≥ 0,9')}`);
  const mtf = scoreMtf({ statements: [true, false, true, true, false].map((t) => ({ text: '', true: t })) }, [true, true, null, true, false]);
  check('Formats: EDAIC true/false gives one mark per right answer, none for wrong or blank', mtf.marks === 3 && Math.abs(mtf.score - 0.6) < 1e-9, `${mtf.marks}/5`);
  check('Formats: ordering and case scores', scoreOrdering({ steps: ['a', 'b', 'c', 'd'] }, ['a', 'c', 'b', 'd']) === 0.5 && scoreCase([1, 0.5, 0]) === 0.5, 'ok');

  // ── Items ──
  const ids = new Set<string>();
  const dup: string[] = [];
  for (const x of [...all.map((q) => q.id), ...PROGRESSIVE_CASES.map((c) => c.id), ...ESSAY_SUBJECTS.map((e) => e.id), ...QUESTIONS.map((q) => q.id)]) {
    if (ids.has(x)) dup.push(x);
    ids.add(x);
  }
  check('Formats: ids are unique (with the question bank)', dup.length === 0, dup.join(', ') || `${all.length} items, ${PROGRESSIVE_CASES.length} cases, ${ESSAY_SUBJECTS.length} essay subjects`);

  const essayClaims = ESSAY_SUBJECTS.flatMap((e) => e.sections.flatMap((sec) => sec.points.map((p) => ({ id: `${e.id}/${sec.heading}`, claimIds: p.claimIds }))));
  const unsourced = [...all, ...essayClaims].flatMap((q) =>
    q.claimIds.length === 0 ? [`${q.id}: no claim`] : q.claimIds.filter((c) => claimById.get(c)?.status !== 'sourced').map((c) => `${q.id} → ${c} (${claimById.get(c)?.status ?? 'missing'})`),
  );
  check('Formats: every item and essay point rests on claims with status sourced', unsourced.length === 0, unsourced.join('; ') || 'ok');

  const bad = all.flatMap((q) => {
    const e: string[] = [];
    if (!(q.topic in TOPIC_LABEL)) e.push('topic');
    if (q.stem.trim().length < 10 || q.why.trim().length < 15) e.push('stem/why');
    if (q.kind === 'qrm') {
      if (q.props.length < 4 || q.props.length > 5) e.push('QRM needs 4-5 propositions (CNG)');
      if (!q.props.some((p) => p.mark === 'vrai' || p.mark === 'indispensable')) e.push('no right proposition');
      if (new Set(q.props.map((p) => p.text)).size !== q.props.length) e.push('duplicate proposition');
    }
    if (q.kind === 'qroc') {
      if (!q.accept.length) e.push('no accepted answer');
      if ([...q.accept, ...(q.partial ?? [])].some((a) => wordCount(a) > QROC_MAX_WORDS)) e.push('accepted answer > 5 words');
      if (scoreQroc(q, q.accept[0]) !== 1) e.push('first accepted answer does not score 1');
    }
    if (q.kind === 'mtf' && q.statements.length !== 5) e.push('EDAIC needs 5 statements');
    if (q.kind === 'ordre' && (q.steps.length < 3 || q.steps.length > 8 || new Set(q.steps).size !== q.steps.length)) e.push('ordering needs 3-8 distinct steps');
    if (q.kind === 'qru' && (q.options.length < 4 || q.options.length > 5 || q.answer !== 0 || new Set(q.options).size !== q.options.length)) e.push('QRU needs 4-5 distinct options, answer 0 (CNG)');
    return e.map((m) => `${q.id}: ${m}`);
  });
  const badCases = PROGRESSIVE_CASES.filter((c) => c.steps.length < 3 || c.steps.length > 8 || c.intro.trim().length < 30).map((c) => c.id);
  check('Formats: items well formed (QRM 4-5, QROC ≤ 5 words, EDAIC 5, cases 3-8 questions)', bad.length === 0 && badCases.length === 0, [...bad, ...badCases].join('; ') || 'ok');

  const kinds = ['qrm', 'qroc', 'mtf', 'ordre'].map((k) => `${k} ${FORMAT_ITEMS.filter((q) => q.kind === k).length}`);
  check('Formats: each format has items', FORMAT_ITEMS.every(Boolean) && kinds.every((k) => !k.endsWith(' 0')) && PROGRESSIVE_CASES.length > 0 && ESSAY_SUBJECTS.length > 0, kinds.join(', '));

  const badEssays = ESSAY_SUBJECTS.flatMap((e) => e.sections.filter((sec) => !(FMPC_PLAN_URGENCE as readonly string[]).includes(sec.heading)).map((sec) => `${e.id}: « ${sec.heading} » is not an FMPC heading`));
  check('Formats: essay outlines use the FMPC plan headings verbatim', badEssays.length === 0, badEssays.join('; ') || 'ok');

  // ── Flaw scan of the single-best-answer bank (ratchet) ──
  const aon = QUESTIONS.filter(allOrNoneOfTheAbove).map((q) => q.id);
  check('Flaws: no « toutes / aucune des réponses » option', aon.length === 0, aon.join(', ') || 'ok');
  for (const kind of Object.keys(FLAW_CHECKS) as FlawKind[]) {
    const flagged = QUESTIONS.filter((q) => FLAW_CHECKS[kind](q)).map((q) => q.id);
    const base = new Set(FLAW_BASELINE[kind]);
    const added = flagged.filter((id) => !base.has(id));
    const fixed = [...base].filter((id) => !flagged.includes(id));
    check(`Flaws (${kind}): no new flawed question; fixed ones leave the baseline`, added.length === 0 && fixed.length === 0,
      added.length ? `new: ${added.join(', ')}` : fixed.length ? `fixed, remove from flawBaseline.ts: ${fixed.join(', ')}` : `${flagged.length} left to rewrite`);
  }

  // Clinical-case share (ratchet): may rise, never fall below the floor in flaws.ts.
  const caseProbe: [string, boolean][] = [['Homme de 58 ans, colectomie.', true], ['Un blessé arrive au PMCA.', true],
    ['Une parturiente à 38 SA.', true], ['Chez le patient âgé, la CAM :', false], ['Selon la SFAR 2024, quand ?', false]];
  const caseMiss = caseProbe.filter(([s, want]) => isClinicalCase({ stem: s }) !== want).map(([s]) => s);
  check('Flaws: clinical-case detector reads specific patients only', caseMiss.length === 0, caseMiss.join(' | ') || 'ok');
  const cases = QUESTIONS.filter(isClinicalCase).length;
  const share = cases / QUESTIONS.length;
  check('Flaws: clinical-case stems at or above the floor', share >= CLINICAL_CASE_FLOOR,
    `${cases} / ${QUESTIONS.length} = ${(100 * share).toFixed(1)} % (floor ${(100 * CLINICAL_CASE_FLOOR).toFixed(0)} %, target 60 %)`);
}
