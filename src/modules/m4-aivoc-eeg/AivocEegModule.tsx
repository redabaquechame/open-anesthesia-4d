import { useEffect, useMemo, useRef, useState } from 'react';
import { SimClock, bindPageVisibility, makeFrameDriver } from '../../sim/simClock';
import { SimSpeedControl } from '../../components/SimSpeedControl';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { createLabel, type AnatomyLabel } from '../../engine/labels';
import { makeSceneText, type SceneText } from './sceneText';
import { Brain, Layers, RotateCcw, Zap } from 'lucide-react';
import {
  createTieredRenderer,
  disposeSceneResources,
} from '../../engine/createTieredRenderer';
import type { LocaleCode } from '../../standards/clinicalStandards';
import {
  BisDisplaySmoother,
  computeMintoRemifentanilPk,
  computePropofolPk,
  SYNTHETIC_AVATARS,
  synthesizeEegSpectrum,
  ThreeCompartmentEngine,
  type CompartmentState,
  type PropofolModelId,
} from '../../physics/aivocEegKernel';

const DSA_COLS = 44; // time columns
const DSA_ROWS = 30; // 1..30 Hz: the kernel's spectrum30Hz has one bin per Hz from 1 to 30 Hz
/** One DSA column per 0.12 s of raw-EEG (real) time, so the window spans (DSA_COLS − 1) × 0.12 s. */
const DSA_COL_SEC = 0.12;
/** Raw EEG sampling rate (Hz) and trace length (4 s). */
const EEG_SAMPLE_HZ = 128;
const EEG_TRACE_SAMPLES = EEG_SAMPLE_HZ * 4;

// DSA surface size in scene units: x = time (oldest left, newest right), z = frequency (1 Hz at the
// front edge, 30 Hz at the back, so the flat 2D view reads like a monitor DSA with low frequencies at
// the bottom), y = relative power.
const DSA_W = 7.2;
const DSA_D = 4.4;
const DSA_H = 1.9;
const DSA_FREQ_TICKS = [1, 5, 10, 15, 20, 25, 30];
/**
 * Bands bracketed on the frequency axis: the bin ranges the kernel itself shapes in
 * synthesizeEegSpectrum (slow/delta around 2 Hz, frontal alpha around 10 Hz, awake beta/EMG plateau
 * from 14 Hz). Claim m4-eeg-signatures (illustrative). The grid starts at 1 Hz, so delta starts there.
 */
const DSA_BANDS: { from: number; to: number; fr: string; en: string; short: string; color: string }[] = [
  { from: 1, to: 4, fr: 'δ lentes', en: 'δ slow', short: 'δ', color: '#fb7185' },
  { from: 8, to: 12, fr: 'α frontal', en: 'frontal α', short: 'α', color: '#fde047' },
  { from: 14, to: 30, fr: 'β / EMG', en: 'β / EMG', short: 'β', color: '#94a3b8' },
];
/** Colour scale for relative power 0..1 (sRGB hex). The legend gradient uses the same stops. */
const DSA_STOPS: [number, string][] = [
  [0, '#0b1a4a'],
  [0.2, '#1d4ed8'],
  [0.42, '#06b6d4'],
  [0.62, '#a3e635'],
  [0.78, '#facc15'],
  [0.9, '#f97316'],
  [1, '#dc2626'],
];
const DSA_NO_DATA = '#334155';
const DSA_GRADIENT_CSS = `linear-gradient(to right, ${DSA_STOPS.map(([p, c]) => `${c} ${Math.round(p * 100)}%`).join(', ')})`;

/** 101-entry lookup table of linear-space colours, interpolated in sRGB like the CSS legend. */
const DSA_LUT = (() => {
  const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const out = new Float32Array(101 * 3);
  const c = new THREE.Color();
  for (let i = 0; i <= 100; i++) {
    const p = i / 100;
    let k = 0;
    while (k < DSA_STOPS.length - 2 && p > DSA_STOPS[k + 1][0]) k++;
    const [p0, h0] = DSA_STOPS[k];
    const [p1, h1] = DSA_STOPS[k + 1];
    const t = Math.min(1, Math.max(0, (p - p0) / (p1 - p0)));
    const a = hex(h0);
    const b = hex(h1);
    c.setRGB(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, THREE.SRGBColorSpace);
    out[i * 3] = c.r;
    out[i * 3 + 1] = c.g;
    out[i * 3 + 2] = c.b;
  }
  return out;
})();

/** Camera presets per view: direction/distance from the target, and the half-width that must stay in frame. */
const VIEW_CAMERA = {
  dsa_3d: { pos: new THREE.Vector3(0, 4.5, 6.6), target: new THREE.Vector3(0.3, -0.15, 0.45), halfW: 4.9 },
  compartments_synapse: { pos: new THREE.Vector3(0, 2.5, 6.4), target: new THREE.Vector3(0, 0, 0), halfW: 5.0 },
} as const;
/** Compartment fill height at a display scale of 1 (scene units). */
const COMP_H = 1.6;

// French display text for the kernel's brain-state labels (keys must match aivocEegKernel output exactly;
// unknown labels fall back to the kernel's English text).
const BRAIN_STATE_FR: Record<string, string> = {
  AWAKE: 'ÉVEILLÉ',
  'BURST SUPPRESSION (Delirium Risk — Reduce Dose)': 'BURST SUPPRESSION (risque de delirium — réduire la dose)',
  'AWAKE & PARALYZED! (False-Low BIS Artifact from EMG Loss)': 'ÉVEILLÉ ET CURARISÉ ! (BIS faussement bas par perte de l’EMG)',
  'AWAKE (Beta / EMG Dominant)': 'ÉVEILLÉ (bêta / EMG prédominants)',
  'ALPHA DROPOUT (Untreated Nociception — Check Analgesia)': 'DISPARITION DE L’ALPHA (nociception non traitée — vérifier l’analgésie)',
  'SURGICAL GABAERGIC PLANE (Dual Slow-Delta + Frontal Alpha)': 'PLAN CHIRURGICAL GABAERGIQUE (ondes lentes-delta + alpha frontal)',
};

// French avatar descriptor by id; numbers are read from the avatar itself, never duplicated here.
const AVATAR_TAG_FR: Record<string, { who: string; tag: string }> = {
  'std-adult': { who: 'homme', tag: 'référence' },
  bariatric: { who: 'femme', tag: 'bariatrique' },
  elderly: { who: 'homme', tag: 'sujet âgé fragile' },
  pediatric: { who: 'enfant', tag: 'Eleveld pédiatrique' },
};

