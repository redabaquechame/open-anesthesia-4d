import { useEffect, useRef, useState } from 'react';
import { SimClock, bindPageVisibility, makeFrameDriver } from '../../sim/simClock';
import { SimSpeedControl } from '../../components/SimSpeedControl';
import { NMJ_STEP_SEC, REFERENCE_ADULT, deepBlockDrill, freshNmj, giveRocuroniumDose, giveSugammadexDose, readNmj, stepNmj, type NmjPatient, type NmjSim } from './nmjDynamics';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { AlertTriangle, RotateCcw, Syringe, Zap } from 'lucide-react';
import { createTieredRenderer, disposeSceneResources } from '../../engine/createTieredRenderer';
import type { LocaleCode } from '../../standards/clinicalStandards';

interface NmjState {
  elapsedSec: number;
  rocuroniumPlasmaNorm: number; // 0..2
  sugammadexConc: number;
  eyelidTwitches: number[]; // 4 twitch heights 0..1
  thumbTwitches: number[];
  eyelidTofRatio: number;
  thumbTofRatio: number;
  ptcCount: number;
  ptcCooldownSec: number;
  feedbackBanner: string;
}

export function NmjTofModule({ locale }: { locale: LocaleCode }) {
  const fr = locale !== 'en-INT';
  const L = (f: string, e: string) => (fr ? f : e);
  // Display-only decimal separator for French text (values themselves are unchanged)
  const dec = (s: string) => (fr ? s.replace('.', ',') : s);
  const baselineBanner = L(
    'Transmission neuromusculaire de base intacte (rapport T4/T1 1,00).',
    'Baseline neuromuscular transmission intact (TOF Ratio 1.00).'
  );
  const [avatarWeightKg, setAvatarWeightKg] = useState(REFERENCE_ADULT.weightKg);
  const [renalFailure, setRenalFailure] = useState(false);
  /** The simulated patient: the paper's adult, with the weight and renal function chosen here. */
  const patientFor = (weightKg: number, renal: boolean): NmjPatient => ({ ...REFERENCE_ADULT, weightKg, crclMlMin: renal ? 20 : REFERENCE_ADULT.crclMlMin });
  const [speedX, setSpeedX] = useState(10);
  const [state, setState] = useState<NmjState>({
    elapsedSec: 0,
    rocuroniumPlasmaNorm: 0,
    sugammadexConc: 0,
    eyelidTwitches: [1, 1, 1, 1],
    thumbTwitches: [1, 1, 1, 1],
    eyelidTofRatio: 1.0,
    thumbTofRatio: 1.0,
    ptcCount: 15,
    ptcCooldownSec: 0,
    feedbackBanner: baselineBanner,
  });

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const simRef = useRef<NmjSim>(freshNmj(baselineBanner));
  const [paused, setPaused] = useState(false);
  const clockRef = useRef(new SimClock({ stepSec: NMJ_STEP_SEC, speed: speedX }));
  clockRef.current.speed = speedX;
  clockRef.current.paused = paused;

  useEffect(() => {
    if (!viewportRef.current) return;
    const container = viewportRef.current;
    const canvas = document.createElement('canvas');
    canvas.className = 'block w-full h-full outline-none';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070b14');
    const camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.1, 80);
    camera.position.set(0, 2.2, 7.2);

    let disposed = false;
    let rafId: number | null = null;
    let controls: OrbitControls | null = null;
    let handleDispose: (() => void) | null = null;
    let ro: ResizeObserver | null = null;
    let unbindVisibility: (() => void) | null = null;

    // 4D Cellular Neuromuscular Junction
    const preSyn = new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 24, 16, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.4, transparent: true, opacity: 0.78 })
    );
    preSyn.position.set(0, 2.55, 0);
    scene.add(preSyn);

    const postMembrane = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 0.42, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.55 })
    );
    postMembrane.position.set(0, -1.6, 0);
    scene.add(postMembrane);

    // Capillary = plasma compartment. Sugammadex captures rocuronium in plasma (the model binds rocPlasma);
    // the falling free plasma concentration then draws rocuronium out of the junction (Kleijn 2011, BRIDION label §12.1).
    const capillary = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 3.4, 20, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })
    );
    capillary.rotation.x = Math.PI / 2;
    capillary.position.set(3.55, -0.6, 0);
    scene.add(capillary);

    // 10 Nicotinic AChR pentameric channels across the motor endplate
    const receptorMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const x = -2.25 + i * 0.5;
      const rec = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.17, 0.52, 12),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4 })
      );
      rec.position.set(x, -1.25, (i % 2 === 0 ? 0.35 : -0.35));
      scene.add(rec);
      receptorMeshes.push(rec);
    }

    // Instanced ACh (emerald), Rocuronium (crimson), and Sugammadex cyclodextrin rings (gold)
    const achCount = 60;
    const rocCount = 50;
    const sugaCount = 30;

    const achMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.06, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0x34d399 }),
      achCount
    );
    const rocMesh = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.09, 0),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.5 }),
      rocCount
    );
    const sugaMesh = new THREE.InstancedMesh(
      new THREE.TorusGeometry(0.14, 0.04, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.55 }),
      sugaCount
    );
    scene.add(achMesh, rocMesh, sugaMesh);

    createTieredRenderer(canvas).then((handle) => {
      if (disposed) {
        handle.dispose();
        return;
      }
      handleDispose = handle.dispose;
      controls = new OrbitControls(camera, canvas);
      controls.enableDamping = true;

      scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.05));
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(4, 7, 5);
      scene.add(key);

      const resize = () => {
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        handle.renderer.setSize(w, h, false);
      };
      resize();
      ro = new ResizeObserver(resize);
      ro.observe(container);

      const dummy = new THREE.Object3D();
      const driver = makeFrameDriver(clockRef.current);
      unbindVisibility = bindPageVisibility([clockRef.current]);
      let lastUi = performance.now();
      let uiAcc = 0;

      const loop = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(loop);
        const now = performance.now();
        // Physics on the shared clock: fixed simulated steps, independent of the frame rate.
        const steps = driver.frame(now);
        const s = simRef.current;
        for (let k = 0; k < steps; k++) stepNmj(s, clockRef.current.stepSec);
        const dtWall = Math.min((now - lastUi) / 1000, 1);
        lastUi = now;

        // Update 3D Cellular Receptors & Molecules
        const live = readNmj(s);
        const blockedCount = Math.round(live.occupancy * receptorMeshes.length);
        receptorMeshes.forEach((m, idx) => {
          const mat = m.material as THREE.MeshStandardMaterial;
          if (idx < blockedCount) {
            mat.color.set(0xf43f5e);
            mat.emissive.set(0xbe123c);
          } else {
            mat.color.set(0x38bdf8);
            mat.emissive.set(0x0284c7);
          }
        });

        for (let i = 0; i < achCount; i++) {
          const ph = ((now * 0.0008 + i / achCount) % 1);
          dummy.position.set(Math.sin(i * 1.7) * 2.1, 0.7 - ph * 1.9, Math.cos(i * 2.3) * 0.9);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          achMesh.setMatrixAt(i, dummy.matrix);
        }
        achMesh.instanceMatrix.needsUpdate = true;

        // Display scales only: 8 µmol/L of rocuronium or 20 µmol/L of sugammadex fill the view.
        const visibleRoc = Math.round(Math.min(1, live.rocPlasma / 8) * rocCount);
        for (let i = 0; i < rocCount; i++) {
          if (i < visibleRoc) {
            const targetRec = receptorMeshes[i % receptorMeshes.length];
            const hover = i < blockedCount * 3 ? 0 : Math.sin(now * 0.002 + i) * 0.6 + 0.7;
            dummy.position.set(
              targetRec.position.x + Math.sin(i) * 0.15,
              -0.95 + hover,
              targetRec.position.z + Math.cos(i) * 0.15
            );
            dummy.scale.setScalar(1);
          } else {
            dummy.scale.setScalar(0.0001);
          }
          dummy.updateMatrix();
          rocMesh.setMatrixAt(i, dummy.matrix);
        }
        rocMesh.instanceMatrix.needsUpdate = true;

        const visibleSuga = Math.round(Math.min(1, live.sugaPlasma / 20) * sugaCount);
        for (let i = 0; i < sugaCount; i++) {
          if (i < visibleSuga) {
            // Inside the capillary (plasma), not in the synaptic cleft.
            dummy.position.set(
              3.55 + Math.sin(now * 0.0015 + i * 0.9) * 0.3,
              -0.6 + Math.cos(now * 0.002 + i) * 0.3,
              ((i * 0.37 + now * 0.0004) % 3.0) - 1.5
            );
            dummy.rotation.set(now * 0.002 + i, now * 0.001, 0);
            dummy.scale.setScalar(1);
          } else {
            dummy.scale.setScalar(0.0001);
          }
          dummy.updateMatrix();
          sugaMesh.setMatrixAt(i, dummy.matrix);
        }
        sugaMesh.instanceMatrix.needsUpdate = true;

        uiAcc += dtWall;
        if (uiAcc > 0.15) {
          uiAcc = 0;
          const r = readNmj(s);
          setState({
            elapsedSec: s.tSec,
            rocuroniumPlasmaNorm: r.rocPlasma,
            sugammadexConc: r.sugaPlasma,
            eyelidTwitches: r.brow.twitches,
            thumbTwitches: r.thumb.twitches,
            eyelidTofRatio: r.brow.ratio,
            thumbTofRatio: r.thumb.ratio,
            ptcCount: r.ptc,
            ptcCooldownSec: s.ptcCooldown,
            feedbackBanner: s.banner,
          });
        }

        controls?.update();
        handle.renderer.render(scene, camera);
      };
      loop();
    });

    return () => {
      disposed = true;
      unbindVisibility?.();
      ro?.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
      controls?.dispose();
      disposeSceneResources(scene);
      handleDispose?.();
      canvas.remove();
    };
  }, []);

  // A different patient is a new simulation: drug amounts cannot move from one body to another.
  useEffect(() => {
    const next = patientFor(avatarWeightKg, renalFailure);
    const cur = simRef.current.patient;
    if (cur.weightKg === next.weightKg && cur.crclMlMin === next.crclMlMin) return;
    simRef.current = freshNmj(
      L(`Patient modifié (${next.weightKg} kg, clairance ${next.crclMlMin} mL/min) : simulation remise à zéro.`, `Patient changed (${next.weightKg} kg, clearance ${next.crclMlMin} mL/min): simulation restarted.`),
      next,
    );
    clockRef.current.reset();
  }, [avatarWeightKg, renalFailure]);

  const giveRocuronium = (doseMgKg: number) => {
    const s = simRef.current;
    giveRocuroniumDose(s, doseMgKg);
    s.banner = L(
      `Rocuronium ${dec(String(doseMgKg))} mg/kg administré (avatar virtuel de ${avatarWeightKg} kg). Observez le muscle sourcilier (corrugator supercilii) atteindre le bloc avant l’adducteur du pouce (chronologie simulée).`,
      `Administered Rocuronium ${doseMgKg} mg/kg (virtual avatar ${avatarWeightKg} kg). Watch the corrugator supercilii reach block before the adductor pollicis (simulated timing).`
    );
  };

  const giveSugammadex = (doseMgKg: number, fixedVial200 = false) => {
    if (renalFailure) {
      simRef.current.banner = L(
        'Sugammadex NON RECOMMANDÉ en cas d’insuffisance rénale sévère (ClCr < 30 mL/min, selon le RCP). Le simulateur ne l’administre pas ici.',
        'Sugammadex is NOT RECOMMENDED in severe renal impairment (CrCl < 30 mL/min, per label). The simulator withholds it here.'
      );
      return;
    }
    const effectiveMgKg = fixedVial200 ? 200 / avatarWeightKg : doseMgKg;
    giveSugammadexDose(simRef.current, effectiveMgKg);
    simRef.current.banner = fixedVial200
      ? L(
          `Flacon fixe de 200 mg chez un patient de ${avatarWeightKg} kg, soit ${dec(effectiveMgKg.toFixed(1))} mg/kg. Comparez à la dose du RCP pour la profondeur du bloc, et suivez le TOF : un sous-dosage expose à une récupération incomplète et à la recurarisation.`,
          `Fixed 200 mg vial in a ${avatarWeightKg} kg patient, ${effectiveMgKg.toFixed(1)} mg/kg. Compare with the labelled dose for the depth of block and follow the TOF: underdosing risks incomplete recovery and recurarisation.`
        )
      : L(
          `Sugammadex ${doseMgKg} mg/kg : il forme un complexe avec le rocuronium dans le plasma (anneaux dorés dans le capillaire). La baisse du rocuronium libre plasmatique attire le rocuronium hors de la jonction, qui se libère des récepteurs. Objectif : rapport T4/T1 ≥ 0,90 à l’adducteur du pouce — condition nécessaire, pas suffisante, pour extuber.`,
          `Sugammadex ${doseMgKg} mg/kg forms a complex with rocuronium in plasma (gold rings in the capillary). The fall in free plasma rocuronium draws rocuronium out of the junction, freeing the receptors. Target: adductor pollicis TOF ratio ≥ 0.90 — necessary, not sufficient, before extubation.`
        );
  };

  const firePtc = () => {
    const s = simRef.current;
    const thumbCount = readNmj(s).thumb.count;
    if (thumbCount > 0) {
      s.banner = L(
        'Le compte post-tétanique (PTC) n’est utile que si le compte du train-de-quatre (TOF) est à 0. Si le compte TOF > 0, lisez plutôt le TOF.',
        'PTC is only needed when the TOF count is 0. With TOF count > 0, read the TOF instead.'
      );
      return;
    }
    if (s.ptcCooldown > 0) {
      s.banner = L(
        `La stimulation tétanique potentialise les réponses suivantes : les PTC doivent être espacés. Le standard de recherche GCRP 2023 les sépare d’au moins 2 min ; le simulateur utilise 2 min : ${Math.ceil(s.ptcCooldown)} s restantes.`,
        `Tetanic stimulation potentiates later responses, so PTCs need spacing. The GCRP 2023 research standard spaces them by at least 2 min; the simulator uses 2 min: ${Math.ceil(s.ptcCooldown)} s remaining.`
      );
      return;
    }
    s.ptcCooldown = 120; // GCRP 2023 Geneva revision, Table 4: ≥ 2 min between PTCs (claim m5-ptc-spacing)
    s.banner = L(
      `PTC réalisé. Posologie du RCP : bloc profond (PTC 1–2) → sugammadex 4 mg/kg ; réapparition de T2 → 2 mg/kg. PTC 0 = bloc intense.`,
      `PTC done. Label dosing: deep block (PTC 1–2) → sugammadex 4 mg/kg; reappearance of T2 → 2 mg/kg. PTC 0 = profound block.`
    );
  };

  const launchObeseUnderdosingDrill = () => {
    setAvatarWeightKg(135);
    setRenalFailure(false);
    simRef.current = deepBlockDrill(
      L(
        'EXERCICE DE SOUS-DOSAGE CHEZ L’OBÈSE (135 kg, 4 min après rocuronium 1,2 mg/kg, bloc intense) : donnez le flacon fixe de 200 mg sans monitorage, soit environ 1,5 mg/kg, et surveillez le TOF. La dose est très inférieure à celle du RCP : la récupération reste incomplète.',
        'OBESE UNDERDOSING DRILL (135 kg, 4 min after rocuronium 1.2 mg/kg, intense block): give the fixed 200 mg vial without monitoring, about 1.5 mg/kg, and watch the TOF. Far below the labelled dose: recovery stays incomplete.',
      ),
      135,
    );
    clockRef.current.reset();
  };

  // TOF ≥ 0.9 is ONE condition (neuromuscular recovery). It is never presented as an overall extubation verdict (audit F12):
  // the BRIDION label also requires adequate spontaneous respiration and a patent airway, which this module does not model.
  const thumbSafeToExtubate = state.thumbTofRatio >= 0.9;

  return (
    <main className="flex-1 max-w-[1600px] w-full mx-auto p-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
      <section className="lg:col-span-8 flex flex-col gap-3">
        <div className="bg-oa-canvas border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-3 py-2 bg-oa-surface2 border-b border-slate-800 flex flex-wrap justify-between items-center gap-2 text-xs">
            <span className="font-bold text-cyan-300">
              {L(
                'Jonction neuromusculaire 4D (ACh vert | rocuronium rouge | sugammadex or)',
                '4D Cellular Neuromuscular Junction (ACh Green | Rocuronium Red | Sugammadex Gold)'
              )}
            </span>
            <div className="flex items-center gap-1.5 font-mono text-[11px]">
              <SimSpeedControl fr={fr} speeds={[1, 10, 25]} speed={speedX} onSpeed={setSpeedX} paused={paused} onTogglePause={() => setPaused((x) => !x)} simTimeSec={state.elapsedSec} />
              <button onClick={() => { simRef.current = freshNmj(L('Retour à l’état de base.', 'Reset to baseline.')); clockRef.current.reset(); }} title={L('Réinitialiser', 'Reset')} aria-label={L('Réinitialiser', 'Reset')} className="h-7 px-2 rounded bg-slate-800 text-slate-200 cursor-pointer">
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
          <div ref={viewportRef} className="w-full h-[320px] sm:h-[360px] touch-none" />
          <div className="px-3 py-2 bg-slate-950 border-t border-slate-800 text-xs text-amber-200">
            {state.feedbackBanner}
          </div>
        </div>

        {/* Split-Screen Quantitative TOF Comparison: Sourcilier (Intubate) vs Adducteur du Pouce (Extubate) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-sky-300">{L('Face / muscle sourcilier (corrugator supercilii)', 'Facial / Corrugator Supercilii')}</span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-200">{L('INTUBATION UNIQUEMENT', 'INTUBATION ONLY')}</span>
            </div>
            <div className="flex items-end gap-3 h-24 bg-slate-950 rounded-lg p-3 border border-slate-800">
              {state.eyelidTwitches.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div className="w-full bg-sky-400 rounded-t transition-all" style={{ height: `${Math.max(4, h * 100)}%` }} />
                  <span className="text-[10px] font-mono text-slate-400 mt-1">T{i + 1}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-mono text-xs">
              <span>{L('Rapport T4/T1 : ', 'TOF Ratio: ')}<strong>{(state.eyelidTofRatio * 100).toFixed(0)}{L(' %', '%')}</strong></span>
              <span className="text-slate-400">{L('Installation plus rapide qu’au pouce', 'Faster onset than thumb')}</span>
            </div>
          </div>

          <div className={`bg-oa-surface border rounded-xl p-3 space-y-2 ${thumbSafeToExtubate ? 'border-emerald-500/40' : 'border-rose-500/50'}`}>
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-emerald-300">{L('Nerf ulnaire / adducteur du pouce', 'Ulnar / Adductor Pollicis')}</span>
              <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${thumbSafeToExtubate ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/25 text-rose-200'}`}>
                {thumbSafeToExtubate
                  ? L('RÉCUPÉRATION NEUROMUSCULAIRE : TOF ≥ 0,90', 'NEUROMUSCULAR RECOVERY: TOF ≥ 0.90')
                  : L('BLOC RÉSIDUEL — NE PAS EXTUBER', 'RESIDUAL BLOCK — DO NOT EXTUBATE')}
              </span>
            </div>
            {thumbSafeToExtubate && (
              <div className="text-[11px] text-slate-300 leading-snug">
                {L(
                  'Condition nécessaire, pas suffisante. Avant d’extuber, vérifier aussi : ventilation spontanée adéquate, voies aériennes perméables, état de conscience. Ce module ne simule que la jonction neuromusculaire.',
                  'Necessary, not sufficient. Before extubation also check: adequate spontaneous breathing, patent airway, level of consciousness. This module only simulates the neuromuscular junction.'
                )}
              </div>
            )}
            <div className="flex items-end gap-3 h-24 bg-slate-950 rounded-lg p-3 border border-slate-800">
              {state.thumbTwitches.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div className={`w-full rounded-t transition-all ${thumbSafeToExtubate ? 'bg-emerald-400' : 'bg-rose-400'}`} style={{ height: `${Math.max(4, h * 100)}%` }} />
                  <span className="text-[10px] font-mono text-slate-400 mt-1">T{i + 1}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-mono text-xs">
              <span>{L('Rapport T4/T1 : ', 'TOF Ratio: ')}<strong>{(state.thumbTofRatio * 100).toFixed(0)}{L(' %', '%')}</strong></span>
              <span className="text-slate-400">{L('PTC : ', 'PTC: ')}{state.ptcCount}</span>
            </div>
          </div>
        </div>
      </section>

      <aside className="lg:col-span-4 flex flex-col gap-3 text-xs">
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Syringe className="w-3.5 h-3.5" /> {L('1. Curares (agents bloquants neuromusculaires)', '1. Synthetic Neuromuscular Agents')}
          </h2>
          <label className="block">
            <div className="flex justify-between text-[11px]">
              <span>{L('Poids de l’avatar virtuel', 'Virtual Avatar Weight')}</span>
              <span className="font-mono text-cyan-300">{avatarWeightKg} kg</span>
            </div>
            <input type="range" min={45} max={150} step={5} value={avatarWeightKg}
              onChange={(e) => setAvatarWeightKg(Number(e.target.value))} className="w-full" />
          </label>
          <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer">
            <span>{L('Insuffisance rénale sévère (ClCr < 30)', 'Severe renal impairment (CrCl < 30)')}</span>
            <input type="checkbox" checked={renalFailure} onChange={(e) => setRenalFailure(e.target.checked)} />
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <button onClick={() => giveRocuronium(0.6)} className="py-2 px-2 rounded-lg bg-rose-600/80 hover:bg-rose-500 text-white font-semibold cursor-pointer">
              {L('Rocuronium 0,6 mg/kg', 'Rocuronium 0.6 mg/kg')}
            </button>
            <button onClick={() => giveRocuronium(1.2)} className="py-2 px-2 rounded-lg bg-rose-700 hover:bg-rose-600 text-white font-semibold cursor-pointer">
              {L('Rocuronium 1,2 (ISR)', 'Rocuronium 1.2 (RSI)')}
            </button>
          </div>
        </div>

        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" /> {L('2. Stimulation quantitative et sugammadex', '2. Quantitative Stimulation & Sugammadex')}
          </h2>
          <button onClick={firePtc} className="w-full py-1.5 rounded-lg bg-slate-900 border border-cyan-500/40 text-cyan-200 hover:bg-slate-800 cursor-pointer">
            {L('Lancer un compte post-tétanique (PTC)', 'Trigger Post-Tetanic Count (PTC)')}{' '}
            {state.ptcCooldownSec > 0
              ? L(`[Attendre ${Math.ceil(state.ptcCooldownSec)} s]`, `[Wait ${Math.ceil(state.ptcCooldownSec)}s]`)
              : ''}
          </button>
          <div className="grid grid-cols-3 gap-1.5">
            <button onClick={() => giveSugammadex(2)} className="py-1.5 rounded-lg bg-amber-600/80 hover:bg-amber-500 text-white font-semibold cursor-pointer">
              {L('2 mg/kg (retour de T2)', '2 mg/kg (T2 back)')}
            </button>
            <button onClick={() => giveSugammadex(4)} className="py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold cursor-pointer">
              4 mg/kg (PTC 1–2)
            </button>
            <button onClick={() => giveSugammadex(16)} className="py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold cursor-pointer">
              {L('16 mg/kg (immédiat)', '16 mg/kg (immediate)')}
            </button>
          </div>
          <button onClick={() => giveSugammadex(0, true)} className="w-full py-1.5 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-200 hover:bg-rose-900/60 cursor-pointer">
            {L('Flacon fixe de 200 mg sans monitorage (piège du sous-dosage)', 'Unmonitored Fixed 200 mg Vial (Underdosing Trap)')}
          </button>
          <button onClick={launchObeseUnderdosingDrill} className="w-full py-2 rounded-lg bg-purple-950/60 border border-purple-400/40 text-purple-200 font-semibold flex items-center justify-center gap-1.5 cursor-pointer">
            <AlertTriangle className="w-3.5 h-3.5" /> {L('Charger l’exercice de sous-dosage chez l’obèse (135 kg)', 'Load Obese Underdosing Drill (135 kg)')}
          </button>
        </div>
      </aside>
    </main>
  );
}

