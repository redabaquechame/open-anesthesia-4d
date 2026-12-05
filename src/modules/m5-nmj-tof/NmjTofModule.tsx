import { useEffect, useRef, useState } from 'react';
import { SimClock, bindPageVisibility, makeFrameDriver } from '../../sim/simClock';
import { SimSpeedControl } from '../../components/SimSpeedControl';
import { NMJ_STEP_SEC, REFERENCE_ADULT, deepBlockDrill, freshNmj, giveRocuroniumDose, giveSugammadexDose, readNmj, stepNmj, type NmjPatient, type NmjSim } from './nmjDynamics';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { AlertTriangle, RotateCcw, Syringe, Zap } from 'lucide-react';
import { CSS2DObject, CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { createTieredRenderer, disposeSceneResources } from '../../engine/createTieredRenderer';
import { createLabel } from '../../engine/labels';
import type { LocaleCode } from '../../standards/clinicalStandards';

/** Parts named in the junction schematic, in label order (3D labels on wide screens, numbered legend on phones). */
const NMJ_PART_NAMES: ReadonlyArray<readonly [fr: string, en: string]> = [
  ['Terminaison nerveuse motrice', 'Motor nerve terminal'],
  ['Vésicules d’ACh', 'ACh vesicles'],
  ['Fente synaptique', 'Synaptic cleft'],
  ['Récepteurs nicotiniques', 'Nicotinic receptors'],
  ['Plis jonctionnels', 'Junctional folds'],
  ['Fibre musculaire', 'Muscle fibre'],
  ['Capillaire (plasma)', 'Capillary (plasma)'],
];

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
  const [compactLabels, setCompactLabels] = useState(false);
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

    // Labelled SCHEMATIC of the neuromuscular junction (not to scale: cleft and folds are enlarged).
    // Geometry only; every number below is a scene coordinate, not a clinical value.
    const TERMINAL_BOTTOM_Y = 0.45; // presynaptic membrane facing the cleft
    const CREST_Y = -0.55; // top of the junctional-fold crests (postsynaptic membrane)
    const FOLD_BOTTOM_Y = -1.4;
    const MUSCLE_BOTTOM_Y = -2.0;
    const MUSCLE_HALF_X = 3.0;
    const MUSCLE_HALF_Z = 1.2;
    const CREST_X = [-2.0, -1.0, 0, 1.0, 2.0];
    const GROOVE_X = [-1.5, -0.5, 0.5, 1.5];
    const GROOVE_W = 0.24;
    const CAP_X = 4.0;
    const CAP_Y = -1.0;

    // Presynaptic motor nerve terminal (bouton): a lathe profile with a flat face toward the cleft, flattened in depth.
    const terminalMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.45, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false });
    const terminalProfile = [
      [0, TERMINAL_BOTTOM_Y], [1.55, TERMINAL_BOTTOM_Y], [1.95, 0.58], [2.18, 0.95], [2.2, 1.45],
      [2.0, 1.95], [1.5, 2.35], [0.85, 2.6], [0.38, 2.72],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const terminal = new THREE.Mesh(new THREE.LatheGeometry(terminalProfile, 40), terminalMat);
    terminal.scale.z = 0.6;
    scene.add(terminal);

    // Motor axon coming in from the upper left.
    const axonPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.3, 0), new THREE.Vector3(-0.15, 3.05, 0), new THREE.Vector3(-1.1, 3.55, 0), new THREE.Vector3(-3.0, 3.75, 0),
    ]);
    const axon = new THREE.Mesh(
      new THREE.TubeGeometry(axonPath, 40, 0.34, 14, false),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.45, transparent: true, opacity: 0.55, depthWrite: false })
    );
    scene.add(axon);

    // Synaptic vesicles (ACh stores) clustered near the membrane that faces the cleft. Static, schematic.
    const vesiclePositions: THREE.Vector3[] = [];
    for (let k = 0; k < 26; k++) {
      vesiclePositions.push(new THREE.Vector3(
        -1.65 + (k % 13) * (3.3 / 12) + (k >= 13 ? 0.12 : 0),
        0.66 + ((k * 7) % 3) * 0.14 + (k >= 13 ? 0.08 : 0),
        (k >= 13 ? -0.32 : 0.32) + (((k * 5) % 3) - 1) * 0.12,
      ));
    }
    const vesicleMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.12, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xa7f3d0, emissive: 0x059669, emissiveIntensity: 0.35, roughness: 0.3, transparent: true, opacity: 0.85 }),
      vesiclePositions.length
    );
    {
      const d = new THREE.Object3D();
      vesiclePositions.forEach((p, k) => {
        d.position.copy(p);
        d.updateMatrix();
        vesicleMesh.setMatrixAt(k, d.matrix);
      });
      vesicleMesh.instanceMatrix.needsUpdate = true;
    }
    scene.add(vesicleMesh);

    // Postsynaptic muscle fibre: an extruded profile whose top edge carries the junctional folds.
    const muscleShape = new THREE.Shape();
    muscleShape.moveTo(-MUSCLE_HALF_X, MUSCLE_BOTTOM_Y);
    muscleShape.lineTo(MUSCLE_HALF_X, MUSCLE_BOTTOM_Y);
    muscleShape.lineTo(MUSCLE_HALF_X, CREST_Y);
    for (const g of [...GROOVE_X].reverse()) {
      muscleShape.lineTo(g + GROOVE_W / 2, CREST_Y);
      muscleShape.lineTo(g + GROOVE_W / 2, FOLD_BOTTOM_Y + GROOVE_W / 2);
      muscleShape.absarc(g, FOLD_BOTTOM_Y + GROOVE_W / 2, GROOVE_W / 2, 0, -Math.PI, true);
      muscleShape.lineTo(g - GROOVE_W / 2, CREST_Y);
    }
    muscleShape.lineTo(-MUSCLE_HALF_X, CREST_Y);
    muscleShape.closePath();
    const muscleGeo = new THREE.ExtrudeGeometry(muscleShape, { depth: MUSCLE_HALF_Z * 2, bevelEnabled: false, curveSegments: 8 });
    muscleGeo.translate(0, 0, -MUSCLE_HALF_Z);
    const muscle = new THREE.Mesh(muscleGeo, new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.6 }));
    scene.add(muscle);

    // Capillary = plasma compartment. Sugammadex captures rocuronium in plasma (the model binds rocPlasma);
    // the falling free plasma concentration then draws rocuronium out of the junction (Kleijn 2011, BRIDION label §12.1).
    const capillary = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 3.0, 24, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })
    );
    capillary.rotation.x = Math.PI / 2;
    capillary.position.set(CAP_X, CAP_Y, 0);
    scene.add(capillary);

    // 10 nicotinic AChR channels clustered in pairs on the crests of the junctional folds, facing the terminal.
    const RECEPTOR_H = 0.3;
    const receptorMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const crest = CREST_X[Math.floor(i / 2)];
      const rec = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.15, RECEPTOR_H, 12),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4 })
      );
      rec.position.set(crest + (i % 2 === 0 ? -0.16 : 0.16), CREST_Y + RECEPTOR_H / 2, i % 2 === 0 ? 0.35 : -0.35);
      scene.add(rec);
      receptorMeshes.push(rec);
    }
    const receptorTopY = CREST_Y + RECEPTOR_H;

    // ── Labels (HTML via CSS2DRenderer). Wide view: names with leader lines; narrow view: numbered badges + legend below.
    const labelRenderer = new CSS2DRenderer();
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.inset = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    container.appendChild(labelRenderer.domElement);
    const labelRoot = new THREE.Group();
    scene.add(labelRoot);
    let labelsCompact: boolean | null = null;
    const buildLabels = (compact: boolean) => {
      if (labelsCompact === compact) return;
      labelsCompact = compact;
      disposeSceneResources(labelRoot);
      // Removing a CSS2DObject from its parent fires 'removed', which takes its element out of the DOM.
      const old: THREE.Object3D[] = [];
      labelRoot.traverse((o) => { if (o instanceof CSS2DObject) old.push(o); });
      old.forEach((o) => o.removeFromParent());
      labelRoot.clear();
      NMJ_LABELS.forEach((spec, idx) => {
        const anchor = new THREE.Vector3(...spec.anchor);
        const pos = new THREE.Vector3(...(compact ? spec.compactAt : spec.wideAt));
        const l = createLabel({
          anchor,
          offset: pos.sub(anchor),
          text: compact ? String(idx + 1) : L(...NMJ_PART_NAMES[idx]),
          sub: compact || !spec.subFr ? undefined : L(spec.subFr, spec.subEn ?? spec.subFr),
          color: spec.color,
          dotRadius: 0.06,
        });
        labelRoot.add(l.group);
      });
    };
    // Same order as NMJ_PART_NAMES.
    const NMJ_LABELS: Array<{ subFr?: string; subEn?: string; color: string; anchor: [number, number, number]; wideAt: [number, number, number]; compactAt: [number, number, number] }> = [
      { subFr: 'axone moteur en haut', subEn: 'motor axon above', color: '#60a5fa',
        anchor: [-2.15, 1.5, 0], wideAt: [-4.4, 2.6, 0], compactAt: [-3.0, 2.3, 0] },
      { color: '#6ee7b7',
        anchor: [vesiclePositions[11].x, vesiclePositions[11].y, vesiclePositions[11].z], wideAt: [5.6, 1.9, 0], compactAt: [3.0, 1.7, 0] },
      { color: '#e2e8f0',
        anchor: [-2.55, (TERMINAL_BOTTOM_Y + CREST_Y) / 2, 0.6], wideAt: [-4.4, 0.0, 0.6], compactAt: [-3.4, 0.0, 0.6] },
      { subFr: 'sur les crêtes des plis', subEn: 'on the fold crests', color: '#38bdf8',
        anchor: [receptorMeshes[8].position.x, receptorTopY, receptorMeshes[8].position.z], wideAt: [5.6, 0.45, 0.35], compactAt: [3.0, 0.45, 0.35] },
      { color: '#fda4af',
        anchor: [GROOVE_X[0], FOLD_BOTTOM_Y + 0.1, MUSCLE_HALF_Z], wideAt: [-4.4, -1.05, MUSCLE_HALF_Z], compactAt: [-3.4, -1.05, MUSCLE_HALF_Z] },
      { subFr: 'membrane postsynaptique', subEn: 'postsynaptic membrane', color: '#fb7185',
        anchor: [-2.5, -1.75, MUSCLE_HALF_Z], wideAt: [-4.4, -2.15, MUSCLE_HALF_Z], compactAt: [-3.4, -2.05, MUSCLE_HALF_Z] },
      { subFr: 'sugammadex', subEn: 'sugammadex', color: '#f87171',
        anchor: [CAP_X + 0.3, CAP_Y - 0.5, 1.1], wideAt: [6.0, -2.1, 1.1], compactAt: [4.2, -1.95, 0.6] },
    ];

    /** Keep every HTML label inside the viewport (narrow phones), via margin so it does not fight CSS2D's transform. */
    const keepLabelsInside = () => {
      const root = labelRenderer.domElement;
      const els = Array.from(root.children) as HTMLElement[];
      if (els.length === 0) return;
      const box = root.getBoundingClientRect();
      const pad = 4;
      const fit = (start: number, end: number, min: number, max: number) =>
        end - start > max - min || start < min ? min - start : end > max ? max - end : 0;
      const shifts = els.map((el) => {
        if (el.style.display === 'none') return null;
        const r = el.getBoundingClientRect();
        if (r.width === 0) return null;
        const left = r.left - Number(el.dataset.sx ?? 0);
        const top = r.top - Number(el.dataset.sy ?? 0);
        return { x: Math.round(fit(left, left + r.width, box.left + pad, box.right - pad)), y: Math.round(fit(top, top + r.height, box.top + pad, box.bottom - pad)) };
      });
      els.forEach((el, i) => {
        const s = shifts[i];
        if (!s) return;
        if (Number(el.dataset.sx ?? 0) !== s.x) { el.dataset.sx = String(s.x); el.style.marginLeft = s.x ? `${s.x}px` : ''; }
        if (Number(el.dataset.sy ?? 0) !== s.y) { el.dataset.sy = String(s.y); el.style.marginTop = s.y ? `${s.y}px` : ''; }
      });
    };

    /** Frame the whole schematic (and its labels) for the current aspect ratio. */
    const VIEW_TARGET = new THREE.Vector3(0.6, 0.95, 0);
    const VIEW_DIR = new THREE.Vector3(0, 0.22, 1).normalize();
    const frameCamera = (aspect: number, compact: boolean) => {
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const halfH = 3.95;
      const halfW = compact ? 4.9 : 6.6;
      const dist = Math.max(halfH / t, halfW / (t * aspect));
      camera.position.copy(VIEW_TARGET).addScaledVector(VIEW_DIR, dist);
      camera.lookAt(VIEW_TARGET);
      controls?.target.copy(VIEW_TARGET);
    };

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
      controls.target.copy(VIEW_TARGET);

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
        labelRenderer.setSize(w, h);
        const compact = w < 700;
        const modeChanged = labelsCompact !== compact;
        buildLabels(compact);
        if (modeChanged) setCompactLabels(compact);
        frameCamera(w / h, compact);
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

        // ACh: released at the presynaptic membrane, crosses the cleft toward the receptors on the fold crests.
        for (let i = 0; i < achCount; i++) {
          const ph = ((now * 0.0008 + i / achCount) % 1);
          dummy.position.set(
            CREST_X[i % CREST_X.length] + Math.sin(i * 1.7) * 0.32,
            TERMINAL_BOTTOM_Y - 0.04 - ph * (TERMINAL_BOTTOM_Y - 0.04 - receptorTopY),
            Math.cos(i * 2.3) * 0.55
          );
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
            // Bound: sits on the receptor top; free: drifts in the cleft (never into the terminal).
            const hover = i < blockedCount * 3 ? 0 : (Math.sin(now * 0.002 + i) + 1) * 0.26;
            dummy.position.set(
              targetRec.position.x + Math.sin(i) * 0.12,
              receptorTopY + 0.1 + hover,
              targetRec.position.z + Math.cos(i) * 0.12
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
              CAP_X + Math.sin(now * 0.0015 + i * 0.9) * 0.3,
              CAP_Y + Math.cos(now * 0.002 + i) * 0.3,
              ((i * 0.37 + now * 0.0004) % 2.8) - 1.4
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
        labelRenderer.render(scene, camera);
        keepLabelsInside();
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
      labelRenderer.domElement.remove();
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
          <div className="relative">
            <div ref={viewportRef} className="relative w-full h-[340px] sm:h-[380px] lg:h-[440px] touch-none" />
            <div className="absolute top-2 left-2 z-10 pointer-events-none rounded-md border border-amber-400/50 bg-slate-950/85 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
              {L('Schéma, pas à l’échelle', 'Schematic, not to scale')}
            </div>
          </div>
          {compactLabels && (
            <ol className="px-3 py-2 bg-slate-950 border-t border-slate-800 grid grid-cols-2 gap-x-3 gap-y-0.5 text-[11px] text-slate-300 list-none">
              {NMJ_PART_NAMES.map(([nameFr, nameEn], i) => (
                <li key={i}><span className="font-mono font-bold text-cyan-300">{i + 1}</span> {L(nameFr, nameEn)}</li>
              ))}
            </ol>
          )}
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

