/**
 * Adversarial regression suite: the reproduced failures of the independent audit
 * (audit/2026-11-27/findings.csv, probes.ts) written as tests of the CORRECT behaviour.
 * Run: npm run adversarial. CI and the deploy workflow run it before anything is published.
 *
 * Every test has a status:
 *  - 'fixed'  : must PASS. A failure means a regression and fails the run.
 *  - 'open'   : known defect, scheduled in the recovery plan (handoff/gemini/RECOVERY_PLAN_2026-11-27.md).
 *               It is reported as KNOWN-OPEN. If it starts to PASS the run fails too, so the list is always
 *               updated in the pull request that fixes it (strict "expected failure").
 *
 * These tests prove the absence of specific known defects. They are not clinical validation.
 */
import { MODULE_GUIDES } from '../../src/standards/moduleGuides';
import { readFileSync } from 'node:fs';
import { CircuitLungKernel, type MachineAndPatientParams } from '../../src/physics/circuitLungKernel';
import { ALL_CLAIMS as CLAIMS } from '../../src/standards/allClaims';
import { CLAIM_FR } from '../../src/standards/claimFr';
import { ARREST } from '../../src/modules/m9-crisis/protocols/arrest';
import { MH } from '../../src/modules/m9-crisis/protocols/mh';
import { CRISES } from '../../src/modules/m9-crisis/crisisProtocols';
import { formatDose } from '../../src/modules/m9-crisis/crisisEngine';
import { DRUG_CARDS } from '../../src/modules/m16-drugs/drugCards';
import { appliedLimit } from '../../src/modules/m16-drugs/laLimits';
import { startRun, doAction, stepRun, buildDebrief } from '../../src/modules/m9-crisis/crisisEngine';
import { SCORES, CASES, FASTING } from '../../src/modules/m10-preop/preopScores';
import { scoreTotal, bandForPicks, itemCorrect } from '../../src/modules/m10-preop/preopMath';
import * as D from '../../src/modules/m8-bronchoscopy-dlt/dltModel';
import { perineuralCue, tipBeamWeight, TIP_VISIBLE_WEIGHT } from '../../src/modules/m6-ultrasound-cardiac/sonoFeedback';
import { MODULE_SCOPE } from '../../src/standards/moduleScope';
import * as THREE from 'three';
import { SimClock } from '../../src/sim/simClock';
import { NeedleHistory, OIP_THRESHOLD_PSI } from '../../src/modules/m6-ultrasound-cardiac/needleHistory';
import { NMJ_STEP_SEC, freshNmj, giveRocuroniumDose, stepNmj } from '../../src/modules/m5-nmj-tof/nmjDynamics';

type Status = 'fixed' | 'open';
interface Case {
  id: string;
  finding: string;
  status: Status;
  /** Recovery-plan PR that closes an open item. */
  plannedIn?: string;
  run: () => { ok: boolean; detail: string };
}

const src = (p: string) => readFileSync(p, 'utf8');

// ── M1 helpers ──────────────────────────────────────────────────────────────
const base: MachineAndPatientParams = {
  driveType: 'ascending_bellows', ventMode: 'VCV', o2Source: 'pipeline', fgfO2Lpm: 1, fgfAirLpm: 1, fgfN2OLpm: 0,
  vaporizerDialPct: 2, vtMl: 480, rrBpm: 12, ieExpiratoryPart: 2, peepSetCmH2O: 5, pcvPinspCmH2O: 8, aplCmH2O: 10,
  resistanceCmH2OPerLps: 5, complianceMlPerCmH2O: 60, bronchospasmHeterogeneity: 0, metabolicVO2MlMin: 250, metabolicVCO2MlMin: 200,
  faults: {
    stuckInspiratoryValve: false, stuckExpiratoryValve: false, exhaustedSodaLime: false, circuitDisconnect: false, bellowsLeak: false,
    samplingLineLeak: false, curareCleft: false, scavengingObstruction: false, wallO2Failure: false, o2FlushActive: false,
  },
};
function runCircuit(p: MachineAndPatientParams, sec = 120, dt = 0.02) {
  const k = new CircuitLungKernel();
  let s = k.step(p, dt);
  for (let i = 1; i < Math.round(sec / dt); i++) s = k.step(p, dt);
  return s;
}
const withFault = (p: MachineAndPatientParams, f: keyof MachineAndPatientParams['faults']) => ({ ...p, faults: { ...p.faults, [f]: true } });

