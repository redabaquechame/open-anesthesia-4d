/**
 * Regression checks for the M3 vapour/MAC fixes, the bounded James LBM, cardiovascular guards,
 * and corrupted localStorage resilience.
 */
import { VOLATILE_AGENTS } from '../../src/standards/clinicalStandards';
import { VolatileKineticsKernel, type VolatileParams } from '../../src/physics/volatileKineticsKernel';
import {
  boundedJamesLbm,
  computePropofolPk,
} from '../../src/physics/aivocEegKernel';
import { simulateHeart } from '../../src/physics/cardiovascularKernel';
import { loadProgress } from '../../src/courses/progress';
import { loadDeck, STORAGE_KEY as REV_KEY, type KeyValueStore } from '../../src/revision/scheduler';

type Check = (name: string, ok: boolean, detail: string) => void;

export function runHardeningChecks(check: Check): void {
  // 1. M3 D/(1 - D) vaporizer consumption & N2O MAC additivity
  const vSpec = VOLATILE_AGENTS.desflurane;
  const vBase: VolatileParams = {
    agent: 'desflurane',
    misfillVaporizerAs: null,
    weightKg: 70,
    fgfLpm: 2,
    vaporizerDialPct: 12,
    n2oPct: 0,
    cardiacOutputScale: 1,
    ventilationScale: 1,
    rightToLeftShuntFrac: 0,
    o2ConcentratorMode: false,
    gwpStandard: 'IPCC_AR6',
  };
  const vk1 = new VolatileKineticsKernel();
  const s1 = vk1.step(vBase, 1);
  const expectedLiquid = (2000 * (0.12 / (1 - 0.12))) / vSpec.vaporMlPerLiquidMl;
  const naiveLiquid = (2000 * 0.12) / vSpec.vaporMlPerLiquidMl;
  check(
    'M3 vapor consumption uses FGF·D/(1−D)',
    Math.abs(s1.liquidMlConsumed - expectedLiquid) < 1e-6 && s1.liquidMlConsumed > naiveLiquid * 1.1,
    `${s1.liquidMlConsumed.toFixed(3)} mL vs naive ${naiveLiquid.toFixed(3)} mL`,
  );

  const kNoN2O = new VolatileKineticsKernel();
  const kN2O = new VolatileKineticsKernel();
  let stNo: ReturnType<VolatileKineticsKernel['step']> | undefined;
  let stWith: ReturnType<VolatileKineticsKernel['step']> | undefined;
  const sevoBase: VolatileParams = { ...vBase, agent: 'sevoflurane', fgfLpm: 4, vaporizerDialPct: 2 };
  for (let i = 0; i < 600; i++) {
    stNo = kNoN2O.step({ ...sevoBase, n2oPct: 0 }, 1 / 60);
    stWith = kN2O.step({ ...sevoBase, n2oPct: 50 }, 1 / 60);
  }
  const macDelta = stWith!.macBrain - stNo!.macBrain;
  check(
    'M3 N2O adds ~50/104 MAC to brain MAC',
    macDelta >= 50 / 104 - 0.01 && macDelta < 0.8,
    `delta ${macDelta.toFixed(3)} MAC`,
  );

  // 2. M4 Schnider bounded James LBM (simulator safeguard)
  const pk160 = computePropofolPk('schnider', {
    id: 'obese',
    label: 'Obese',
    ageYears: 40,
    weightKg: 160,
    heightCm: 170,
    sex: 'M',
    opioidCoAdmin: false,
  });
  const pkPeak = computePropofolPk('schnider', {
    id: 'peak',
    label: 'Peak',
    ageYears: 40,
    weightKg: (1.1 * 170 * 170) / 256,
    heightCm: 170,
    sex: 'M',
    opioidCoAdmin: false,
  });
  check(
    'M4 Schnider holds James LBM at the peak of its parabola (no collapse)',
    Number.isFinite(pk160.k10) &&
      pk160.lbmJames === boundedJamesLbm(160, 170, 'M') &&
      Math.abs(pk160.lbmJames - pkPeak.lbmJames) < 1e-9,
    `LBM ${pk160.lbmJames.toFixed(2)} kg, k10 ${pk160.k10.toFixed(3)}`,
  );

  // 3. M6 simulateHeart guards at extreme zero HR / zero afterload
  const hZero = simulateHeart({
    lesion: 'normal',
    preloadScale: 1,
    afterloadScale: 0,
    contractilityScale: 1,
    heartRateBpm: 0,
  });
  check(
    'M6 simulateHeart guards zero HR and afterload without NaN',
    Number.isFinite(hZero.mapMmHg) &&
      Number.isFinite(hZero.cardiacOutputLpm) &&
      Number.isFinite(hZero.ef) &&
      hZero.loop.length > 0,
    `MAP ${hZero.mapMmHg.toFixed(1)}, CO ${hZero.cardiacOutputLpm.toFixed(2)}`,
  );

  // 4. Corrupted storage resilience
  const badProgArr = loadProgress(JSON.stringify({ v: 1, lessons: ['bad'] }));
  const badProgEntry = loadProgress(
    JSON.stringify({ v: 1, lessons: { l1: [], l2: { streak: -3, pretest: ['not-bool'] } } }),
  );
  check(
    'Storage: loadProgress rejects arrays and invalid lesson fields',
    Object.keys(badProgArr.lessons).length === 0 &&
      !('l1' in badProgEntry.lessons) &&
      badProgEntry.lessons.l2?.streak === undefined &&
      badProgEntry.lessons.l2?.pretest === undefined,
    'ok',
  );

  const memStore = (val: string): KeyValueStore => ({
    getItem: (k) => (k === REV_KEY ? val : null),
    setItem: () => {},
  });
  const arrCardsDeck = loadDeck(memStore(JSON.stringify({ v: 1, cards: [], log: [] })));
  const badCardDeck = loadDeck(
    memStore(
      JSON.stringify({
        v: 1,
        cards: {
          badDate: { due: '2026-01-01', last_review: 'nope', stability: 1, difficulty: 5, scheduled_days: 1, reps: 1, lapses: 0, state: 2 },
          badNum: { due: '2026-01-01', stability: null, difficulty: 5, scheduled_days: 1, reps: 1, lapses: 0, state: 2 },
          good: { due: '2026-01-01', last_review: '2025-12-30', stability: 2, difficulty: 5, scheduled_days: 1, reps: 1, lapses: 0, state: 2 },
        },
        log: [],
      }),
    ),
  );
  check(
    'Storage: loadDeck rejects array cards and corrupt card fields',
    !Array.isArray(arrCardsDeck.cards) &&
      Object.keys(arrCardsDeck.cards).length === 0 &&
      !('badDate' in badCardDeck.cards) &&
      !('badNum' in badCardDeck.cards) &&
      'good' in badCardDeck.cards,
    `kept ${Object.keys(badCardDeck.cards).join(',') || 'none'}`,
  );
}
