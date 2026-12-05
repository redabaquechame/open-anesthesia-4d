import { useEffect, useRef, useState } from 'react';
import { SimClock, bindPageVisibility, makeFrameDriver } from '../../sim/simClock';
import { SimSpeedControl } from '../../components/SimSpeedControl';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { createLabel, type AnatomyLabel } from '../../engine/labels';
import { Leaf, RotateCcw, AlertTriangle, FastForward } from 'lucide-react';
import {
  createGlassChassisMaterial,
  createTieredRenderer,
  disposeSceneResources,
} from '../../engine/createTieredRenderer';
import {
  GWP_STANDARDS,
  VOLATILE_AGENTS,
  type GwpStandardId,
  type LocaleCode,
  type VolatileAgentId,
} from '../../standards/clinicalStandards';
import {
  VolatileKineticsKernel,
  type VolatileParams,
  type VolatileState,
} from '../../physics/volatileKineticsKernel';

const DEFAULT_VOLATILE: VolatileParams = {
  agent: 'sevoflurane',
  misfillVaporizerAs: null,
  weightKg: 70,
  fgfLpm: 1.0,
  vaporizerDialPct: 2.4,
  n2oPct: 0,
  cardiacOutputScale: 1.0,
  ventilationScale: 1.0,
  rightToLeftShuntFrac: 0.0,
  o2ConcentratorMode: false,
  gwpStandard: 'IPCC_AR6',
};

// ILLUSTRATIVE prices only (not sourced, not current market prices) — they exist to show how cost
// scales with fresh gas flow. Agents without a figure show "n/a".
const LIQUID_COST_PER_ML: Partial<Record<VolatileAgentId, { EUR: number; MAD: number; CAD: number; FCFA: number }>> = {
  sevoflurane: { EUR: 0.42, MAD: 4.5, CAD: 0.62, FCFA: 275 },
  desflurane: { EUR: 0.72, MAD: 7.8, CAD: 1.05, FCFA: 470 },
  isoflurane: { EUR: 0.18, MAD: 1.9, CAD: 0.26, FCFA: 120 },
  halothane: { EUR: 0.09, MAD: 1.0, CAD: 0.14, FCFA: 60 },
};

// Display-only French names / labels (the standards data keeps its English names).
const AGENT_NAME_FR: Partial<Record<VolatileAgentId, string>> = { sevoflurane: 'Sévoflurane' };
const GWP_LABEL_FR: Partial<Record<GwpStandardId, string>> = {
  IPCC_AR6: 'GIEC AR6 (selon le règl. UE 2024/573)',
  SULBAEK_ANDERSEN_2012: 'Sulbaek Andersen 2012 + N₂O AR4',
};
const WARNING_FR: Record<string, string> = {
  VAPORIZER_MISFILL_HEATED_DESFLURANE_VAPORIZER_NOT_MODELLED:
    'Erreur de remplissage : évaporateur chauffé à desflurane non modélisé',
  HYPOXIC_LOW_FLOW_FIO2: 'FiO₂ hypoxique en bas débit',
  CONCENTRATOR_ARGON_BUILDUP_FGF_UNDER_1L: 'Concentrateur d’O₂ : accumulation d’argon (DGF < 1 L/min)',
  EU_2024_573_DESFLURANE_RESTRICTED_FROM_JAN_2026: 'Règl. UE 2024/573 : desflurane restreint à partir de janv. 2026',
  SLOW_WASHOUT_TISSUE_RESERVOIR: 'Élimination lente : relargage par les réserves tissulaires',
};

/** Kernel warnings are English codes; in French, show a translation (the code stays in the tooltip). */
function warningText(w: string, fr: boolean): string {
  if (!fr) return w;
  if (WARNING_FR[w]) return WARNING_FR[w];
  const m = /^VAPORIZER_MISFILL: (.+) in (.+) vaporizer delivers ~([\d.]+)% = ([\d.]+) MAC \(dial implies ([\d.]+) MAC\)$/.exec(w);
  if (m) {
    return `Erreur de remplissage de l’évaporateur : ${m[1]} dans un évaporateur à ${m[2]} → ~${m[3]} % = ${m[4]} CAM (graduation : ${m[5]} CAM)`;
  }
  return w;
}

