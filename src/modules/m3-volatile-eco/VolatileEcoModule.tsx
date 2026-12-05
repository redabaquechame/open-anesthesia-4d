import { useEffect, useRef, useState } from 'react';
import { SimClock, bindPageVisibility, makeFrameDriver } from '../../sim/simClock';
import { SimSpeedControl } from '../../components/SimSpeedControl';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { createLabel, type AnatomyLabel } from '../../engine/labels';
import { loadAnatomy, bodyCredit } from '../../engine/loadAnatomy';
import { Leaf, RotateCcw, AlertTriangle, FastForward } from 'lucide-react';
import {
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

/** Scene units per metre of the body model (HuBMAP male, 1.83 m tall) and its vertical offset. */
const BODY_SCALE = 2.35;
const BODY_Y = 0.05;

/** Smooth 3D value noise in [0, 1) (used to fold the schematic brain surface). */
function valueNoise3(x: number, y: number, z: number): number {
  const h = (a: number, b: number, c: number) => {
    let n = (a * 374761393 + b * 668265263 + c * 1274126177) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = x - xi, fy = y - yi, fz = z - zi;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), sz = fz * fz * (3 - 2 * fz);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const c00 = lerp(h(xi, yi, zi), h(xi + 1, yi, zi), sx);
  const c10 = lerp(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), sx);
  const c01 = lerp(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), sx);
  const c11 = lerp(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), sx);
  return lerp(lerp(c00, c10, sy), lerp(c01, c11, sy), sz);
}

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

    // Body: real skin and organ surfaces (HuBMAP CCF, Visible Human); one glowing material per compartment.
    const compMats: Record<string, THREE.MeshStandardMaterial> = {};
    const makeCompMat = (baseHex: number, opacity = 0.8) =>
      new THREE.MeshPhysicalMaterial({
        color: baseHex,
        emissive: 0xfacc15,
        emissiveIntensity: 0.05,
        roughness: 0.45,
        clearcoat: 0.5,
        clearcoatRoughness: 0.3,
        transparent: true,
        opacity,
      });

    const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
    /** Body-model metres → scene units. */
    const toScene = (x: number, y: number, z: number) => new THREE.Vector3(x * BODY_SCALE, y * BODY_SCALE + BODY_Y, z * BODY_SCALE);

    let heartMesh: THREE.Object3D | null = null;
    let envTex: THREE.Texture | null = null;
    const lungs: { mesh: THREE.Object3D; base: THREE.Vector3 }[] = [];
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

      // Image-based light (a neutral room) gives the organ surfaces soft reflections instead of flat shading.
      const pmrem = new THREE.PMREMGenerator(handle.renderer);
      envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      pmrem.dispose();
      scene.environment = envTex;
      scene.environmentIntensity = 0.55;
      scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.6));
      const key = new THREE.DirectionalLight(0xffffff, 1.25);
      key.position.set(4, 6, 5);
      scene.add(key);

      // ── Real body: HuBMAP CCF reference organs (Visible Human male, CC BY 4.0, public/models/body) ──
      // Model frame: metres, origin mid-body, y up, +z anterior, +x = patient's left. Scaled into the scene.
      const body = new THREE.Group();
      body.scale.setScalar(BODY_SCALE);
      body.position.y = BODY_Y;
      scene.add(body);

      const skinMat = new THREE.MeshPhysicalMaterial({
        color: 0xe2b49a,
        roughness: 0.5,
        sheen: 0.6,
        sheenColor: new THREE.Color(0xffd6c2),
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      });
      compMats.brain = makeCompMat(0xcdb2a8, 0.92);
      compMats.lungBlood = makeCompMat(0xd9919b, 0.55);
      compMats.heart = makeCompMat(0x9b2335, 0.95);
      compMats.liver = makeCompMat(0x7a2e1f, 0.92);
      compMats.kidney = makeCompMat(0x8b3a3a, 0.95);
      compMats.muscle = makeCompMat(0xc0504a, 0.32);
      compMats.muscle.depthWrite = false;
      compMats.muscle.side = THREE.DoubleSide; // the back wall is seen from inside the trunk
      compMats.fat = makeCompMat(0xe5bf55, 0.3);
      compMats.fat.side = THREE.DoubleSide;
      compMats.fat.depthWrite = false;

      /** An organ model centred on a pivot (so it can beat or breathe about its own centre). */
      const placeOrgan = (root: THREE.Object3D, mat: THREE.Material, mirrorX = false) => {
        root.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh) {
            (m.material as THREE.Material).dispose();
            m.material = mat;
          }
        });
        const pivot = new THREE.Group();
        root.updateMatrixWorld(true);
        const c = new THREE.Box3().setFromObject(root).getCenter(new THREE.Vector3());
        root.position.sub(c);
        pivot.position.copy(c);
        pivot.add(root);
        if (mirrorX) {
          pivot.position.x *= -1;
          pivot.scale.x = -1;
        }
        body.add(pivot);
        return pivot;
      };

      /** Float copy of a (possibly quantised) mesh geometry in the model frame, with smooth normals. */
      const bakedGeometry = (mesh: THREE.Mesh, root: THREE.Object3D) => {
        root.updateMatrixWorld(true);
        const m = mesh.matrixWorld.clone().premultiply(root.matrixWorld.clone().invert());
        const src = mesh.geometry.getAttribute('position');
        const pos = new Float32Array(src.count * 3);
        const v3 = new THREE.Vector3();
        for (let i = 0; i < src.count; i++) {
          v3.fromBufferAttribute(src, i).applyMatrix4(m);
          pos[i * 3] = v3.x;
          pos[i * 3 + 1] = v3.y;
          pos[i * 3 + 2] = v3.z;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const idx = mesh.geometry.getIndex();
        if (idx) g.setIndex(Array.from(idx.array as ArrayLike<number>));
        g.computeVertexNormals();
        return g;
      };

      /** A shell under the skin (offset inward along the normals), keeping only the triangles `keep` accepts. */
      const shell = (g: THREE.BufferGeometry, inset: number, keep: (x: number, y: number, z: number) => boolean) => {
        const pos = g.getAttribute('position');
        const nor = g.getAttribute('normal');
        const out = new Float32Array(pos.count * 3);
        for (let i = 0; i < pos.count; i++) {
          out[i * 3] = pos.getX(i) - nor.getX(i) * inset;
          out[i * 3 + 1] = pos.getY(i) - nor.getY(i) * inset;
          out[i * 3 + 2] = pos.getZ(i) - nor.getZ(i) * inset;
        }
        const idx = g.getIndex()!;
        const kept: number[] = [];
        for (let t = 0; t < idx.count; t += 3) {
          const a = idx.getX(t), b = idx.getX(t + 1), c = idx.getX(t + 2);
          const cx = (out[a * 3] + out[b * 3] + out[c * 3]) / 3;
          const cy = (out[a * 3 + 1] + out[b * 3 + 1] + out[c * 3 + 1]) / 3;
          const cz = (out[a * 3 + 2] + out[b * 3 + 2] + out[c * 3 + 2]) / 3;
          if (keep(cx, cy, cz)) kept.push(a, b, c);
        }
        const s2 = new THREE.BufferGeometry();
        s2.setAttribute('position', new THREE.BufferAttribute(out, 3));
        s2.setIndex(kept);
        s2.computeVertexNormals();
        return s2;
      };

      // Brain: the reference library's brain is a separate (Allen) model; here a folded ellipsoid in the skull.
      const brainGeo = new THREE.SphereGeometry(1, 96, 64);
      {
        const p = brainGeo.getAttribute('position');
        const q = new THREE.Vector3();
        for (let i = 0; i < p.count; i++) {
          q.fromBufferAttribute(p, i);
          const n = valueNoise3(q.x * 6, q.y * 6, q.z * 6);
          const gyri = 1 - Math.abs(2 * n - 1); // ridges = gyri, creases = sulci
          const fissure = 1 - 0.09 * Math.exp(-((q.x / 0.07) ** 2)) * Math.max(0, q.y + 0.2);
          q.multiplyScalar((0.96 + 0.06 * gyri) * fissure);
          p.setXYZ(i, q.x, q.y, q.z);
        }
        brainGeo.computeVertexNormals();
      }
      const brain = new THREE.Mesh(brainGeo, compMats.brain);
      brain.scale.set(0.066, 0.058, 0.082);
      brain.position.set(0, 0.838, -0.008);
      body.add(brain);

      Promise.all([
        loadAnatomy('skin.glb', 'body'),
        loadAnatomy('lungs.glb', 'body'),
        loadAnatomy('heart.glb', 'body'),
        loadAnatomy('liver.glb', 'body'),
        loadAnatomy('kidney_left.glb', 'body'),
      ])
        .then(([skinRoot, lungRoot, heartRoot, liverRoot, kidneyRoot]) => {
          if (disposed) return;
          const kidneyRightRoot = kidneyRoot.clone(true);
          // Skin: translucent surface; fat and muscle as shells just under it.
          let skinMesh: THREE.Mesh | null = null;
          skinRoot.traverse((o) => {
            if ((o as THREE.Mesh).isMesh && !skinMesh) skinMesh = o as THREE.Mesh;
          });
          placeOrgan(skinRoot, skinMat);
          if (skinMesh) {
            const g = bakedGeometry(skinMesh, skinRoot);
            // Head: centre the brain in the real skull.
            g.computeBoundingBox();
            const top = g.boundingBox!.max.y;
            const pos = g.getAttribute('position');
            const hb = new THREE.Box3();
            const t3 = new THREE.Vector3();
            for (let i = 0; i < pos.count; i++) {
              t3.fromBufferAttribute(pos, i);
              if (t3.y > top - 0.12 && Math.abs(t3.x) < 0.12) hb.expandByPoint(t3);
            }
            if (!hb.isEmpty()) {
              const hc = hb.getCenter(new THREE.Vector3());
              brain.position.set(hc.x, top - 0.072, hc.z - 0.006);
            }
            // Skeletal muscle, 1.2 cm under the skin: limbs (arms beside the trunk, legs below the groin) and
            // the back of the trunk (behind the organs, so they stay visible from the front).
            const muscle = new THREE.Mesh(
              shell(g, 0.012, (x, y, z) => (Math.abs(x) > 0.2 && y > -0.25) || y < -0.09 || (z < -0.03 && y < 0.62)),
              compMats.muscle
            );
            // Fat: flanks, hips and buttocks, 0.4 cm under the skin.
            const fat = new THREE.Mesh(
              shell(g, 0.004, (x, y, z) => y > -0.02 && y < 0.2 && Math.abs(x) > 0.1 && Math.abs(x) < 0.2 && z < 0.06),
              compMats.fat
            );
            muscle.renderOrder = 1;
            fat.renderOrder = 2;
            body.add(muscle, fat);
            g.dispose();
          }
          const lungPivot = placeOrgan(lungRoot, compMats.lungBlood);
          lungs.push({ mesh: lungPivot, base: new THREE.Vector3(1, 1, 1) });
          heartMesh = placeOrgan(heartRoot, compMats.heart);
          placeOrgan(liverRoot, compMats.liver);
          placeOrgan(kidneyRoot, compMats.kidney);
          // Right kidney: mirror of the left, about 1.5 cm lower (the liver sits above it).
          placeOrgan(kidneyRightRoot, compMats.kidney, true).position.y -= 0.015;
        })
        .catch(() => {
          /* Offline without the cached models: labels and circuit still explain the compartments. */
        });

      // ── Breathing circuit: tracheal tube from the trachea out of the mouth to a Y-piece, circle loop with absorber ──
      compMats.circuit = makeCompMat(0x38bdf8, 0.9);
      // In model metres: trachea at z ≈ 0.02 from the carina region up to the larynx, out of the mouth.
      const yPiece = toScene(-0.15, 0.76, 0.24);
      const ett = new THREE.CatmullRomCurve3([toScene(0, 0.54, 0.02), toScene(0, 0.63, 0.03), toScene(0, 0.71, 0.05), toScene(0, 0.755, 0.09), toScene(-0.04, 0.76, 0.17), yPiece]);
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(ett, 40, 0.022, 8, false), compMats.circuit));
      const circleLoop = new THREE.CatmullRomCurve3(
        [yPiece, v(-0.62, 2.06, 0.5), v(-1.05, 2.1, 0.3), v(-1.26, 1.84, 0.18), v(-1.18, 1.5, 0.2), v(-0.84, 1.46, 0.38), v(-0.54, 1.62, 0.52)],
        true
      );
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(circleLoop, 80, 0.032, 8, true), compMats.circuit));
      const absorber = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 16), compMats.circuit);
      absorber.position.set(-1.24, 1.7, 0.18);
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
      addLabel(v(-1.05, 2.1, 0.3), -LX, 2.3, '#38bdf8', ['Circuit'], ['Circuit']);
      addLabel(toScene(-0.09, 0.6, 0.05), -LX, 1.2, '#f9a8d4', ['Poumons', 'alvéoles + sang'], ['Lungs', 'alveoli + blood']);
      addLabel(toScene(-0.09, 0.37, 0.07), -LX, 0.5, '#c2410c', ['Foie'], ['Liver']);
      addLabel(toScene(-0.1, -0.35, 0.05), -LX, -0.7, '#f87171', ['Muscles'], ['Muscle']);
      addLabel(toScene(0.02, 0.86, 0.06), LX, 2.05, '#e7d3cc', ['Cerveau (GRV)'], ['Brain (VRG)']);
      addLabel(toScene(0.03, 0.47, 0.08), LX, 1.12, '#f43f5e', ['Cœur'], ['Heart']);
      addLabel(toScene(0.075, 0.3, -0.02), LX, 0.55, '#e879a0', ['Reins'], ['Kidneys']);
      addLabel(toScene(0.17, 0.08, 0.05), LX, 0.0, '#eab308', ['Graisse'], ['Fat']);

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
        heartMesh?.scale.setScalar(1 + (beat - 1) * 0.5);
        const breath = 1 + Math.sin(now * 0.0022 * p.ventilationScale) * 0.04;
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
      envTex?.dispose();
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
              'Peau, poumons, cœur, foie et reins : surfaces réelles (Visible Human). Cerveau, muscles et graisse : schéma. La lueur suit la pression partielle de l’agent.',
              'Skin, lungs, heart, liver and kidneys: real surfaces (Visible Human). Brain, muscle and fat: schematic. The glow follows the agent’s partial pressure.'
            )}{' '}
            <span className="text-slate-500">{bodyCredit(fr)}</span>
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