const CASES_LIST: Case[] = [
  // ── Release and governance ───────────────────────────────────────────────
  {
    id: 'release-gate', finding: 'F15', status: 'fixed',
    run: () => {
      const y = src('.github/workflows/deploy.yml');
      const ok = ['npm run sanity', 'npm run adversarial', 'npm run typecheck', 'docs/clinical-review'].every((x) => y.includes(x))
        && y.indexOf('npm run adversarial') < y.indexOf('npm run build');
      return { ok, detail: ok ? 'deploy runs typecheck, sanity, adversarial, review-doc drift before build' : 'deploy.yml can publish without the checks' };
    },
  },
  {
    id: 'build-id-commit', finding: 'F41', status: 'fixed',
    run: () => {
      const ok = src('src/config.ts').includes('__BUILD_COMMIT__') && src('vite.config.ts').includes('GITHUB_SHA');
      return { ok, detail: ok ? 'build ID carries the commit hash' : 'build ID is date-only' };
    },
  },
  {
    id: 'every-module-scoped', finding: 'F05/F40', status: 'fixed',
    run: () => {
      const ids = MODULE_GUIDES.map((g) => g.id);
      const miss = ids.filter((m) => !MODULE_SCOPE[m]?.notModelled.fr || !MODULE_SCOPE[m]?.notModelled.en);
      // A module may only drop the Prototype badge once named reviewers are recorded for it.
      const falselyReviewed = ids.filter((m) => MODULE_SCOPE[m]?.status === 'reviewed' && !CLAIMS.some((c) => c.module === (m === 'M1_M2' ? 'M1' : m) && c.reviewedBy));
      const ok = miss.length === 0 && falselyReviewed.length === 0;
      return { ok, detail: ok ? `all ${ids.length} modules carry a scope line; none marked reviewed without a named reviewer` : `missing ${miss.join(',')} / reviewed without reviewer ${falselyReviewed.join(',')}` };
    },
  },
  {
    id: 'named-clinical-review', finding: 'F05', status: 'open', plannedIn: 'Gate 2 (named reviewers)',
    run: () => {
      const n = CLAIMS.filter((c) => c.reviewedBy).length;
      return { ok: n > 0, detail: `${n} claims with a named reviewer` };
    },
  },

  // ── M1 workstation ───────────────────────────────────────────────────────
  {
    id: 'gas-sum-le-100', finding: 'F01', status: 'fixed',
    run: () => {
      // Every species is an amount; fractions are amount / total, so the full inspired mixture is 100 %.
      const s = runCircuit({ ...base, fgfO2Lpm: 6, fgfAirLpm: 0, vaporizerDialPct: 8 }, 1800);
      const total = s.circuitFiO2Pct + s.circuitArgonPct + s.circuitAgentPct + s.circuitN2OPct + s.circuitN2Pct + (s.fico2MmHg / 760) * 100;
      return { ok: Math.abs(total - 100) < 0.01, detail: `O2+Ar+agent+N2O+N2+CO2 = ${total.toFixed(3)} %` };
    },
  },
  {
    id: 'zero-fgf-reservoir-empties', finding: 'F18', status: 'fixed',
    // Re-specified in PR 5: a piston's negative-pressure relief valve opens at −8 cmH2O and draws room
    // air (claim m1-piston-nprv), so the piston keeps its volume and the mixture turns hypoxic; an ascending
    // bellows has no such valve and bottoms out, so its tidal volume falls.
    run: () => {
      const asc = runCircuit({ ...base, driveType: 'ascending_bellows', fgfO2Lpm: 0, fgfAirLpm: 0 }, 1800);
      const pis = runCircuit({ ...base, driveType: 'piston_fgd', fgfO2Lpm: 0, fgfAirLpm: 0 }, 1800);
      const ok = asc.deliveredVtMl < 0.5 * base.vtMl && pis.circuitFiO2Pct < 21 && pis.alarms.includes('LOW_FiO2');
      return { ok, detail: `ascending bellows Vt ${asc.deliveredVtMl.toFixed(0)} mL; piston Vt ${pis.deliveredVtMl.toFixed(0)} mL, FiO2 ${pis.circuitFiO2Pct.toFixed(1)} % (room air drawn in)` };
    },
  },
  {
    id: 'pcv-leak-changes-volume', finding: 'F08', status: 'fixed',
    run: () => {
      const p = { ...base, ventMode: 'PCV' as const };
      const a = runCircuit(p), b = runCircuit(withFault(p, 'bellowsLeak'));
      return { ok: b.deliveredVtMl < 0.97 * a.deliveredVtMl, detail: `PCV Vt ${a.deliveredVtMl.toFixed(0)} → ${b.deliveredVtMl.toFixed(0)} mL with leak` };
    },
  },
  {
    id: 'stuck-valve-changes-flow', finding: 'F16', status: 'fixed',
    // Re-specified in PR 5: an incompetent unidirectional valve causes rebreathing with little change in
    // Vt or Paw. The test requires the CO2 to come from a computed backflow volume, not a scripted constant.
    run: () => {
      const a = runCircuit(base), b = runCircuit(withFault(base, 'stuckExpiratoryValve'));
      const scripted = /0\.35\s*\*\s*this\.paco2/.test(src('src/physics/circuitLungKernel.ts'));
      const ok = a.expValveBackflowMl === 0 && b.expValveBackflowMl > 0 && b.fico2MmHg > a.fico2MmHg + 2 && !scripted;
      return { ok, detail: `backflow ${a.expValveBackflowMl} → ${b.expValveBackflowMl} mL, FiCO2 ${a.fico2MmHg.toFixed(1)} → ${b.fico2MmHg.toFixed(1)} mmHg${scripted ? ', scripted constant still present' : ''}` };
    },
  },
  {
    id: 'ventilator-controls-exposed', finding: 'F06', status: 'fixed',
    run: () => {
      // Each ventilator setting has a control that writes it into the simulation parameters,
      // and changing it changes what the kernel delivers.
      const a = src('src/App.tsx');
      const fields = ['vtMl', 'rrBpm', 'ieExpiratoryPart', 'pcvPinspCmH2O', 'peepSetCmH2O'];
      const missing = fields.filter((f) => !new RegExp(`\\.\\.\\.p, ${f}: (v|val)\\b`).test(a));
      const vt300 = runCircuit({ ...base, vtMl: 300 }).deliveredVtMl;
      const vt600 = runCircuit({ ...base, vtMl: 600 }).deliveredVtMl;
      const pcvLo = runCircuit({ ...base, ventMode: 'PCV', pcvPinspCmH2O: 8 }).deliveredVtMl;
      const pcvHi = runCircuit({ ...base, ventMode: 'PCV', pcvPinspCmH2O: 16 }).deliveredVtMl;
      const ok = missing.length === 0 && vt600 > vt300 + 200 && pcvHi > pcvLo + 200;
      return {
        ok,
        detail: ok
          ? `controls bound; Vt 300→${vt300.toFixed(0)}, 600→${vt600.toFixed(0)} mL; PCV +8→${pcvLo.toFixed(0)}, +16→${pcvHi.toFixed(0)} mL`
          : `missing controls: ${missing.join(', ') || 'none'}; Vt ${vt300.toFixed(0)}/${vt600.toFixed(0)}, PCV ${pcvLo.toFixed(0)}/${pcvHi.toFixed(0)}`,
      };
    },
  },

  // ── M4 timing ────────────────────────────────────────────────────────────
  {
    id: 'm4-no-hidden-speed', finding: 'F14', status: 'fixed',
    run: () => {
      const s = src('src/modules/m4-aivoc-eeg/AivocEegModule.tsx');
      // No literal time multiplier on any dt, and the speed is a visible control bound to the clock.
      const hidden = /dt\w*\s*(\/\s*60\s*\))?\s*\*\s*\d+/.test(s.replace(/\/\/.*$/gm, ''));
      const visible = /<SimSpeedControl[\s\S]*?speed=\{pkSpeed\}/.test(s) && /pkClockRef\.current\.speed = pkSpeed/.test(s);
      return { ok: !hidden && visible, detail: hidden ? 'a dt is still multiplied by a literal factor' : visible ? 'PK speed is a visible control on the shared clock' : 'no visible speed control' };
    },
  },
  {
    id: 'physics-not-in-render-loop', finding: 'F23', status: 'fixed',
    run: () => {
      const files = ['src/modules/m3-volatile-eco/VolatileEcoModule.tsx', 'src/modules/m4-aivoc-eeg/AivocEegModule.tsx', 'src/modules/m5-nmj-tof/NmjTofModule.tsx'];
      // Old pattern: Math.min((now - last) / 1000, 0.05) fed straight into the integrator.
      const clamped = files.filter((f) => /Math\.min\(\(now - last\) \/ 1000,\s*0\.05\)/.test(src(f)));
      const onClock = files.filter((f) => /makeFrameDriver\(/.test(src(f)) && /bindPageVisibility\(/.test(src(f)));
      // Behaviour: the same physics run at 144 Hz and 24 Hz frames gives the same answer.
      const runAt = (hz: number) => {
        const c = new SimClock({ stepSec: NMJ_STEP_SEC, speed: 10 });
        const st = freshNmj('');
        giveRocuroniumDose(st, 0.6);
        for (let i = 0; i < hz * 20; i++) { const n = c.tick(1 / hz); for (let k = 0; k < n; k++) stepNmj(st, c.stepSec); }
        return st.ceThumb;
      };
      const diff = Math.abs(runAt(144) - runAt(24));
      const ok = clamped.length === 0 && onClock.length === files.length && diff < 1e-3;
      return { ok, detail: `frame-clamped: ${clamped.length}, on shared clock: ${onClock.length}/3, 144 vs 24 Hz difference ${diff.toExponential(1)}` };
    },
  },

  // ── M5 ───────────────────────────────────────────────────────────────────
  {
    id: 'no-extubation-verdict', finding: 'F12', status: 'fixed',
    run: () => {
      const s = src('src/modules/m5-nmj-tof/NmjTofModule.tsx');
      const bad = /SAFE EXTUBATION|EXTUBATION POSSIBLE/.test(s);
      const caveat = s.includes('Necessary, not sufficient') && s.includes('Condition nécessaire, pas suffisante');
      return { ok: !bad && caveat, detail: !bad && caveat ? 'TOF badge scoped to neuromuscular recovery, with caveat in FR/EN' : 'TOF ratio still presented as an extubation verdict' };
    },
  },
  {
    id: 'sugammadex-in-plasma', finding: 'F13', status: 'fixed',
    run: () => {
      const s = src('src/modules/m5-nmj-tof/NmjTofModule.tsx');
      const bad = /in synaptic cleft|dans la fente synaptique/.test(s);
      const claim = CLAIMS.find((c) => c.id === 'm5-sugammadex-mechanism');
      const ok = !bad && claim?.status === 'sourced' && !!CLAIM_FR['m5-sugammadex-mechanism'];
      return { ok, detail: ok ? 'mechanism text = plasma complex + gradient; sourced claim present' : 'cleft wording or missing claim' };
    },
  },

  // ── M6 ───────────────────────────────────────────────────────────────────
  {
    id: 'green-cue-needs-visible-tip', finding: 'F10', status: 'fixed',
    run: () => {
      const hidden = perineuralCue({ hazard: false, nearNerve: true, tipVisible: false, laMl: 5 });
      const seen = perineuralCue({ hazard: false, nearNerve: true, tipVisible: true, laMl: 5 });
      const hazard = perineuralCue({ hazard: true, nearNerve: true, tipVisible: true, laMl: 5 });
      // Geometry: a tip 3 mm out of plane is not visible; one in plane is.
      const frame = { origin: new THREE.Vector3(0, 0, 0), u: new THREE.Vector3(1, 0, 0), d: new THREE.Vector3(0, -1, 0), e: new THREE.Vector3(0, 0, 1) };
      const inPlane = tipBeamWeight(frame, new THREE.Vector3(0.005, -0.015, 0), 0.038, 0.04);
      const outPlane = tipBeamWeight(frame, new THREE.Vector3(0.005, -0.015, 0.003), 0.038, 0.04);
      const ok = hidden === 'tip-not-seen' && seen === 'perineural-spread' && hazard === 'none' && inPlane >= TIP_VISIBLE_WEIGHT && outPlane < TIP_VISIBLE_WEIGHT;
      return { ok, detail: `hidden→${hidden}, seen→${seen}, hazard→${hazard}, weights ${inPlane.toFixed(2)}/${outPlane.toFixed(3)}` };
    },
  },
  {
    id: 'needle-injury-latched', finding: 'F11', status: 'fixed',
    run: () => {
      // Enter the artery, withdraw to tissue: the puncture must still be on the record.
      const h = new NeedleHistory();
      h.observe('tissue', 0); h.observe('artery', 1); h.observe('tissue', 2); h.observe('nerveContact', 3);
      const kept = h.has('arterialPuncture');
      // Injecting against a nerve is recorded as a ≥ 15 psi injection.
      const r = h.inject(1, new THREE.Vector3(), 'nerveContact', 4);
      const wired = /history\.observe\(tipZone/.test(src('src/modules/m6-ultrasound-cardiac/SonoLab.tsx'));
      const ok = kept && r.pressurePsi >= OIP_THRESHOLD_PSI && h.has('highPressureInjection') && wired;
      return { ok, detail: ok ? 'arterial puncture still recorded after withdrawal; high-pressure injection recorded' : `kept ${kept}, psi ${r.pressurePsi}, wired ${wired}` };
    },
  },
  {
    id: 'injectate-deposits-stay', finding: 'F32', status: 'fixed',
    run: () => {
      const h = new NeedleHistory();
      const at = new THREE.Vector3(0.01, 0, 0);
      h.inject(5, at, 'tissue', 0);
      // The needle moves 15 mm away; the deposit must stay at the injection site.
      const moved = new THREE.Vector3(0.025, 0, 0);
      const stays = h.insideDeposit(at) && !h.insideDeposit(moved) && h.deposits[0].center.equals(at);
      // Into the artery: recorded, nothing deposited.
      const iv = h.inject(2, moved, 'artery', 1);
      const teleports = /laCenter = tip\.clone\(\)/.test(src('src/modules/m6-ultrasound-cardiac/SonoLab.tsx'));
      const ok = stays && !iv.deposited && h.has('intravascularInjection') && h.deposits.length === 1 && !teleports;
      return { ok, detail: ok ? 'deposit fixed at the injection site; intravascular injection recorded, not drawn' : `stays ${stays}, iv deposited ${iv.deposited}, teleports ${teleports}` };
    },
  },

  // ── M8 ───────────────────────────────────────────────────────────────────
  {
    id: 'm8-steady-state-labelled', finding: 'F09', status: 'fixed',
    run: () => {
      const s = src('src/modules/m8-bronchoscopy-dlt/BronchoscopyDltModule.tsx');
      const ok = s.includes('Valeurs à l’équilibre') && s.includes('n’est pas simulé');
      return { ok, detail: ok ? 'screen states these are steady-state values with no time course' : 'steady-state limit not stated' };
    },
  },
  {
    id: 'm8-ventilation-coupled', finding: 'F09', status: 'fixed',
    run: () => {
      const map = JSON.parse(src('public/models/anatomy/airway-map.json'));
      const sum = (Object.values(map.lobeHullVolume) as number[]).reduce((a, b) => a + b, 0);
      const shares = Object.fromEntries(Object.entries(map.lobeHullVolume).map(([k, v]) => [k, (v as number) / sum])) as never;
      const inp: D.DltInputs = { anatomy: 'male', heightCm: 170, size: 37, depthCm: 29, side: 'left', lateral: false, migrationMm: 6.3, upSide: 'right', bronchialCuffMl: 1.5, clamp: 'none', vtMl: 450, rr: 12, peep: 5, fio2: 1, hpv: 0.5 };
      const lo = D.evaluateDlt({ ...inp, rr: 4, vtMl: 150 }, map, shares).gas;
      const hi = D.evaluateDlt({ ...inp, rr: 30, vtMl: 900 }, map, shares).gas;
      const same = JSON.stringify(lo) === JSON.stringify(hi);
      return { ok: !same, detail: same ? 'gas identical at RR/Vt 4/150 and 30/900' : 'gas responds to ventilation' };
    },
  },

  // ── M9 crises ────────────────────────────────────────────────────────────
  {
    id: 'no-click-rosc', finding: 'F02', status: 'fixed',
    run: () => {
      // Five clicks in 0 s, then the whole scenario: three stacked shocks are one cycle, so never ROSC.
      let r = startRun(ARREST);
      for (const id of ['pads', 'cpr', 'shock', 'shock', 'shock']) r = doAction(ARREST, r, id);
      let rosc = false;
      while (!r.ended) { r = stepRun(ARREST, r, 0.5, 80); if (r.vitals.rhythm === 'ROSC') rosc = true; }
      return { ok: !rosc, detail: rosc ? `ROSC after instant clicks (t=${r.tSec}s)` : `rapid clicks: still ${r.vitals.rhythm} at ${r.tSec}s` };
    },
  },
  {
    id: 'reversed-order-penalised', finding: 'F03', status: 'fixed',
    run: () => {
      // Reversed order at the same timestamp must score 0; guideline order must score 1.
      let rev = startRun(ARREST);
      for (const a of [...ARREST.actions.filter((x) => x.critical)].reverse()) rev = doAction(ARREST, rev, a.id);
      let fwd = startRun(ARREST);
      for (const a of ARREST.actions.filter((x) => x.critical)) fwd = doAction(ARREST, fwd, a.id);
      const dr = buildDebrief(ARREST, rev).orderScore;
      const df = buildDebrief(ARREST, fwd).orderScore;
      return { ok: dr === 0 && df === 1, detail: `reversed = ${dr}, guideline order = ${df}` };
    },
  },
  {
    id: 'mh-trigger-matters', finding: 'F04', status: 'fixed',
    run: () => {
      let r = startRun(MH);
      r = doAction(MH, r, 'dantrolene');
      for (let i = 0; i < 360; i++) r = stepRun(MH, r, 0.5, 70);
      const v = r.vitals as unknown as { hr: number; etco2: number };
      const normal = v.hr < 100 && v.etco2 < 50;
      return { ok: !normal, detail: `dantrolene only, trigger on, 180 s: HR ${v.hr?.toFixed?.(0)}, EtCO2 ${v.etco2?.toFixed?.(0)}` };
    },
  },
  {
    id: 'mh-arrest-is-final', finding: 'ChatGPT review 2026-12-03', status: 'fixed',
    run: () => {
      // No dantrolene before the 9-min arrest; trigger removed and dantrolene given afterwards must not restart the heart.
      let r = startRun(MH);
      for (let i = 0; i < 1100; i++) r = stepRun(MH, r, 0.5, 70);
      r = doAction(MH, r, 'trigger');
      r = doAction(MH, r, 'dantrolene');
      for (let i = 0; i < 400; i++) r = stepRun(MH, r, 0.5, 70);
      const v = r.vitals as unknown as { hr: number; rhythm?: string };
      return { ok: v.hr < 20, detail: `late treatment after arrest, 200 s later: HR ${v.hr?.toFixed?.(0)} ${v.rhythm ?? ''}` };
    },
  },
  {
    id: 'arrest-is-final-last-bleeding-pph', finding: 'Antigravity audit 2026-12-04 C2', status: 'fixed',
    run: () => {
      // Let each scenario reach its arrest with nothing done, then give every treatment: the heart must not restart
      // (these scenarios have no CPR or defibrillation).
      const out: string[] = [];
      let ok = true;
      for (const id of ['last', 'bleeding', 'pph']) {
        const p = CRISES.find((c) => c.id === id)!;
        let r = startRun(p);
        while (r.tSec < 380 && !r.ended) r = stepRun(p, r, 0.5, 70);
        const arrested = ['VF', 'PEA', 'asystole'].includes(String((r.vitals as unknown as { rhythm: string }).rhythm));
        for (const a of p.actions) r = doAction(p, r, a.id);
        const end = Math.min(r.tSec + 150, p.durationSec - 1);
        while (r.tSec < end && !r.ended) r = stepRun(p, r, 0.5, 70);
        const v = r.vitals as unknown as { hr: number; rhythm: string };
        const still = v.hr < 20;
        ok = ok && arrested && still;
        out.push(`${id}: ${arrested ? 'arrest' : 'NO ARREST'} → ${v.rhythm} HR ${v.hr.toFixed(0)}`);
      }
      return { ok, detail: out.join('; ') };
    },
  },
  {
    id: 'adrenaline-dilution-has-unit', finding: 'Antigravity audit 2026-12-04 C3', status: 'fixed',
    run: () => {
      const t = DRUG_CARDS.find((d) => d.id === 'adrenaline')?.compare?.text ?? '';
      const bare = /soit 0,1 mg(?!\/mL)/.test(t);
      return { ok: !bare && t.includes('0,1 mg/mL'), detail: bare ? 'concentration written without /mL' : 'dilution written as 0,1 mg/mL' };
    },
  },
  {
    id: 'lipid-infusion-rate-unit', finding: 'Antigravity audit 2026-12-04 C4', status: 'fixed',
    run: () => {
      const a = CRISES.find((c) => c.id === 'last')!.actions.find((x) => x.id === 'lipidInfusion')!;
      const light = formatDose(a.dose, 60, (x) => x.fr) ?? '';
      const heavy = formatDose(a.dose, 80, (x) => x.fr) ?? '';
      return { ok: light.startsWith('15 mL/min') && heavy.startsWith('250 mL '), detail: `60 kg « ${light.slice(0, 20)}… », 80 kg « ${heavy.slice(0, 20)}… »` };
    },
  },
  {
    id: 'la-weight-limit-under-source-ceiling', finding: 'Claude audit 2026-12-04 M2', status: 'fixed',
    run: () => {
      const r = appliedLimit('ropivacaine', 'bloc', { weightKg: 120, pregnant: false });
      return { ok: r.mg <= 200, detail: `ropivacaine block at 120 kg: ${r.mg} mg (review ceiling 200 mg)` };
    },
  },
  {
    id: 'no-clinical-review-claim', finding: 'Claude audit 2026-12-04 M8', status: 'fixed',
    run: () => {
      const src = readFileSync('src/components/ReviewPanel.tsx', 'utf8');
      const bad = /relecture clinique en cours|révision clinique en cours|clinical review in progress/.test(src);
      return { ok: !bad, detail: bad ? 'banner says a clinical review is under way' : 'banner states no clinician review yet' };
    },
  },
  {
    id: 'order-not-judged-without-pairs', finding: 'ChatGPT review 2026-12-03', status: 'fixed',
    run: () => {
      // Doing nothing (or a single key step) must not show « ordre 100 % ».
      const none = buildDebrief(ARREST, startRun(ARREST));
      return { ok: none.orderPairs === 0 && none.orderScore === 0, detail: `no action: pairs ${none.orderPairs}, score ${none.orderScore}` };
    },
  },
  {
    id: 'distractors-have-consequences', finding: 'M9 probe', status: 'fixed',
    run: () => {
      // MH: turning sevoflurane down instead of removing it leaves the crisis running even with dantrolene.
      let good = startRun(MH), bad = startRun(MH);
      good = doAction(MH, good, 'trigger'); good = doAction(MH, good, 'dantrolene');
      bad = doAction(MH, bad, 'lowerSevo'); bad = doAction(MH, bad, 'dantrolene');
      for (let i = 0; i < 360; i++) { good = stepRun(MH, good, 0.5, 70); bad = stepRun(MH, bad, 0.5, 70); }
      const g = good.vitals.etco2, b = bad.vitals.etco2;
      // Arrest: adrenaline before the first shock is flagged in the debrief.
      let ar = startRun(ARREST);
      ar = doAction(ARREST, ar, 'adrenalineFirst');
      const flagged = buildDebrief(ARREST, ar).timingIssues.some((t) => t.id === 'adrenalineFirst');
      return { ok: b > g + 15 && flagged, detail: `MH EtCO2 trigger removed ${g.toFixed(0)} vs lowered ${b.toFixed(0)}; arrest adrenaline-first flagged: ${flagged}` };
    },
  },

  // ── M10 ──────────────────────────────────────────────────────────────────
  {
    id: 'unanswered-is-unknown', finding: 'F36', status: 'fixed',
    run: () => {
      const leaks = SCORES.filter((s) => scoreTotal(s, undefined) !== null || bandForPicks(s, undefined) !== undefined || bandForPicks(s, {}) !== undefined);
      // Partially answered: still no band.
      const partial = SCORES.filter((s) => s.items.length > 1 && bandForPicks(s, { [s.items[0].id]: 0 }) !== undefined);
      return { ok: leaks.length === 0 && partial.length === 0, detail: leaks.length || partial.length ? `band shown without full answers: ${[...leaks, ...partial].map((s) => s.id).join(',')}` : 'no total or band until every item is answered' };
    },
  },
  {
    id: 'stale-answer-index-is-unknown', finding: 'F36', status: 'fixed',
    run: () => {
      // A saved answer that points to no option (old data, options changed) must not count as 0 points.
      const leaks = SCORES.filter((s) => {
        const picks = Object.fromEntries(s.items.map((it) => [it.id, 0]));
        picks[s.items[0].id] = 99;
        return scoreTotal(s, picks) !== null || bandForPicks(s, picks) !== undefined;
      });
      return { ok: leaks.length === 0, detail: leaks.length ? `invalid index scored on ${leaks.map((s) => s.id).join(',')}` : 'an answer with no matching option is unanswered' };
    },
  },
  {
    id: 'case-marking-unanswered-wrong', finding: 'F36', status: 'fixed',
    run: () => {
      // An empty answer sheet must score 0 on every case (before: unanswered counted as correct when the key was option 0).
      const bad = CASES.filter((c) => Object.values(c.answers).some((items) => Object.values(items).some((idx) => itemCorrect(idx, undefined))));
      return { ok: bad.length === 0, detail: bad.length ? `empty sheet scores points on ${bad.map((c) => c.id).join(',')}` : 'empty answer sheet scores 0' };
    },
  },
  {
    id: 'fasting-meal-types', finding: 'F37', status: 'fixed',
    run: () => {
      const adult = FASTING.filter((f) => f.population === 'adult');
      const fatty = adult.find((f) => f.id === 'adultFatty');
      const nonClear = adult.find((f) => f.id === 'adultNonClear');
      const claim = CLAIMS.find((c) => c.id === 'm10-fasting-adult-2026');
      const ok = !!fatty && fatty.hours === 8 && !!nonClear && nonClear.hours === 6 && claim?.status === 'sourced' && /70130/.test(claim.source ?? '');
      return { ok, detail: ok ? 'light 6 h / large-fatty 8 h / non-clear 6 h / clear 2 h, Rüggeberg 2026' : 'single generic adult solid rule' };
    },
  },
];

let failures = 0;
let open = 0;
for (const c of CASES_LIST) {
  let res: { ok: boolean; detail: string };
  try {
    res = c.run();
  } catch (e) {
    res = { ok: false, detail: `threw: ${(e as Error).message}` };
  }
  let tag: string;
  if (c.status === 'fixed') {
    tag = res.ok ? 'PASS' : 'FAIL';
    if (!res.ok) failures++;
  } else if (res.ok) {
    tag = 'FAIL';
    failures++;
    res.detail = `now passes — mark '${c.id}' as fixed in scripts/adversarial/run.ts (${res.detail})`;
  } else {
    tag = 'KNOWN-OPEN';
    open++;
    res.detail = `${res.detail} → ${c.plannedIn}`;
  }
  console.log(`${tag.padEnd(10)} ${c.finding.padEnd(9)} ${c.id.padEnd(32)} ${res.detail}`);
}
const fixed = CASES_LIST.filter((c) => c.status === 'fixed').length;
console.log(`\n${fixed} fixed checks, ${open} known-open defects scheduled, ${failures} failure(s).`);
if (failures > 0) process.exit(1);