export function VolatileEcoModule({ locale }: { locale: LocaleCode }) {
  const fr = locale !== 'en-INT';
  const L = (f: string, e: string) => (fr ? f : e);
  const frRef = useRef(fr);
  frRef.current = fr;
  const agentName = (a: VolatileAgentId) => (fr ? AGENT_NAME_FR[a] ?? VOLATILE_AGENTS[a].name : VOLATILE_AGENTS[a].name);

  const [params, setParams] = useState<VolatileParams>(DEFAULT_VOLATILE);
  const [currency, setCurrency] = useState<'MAD' | 'EUR' | 'CAD' | 'FCFA'>('MAD');
  const [timeScale, setTimeScale] = useState<number>(12); // 12x speed => 1 min simulated every 5 s
  const [state, setState] = useState<VolatileState | null>(null);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const kernelRef = useRef(new VolatileKineticsKernel());
  const paramsRef = useRef(params);
  paramsRef.current = params;
  const [paused, setPaused] = useState(false);
  /** Shared clock: 0.5 s of simulated time per kernel step, speed shown in the header. */
  const clockRef = useRef(new SimClock({ stepSec: 0.5, speed: timeScale }));
  clockRef.current.speed = timeScale;
  clockRef.current.paused = paused;
  const historyRef = useRef<{ t: number; fd: number; fi: number; fa: number; brain: number; muscle: number }[]>([]);

  useEffect(() => {
    if (!viewportRef.current) return;
    const container = viewportRef.current;
    const canvas = document.createElement('canvas');
    canvas.className = 'block w-full h-full outline-none';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080d16');
    const camera = new THREE.PerspectiveCamera(40, 16 / 10, 0.1, 80);
    // Anterior view: the camera looks from +z, so the patient's right side is on the viewer's left (x < 0).
    const VIEW_TARGET = new THREE.Vector3(-0.05, 0.08, 0);
    camera.position.set(VIEW_TARGET.x, VIEW_TARGET.y + 0.25, 7.4);

    let disposed = false;
    let rafId: number | null = null;
    let controls: OrbitControls | null = null;
    let handleDispose: (() => void) | null = null;

    // HTML labels (one per compartment) drawn over the WebGL canvas.
    const labelRenderer = new CSS2DRenderer();
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.inset = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    container.appendChild(labelRenderer.domElement);
    const labels: { label: AnatomyLabel; fr: [string, string?]; en: [string, string?] }[] = [];
    let labelsFr = frRef.current;

    // Schematic body: a translucent skin outline with one glowing mesh group per compartment.
    const compMats: Record<string, THREE.MeshStandardMaterial> = {};
    const makeCompMat = (baseHex: number, opacity = 0.8) =>
      new THREE.MeshStandardMaterial({
        color: baseHex,
        emissive: 0xfacc15,
        emissiveIntensity: 0.05,
        roughness: 0.35,
        transparent: true,
        opacity,
      });

    const Y_UP = new THREE.Vector3(0, 1, 0);
    /** Lathe a profile of (radius, y) pairs; optional depth squash (z) so trunks are wider than deep. */
    const lathe = (pts: [number, number][], segments = 28, zScale = 1, phiStart = 0, phiLength = Math.PI * 2) => {
      const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segments, phiStart, phiLength);
      if (zScale !== 1) g.scale(1, 1, zScale);
      g.computeVertexNormals();
      return g;
    };
    /** A tapered, round-ended limb segment from a (radius r1) to b (radius r2). */
    const limbSegment = (a: THREE.Vector3, b: THREE.Vector3, r1: number, r2: number, mat: THREE.Material) => {
      const len = a.distanceTo(b);
      const pts: [number, number][] = [];
      for (let i = 0; i <= 4; i++) {
        const t = (i / 4) * (Math.PI / 2);
        pts.push([Math.sin(t) * r1, -Math.cos(t) * r1 * 0.7]);
      }
      pts.push([r1 * 0.98, len * 0.25], [(r1 + r2) / 2, len * 0.6], [r2, len]);
      for (let i = 1; i <= 4; i++) {
        const t = (i / 4) * (Math.PI / 2);
        pts.push([Math.cos(t) * r2, len + Math.sin(t) * r2 * 0.7]);
      }
      const mesh = new THREE.Mesh(lathe(pts, 16), mat);
      mesh.position.copy(a);
      mesh.quaternion.setFromUnitVectors(Y_UP, b.clone().sub(a).normalize());
      return mesh;
    };
    const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

    let heartMesh: THREE.Mesh;
    const lungs: { mesh: THREE.Mesh; base: THREE.Vector3 }[] = [];
    let ro: ResizeObserver | null = null;
    let unbindVisibility: (() => void) | null = null;

    createTieredRenderer(canvas).then((handle) => {
      if (disposed) {
        handle.dispose();
        return;
      }
      handleDispose = handle.dispose;
      controls = new OrbitControls(camera, canvas);
      controls.enableDamping = true;
      controls.target.copy(VIEW_TARGET);

      scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.95));
      const key = new THREE.DirectionalLight(0xffffff, 1.25);
      key.position.set(4, 6, 5);
      scene.add(key);

      // ── Skin outline (anterior view, standing): head, neck, trunk, arms, legs ──
      const skin = createGlassChassisMaterial(handle.budget, 0.24);
      // Trunk profile (half-width, height): crotch → hips → waist → chest → shoulders → neck base.
      const TRUNK: [number, number][] = [
        [0, -0.1], [0.3, -0.06], [0.4, 0.05], [0.41, 0.2], [0.36, 0.45], [0.37, 0.65],
        [0.43, 0.95], [0.47, 1.18], [0.44, 1.3], [0.3, 1.4], [0.12, 1.45], [0, 1.46],
      ];
      const TRUNK_DEPTH = 0.6;
      scene.add(new THREE.Mesh(lathe(TRUNK, 36, TRUNK_DEPTH), skin));
      const head = new THREE.Mesh(
        lathe([[0, 1.6], [0.1, 1.62], [0.15, 1.7], [0.18, 1.82], [0.19, 1.96], [0.17, 2.09], [0.11, 2.18], [0, 2.21]], 28, 1.18),
        skin
      );
      scene.add(head);
      scene.add(limbSegment(v(0, 1.38), v(0, 1.66), 0.095, 0.085, skin)); // neck
      for (const side of [-1, 1]) {
        // Arms hang slightly away from the trunk, palms forward.
        const shoulder = v(side * 0.5, 1.27);
        const elbow = v(side * 0.63, 0.46);
        const wrist = v(side * 0.69, -0.2, 0.04);
        scene.add(limbSegment(shoulder, elbow, 0.1, 0.075, skin));
        scene.add(limbSegment(elbow, wrist, 0.073, 0.05, skin));
        const hand = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), skin);
        hand.scale.set(0.055, 0.14, 0.03);
        hand.position.set(side * 0.71, -0.36, 0.05);
        scene.add(hand);
        // Legs
        const hip = v(side * 0.19, 0.02);
        const knee = v(side * 0.17, -1.08);
        const ankle = v(side * 0.15, -2.0);
        scene.add(limbSegment(hip, knee, 0.17, 0.1, skin));
        scene.add(limbSegment(knee, ankle, 0.1, 0.058, skin));
        const foot = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), skin);
        foot.scale.set(0.07, 0.045, 0.14);
        foot.position.set(side * 0.16, -2.1, 0.07);
        scene.add(foot);
      }

      // ── Brain (vessel-rich group) inside the skull ──
      compMats.brain = makeCompMat(0x64748b);
      const brain = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), compMats.brain);
      brain.scale.set(0.15, 0.12, 0.19);
      brain.position.set(0, 2.01, -0.01);
      scene.add(brain);

      // ── Lungs: right (viewer's left) larger, left narrower with room for the heart ──
      compMats.lungBlood = makeCompMat(0x475569, 0.72);
      // Apex on top, concave base sitting on the diaphragm dome.
      const lungGeo = lathe(
        [[0, -0.28], [0.15, -0.36], [0.24, -0.44], [0.28, -0.3], [0.27, 0], [0.22, 0.25], [0.13, 0.42], [0.04, 0.5], [0, 0.51]],
        24
      );
      const lungR = new THREE.Mesh(lungGeo, compMats.lungBlood);
      lungR.position.set(-0.21, 1.0, -0.02);
      const lungL = new THREE.Mesh(lungGeo, compMats.lungBlood);
      lungL.position.set(0.25, 0.99, -0.04);
      lungs.push({ mesh: lungR, base: v(0.64, 0.72, 0.52) }, { mesh: lungL, base: v(0.5, 0.68, 0.5) });
      for (const l of lungs) l.mesh.scale.copy(l.base);
      scene.add(lungR, lungL);

      // ── Heart: centre-left, base up and to the patient's right, apex down and to the patient's left ──
      compMats.heart = makeCompMat(0x9f1239, 0.88);
      heartMesh = new THREE.Mesh(
        lathe([[0, -0.2], [0.06, -0.16], [0.11, -0.07], [0.135, 0.03], [0.12, 0.11], [0.07, 0.165], [0, 0.18]], 20),
        compMats.heart
      );
      heartMesh.position.set(0.07, 0.86, 0.1);
      heartMesh.rotation.z = 0.64; // apex points down-left of the patient (viewer's right)
      heartMesh.scale.z = 0.8;
      scene.add(heartMesh);

      // ── Liver: wedge under the right hemidiaphragm, thick on the right, tapering to the left ──
      compMats.liver = makeCompMat(0x7c2d12, 0.6);
      const liverShape = new THREE.Shape();
      liverShape.moveTo(-0.4, 0.62);
      liverShape.quadraticCurveTo(-0.36, 0.78, -0.16, 0.79);
      liverShape.quadraticCurveTo(0.06, 0.78, 0.22, 0.66);
      liverShape.lineTo(0.2, 0.62);
      liverShape.quadraticCurveTo(-0.08, 0.52, -0.3, 0.44);
      liverShape.quadraticCurveTo(-0.41, 0.46, -0.4, 0.62);
      const liverGeo = new THREE.ExtrudeGeometry(liverShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
        curveSegments: 10,
      });
      liverGeo.translate(0, 0, -0.11);
      const liver = new THREE.Mesh(liverGeo, compMats.liver);
      liver.position.z = 0.05;
      scene.add(liver);

      // ── Kidneys: posterior, lower ribs / L1–L2, right slightly lower than left ──
      compMats.kidney = makeCompMat(0x6b21a8, 0.85);
      const kidneyGeo = new THREE.CapsuleGeometry(0.065, 0.13, 6, 12);
      kidneyGeo.scale(1, 1, 0.7);
      for (const [x, y, tilt] of [[-0.17, 0.56, -0.2], [0.17, 0.61, 0.2]] as const) {
        const k = new THREE.Mesh(kidneyGeo, compMats.kidney);
        k.position.set(x, y, -0.15);
        k.rotation.z = tilt; // upper poles lean towards the midline
        scene.add(k);
      }

      // ── Skeletal muscle: arms and legs, inside the skin outline ──
      compMats.muscle = makeCompMat(0x991b1b, 0.78);
      for (const side of [-1, 1]) {
        scene.add(limbSegment(v(side * 0.5, 1.22), v(side * 0.63, 0.47), 0.075, 0.055, compMats.muscle));
        scene.add(limbSegment(v(side * 0.63, 0.43), v(side * 0.69, -0.16, 0.04), 0.055, 0.032, compMats.muscle));
        scene.add(limbSegment(v(side * 0.19, -0.03), v(side * 0.17, -1.05), 0.135, 0.075, compMats.muscle));
        scene.add(limbSegment(v(side * 0.17, -1.12), v(side * 0.15, -1.95), 0.08, 0.035, compMats.muscle));
      }

      // ── Fat: subcutaneous layer just under the skin, flanks / hips / buttocks ──
      compMats.fat = makeCompMat(0xa16207, 0.5);
      compMats.fat.side = THREE.DoubleSide;
      compMats.fat.depthWrite = false;
      const trunkR = (y: number) => {
        for (let i = 1; i < TRUNK.length; i++) {
          const [r0, y0] = TRUNK[i - 1];
          const [r1, y1] = TRUNK[i];
          if (y <= y1) return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
        }
        return 0;
      };
      const fatProfile: [number, number][] = [];
      for (let y = -0.02; y <= 0.6001; y += 0.04) fatProfile.push([trunkR(y) * 0.95, y]);
      for (const centre of [Math.PI / 2, (3 * Math.PI) / 2]) {
        scene.add(new THREE.Mesh(lathe(fatProfile, 14, TRUNK_DEPTH, centre - 0.9, 1.8), compMats.fat));
      }

      // ── Breathing circuit: tracheal tube from the trachea out of the mouth to a Y-piece, circle loop with absorber ──
      compMats.circuit = makeCompMat(0x38bdf8, 0.9);
      const yPiece = v(-0.36, 1.68, 0.52);
      const ett = new THREE.CatmullRomCurve3([v(0, 1.24, 0.03), v(0, 1.45, 0.05), v(0, 1.62, 0.1), v(0, 1.71, 0.2), v(-0.12, 1.7, 0.44), yPiece]);
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(ett, 40, 0.022, 8, false), compMats.circuit));
      const circleLoop = new THREE.CatmullRomCurve3(
        [yPiece, v(-0.62, 1.96, 0.42), v(-1.05, 2.0, 0.22), v(-1.26, 1.74, 0.1), v(-1.18, 1.4, 0.12), v(-0.84, 1.36, 0.3), v(-0.54, 1.5, 0.45)],
        true
      );
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(circleLoop, 80, 0.032, 8, true), compMats.circuit));
      const absorber = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 16), compMats.circuit);
      absorber.position.set(-1.24, 1.6, 0.1);
      scene.add(absorber);
      const yMesh = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), compMats.circuit);
      yMesh.position.copy(yPiece);
      scene.add(yMesh);

      // ── Labels: viewer's left column (patient's right) and right column, no crossing ──
      const LX = 1.62;
      const addLabel = (anchor: THREE.Vector3, x: number, y: number, color: string, frT: [string, string?], enT: [string, string?]) => {
        const t = labelsFr ? frT : enT;
        const label = createLabel({
          anchor,
          offset: v(x - anchor.x, y - anchor.y, 0.3 - anchor.z),
          text: t[0],
          sub: t[1],
          color,
          dotRadius: 0.028,
        });
        scene.add(label.group);
        labels.push({ label, fr: frT, en: enT });
      };
      addLabel(v(-1.05, 2.0, 0.22), -LX, 2.3, '#38bdf8', ['Circuit'], ['Circuit']);
      addLabel(v(-0.3, 1.12, 0.1), -LX, 1.2, '#94a3b8', ['Poumons', 'alvéoles + sang'], ['Lungs', 'alveoli + blood']);
      addLabel(v(-0.26, 0.62, 0.18), -LX, 0.5, '#c2410c', ['Foie'], ['Liver']);
      addLabel(v(-0.18, -0.55, 0.1), -LX, -0.7, '#f87171', ['Muscles'], ['Muscle']);
      addLabel(v(0.08, 2.03, 0.12), LX, 2.05, '#cbd5e1', ['Cerveau (GRV)'], ['Brain (VRG)']);
      addLabel(v(0.11, 0.84, 0.18), LX, 1.12, '#f43f5e', ['Cœur'], ['Heart']);
      addLabel(v(0.18, 0.62, -0.1), LX, 0.55, '#a855f7', ['Reins'], ['Kidneys']);
      addLabel(v(0.37, 0.22, 0.08), LX, 0.0, '#eab308', ['Graisse'], ['Fat']);

      /** Distance that fits the body plus both label columns (labels are fixed-size HTML, so allow more width on phones). */
      const fitCamera = (aspect: number) => {
        const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const needH = 5.4;
        const needW = aspect < 1.3 ? 5.6 : 5.0;
        const dist = Math.max(needH / (2 * tanHalf), needW / (2 * tanHalf * aspect));
        const dir = camera.position.clone().sub(controls?.target ?? VIEW_TARGET).normalize();
        camera.position.copy(controls?.target ?? VIEW_TARGET).addScaledVector(dir, dist);
      };

      const resize = () => {
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        fitCamera(camera.aspect);
        camera.updateProjectionMatrix();
        handle.renderer.setSize(w, h, false);
        labelRenderer.setSize(w, h);
      };
      resize();
      ro = new ResizeObserver(resize);
      ro.observe(container);

      const driver = makeFrameDriver(clockRef.current);
      unbindVisibility = bindPageVisibility([clockRef.current]);
      let lastUi = performance.now();
      let uiTick = 0;
      let st = kernelRef.current.step(paramsRef.current, 0);

      const loop = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(loop);
        const now = performance.now();
        const dtSec = Math.min((now - lastUi) / 1000, 1);
        lastUi = now;

        // Physics on the shared clock: fixed simulated steps, independent of the frame rate.
        const p = paramsRef.current;
        const steps = driver.frame(now);
        for (let k = 0; k < steps; k++) st = kernelRef.current.step(p, clockRef.current.stepSec / 60);
        const spec = VOLATILE_AGENTS[p.agent];
        const agentCol = new THREE.Color(spec.iso5360ColorHex);

        // Glow each compartment proportionally to partial pressure / MAC
        const setGlow = (key: string, valPct: number) => {
          const mat = compMats[key];
          if (!mat) return;
          const norm = Math.min(valPct / (spec.macPct * 1.4), 1);
          mat.emissive.copy(agentCol);
          mat.emissiveIntensity = 0.06 + norm * 1.15;
        };
        setGlow('circuit', st.compartments.circuit);
        setGlow('lungBlood', st.compartments.lungBlood);
        setGlow('heart', st.compartments.heart);
        setGlow('brain', st.compartments.brain);
        setGlow('liver', st.compartments.liver);
        setGlow('kidney', st.compartments.kidney);
        setGlow('muscle', st.compartments.muscle);
        setGlow('fat', st.compartments.fat);

        // Animate heartbeat & breathing proportional to CO and Ventilation
        const beat = 1 + Math.sin(now * 0.007 * p.cardiacOutputScale) * 0.09;
        heartMesh.scale.setScalar(beat);
        const breath = 1 + Math.sin(now * 0.0022 * p.ventilationScale) * 0.08;
        for (const l of lungs) l.mesh.scale.copy(l.base).multiplyScalar(breath);

        uiTick += dtSec;
        if (uiTick > 0.12) {
          uiTick = 0;
          if (labelsFr !== frRef.current) {
            labelsFr = frRef.current;
            for (const l of labels) {
              const t = labelsFr ? l.fr : l.en;
              l.label.setText(t[0], t[1]);
            }
          }
          setState(st);
          const hist = historyRef.current;
          hist.push({
            t: st.timeMin,
            fd: st.fdPct,
            fi: st.fiPct,
            fa: st.faPct,
            brain: st.compartments.brain,
            muscle: st.compartments.muscle,
          });
          if (hist.length > 200) hist.shift();
          drawKineticsChart(chartRef.current, hist, spec.macPct, spec.iso5360ColorHex, frRef.current);
        }

        controls?.update();
        handle.renderer.render(scene, camera);
        labelRenderer.render(scene, camera);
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
      labels.length = 0;
      labelRenderer.domElement.remove();
      handleDispose?.();
      canvas.remove();
    };
  }, []);

  const resetSim = (nextParams?: VolatileParams) => {
    kernelRef.current.reset();
    clockRef.current.reset();
    historyRef.current = [];
    if (nextParams) setParams(nextParams);
  };

  const unitCost = LIQUID_COST_PER_ML[params.agent];
  const estCost = unitCost ? (state?.liquidMlConsumed ?? 0) * unitCost[currency] : null;

  return (
    <main className="flex-1 max-w-[1600px] w-full mx-auto p-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
      <section className="lg:col-span-8 flex flex-col gap-3">
        <div className="bg-oa-canvas border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-3 py-2 bg-oa-surface2 border-b border-slate-800 flex flex-wrap justify-between items-center gap-2 text-xs">
            <span className="font-bold text-cyan-300">
              {L(
                'Captation et distribution multi-compartiments (modèle du simulateur, échelle W^0,75)',
                'Multi-compartment uptake & distribution (simulator model, W^0.75 scaling)'
              )}
            </span>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <SimSpeedControl fr={fr} speeds={[1, 4, 12, 30]} speed={timeScale} onSpeed={setTimeScale} paused={paused} onTogglePause={() => setPaused((x) => !x)} simTimeSec={(state?.timeMin ?? 0) * 60} />
              <button
                onClick={() => resetSim()}
                className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> {L('Réinitialiser', 'Reset')}
              </button>
            </div>
          </div>

          <div ref={viewportRef} className="relative w-full h-[340px] sm:h-[390px] touch-none overflow-hidden" />
          <div className="px-3 py-1 border-t border-slate-800 text-[10px] text-slate-400">
            {L(
              'Schéma : organes placés pour l’orientation, tailles non à l’échelle.',
              'Schematic: organs placed for orientation, sizes not to scale.'
            )}
          </div>

          {/* Warnings Ribbon */}
          {state && state.warnings.length > 0 && (
            <div className="px-3 py-1.5 bg-rose-950/80 border-t border-rose-500/40 flex flex-wrap gap-1.5 items-center text-[11px] text-rose-100">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              {state.warnings.map((w) => (
                <span key={w} title={w} className="font-mono px-1.5 py-0.5 rounded bg-rose-500/20 border border-rose-400/30">
                  {warningText(w, fr)}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Kinetics Plot & Live Climate Footprint Strip */}
        <div className="bg-oa-canvas border border-slate-800 rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
            <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
              <div className="text-[10px] text-slate-400">FD / FI / FA</div>
              <div className="font-bold text-yellow-300">
                {state ? `${state.fdPct.toFixed(1)} / ${state.fiPct.toFixed(1)} / ${state.faPct.toFixed(1)}%` : '--'}
              </div>
            </div>
            <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
              <div className="text-[10px] text-slate-400">{L('CAM cérébrale / muscle', 'Brain MAC / Muscle')}</div>
              <div className="font-bold text-cyan-300">
                {state ? `${state.macBrain.toFixed(2)} ${L('CAM', 'MAC')}` : '--'}
                <span className="text-[10px] text-rose-300 ml-1">
                  (M:{state ? state.compartments.muscle.toFixed(2) : 0}%)
                </span>
              </div>
            </div>
            <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
              <div className="text-[10px] text-slate-400">{L('FiO₂ / argon', 'FiO2 / Argon')}</div>
              <div className="font-bold text-sky-300">
                {state ? `${Math.round(state.circuitFiO2Pct)}%` : '--'}
                <span className="text-purple-300 text-[10px] ml-1">Ar:{state ? state.argonPct.toFixed(1) : 0}%</span>
              </div>
            </div>
            <div className="bg-slate-900 rounded-lg p-2 border border-emerald-500/30">
              <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                <Leaf className="w-3 h-3" /> {L('Empreinte CO₂e', 'Climate CO2e')}
              </div>
              <div className="font-bold text-emerald-300">
                {state ? `${state.co2eKgCumulative.toFixed(2)} kg` : '--'}
                <span className="text-[10px] text-slate-400 ml-1">({state ? state.co2eKgPerHour.toFixed(1) : 0}/h)</span>
              </div>
              {state && !state.agentGwpAvailable && (
                <div className="text-[9px] text-amber-300">
                  {L(
                    `Pas de PRG pour le ${agentName(params.agent).toLowerCase()} dans cette source — N₂O seul`,
                    `No ${VOLATILE_AGENTS[params.agent].name} GWP in this source — N2O only`
                  )}
                </div>
              )}
              {GWP_STANDARDS[params.gwpStandard].unverified && (
                <div className="text-[9px] text-slate-500">{L('Valeurs de PRG non vérifiées', 'GWP values unverified')}</div>
              )}
            </div>
            <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
              <div className="text-[10px] text-slate-400">{L('Coût illustratif', 'Illustrative cost')} ({currency})</div>
              <div className="font-bold text-amber-300">
                {estCost === null ? L('n.d.', 'n/a') : `${estCost.toFixed(1)} ${currency}`}
                <span className="text-[10px] text-slate-400 ml-1">({state ? state.liquidMlConsumed.toFixed(1) : 0} mL)</span>
              </div>
            </div>
          </div>

          <canvas ref={chartRef} className="w-full h-44 block rounded-lg bg-oa-canvas" />
        </div>
      </section>

      <aside className="lg:col-span-4 flex flex-col gap-3 text-xs">
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            {L('1. Halogéné, climat et coût', '1. Volatile Agent, Climate & Cost Controls')}
          </h2>

          <div className="grid grid-cols-2 gap-2">
            <label>
              <span className="text-[10px] text-slate-400">{L('Halogéné (ISO 5360)', 'Agent (ISO 5360)')}</span>
              <select
                value={params.agent}
                onChange={(e) => {
                  const ag = e.target.value as VolatileAgentId;
                  setParams((p) => ({
                    ...p,
                    agent: ag,
                    misfillVaporizerAs: null,
                    vaporizerDialPct: ag === 'desflurane' ? 6.0 : ag === 'halothane' ? 1.0 : 2.2,
                  }));
                }}
                className="w-full mt-0.5 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5"
              >
                {(Object.keys(VOLATILE_AGENTS) as VolatileAgentId[]).filter((a) => VOLATILE_AGENTS[a].onMachine).map((a) => (
                  <option key={a} value={a}>{agentName(a)}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="text-[10px] text-slate-400">{L('Référentiel PRG100', 'GWP100 Standard')}</span>
              <select
                value={params.gwpStandard}
                onChange={(e) => setParams((p) => ({ ...p, gwpStandard: e.target.value as GwpStandardId }))}
                className="w-full mt-0.5 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5"
              >
                {(Object.keys(GWP_STANDARDS) as GwpStandardId[]).map((g) => (
                  <option key={g} value={g}>{fr ? GWP_LABEL_FR[g] ?? GWP_STANDARDS[g].label : GWP_STANDARDS[g].label}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between bg-slate-900 rounded-lg px-2.5 py-1.5 border border-slate-800">
            <span className="text-[11px] text-slate-300">{L('Devise affichée', 'Currency Display')}</span>
            <div className="flex gap-1">
              {(['MAD', 'EUR', 'CAD', 'FCFA'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono cursor-pointer ${
                    currency === c ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block">
              <div className="flex justify-between text-[11px]">
                <span>{L('Débit de gaz frais (DGF)', 'Fresh Gas Flow (FGF)')}</span>
                <span className="font-mono text-cyan-300">{params.fgfLpm.toFixed(2)} L/min</span>
              </div>
              <input type="range" min={0.25} max={8} step={0.05} value={params.fgfLpm}
                onChange={(e) => setParams((p) => ({ ...p, fgfLpm: parseFloat(e.target.value) }))} className="w-full" />
            </label>
            <label className="block">
              <div className="flex justify-between text-[11px]">
                <span>{L('Graduation de l’évaporateur (FD)', 'Vaporizer Dial (FD)')}</span>
                <span className="font-mono text-yellow-300">{params.vaporizerDialPct.toFixed(1)}%</span>
              </div>
              <input type="range" min={0} max={params.agent === 'desflurane' ? 18 : 8} step={0.2} value={params.vaporizerDialPct}
                onChange={(e) => setParams((p) => ({ ...p, vaporizerDialPct: parseFloat(e.target.value) }))} className="w-full" />
            </label>
            <label className="block">
              <div className="flex justify-between text-[11px]">
                <span>{L('N₂O associé (effet second gaz)', 'N2O Co-Gas (Second Gas Effect)')}</span>
                <span className="font-mono text-blue-300">{params.n2oPct}%</span>
              </div>
              <input type="range" min={0} max={70} step={5} value={params.n2oPct}
                onChange={(e) => setParams((p) => ({ ...p, n2oPct: parseFloat(e.target.value) }))} className="w-full" />
            </label>
            <label className="block">
              <div className="flex justify-between text-[11px]">
                <span>{L('Shunt droit-gauche', 'Right-to-Left Cardiac Shunt')}</span>
                <span className="font-mono text-rose-300">{Math.round(params.rightToLeftShuntFrac * 100)}%</span>
              </div>
              <input type="range" min={0} max={0.45} step={0.05} value={params.rightToLeftShuntFrac}
                onChange={(e) => setParams((p) => ({ ...p, rightToLeftShuntFrac: parseFloat(e.target.value) }))} className="w-full" />
            </label>
            <label className="block">
              <div className="flex justify-between text-[11px]">
                <span>{L('Débit cardiaque / ventilation', 'Cardiac Output / Ventilation')}</span>
                <span className="font-mono text-slate-300">
                  {L('DC', 'CO')} {params.cardiacOutputScale.toFixed(1)}x • VA {params.ventilationScale.toFixed(1)}x
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min={0.5} max={1.8} step={0.1} value={params.cardiacOutputScale}
                  aria-label={L('Débit cardiaque', 'Cardiac output')}
                  onChange={(e) => setParams((p) => ({ ...p, cardiacOutputScale: parseFloat(e.target.value) }))} />
                <input type="range" min={0.3} max={1.8} step={0.1} value={params.ventilationScale}
                  aria-label={L('Ventilation alvéolaire', 'Alveolar ventilation')}
                  onChange={(e) => setParams((p) => ({ ...p, ventilationScale: parseFloat(e.target.value) }))} />
              </div>
            </label>
          </div>
        </div>

        {/* High-Yield Clinical & Africa Transition Scenarios */}
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            {L('2. Scénarios pédagogiques', '2. Teaching Presets')}
          </h2>
          <div className="grid grid-cols-1 gap-1.5">
            <button
              onClick={() => resetSim({ ...DEFAULT_VOLATILE, agent: 'sevoflurane', fgfLpm: 0.6, vaporizerDialPct: 2.6 })}
              className="text-left px-2.5 py-2 rounded-lg bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 cursor-pointer"
            >
              <div className="font-semibold text-emerald-200">
                {L('Sévoflurane en bas débit écoresponsable (0,6 L/min, sans N₂O)', 'Eco Low-Flow Sevoflurane (0.6 L/min, No N2O)')}
              </div>
              <div className="text-[10px] text-slate-400">
                {L(
                  'Observez la baisse du CO₂e et de la consommation de liquide par rapport au haut débit',
                  'Watch CO2e and liquid use fall compared with high flow'
                )}
              </div>
            </button>
            <button
              onClick={() => resetSim({ ...DEFAULT_VOLATILE, agent: 'desflurane', fgfLpm: 2.0, vaporizerDialPct: 6.5 })}
              className="text-left px-2.5 py-2 rounded-lg bg-rose-950/40 border border-rose-500/30 hover:border-rose-400 cursor-pointer"
            >
              <div className="font-semibold text-rose-200">
                {L(
                  'Impact climatique du desflurane (restreint dans l’UE à partir de janv. 2026)',
                  'Desflurane Climate Impact (EU-restricted from Jan 2026)'
                )}
              </div>
              <div className="text-[10px] text-slate-400">
                {L(
                  'Règl. UE 2024/573 : uniquement si strictement nécessaire pour raisons médicales. PRG100 AR6 ≈ 2 590 → ≈ 910 kg CO₂e par flacon de 240 mL (non vérifié)',
                  'EU 2024/573: only when strictly required on medical grounds. AR6 GWP100 ≈ 2,590 → ≈ 910 kg CO2e per 240 mL bottle (unverified)'
                )}
              </div>
            </button>
            <button
              onClick={() => resetSim({ ...DEFAULT_VOLATILE, agent: 'sevoflurane', weightKg: 15, fgfLpm: 4.5, vaporizerDialPct: 6.0, o2ConcentratorMode: true })}
              className="text-left px-2.5 py-2 rounded-lg bg-amber-950/40 border border-amber-500/30 hover:border-amber-400 cursor-pointer"
            >
              <div className="font-semibold text-amber-200">
                {L('Induction pédiatrique au sévoflurane sur concentrateur d’O₂', 'Paediatric Sevoflurane Induction on an O2 Concentrator')}
              </div>
              <div className="text-[10px] text-slate-400">
                {L(
                  'Enfant de 15 kg, wash-in à 4,5 L/min ; puis baissez le DGF et observez l’accumulation d’argon',
                  '15 kg child, 4.5 L/min wash-in; then lower FGF and watch argon build up'
                )}
              </div>
            </button>
            <button
              onClick={() => resetSim({ ...DEFAULT_VOLATILE, agent: 'halothane', misfillVaporizerAs: 'isoflurane', fgfLpm: 2.0, vaporizerDialPct: 2.0 })}
              className="text-left px-2.5 py-2 rounded-lg bg-purple-950/40 border border-purple-500/30 hover:border-purple-400 cursor-pointer"
            >
              <div className="font-semibold text-purple-200">
                {L(
                  'Erreur de remplissage de l’évaporateur (halothane dans un évaporateur à isoflurane)',
                  'Vaporizer Misfill Hazard (Halothane in Isoflurane)'
                )}
              </div>
              <div className="text-[10px] text-slate-400">
                {L(
                  'PVS voisines (243 vs 238 mmHg) : % délivré voisin, mais l’halothane est plus puissant (CAM 0,76 vs 1,15)',
                  'Similar SVP (243 vs 238 mmHg) gives a similar % but halothane is more potent (MAC 0.76 vs 1.15)'
                )}
              </div>
            </button>
            <button
              onClick={() => setParams((p) => ({ ...p, vaporizerDialPct: 0, fgfLpm: 1.5, ventilationScale: 0.35 }))}
              className="text-left px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 cursor-pointer"
            >
              <div className="font-semibold text-cyan-200">
                {L('Réveil avec hypoventilation (élimination lente)', 'Emergence With Hypoventilation (Slow Washout)')}
              </div>
              <div className="text-[10px] text-slate-400">
                {L(
                  'Évaporateur fermé, VA 0,35x après 15 min ou plus : les réserves tissulaires relarguent l’agent et ralentissent l’élimination cérébrale',
                  'Vaporizer off, VA 0.35x after 15+ min: tissue stores return agent and slow brain washout'
                )}
              </div>
            </button>
          </div>
        </div>
      </aside>
    </main>
  );
}

function drawKineticsChart(
  canvas: HTMLCanvasElement | null,
  hist: { t: number; fd: number; fi: number; fa: number; brain: number; muscle: number }[],
  macPct: number,
  agentHex: string,
  fr: boolean
) {
  if (!canvas || hist.length < 2) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#050810';
  ctx.fillRect(0, 0, w, h);

  const maxVal = Math.max(macPct * 2.5, ...hist.map((d) => Math.max(d.fd, d.fa, d.brain, 1)));
  const yOf = (v: number) => h - 18 - (v / maxVal) * (h - 32);
  const xOf = (i: number) => 8 + (i / (hist.length - 1)) * (w - 16);

  // 1 MAC reference line
  ctx.strokeStyle = '#334155';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(0, yOf(macPct));
  ctx.lineTo(w, yOf(macPct));
  ctx.stroke();
  ctx.setLineDash([]);

  const plotLine = (key: 'fd' | 'fi' | 'fa' | 'brain' | 'muscle', color: string, width = 1.8) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    hist.forEach((pt, idx) => {
      const x = xOf(idx);
      const y = yOf(pt[key]);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };

  plotLine('fd', '#64748b', 1.2);
  plotLine('fi', agentHex, 1.5);
  plotLine('fa', '#38bdf8', 2.0);
  plotLine('brain', '#34d399', 2.2);
  plotLine('muscle', '#fb7185', 1.6);

  ctx.font = '600 10px ui-monospace, monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('FD', 10, 13);
  ctx.fillStyle = agentHex;
  ctx.fillText('FI', 34, 13);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('FA', 56, 13);
  ctx.fillStyle = '#34d399';
  ctx.fillText(fr ? 'Cerveau (GRV)' : 'Brain (VRG)', 80, 13);
  ctx.fillStyle = '#fb7185';
  ctx.fillText('Muscle', fr ? 172 : 162, 13);
  ctx.fillStyle = '#64748b';
  ctx.fillText(fr ? '1 CAM' : '1 MAC', w - 42, yOf(macPct) - 4);
  ctx.restore();
}