export function AivocEegModule({ locale }: { locale: LocaleCode }) {
  const fr = locale !== 'en-INT';
  const L = (f: string, e: string) => (fr ? f : e);
  const frRef = useRef(fr);
  frRef.current = fr;
  const brainStateText = (label: string) => (fr ? BRAIN_STATE_FR[label] ?? label : label);
  const avatarText = (av: (typeof SYNTHETIC_AVATARS)[number], idx: number) => {
    const t = AVATAR_TAG_FR[av.id];
    if (!fr || !t) return av.label;
    return `Avatar virtuel n° ${idx + 1} — ${av.ageYears} ans, ${av.weightKg} kg, ${av.heightCm} cm, ${t.who} (${t.tag})`;
  };
  const [avatarIdx, setAvatarIdx] = useState(0);
  const [primaryModel, setPrimaryModel] = useState<PropofolModelId>('eleveld');
  const [ghostModel, setGhostModel] = useState<PropofolModelId>('schnider');
  const [targetCe, setTargetCe] = useState(3.2);
  const [remiCeTarget, setRemiCeTarget] = useState(3.5);
  const [tiltDeg, setTiltDeg] = useState(35); // 0° = 3D Mountain, 90° = Flat 2D DSA Heatmap
  const [viewMode, setViewMode] = useState<'dsa_3d' | 'compartments_synapse'>('dsa_3d');
  const [bisFilterOn, setBisFilterOn] = useState(false);
  const [nmbTrap, setNmbTrap] = useState(false);
  const [painDropout, setPainDropout] = useState(false);

  const [primState, setPrimState] = useState<CompartmentState | null>(null);
  const [ghostState, setGhostState] = useState<CompartmentState | null>(null);
  const [remiState, setRemiState] = useState<CompartmentState | null>(null);
  const [eegMeta, setEegMeta] = useState({ bis: 93, sr: 0, label: 'AWAKE' });

  const avatar = SYNTHETIC_AVATARS[avatarIdx];
  const primaryPk = useMemo(() => computePropofolPk(primaryModel, avatar), [primaryModel, avatar]);
  const ghostPk = useMemo(() => computePropofolPk(ghostModel, avatar), [ghostModel, avatar]);
  const remiPk = useMemo(() => computeMintoRemifentanilPk(avatar), [avatar]);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const rawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const primEngRef = useRef(new ThreeCompartmentEngine());
  const ghostEngRef = useRef(new ThreeCompartmentEngine());
  const remiEngRef = useRef(new ThreeCompartmentEngine());
  const bisSmootherRef = useRef(new BisDisplaySmoother());
  /** Pharmacokinetics: 0.25 s simulated steps at the speed shown in the header (no hidden factor). */
  const [pkSpeed, setPkSpeed] = useState(15);
  const [paused, setPaused] = useState(false);
  const [simTimeSec, setSimTimeSec] = useState(0);
  const pkClockRef = useRef(new SimClock({ stepSec: 0.25, speed: pkSpeed }));
  /** Raw EEG trace: 128 samples per second of real time, whatever the PK speed. */
  const eegClockRef = useRef(new SimClock({ stepSec: 1 / EEG_SAMPLE_HZ, speed: 1 }));
  pkClockRef.current.speed = pkSpeed;
  pkClockRef.current.paused = paused;
  eegClockRef.current.paused = paused;
  const rawBufRef = useRef<number[]>([]);
  const dsaGridRef = useRef<Float32Array[]>(
    Array.from({ length: DSA_COLS }, () => new Float32Array(DSA_ROWS))
  );
  /** Number of DSA columns that hold real spectra (the rest are drawn grey as "no data yet"). */
  const dsaFilledRef = useRef(0);
  /** Narrow viewport (phone): short in-scene tags, full names in the legend under the canvas. */
  const [narrow, setNarrow] = useState(false);
  const narrowRef = useRef(false);

  // Refs synced to RAF loop
  const cfgRef = useRef({
    primaryPk,
    ghostPk,
    remiPk,
    targetCe,
    remiCeTarget,
    tiltDeg,
    viewMode,
    bisFilterOn,
    nmbTrap,
    painDropout,
    ageYears: avatar.ageYears,
  });
  cfgRef.current = {
    primaryPk,
    ghostPk,
    remiPk,
    targetCe,
    remiCeTarget,
    tiltDeg,
    viewMode,
    bisFilterOn,
    nmbTrap,
    painDropout,
    ageYears: avatar.ageYears,
  };

  useEffect(() => {
    if (!viewportRef.current) return;
    const container = viewportRef.current;
    const canvas = document.createElement('canvas');
    canvas.className = 'block w-full h-full outline-none';
    container.appendChild(canvas);

    // DOM label layer (axis ticks, compartment names) on top of the WebGL canvas.
    const labelRenderer = new CSS2DRenderer();
    labelRenderer.domElement.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden';
    container.appendChild(labelRenderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070b14');
    const camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.1, 80);
    camera.position.copy(VIEW_CAMERA.dsa_3d.pos);

    let disposed = false;
    let rafId: number | null = null;
    let controls: OrbitControls | null = null;
    let handleDispose: (() => void) | null = null;
    let ro: ResizeObserver | null = null;
    let unbindVisibility: (() => void) | null = null;

    const lineMat = (color: string, opacity = 1) =>
      new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
    const segments = (pts: number[], mat: THREE.LineBasicMaterial) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      return new THREE.LineSegments(g, mat);
    };
    /** Texts whose wording depends on the language (re-set when the locale changes). */
    const i18nTexts: { t: SceneText; fr: string; en: string }[] = [];
    const addText = (
      parent: THREE.Object3D,
      pos: [number, number, number],
      fr: string,
      en: string,
      opts: Parameters<typeof makeSceneText>[1] = {},
    ) => {
      const t = makeSceneText(frRef.current ? fr : en, opts);
      t.obj.position.set(...pos);
      parent.add(t.obj);
      if (fr !== en) i18nTexts.push({ t, fr, en });
      return t;
    };

    // ── Group A: DSA surface (time × frequency × relative power), with axes ──────────────────────
    const dsaGroup = new THREE.Group();
    const terrainGeo = new THREE.PlaneGeometry(DSA_W, DSA_D, DSA_COLS - 1, DSA_ROWS - 1);
    terrainGeo.rotateX(-Math.PI / 2); // geometry row 0 ends up at the back edge (z = −DSA_D/2)
    const vertCount = terrainGeo.attributes.position.count;
    const colors = new Float32Array(vertCount * 3);
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    // Unlit and not tone-mapped: the colour on screen is exactly the legend colour for that power.
    const terrainMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    dsaGroup.add(terrainMesh);
    const noData = new THREE.Color(DSA_NO_DATA);

    const freqZ = (hz: number) => DSA_D / 2 - ((hz - 1) / (DSA_ROWS - 1)) * DSA_D;
    const colX = (col: number) => -DSA_W / 2 + (col / (DSA_COLS - 1)) * DSA_W;
    /** Vertex index of (frequency bin r = Hz − 1, time column). 1 Hz sits on the front edge. */
    const vIdx = (r: number, col: number) => (DSA_ROWS - 1 - r) * DSA_COLS + col;

    // Grid lines draped on the surface (at the frequency ticks and every second) so the relief reads in 3D.
    const timeTicksSec: number[] = [];
    for (let s = 0; s <= (DSA_COLS - 1) * DSA_COL_SEC + 1e-9; s += 1) timeTicksSec.push(s);
    const tickCols = timeTicksSec.map((s) => DSA_COLS - 1 - s / DSA_COL_SEC);
    const gridSegCount = DSA_FREQ_TICKS.length * (DSA_COLS - 1) + tickCols.length * (DSA_ROWS - 1);
    const gridPos = new Float32Array(gridSegCount * 6);
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute('position', new THREE.BufferAttribute(gridPos, 3));
    const gridLines = new THREE.LineSegments(gridGeo, lineMat('#0f172a', 0.45));
    dsaGroup.add(gridLines);

    const axisMat = lineMat('#94a3b8');
    const axisPts: number[] = [];
    // Frequency axis (left edge) with ticks.
    const fx = -DSA_W / 2 - 0.4; // clear of the relief, which leans outward in perspective
    axisPts.push(fx, 0, freqZ(1), fx, 0, freqZ(30));
    for (const hz of DSA_FREQ_TICKS) {
      axisPts.push(fx, 0, freqZ(hz), fx - 0.12, 0, freqZ(hz));
      addText(dsaGroup, [fx - 0.2, 0, freqZ(hz)], String(hz), String(hz), { align: 'right', color: '#e2e8f0' });
    }
    addText(dsaGroup, [fx - 0.2, 0, freqZ(30) - 0.5], 'fréquence (Hz)', 'frequency (Hz)', { bold: true, color: '#e2e8f0', pill: true });
    // Time axis (front edge): 0 s = newest column on the right.
    const tz = DSA_D / 2 + 0.14;
    axisPts.push(colX(0), 0, tz, colX(DSA_COLS - 1), 0, tz);
    timeTicksSec.forEach((s, i) => {
      const x = colX(tickCols[i]);
      axisPts.push(x, 0, tz, x, 0, tz + 0.1);
      const fr = s === 0 ? 'maintenant' : `−${s} s`;
      const en = s === 0 ? 'now' : `−${s} s`;
      addText(dsaGroup, [x, 0, tz + 0.32], fr, en, { color: '#e2e8f0' });
    });
    addText(
      dsaGroup,
      [0, 0, tz + 0.72],
      'temps (réel) → la colonne la plus récente arrive à droite',
      'time (real) → newest column enters on the right',
      { bold: true, color: '#e2e8f0', pill: true },
    );
    dsaGroup.add(segments(axisPts, axisMat));
    // Band brackets (right edge), coloured like their labels.
    const bx = DSA_W / 2 + 0.14;
    /** Band names: full on wide screens, Greek letter only on phones. */
    const bandTexts: { t: SceneText; fr: string; en: string; short: string }[] = [];
    for (const b of DSA_BANDS) {
      const z0 = freqZ(b.from) - 0.04;
      const z1 = freqZ(b.to) + 0.04;
      dsaGroup.add(
        segments([bx, 0, z0, bx, 0, z1, bx, 0, z0, bx - 0.08, 0, z0, bx, 0, z1, bx - 0.08, 0, z1], lineMat(b.color)),
      );
      const t = makeSceneText(b.fr, { align: 'left', color: b.color, bold: true, pill: true });
      t.obj.position.set(bx + 0.1, 0, (z0 + z1) / 2);
      dsaGroup.add(t.obj);
      bandTexts.push({ t, fr: b.fr, en: b.en, short: b.short });
    }
    scene.add(dsaGroup);

    // ── Group B: three-compartment model (schematic) + GABA_A receptor ───────────────────────────
    const compGroup = new THREE.Group();
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.13,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const makeTank = (x: number, color: number, radius: number) => {
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.06, radius * 1.06, COMP_H * 1.4, 28, 1, true), shellMat);
      shell.position.set(x, COMP_H * 0.7, 0);
      const fillGeo = new THREE.CylinderGeometry(radius, radius, 1, 28);
      fillGeo.translate(0, 0.5, 0); // base at y = 0, scale.y = fill height
      const fill = new THREE.Mesh(fillGeo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35 }));
      fill.position.set(x, 0, 0);
      compGroup.add(shell, fill);
      return fill;
    };
    const TANKS = {
      v2: { x: -3.5, r: 0.5, color: 0x818cf8, css: '#a5b4fc' },
      v1: { x: -1.5, r: 0.45, color: 0x38bdf8, css: '#7dd3fc' },
      v3: { x: 0.85, r: 0.7, color: 0xa855f7, css: '#d8b4fe' },
      ce: { x: 2.65, r: 0.26, color: 0x34d399, css: '#6ee7b7' },
    } as const;
    const v1Tank = makeTank(TANKS.v1.x, TANKS.v1.color, TANKS.v1.r);
    const v2Tank = makeTank(TANKS.v2.x, TANKS.v2.color, TANKS.v2.r);
    const v3Tank = makeTank(TANKS.v3.x, TANKS.v3.color, TANKS.v3.r);
    const ceTank = makeTank(TANKS.ce.x, TANKS.ce.color, TANKS.ce.r);

    // Transfer arrows (no numbers: the rate constants are named, not valued).
    const arrowMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x64748b, emissiveIntensity: 0.4 });
    const up = new THREE.Vector3(0, 1, 0);
    const addArrow = (from: THREE.Vector3, to: THREE.Vector3, mat: THREE.Material = arrowMat) => {
      const dir = to.clone().sub(from);
      const len = dir.length();
      dir.normalize();
      const headLen = 0.18;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, len - headLen, 10), mat);
      shaft.quaternion.setFromUnitVectors(up, dir);
      shaft.position.copy(from).addScaledVector(dir, (len - headLen) / 2);
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.085, headLen, 14), mat);
      head.quaternion.setFromUnitVectors(up, dir);
      head.position.copy(to).addScaledVector(dir, -headLen / 2);
      compGroup.add(shaft, head);
    };
    const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
    const v1R = TANKS.v1.x + TANKS.v1.r + 0.06;
    const v1L = TANKS.v1.x - TANKS.v1.r - 0.06;
    const v2R = TANKS.v2.x + TANKS.v2.r + 0.08;
    const v3L = TANKS.v3.x - TANKS.v3.r - 0.08;
    addArrow(V(v1L, 1.0), V(v2R, 1.0)); // k12: V1 → V2
    addArrow(V(v2R, 0.5), V(v1L, 0.5)); // k21: V2 → V1
    addArrow(V(v1R, 1.0), V(v3L, 1.0)); // k13: V1 → V3
    addArrow(V(v3L, 0.5), V(v1R, 0.5)); // k31: V3 → V1
    addArrow(V(TANKS.v1.x, -0.06), V(TANKS.v1.x, -0.75)); // k10: elimination
    // ke0: V1 → effect site, curved in front of V3 (the effect site has no mass back-flow in the model).
    const keMat = new THREE.MeshStandardMaterial({ color: 0x6ee7b7, emissive: 0x10b981, emissiveIntensity: 0.4 });
    const keCurve = new THREE.QuadraticBezierCurve3(
      V(TANKS.v1.x + 0.25, 0.25, TANKS.v1.r * 0.8),
      V(TANKS.v3.x, 0.05, 1.95),
      V(TANKS.ce.x - 0.08, 0.25, TANKS.ce.r + 0.08),
    );
    compGroup.add(new THREE.Mesh(new THREE.TubeGeometry(keCurve, 40, 0.03, 8, false), keMat));
    {
      const end = keCurve.getPoint(1);
      const tan = keCurve.getTangent(1).normalize();
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 14), keMat);
      head.quaternion.setFromUnitVectors(up, tan);
      head.position.copy(end).addScaledVector(tan, 0.06);
      compGroup.add(head);
    }
    const kText = (pos: [number, number, number], fr: string, en: string, color = '#e2e8f0') =>
      addText(compGroup, pos, fr, en, { color, bold: true, size: 11, pill: true });
    const midL = (v1L + v2R) / 2;
    const midR = (v1R + v3L) / 2;
    kText([midL, 1.27, 0], 'k12', 'k12');
    kText([midL, 0.23, 0], 'k21', 'k21');
    kText([midR, 1.27, 0], 'k13', 'k13');
    kText([midR, 0.23, 0], 'k31', 'k31');
    kText([TANKS.v1.x + 0.12, -0.98, 0], 'k10 (élimination)', 'k10 (elimination)');
    const kePt = keCurve.getPoint(0.55);
    kText([kePt.x, kePt.y - 0.22, kePt.z], 'ke0', 'ke0', '#6ee7b7');

    // GABA_A receptor: five subunits around a central pore, in a membrane slab; Cl⁻ ions flow through the pore.
    const SYN_X = 4.15;
    const SYN_Y = 1.15;
    const membrane = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.42, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.16, depthWrite: false }),
    );
    membrane.position.set(SYN_X, SYN_Y, 0);
    compGroup.add(membrane);
    const receptorRing = new THREE.Group();
    receptorRing.position.set(SYN_X, SYN_Y, 0);
    const subMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.25 });
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const sub = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.55, 6, 10), subMat);
      sub.position.set(Math.cos(ang) * 0.38, 0, Math.sin(ang) * 0.38);
      receptorRing.add(sub);
    }
    compGroup.add(receptorRing);

    const clCount = 48;
    const clMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.06, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xfde047 }),
      clCount
    );
    compGroup.add(clMesh);

    // Labels: name of each compartment in the model + its live value (what the kernel state exposes).
    const tankLabel = (t: { x: number; css: string }) => {
      const l = createLabel({
        anchor: new THREE.Vector3(t.x, COMP_H * 1.4, 0),
        offset: new THREE.Vector3(0, 0.38, 0),
        text: '',
        color: t.css,
        dotRadius: 0.035,
      });
      compGroup.add(l.group);
      return l;
    };
    const compLabels: Record<'v1' | 'v2' | 'v3' | 'ce', AnatomyLabel> = {
      v1: tankLabel(TANKS.v1),
      v2: tankLabel(TANKS.v2),
      v3: tankLabel(TANKS.v3),
      ce: tankLabel(TANKS.ce),
    };
    const synLabel = createLabel({
      anchor: new THREE.Vector3(SYN_X, SYN_Y - 0.95, 0.3),
      offset: new THREE.Vector3(0, -0.55, 0.25),
      text: '',
      color: '#38bdf8',
      dotRadius: 0.035,
    });
    compGroup.add(synLabel.group);
    compGroup.position.set(-0.3, -0.95, 0);
    scene.add(compGroup);

    createTieredRenderer(canvas).then((handle) => {
      if (disposed) {
        handle.dispose();
        return;
      }
      handleDispose = handle.dispose;
      controls = new OrbitControls(camera, canvas);
      controls.enableDamping = true;
      controls.target.set(0, 0, 0);

      scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 1.1));
      const dir = new THREE.DirectionalLight(0xffffff, 1.1);
      dir.position.set(4, 8, 4);
      scene.add(dir);

      /** Distance that keeps ±halfW in frame horizontally (phones are narrow; desktop keeps the preset). */
      const fitDistance = (mode: keyof typeof VIEW_CAMERA) => {
        const preset = VIEW_CAMERA[mode];
        const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        return Math.max(preset.pos.length(), preset.halfW / (tanHalf * camera.aspect));
      };
      let shownView: keyof typeof VIEW_CAMERA | null = null;
      const applyView = (mode: keyof typeof VIEW_CAMERA, resetDirection: boolean) => {
        const dirV = resetDirection
          ? VIEW_CAMERA[mode].pos.clone().normalize()
          : camera.position.clone().sub(controls!.target).normalize();
        if (resetDirection) controls!.target.copy(VIEW_CAMERA[mode].target);
        camera.position.copy(controls!.target).addScaledVector(dirV, fitDistance(mode));
        controls!.update();
      };

      const resize = () => {
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        handle.renderer.setSize(w, h, false);
        labelRenderer.setSize(w, h);
        const isNarrow = w < 600;
        if (isNarrow !== narrowRef.current) {
          narrowRef.current = isNarrow;
          setNarrow(isNarrow);
          labelsDirty = true;
        }
        if (shownView) applyView(shownView, false);
      };
      let labelsDirty = true;
      resize();
      ro = new ResizeObserver(resize);
      ro.observe(container);

      const dummy = new THREE.Object3D();
      const pkDriver = makeFrameDriver(pkClockRef.current);
      const eegDriver = makeFrameDriver(eegClockRef.current);
      unbindVisibility = bindPageVisibility([pkClockRef.current, eegClockRef.current]);
      let lastUi = performance.now();
      let uiAcc = 0;
      let dsaAcc = 0;
      let lastFr = frRef.current;
      const c0 = cfgRef.current;
      let pSt = primEngRef.current.stepTci(c0.primaryPk, c0.targetCe, 0);
      let gSt = ghostEngRef.current.stepTci(c0.ghostPk, c0.targetCe, 0);
      let rSt = remiEngRef.current.stepTci(c0.remiPk, c0.remiCeTarget, 0);
      let shownBis = 0;
      let eeg: ReturnType<typeof synthesizeEegSpectrum> | null = null;

      const updateCompLabels = (c: typeof c0) => {
        const isFr = frRef.current;
        const short = narrowRef.current;
        const pk = c.primaryPk;
        // Which peripheral compartment exchanges faster is read from the model's own rate constants.
        const v2Fast = pk.k21 >= pk.k31;
        const speed = (fast: boolean) => (isFr ? (fast ? 'rapide' : 'lent') : fast ? 'fast' : 'slow');
        const val = (s: string) => (short ? undefined : s);
        compLabels.v1.setText(
          short ? 'V1' : isFr ? 'V1 central (plasma)' : 'V1 central (plasma)',
          val(`Cp ${pSt.cp.toFixed(2)} µg/mL`),
        );
        compLabels.v2.setText(
          short ? 'V2' : isFr ? `V2 périphérique ${speed(v2Fast)}` : `V2 peripheral, ${speed(v2Fast)}`,
          val(isFr ? `quantité A2 ${pSt.a2.toFixed(0)} mg` : `amount A2 ${pSt.a2.toFixed(0)} mg`),
        );
        compLabels.v3.setText(
          short ? 'V3' : isFr ? `V3 périphérique ${speed(!v2Fast)}` : `V3 peripheral, ${speed(!v2Fast)}`,
          val(isFr ? `quantité A3 ${pSt.a3.toFixed(0)} mg` : `amount A3 ${pSt.a3.toFixed(0)} mg`),
        );
        compLabels.ce.setText(
          short ? 'Ce' : isFr ? 'Site effet (Ce)' : 'Effect site (Ce)',
          val(`Ce ${pSt.ce.toFixed(2)} µg/mL`),
        );
        synLabel.setText(
          short ? 'GABA_A' : isFr ? 'Récepteur GABA_A (pentamère, schéma)' : 'GABA_A receptor (pentamer, schematic)',
          short
            ? undefined
            : isFr
              ? 'points jaunes : ions Cl⁻ traversant le pore'
              : 'yellow dots: Cl⁻ ions crossing the pore',
        );
      };

      const loop = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(loop);
        const now = performance.now();
        const dtSec = Math.min((now - lastUi) / 1000, 1);
        lastUi = now;
        const c = cfgRef.current;

        // Pharmacokinetics on the shared clock: fixed 0.25 s simulated steps (frame-rate independent).
        const pkClock = pkClockRef.current;
        const pkSteps = pkDriver.frame(now);
        const dtMin = pkClock.stepSec / 60;
        for (let k = 0; k < pkSteps; k++) {
          pSt = primEngRef.current.stepTci(c.primaryPk, c.targetCe, dtMin);
          gSt = ghostEngRef.current.stepTci(c.ghostPk, c.targetCe, dtMin);
          rSt = remiEngRef.current.stepTci(c.remiPk, c.remiCeTarget, dtMin);
        }

        // Raw EEG at a fixed 128 Hz in real time (the trace's frequencies stay true at any PK speed).
        const eegClock = eegClockRef.current;
        const eegSteps = eegDriver.frame(now);
        for (let k = 0; k < eegSteps; k++) {
          const tEeg = eegClock.simTimeSec - (eegSteps - 1 - k) * eegClock.stepSec;
          eeg = synthesizeEegSpectrum({
            propofolCe: pSt.ce,
            ce50: c.primaryPk.ce50,
            ageYears: c.ageYears,
            nmbParalyzedAwakeTrap: c.nmbTrap,
            untreatedPain: c.painDropout,
            bis2HzFilterOn: c.bisFilterOn,
            timeSec: tEeg,
          });
          rawBufRef.current.push(eeg.rawSampleUv);
          if (rawBufRef.current.length > EEG_TRACE_SAMPLES) rawBufRef.current.shift();
        }
        // Displayed BIS lags the raw index; smoothing runs in simulated seconds, like the PK.
        if (eeg) shownBis = bisSmootherRef.current.update(eeg.displayedBisLag, pkSteps * pkClock.stepSec);

        // One column per DSA_COL_SEC of EEG time (the remainder carries over, so the time axis is exact).
        if (eeg && eegSteps > 0) dsaAcc += eegSteps * eegClock.stepSec;
        let pushed = 0;
        while (eeg && dsaAcc >= DSA_COL_SEC && pushed < DSA_COLS) {
          dsaAcc -= DSA_COL_SEC;
          pushed++;
          dsaGridRef.current.shift();
          dsaGridRef.current.push(eeg.spectrum30Hz);
          dsaFilledRef.current = Math.min(DSA_COLS, dsaFilledRef.current + 1);
        }
        if (dsaAcc >= DSA_COL_SEC) dsaAcc = 0;
        const simTimeSec = eegClock.simTimeSec;

        // Toggle visible view; each view gets its own framing when it is shown.
        if (shownView !== c.viewMode) {
          shownView = c.viewMode;
          applyView(c.viewMode, true);
          labelsDirty = true;
        }
        dsaGroup.visible = c.viewMode === 'dsa_3d';
        compGroup.visible = c.viewMode === 'compartments_synapse';

        if (dsaGroup.visible) {
          // Tilt slider: 0° = 3D relief, 90° = flat DSA facing the default camera (like a monitor).
          const flatScale = 1 - c.tiltDeg / 90;
          const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
          const colAttr = terrainGeo.attributes.color as THREE.BufferAttribute;
          const firstFilled = DSA_COLS - dsaFilledRef.current;
          const heightAt = (r: number, col: number) =>
            col < firstFilled ? 0 : dsaGridRef.current[col][r] * DSA_H * flatScale;
          for (let r = 0; r < DSA_ROWS; r++) {
            for (let col = 0; col < DSA_COLS; col++) {
              const idx = vIdx(r, col);
              if (col < firstFilled) {
                // No spectrum yet for this column: flat and grey, not "low power" blue.
                posAttr.setY(idx, 0);
                colAttr.setXYZ(idx, noData.r, noData.g, noData.b);
                continue;
              }
              const pwr = Math.min(1, Math.max(0, dsaGridRef.current[col][r]));
              posAttr.setY(idx, pwr * DSA_H * flatScale);
              const li = Math.round(pwr * 100) * 3;
              colAttr.setXYZ(idx, DSA_LUT[li], DSA_LUT[li + 1], DSA_LUT[li + 2]);
            }
          }
          posAttr.needsUpdate = true;
          colAttr.needsUpdate = true;
          // Draped grid lines.
          let g = 0;
          const put = (x: number, y: number, z: number) => {
            gridPos[g++] = x;
            gridPos[g++] = y + 0.012;
            gridPos[g++] = z;
          };
          for (const hz of DSA_FREQ_TICKS) {
            const r = hz - 1;
            for (let col = 0; col < DSA_COLS - 1; col++) {
              put(colX(col), heightAt(r, col), freqZ(hz));
              put(colX(col + 1), heightAt(r, col + 1), freqZ(hz));
            }
          }
          for (const tc of tickCols) {
            const c0i = Math.floor(tc);
            const c1i = Math.min(DSA_COLS - 1, c0i + 1);
            const f = tc - c0i;
            for (let r = 0; r < DSA_ROWS - 1; r++) {
              const y0 = heightAt(r, c0i) * (1 - f) + heightAt(r, c1i) * f;
              const y1 = heightAt(r + 1, c0i) * (1 - f) + heightAt(r + 1, c1i) * f;
              put(colX(tc), y0, freqZ(r + 1));
              put(colX(tc), y1, freqZ(r + 2));
            }
          }
          (gridGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
          const elevation = Math.atan2(VIEW_CAMERA.dsa_3d.pos.y, VIEW_CAMERA.dsa_3d.pos.z);
          dsaGroup.rotation.x = (c.tiltDeg / 90) * (Math.PI / 2 - elevation);
        } else {
          // Fill heights: each compartment on its own display scale (schematic, not comparable between tanks).
          const scaleTank = (mesh: THREE.Mesh, norm: number) => {
            const s = Math.max(0.04, Math.min(1.4, norm));
            mesh.scale.y = s * COMP_H;
          };
          scaleTank(v1Tank, pSt.cp / 6);
          scaleTank(v2Tank, pSt.a2 / (c.primaryPk.v2 * 4));
          scaleTank(v3Tank, pSt.a3 / (c.primaryPk.v3 * 1.2));
          scaleTank(ceTank, pSt.ce / 5);

          const poreOpen = Math.min(1, pSt.ce / Math.max(1, c.primaryPk.ce50));
          receptorRing.scale.set(1 + poreOpen * 0.28, 1, 1 + poreOpen * 0.28);
          for (let i = 0; i < clCount; i++) {
            const phase = ((simTimeSec * (0.4 + poreOpen * 2.2) + i / clCount) % 1);
            const r = 0.08 + (i % 4) * 0.05;
            const ang = i * 1.3;
            dummy.position.set(
              SYN_X + Math.cos(ang) * r,
              SYN_Y + 0.85 - phase * 1.7,
              Math.sin(ang) * r
            );
            dummy.scale.setScalar(0.5 + poreOpen * 0.8);
            dummy.updateMatrix();
            clMesh.setMatrixAt(i, dummy.matrix);
          }
          clMesh.instanceMatrix.needsUpdate = true;
        }

        if (lastFr !== frRef.current) {
          lastFr = frRef.current;
          for (const it of i18nTexts) it.t.set(lastFr ? it.fr : it.en);
          labelsDirty = true;
        }

        uiAcc += dtSec;
        if ((uiAcc > 0.14 && eeg) || labelsDirty) {
          labelsDirty = false;
          for (const b of bandTexts) b.t.set(narrowRef.current ? b.short : frRef.current ? b.fr : b.en);
          if (compGroup.visible) updateCompLabels(c);
        }
        if (uiAcc > 0.14 && eeg) {
          uiAcc = 0;
          setSimTimeSec(pkClock.simTimeSec);
          setPrimState(pSt);
          setGhostState(gSt);
          setRemiState(rSt);
          setEegMeta({
            bis: Math.round(shownBis),
            sr: eeg.suppressionRatioPct,
            label: eeg.trueBrainStateLabel,
          });
          drawRawEeg(rawCanvasRef.current, rawBufRef.current, frRef.current);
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
      handleDispose?.();
      labelRenderer.domElement.remove();
      canvas.remove();
    };
  }, []);

  const resetAll = () => {
    primEngRef.current.reset();
    ghostEngRef.current.reset();
    remiEngRef.current.reset();
    bisSmootherRef.current.reset();
    pkClockRef.current.reset();
  };

  // Synthetic manual-pump educational schedule (strictly fictional avatar exercise)
  const manualBolusMg = Math.round(targetCe * primaryPk.v1 * 0.85);
  const manualRate10MlH = Math.round((primaryPk.k10 * primaryPk.v1 * targetCe * 60) / 10 * 1.25);
  const manualRate30MlH = Math.round((primaryPk.k10 * primaryPk.v1 * targetCe * 60) / 10 * 1.05);

  return (
    <main className="flex-1 max-w-[1600px] w-full mx-auto p-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
      <section className="lg:col-span-8 flex flex-col gap-3">
        <div className="bg-oa-canvas border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-3 py-2 bg-oa-surface2 border-b border-slate-800 flex flex-wrap justify-between items-center gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setViewMode('dsa_3d')}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer flex items-center gap-1 ${
                  viewMode === 'dsa_3d' ? 'bg-cyan-600 border-cyan-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}
              >
                <Brain className="w-3.5 h-3.5" /> {L('Spectrogramme DSA 3D→2D', '3D→2D DSA Spectrogram')}
              </button>
              <button
                onClick={() => setViewMode('compartments_synapse')}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer flex items-center gap-1 ${
                  viewMode === 'compartments_synapse' ? 'bg-cyan-600 border-cyan-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> {L('Compartiments 3D + synapse GABA_A', '3D Compartments + GABA_A Synapse')}
              </button>
            </div>
            <div className="w-full flex flex-wrap items-center gap-2">
              <SimSpeedControl fr={fr} speeds={[1, 5, 15, 60]} speed={pkSpeed} onSpeed={setPkSpeed} paused={paused} onTogglePause={() => setPaused((x) => !x)} simTimeSec={simTimeSec} />
              <span className="text-[10px] text-slate-500">
                {L(
                  'La vitesse s’applique à la pharmacocinétique et à l’index affiché. Le tracé EEG brut reste en temps réel (128 Hz, 4 s).',
                  'Speed applies to the pharmacokinetics and the displayed index. The raw EEG trace stays in real time (128 Hz, 4 s).',
                )}
              </span>
            </div>

            {viewMode === 'dsa_3d' && (
              <div className="flex items-center gap-2 text-[11px]">
                <span className="text-slate-300">{L('Relief 3D ↔ DSA 2D', '3D Mountain ↔ 2D DSA')}</span>
                <input
                  type="range"
                  min={0}
                  max={90}
                  value={tiltDeg}
                  onChange={(e) => setTiltDeg(Number(e.target.value))}
                  aria-label={L('Inclinaison : relief 3D ↔ DSA 2D', 'Tilt: 3D mountain ↔ 2D DSA')}
                  className="w-28"
                />
                <span className="font-mono text-cyan-300">{tiltDeg}°</span>
              </div>
            )}
          </div>

          <div ref={viewportRef} className="relative w-full h-[330px] sm:h-[370px] touch-none" />

          {/* Legend of the 3D view: what colour, height and fill mean (no numbers beyond what the kernel computes). */}
          <div className="px-3 py-2 bg-oa-surface2 border-t border-slate-800 text-[11px] text-slate-300 space-y-1.5">
            {viewMode === 'dsa_3d' ? (
              <>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-semibold text-slate-100">{L('Puissance relative', 'Relative power')}</span>
                  <span className="font-mono text-slate-400">0</span>
                  <span className="inline-block h-2.5 w-32 sm:w-44 rounded-sm border border-slate-700" style={{ background: DSA_GRADIENT_CSS }} />
                  <span className="font-mono text-slate-400">1</span>
                  <span className="text-slate-400">
                    {L('(sans unité, spectre EEG synthétique ; couleur et hauteur du relief = même grandeur)', '(unitless, synthetic EEG spectrum; colour and relief height = same quantity)')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <span className="inline-block h-2.5 w-3 rounded-sm" style={{ background: DSA_NO_DATA }} />
                    {L('pas encore de données', 'no data yet')}
                  </span>
                </div>
                <div className="text-slate-400">
                  {L(
                    `Lecture : temps réel en abscisse (${Math.round((DSA_COLS - 1) * DSA_COL_SEC * 10) / 10} s affichées, une colonne par ${String(DSA_COL_SEC).replace('.', ',')} s), fréquence ${DSA_FREQ_TICKS[0]}–${DSA_ROWS} Hz en ordonnée. Éveil : plateau β/EMG uniforme (bloc chaud dans les hautes fréquences). Plan GABAergique : bandes δ (ondes lentes) + α frontal. Profils illustratifs, non calibrés.`,
                    `Reading: real time on x (${Math.round((DSA_COLS - 1) * DSA_COL_SEC * 10) / 10} s shown, one column per ${DSA_COL_SEC} s), frequency ${DSA_FREQ_TICKS[0]}–${DSA_ROWS} Hz on y. Awake: flat β/EMG plateau (warm block in the high frequencies). GABAergic plane: δ (slow waves) + frontal α bands. Illustrative, uncalibrated profiles.`,
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="text-slate-400">
                  <span className="font-semibold text-amber-300">{L('Schéma', 'Schematic')}</span>{' '}
                  {L(
                    `— propofol, modèle principal (${primaryModel}). Chaque cylindre se remplit à sa propre échelle : ne pas comparer les hauteurs entre cylindres. Flèches : échanges k12/k21 et k13/k31, élimination k10, équilibration plasma → site effet ke0.`,
                    `— propofol, primary model (${primaryModel}). Each cylinder fills on its own scale: do not compare heights between cylinders. Arrows: k12/k21 and k13/k31 exchange, k10 elimination, plasma → effect-site equilibration ke0.`,
                  )}
                </div>
                {narrow && primState && (
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5 font-mono text-[10.5px]">
                    <li><span className="text-sky-300">V1</span> {L('central (plasma)', 'central (plasma)')} · <span className="whitespace-nowrap">Cp {primState.cp.toFixed(2)} µg/mL</span></li>
                    <li><span className="text-emerald-300">Ce</span> {L('site effet', 'effect site')} · <span className="whitespace-nowrap">{primState.ce.toFixed(2)} µg/mL</span></li>
                    <li>
                      <span className="text-indigo-300">V2</span> {L('périph.', 'periph.')} {primaryPk.k21 >= primaryPk.k31 ? L('rapide', 'fast') : L('lent', 'slow')} · <span className="whitespace-nowrap">A2 {primState.a2.toFixed(0)} mg</span>
                    </li>
                    <li>
                      <span className="text-purple-300">V3</span> {L('périph.', 'periph.')} {primaryPk.k21 >= primaryPk.k31 ? L('lent', 'slow') : L('rapide', 'fast')} · <span className="whitespace-nowrap">A3 {primState.a3.toFixed(0)} mg</span>
                    </li>
                    <li className="col-span-2">
                      <span className="text-sky-300">GABA_A</span> {L('récepteur pentamère (schéma) ; points jaunes = ions Cl⁻', 'pentameric receptor (schematic); yellow dots = Cl⁻ ions')}
                    </li>
                  </ul>
                )}
              </>
            )}
          </div>

          <div className="px-3 py-2 bg-oa-surface2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-amber-300">{brainStateText(eegMeta.label)}</span>
            <span className="font-mono text-slate-300">
              {L('BIS traité (lissage 15 s, simulé) :', 'Processed BIS (15 s smoothing, simulated):')} <strong className="text-cyan-300">{eegMeta.bis}</strong> • {L('Rapport de suppression :', 'SR:')} <strong className="text-rose-300">{eegMeta.sr}%</strong>
            </span>
          </div>
        </div>

        {/* Raw Frontal EEG + Dual-Model Ghost Telemetry */}
        <div className="bg-oa-canvas border border-slate-800 rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
            <div className="bg-slate-900 rounded-lg p-2 border border-cyan-500/30">
              <div className="text-[10px] text-cyan-400">{L('Principal', 'Primary')} ({primaryModel.toUpperCase()})</div>
              <div className="font-bold text-white">
                Ce {primState ? primState.ce.toFixed(2) : '0.00'} µg/mL
              </div>
              <div className="text-[10px] text-slate-400">
                Cp {primState ? primState.cp.toFixed(2) : '0'} • {(primState ? primState.infusionRateMgMin * 6 : 0).toFixed(0)} mL/h
              </div>
            </div>
            <div className="bg-slate-900 rounded-lg p-2 border border-amber-500/30">
              <div className="text-[10px] text-amber-400">{L('Fantôme', 'Ghost')} ({ghostModel.toUpperCase()})</div>
              <div className="font-bold text-amber-200">
                Ce {ghostState ? ghostState.ce.toFixed(2) : '0.00'} µg/mL
              </div>
              <div className="text-[10px] text-slate-400">
                {L('Débit', 'Rate')} {(ghostState ? ghostState.infusionRateMgMin * 6 : 0).toFixed(0)} mL/h • {L('Masse maigre', 'LBM')} {ghostPk.lbmJames.toFixed(0)} kg
              </div>
            </div>
            <div className="bg-slate-900 rounded-lg p-2 border border-purple-500/30">
              <div className="text-[10px] text-purple-400">{L('Rémifentanil (Minto)', 'Remifentanil (Minto)')}</div>
              <div className="font-bold text-purple-200">
                Ce {remiState ? remiState.ce.toFixed(2) : '0.00'} ng/mL
              </div>
              <div className="text-[10px] text-slate-400">ke0 {remiPk.ke0.toFixed(2)} min⁻¹</div>
            </div>
            <div className="bg-slate-900 rounded-lg p-2 border border-emerald-500/30">
              <div className="text-[10px] text-emerald-400">{L('Ce50 du modèle', 'Model Ce50')} ({primaryModel})</div>
              <div className="font-bold text-emerald-200">
                Ce50 = {primaryPk.ce50.toFixed(2)} µg/mL
              </div>
              <div className="text-[10px] text-slate-400">{L('À la Ce50, le BIS du modèle vaut 93 / 2 ≈ 47', 'At Ce50 the model BIS is 93 / 2 ≈ 47')}</div>
            </div>
          </div>

          <canvas
            ref={rawCanvasRef}
            className="w-full h-28 block rounded-lg bg-oa-canvas"
            aria-label={L('EEG frontal brut, monovoie (µV)', 'Single-channel raw frontal EEG (µV)')}
          />
        </div>
      </section>

      <aside className="lg:col-span-4 flex flex-col gap-3 text-xs">
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2.5">
          <div className="flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              {L('1. Avatar synthétique et comparateur fantôme', '1. Synthetic Avatar & Dual-Model Ghost')}
            </h2>
            <button onClick={resetAll} className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer">
              <RotateCcw className="w-3 h-3" /> {L('Réinitialiser', 'Reset')}
            </button>
          </div>

          <select
            value={avatarIdx}
            onChange={(e) => {
              setAvatarIdx(Number(e.target.value));
              resetAll();
            }}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs"
          >
            {SYNTHETIC_AVATARS.map((av, idx) => (
              <option key={av.id} value={idx}>{avatarText(av, idx)}</option>
            ))}
          </select>
          {(avatar.id === 'bariatric' || avatar.id === 'pediatric') && primaryModel !== 'eleveld' && (
            <p className="text-[11px] rounded border border-amber-400/40 bg-amber-400/10 px-2 py-1 text-amber-200">
              {L(
                'Attention : chez cet avatar (obésité sévère ou enfant), seul le modèle d’Eleveld (2018) est validé sur ces extrêmes ; Schnider et Marsh restent affichés à titre comparatif.',
                'Caution: for this avatar (severe obesity or child), only Eleveld (2018) is validated across these extremes; Schnider and Marsh are shown for comparison only.'
              )}
            </p>
          )}

          <div className="grid grid-cols-2 gap-2">
            <label>
              <span className="text-[10px] text-cyan-300">{L('Modèle pharmacocinétique principal', 'Primary Model')}</span>
              <select
                value={primaryModel}
                onChange={(e) => setPrimaryModel(e.target.value as PropofolModelId)}
                className="w-full mt-0.5 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1"
              >
                <option value="eleveld">Eleveld (2018)</option>
                <option value="schnider">{L('Schnider (1998), à vérifier', 'Schnider (1998), to verify')}</option>
                <option value="marsh">{L('Marsh (1991), ke0 à vérifier', 'Marsh (1991), ke0 to verify')}</option>
              </select>
            </label>
            <label>
              <span className="text-[10px] text-amber-300">{L('Comparateur fantôme', 'Ghost Comparator')}</span>
              <select
                value={ghostModel}
                onChange={(e) => setGhostModel(e.target.value as PropofolModelId)}
                className="w-full mt-0.5 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1"
              >
                <option value="schnider">{L('Schnider (1998), à vérifier', 'Schnider (1998), to verify')}</option>
                <option value="marsh">{L('Marsh (1991), ke0 à vérifier', 'Marsh (1991), ke0 to verify')}</option>
                <option value="eleveld">Eleveld (2018)</option>
              </select>
            </label>
          </div>

          <label className="block">
            <div className="flex justify-between text-[11px]">
              <span>{L('Propofol — Ce cible (AIVOC)', 'Propofol Target Ce')}</span>
              <span className="font-mono text-cyan-300">{targetCe.toFixed(1)} µg/mL</span>
            </div>
            <input type="range" min={0} max={7.5} step={0.1} value={targetCe}
              onChange={(e) => setTargetCe(parseFloat(e.target.value))} className="w-full" />
          </label>

          <label className="block">
            <div className="flex justify-between text-[11px]">
              <span>{L('Rémifentanil — Ce cible (Minto, covariables à vérifier)', 'Remifentanil Target Ce (Minto, covariates to verify)')}</span>
              <span className="font-mono text-purple-300">{remiCeTarget.toFixed(1)} ng/mL</span>
            </div>
            <input type="range" min={0} max={8} step={0.2} value={remiCeTarget}
              onChange={(e) => setRemiCeTarget(parseFloat(e.target.value))} className="w-full" />
          </label>
        </div>

        {/* EEG / BIS Pitfalls Interactive Toggles */}
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" /> {L('2. Pièges de l’EEG brut et du BIS traité', '2. Raw EEG & Processed BIS Pitfalls')}
          </h2>
          <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer">
            <span>{L('Filtre d’affichage passe-haut 2 Hz (masque les ondes lentes — illustration)', '2 Hz high-pass display filter (hides slow waves — illustration)')}</span>
            <input type="checkbox" checked={bisFilterOn} onChange={(e) => setBisFilterOn(e.target.checked)} />
          </label>
          <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer">
            <span>{L('Curarisation seule, patient éveillé (BIS descendu à 44–47 chez des volontaires)', 'NMB alone, patient awake (BIS fell to 44–47 in volunteers)')}</span>
            <input type="checkbox" checked={nmbTrap} onChange={(e) => { setNmbTrap(e.target.checked); if (e.target.checked) setTargetCe(0); }} />
          </label>
          <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer">
            <span>{L('Nociception non traitée (disparition de l’alpha)', 'Untreated Nociception (Alpha Dropout)')}</span>
            <input type="checkbox" checked={painDropout} onChange={(e) => setPainDropout(e.target.checked)} />
          </label>
        </div>

        {/* Educational Manual Syringe Pump Exercise (Non-TCI Hospitals) */}
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-1.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            {L('3. Exercice au pousse-seringue manuel (avatar synthétique uniquement)', '3. Manual Pump Exercise (Synthetic Avatar Only)')}
          </h2>
          <p className="text-[10px] text-slate-400">
            {L(
              'Exercice pédagogique de paliers décroissants au pousse-seringue (10 mg/mL, avatar fictif uniquement) pour les sites sans AIVOC :',
              'Educational syringe-pump step-down exercise (10 mg/mL, fictional avatar only) for non-TCI sites:'
            )}
          </p>
          <div className="font-mono text-[11px] bg-slate-950 p-2 rounded-lg border border-slate-800 space-y-1 text-emerald-300">
            <div>{L('Bolus d’induction :', 'Induction Bolus:')} ~{manualBolusMg} mg ({(manualBolusMg / 10).toFixed(1)} mL)</div>
            <div>{L('Débit 0–10 min :', '0–10 min Rate:')} ~{manualRate10MlH} mL/h → 10–30 min{L(' :', ':')} ~{manualRate30MlH} mL/h</div>
            <div className="text-amber-300/90 text-[10px]">
              CL1: {ghostModel} {(ghostPk.k10 * ghostPk.v1).toFixed(2)} L/min vs {primaryModel} {(primaryPk.k10 * primaryPk.v1).toFixed(2)} L/min
            </div>
            <div className="text-slate-500 text-[10px]">
              {L(
                'Heuristique du simulateur dérivée de la clairance du modèle — pas un schéma posologique.',
                'Simulator heuristic from model clearance — not a dosing regimen.'
              )}
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}

function drawRawEeg(canvas: HTMLCanvasElement | null, buf: number[], fr: boolean) {
  if (!canvas || buf.length < 2) return;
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
  ctx.fillStyle = '#04070e';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();

  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  buf.forEach((uv, i) => {
    // Fixed time base: the trace always spans EEG_TRACE_SAMPLES samples (4 s at 128 Hz).
    const x = ((i + EEG_TRACE_SAMPLES - buf.length) / (EEG_TRACE_SAMPLES - 1)) * w;
    const y = h / 2 - (uv / 85) * (h * 0.44);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 10px ui-monospace, monospace';
  ctx.fillText(fr ? 'EEG frontal brut, monovoie (µV) · 4 s, temps réel' : 'Single-channel raw frontal EEG (µV) · 4 s, real time', 8, 13);
  ctx.restore();
}

