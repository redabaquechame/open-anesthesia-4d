import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, type Stage } from '../../engine/createStage';
import { createLabel, type AnatomyLabel } from '../../engine/labels';
import { applyFresnelRim, type FresnelRimHandle } from '../../engine/fresnelXray';
import { GasFlowTubeController, SodaLimeCanisterController, type GasMix } from './circuitFlowShaders';
import {
  REGIONAL_GAS_STANDARDS,
  VOLATILE_AGENTS,
  type GasStandardId,
  type VolatileAgentId,
} from '../../standards/clinicalStandards';
import type {
  MachineAndPatientParams,
  SimulationSnapshot,
  VentilatorDriveType,
} from '../../physics/circuitLungKernel';
import { alarmLabel } from '../../standards/alarmLabels';

/**
 * M1 anaesthesia workstation, drawn on the shared stage (image-based light, soft shadows, bloom,
 * adaptive quality). Geometry is procedural but follows the real parts and the layout of one real machine
 * (Mindray WATO EX-65, see buildWorkstationAndCircuit): a total flowmeter with its float, electronic
 * flowmeters, Bourdon pipeline gauges, a dial vaporizer, accordion bellows in a graduated
 * housing, corrugated breathing limbs, a granular CO₂ absorber, a lathe-turned reservoir bag and
 * a test lung on the Y-piece that inflates with the simulated lung volume.
 * Everything that moves reads the physics snapshot; nothing here computes physiology.
 */

interface ParticleState {
  segment: 'fgf' | 'insp' | 'exp' | 'return';
  t: number;
  speedOffset: number;
  radialJitter: THREE.Vector3;
}

type GasKey = 'o2' | 'air' | 'n2o';

const SODA_FRESH = new THREE.Color(0xf1f5f9);
const SODA_EXHAUSTED = new THREE.Color(0x7e22ce);
const O2_COLOR = new THREE.Color(0x38bdf8);
const CO2_COLOR = new THREE.Color(0xf43f5e);
const ARGON_COLOR = new THREE.Color(0xc084fc);

// Layout of the Mindray WATO EX-65 (Operator's Manual § 2.2 and B-3), 3.6 scene units per metre, floor at y = -2.62:
// 1355 mm high, 700 mm wide (950 mm with the breathing system), 610 mm deep, worktable at 860 mm.
/** Centre of the machine body (x). */
const X0 = 0.9;
/** Ventilator drive above the breathing-system block (left of the body), drawn at DRIVE_SCALE. */
const BAY = new THREE.Vector3(-1.35, 1.06, -0.05);
const DRIVE_SCALE = 0.55;
/** CO₂ absorber canister hanging under the breathing-system block. */
const ABSORBER = new THREE.Vector3(-1.05, -0.05, 0.3);
const ABSORBER_SCALE = 0.62;
const VALVE_SCALE = 0.6;
const INSP_VALVE = new THREE.Vector3(-0.6, 0.665, 0.55);
const EXP_VALVE = new THREE.Vector3(-0.92, 0.665, 0.55);
const APL = new THREE.Vector3(-0.62, 0.63, 0.0);
/** Reservoir bag on the bag arm (arm 1045 mm high). */
const BAG_MOUNT = new THREE.Vector3(-2.28, 1.06, 0.35);
/** AGSS transfer and receiving unit, left side under the worktable. */
const AGSS = new THREE.Vector3(-0.36, -0.5, 0.45);
const Y_PIECE = new THREE.Vector3(-2.55, 0.55, 1.6);
/** Centre of the ventilator screen (10.4-inch, 4:3), top left of the front. */
const SCREEN_POS = new THREE.Vector3(0.44, 1.64, 0.911);
const SCREEN_BG = '#020617';
/** Waveform area of the 1024 × 768 screen canvas. */
const TRACE_X0 = 262;
const TRACE_X1 = 862;
const WAVES = { paw: { y: 84, h: 170 }, flow: { y: 290, h: 170 }, co2: { y: 494, h: 160 } };
/** Test-lung volume (mL above its empty state) shown as a full bag. Display choice, not a measured value. */
const TEST_LUNG_FULL_ML = 1000;
/** Default view: front-left three-quarter, as in the manual's front view. */
const HOME_POS = new THREE.Vector3(-3.3, 1.5, 8.4);
const HOME_TARGET = new THREE.Vector3(-0.55, -0.1, 0.3);

// ── Geometry helpers ────────────────────────────────────────────────────────

/** Tube whose radius ripples along its length: corrugated breathing-circuit hose. */
function corrugatedTube(curve: THREE.Curve<THREE.Vector3>, radius: number, pitch: number, depth: number, radial = 14): THREE.BufferGeometry {
  const len = curve.getLength();
  const tubular = Math.max(32, Math.ceil((len / pitch) * 6));
  const geo = new THREE.TubeGeometry(curve, tubular, radius, radial, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const c = new THREE.Vector3();
  const p = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const u = i / tubular;
    curve.getPointAt(u, c);
    const k = 1 + depth * Math.sin(((u * len) / pitch) * Math.PI * 2);
    for (let j = 0; j <= radial; j++) {
      const idx = i * (radial + 1) + j;
      p.fromBufferAttribute(pos, idx).sub(c).multiplyScalar(k).add(c);
      pos.setXYZ(idx, p.x, p.y, p.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/** Accordion bellows, base at y = 0 (or top at y = 0 when `hanging`), closed at the far end. */
function bellowsGeometry(rOuter: number, rInner: number, height: number, folds: number, hanging: boolean): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = folds * 10;
  const sign = hanging ? -1 : 1;
  pts.push(new THREE.Vector2(0.001, 0));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = rInner + (rOuter - rInner) * (0.5 - 0.5 * Math.cos(t * folds * Math.PI * 2));
    pts.push(new THREE.Vector2(r, sign * t * height));
  }
  pts.push(new THREE.Vector2(rInner * 0.98, sign * height * 1.005));
  pts.push(new THREE.Vector2(0.001, sign * height * 1.005));
  if (hanging) pts.reverse();
  return new THREE.LatheGeometry(pts, 48);
}

/** Rebreathing bag: neck at y = 0, bulb hanging below. */
function bagGeometry(size: number): THREE.BufferGeometry {
  const prof: [number, number][] = [
    [0.085, 0], [0.09, -0.04], [0.075, -0.09], [0.08, -0.16], [0.15, -0.24], [0.27, -0.34], [0.37, -0.48],
    [0.42, -0.64], [0.43, -0.8], [0.4, -0.96], [0.32, -1.1], [0.2, -1.2], [0.08, -1.25], [0.001, -1.26],
  ];
  const pts = prof.map(([r, y]) => new THREE.Vector2(r * size, y * size));
  return new THREE.LatheGeometry(pts.reverse(), 40);
}

/** Cylinder with a ridged (knurled) rim, for control knobs. */
function knurledCylinder(r: number, h: number, ridges: number): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(r, r, h, ridges * 4, 1);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const rr = Math.hypot(x, z);
    if (rr < r * 0.5) continue;
    const a = Math.atan2(z, x);
    const k = 1 + 0.045 * Math.sign(Math.sin(a * ridges));
    pos.setX(i, x * k);
    pos.setZ(i, z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

function gaugeFaceTexture(label: string, ring: string, band = true): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8fafc';
  g.beginPath();
  g.arc(128, 128, 124, 0, Math.PI * 2);
  g.fill();
  g.lineWidth = 10;
  g.strokeStyle = ring;
  g.beginPath();
  g.arc(128, 128, 118, 0, Math.PI * 2);
  g.stroke();
  // 270° scale with a green operating band (no numbers: the needle is qualitative)
  const a0 = Math.PI * 0.75;
  const a1 = Math.PI * 2.25;
  if (band) {
    g.lineWidth = 14;
    g.strokeStyle = '#22c55e';
    g.beginPath();
    g.arc(128, 128, 92, a0 + (a1 - a0) * 0.5, a0 + (a1 - a0) * 0.72);
    g.stroke();
  }
  g.strokeStyle = '#0f172a';
  for (let i = 0; i <= 20; i++) {
    const a = a0 + ((a1 - a0) * i) / 20;
    const r0 = i % 5 === 0 ? 74 : 82;
    g.lineWidth = i % 5 === 0 ? 4 : 2;
    g.beginPath();
    g.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0);
    g.lineTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100);
    g.stroke();
  }
  g.fillStyle = '#0f172a';
  g.font = 'bold 34px Inter, system-ui, sans-serif';
  g.textAlign = 'center';
  g.fillText(label, 128, 190);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── Scene ───────────────────────────────────────────────────────────────────

export class WorkstationScene {
  private container: HTMLElement;
  private stage: Stage | null = null;
  private root = new THREE.Group();
  private unsubFrame: (() => void) | null = null;
  private disposed = false;
  private fr = true;

  // Peel-away outer shell
  private shellMaterials: THREE.MeshStandardMaterial[] = [];
  private shellWires: THREE.LineSegments[] = [];

  // Clinical colour materials
  private o2PipeMat!: THREE.MeshStandardMaterial;
  private airPipeMat!: THREE.MeshStandardMaterial;
  private n2oPipeMat!: THREE.MeshStandardMaterial;
  private wagdPipeMat!: THREE.MeshStandardMaterial;
  private vaporizerCollarMat!: THREE.MeshStandardMaterial;
  private vaporizerLiquidMat!: THREE.MeshStandardMaterial;
  private sodaLimeMat!: THREE.MeshStandardMaterial;
  private fgdIndicatorMat!: THREE.MeshStandardMaterial;
  private agssFloatMat!: THREE.MeshStandardMaterial;
  private alarmLampMat!: THREE.MeshStandardMaterial;
  private gaugeRings: Record<GasKey, THREE.MeshStandardMaterial> = {} as Record<GasKey, THREE.MeshStandardMaterial>;

  // Mechanics
  private driveGroups = {} as Record<VentilatorDriveType, THREE.Group>;
  private ascendingBellowsMesh!: THREE.Mesh;
  private descendingBellowsMesh!: THREE.Mesh;
  private pistonHeadMesh!: THREE.Group;
  private turbineBladeGroup!: THREE.Group;
  private vriGasFrontMesh!: THREE.Mesh;
  private glostaventLedMat!: THREE.MeshStandardMaterial;
  private inspValveDisc!: THREE.Mesh;
  private expValveDisc!: THREE.Mesh;
  private inspValveMat!: THREE.MeshStandardMaterial;
  private expValveMat!: THREE.MeshStandardMaterial;
  private manualBagMesh!: THREE.Mesh;
  private aplKnobMesh!: THREE.Mesh;
  private agssFloat!: THREE.Mesh;
  private pawNeedle!: THREE.Group;
  private flushButton!: THREE.Mesh;
  private vapDial!: THREE.Group;
  private totalFloat!: { mesh: THREE.Mesh; y0: number; h: number };
  private flowDisplay!: { canvas: HTMLCanvasElement; g: CanvasRenderingContext2D; tex: THREE.CanvasTexture; acc: number };
  private needles: { pivot: THREE.Object3D; gas: GasKey; a: number }[] = [];
  // HIGH/MID: shader absorbent and gas-flow ribbons (Sprint 2A). LOW: flat colour and particles.
  private useFlowShaders = false;
  private sodaLime: SodaLimeCanisterController | null = null;
  private flowTubes: { seg: 'fgf' | 'insp' | 'exp' | 'return'; ctrl: GasFlowTubeController }[] = [];
  private shellRims: FresnelRimHandle[] = [];

  // Test lung on the Y-piece (stands for the simulated lung)
  private testLungMesh!: THREE.Mesh;

  // Ventilator screen
  private screen: {
    canvas: HTMLCanvasElement;
    g: CanvasRenderingContext2D;
    tex: THREE.CanvasTexture;
    x: number;
    prev: [number, number, number] | null;
    acc: number;
    numAcc: number;
  } | null = null;
  private screenMesh: THREE.Mesh | null = null;

  // Particles
  private splines!: Record<'fgf' | 'insp' | 'exp' | 'return', THREE.CatmullRomCurve3>;
  private particleMesh!: THREE.InstancedMesh;
  private particles: ParticleState[] = [];
  private dummyObj = new THREE.Object3D();
  private tmpPos = new THREE.Vector3();
  private tmpColor = new THREE.Color();
  private agentColor = new THREE.Color();

  // Labels
  private labels: { l: AnatomyLabel; fr: string; en: string }[] = [];

  private latestSnapshot: SimulationSnapshot | null = null;
  private latestParams: MachineAndPatientParams | null = null;
  private activeAgent: VolatileAgentId = 'sevoflurane';
  private xrayOpacity = 0.72;
  private blind = false;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  public async init(
    initialGasStandard: GasStandardId,
    initialAgent: VolatileAgentId,
    initialDrive: VentilatorDriveType
  ): Promise<{ tier: string; backend: string } | null> {
    this.activeAgent = initialAgent;
    // Portrait or narrow viewports (phones): start further back so the whole machine and test lung fit.
    const aspect = this.container.clientWidth / Math.max(1, this.container.clientHeight);
    const back = aspect < 1.05 ? Math.min(1.9, 1.05 / aspect) : 1;
    const home = HOME_POS.clone().sub(HOME_TARGET).multiplyScalar(back).add(HOME_TARGET);
    const stage = await createStage({
      container: this.container,
      background: '#070b14',
      fov: 42,
      near: 0.1,
      far: 80,
      home: { position: home.toArray(), target: HOME_TARGET.toArray() },
      controls: { minDistance: 0.9, maxDistance: 18, maxPolarAngle: Math.PI * 0.82 },
      bloom: { strength: 0.22, radius: 0.45, threshold: 0.95 },
      shadows: true,
      envIntensity: 0.75,
      labels: true,
    });
    // React StrictMode or a quick module switch can dispose us while the stage boots.
    if (this.disposed) {
      stage.dispose();
      return null;
    }
    this.stage = stage;
    stage.scene.add(this.root);
    stage.scene.fog = new THREE.Fog('#070b14', 16, 34);

    this.useFlowShaders = stage.tier !== 'LOW';
    this.setupLighting(stage);
    this.buildWorkstationAndCircuit(stage);
    this.buildTestLung();
    this.buildScreen();
    if (this.useFlowShaders) this.buildFlowRibbons();
    else this.buildInstancedParticles(stage.budget.maxGasParticles);
    this.buildLabels();
    this.setGasStandard(initialGasStandard);
    this.setVolatileAgent(initialAgent);
    this.setDriveType(initialDrive);
    this.setXrayLevel(this.xrayOpacity);
    this.enableShadows(this.root);

    this.unsubFrame = stage.onFrame(({ dt }) => this.frame(dt));

    return { tier: stage.tier, backend: stage.budget.backend };
  }

  // ── Build ────────────────────────────────────────────────────────────────

  private setupLighting(stage: Stage): void {
    const key = stage.keyLight;
    key.position.set(3.5, 8, 6.5);
    const cam = key.shadow.camera;
    cam.left = -7;
    cam.right = 7;
    cam.top = 6;
    cam.bottom = -6;
    cam.near = 1;
    cam.far = 26;
    cam.updateProjectionMatrix();

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(16, 64),
      new THREE.MeshStandardMaterial({ color: 0x080d16, roughness: 0.95, metalness: 0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.62;
    floor.receiveShadow = true;
    floor.userData.noCast = true;
    this.root.add(floor);
    // No grid: a plain dark floor that only catches the machine's shadow (studio look, Sprint 2A).
  }

  /**
   * The machine follows the published layout of the Mindray WATO EX-65 (Operator's Manual, Mindray 2009:
   * § 2.2 Equipment appearance and B-3 Specifications), the workstation most cited in Moroccan public
   * hospitals in this app's sources. Sizes are to scale (3.6 scene units per metre); details the manual does
   * not give (colours, small parts) are drawn plainly. No logo or brand marking.
   */
  private buildWorkstationAndCircuit(stage: Stage): void {
    const M = stage.materials;
    const glassMat = M.get('glass');
    const steel = M.get('steel');
    const darkPlastic = M.get('plasticDark');
    const whitePlastic = M.get('plastic');
    const rubberMat = new THREE.MeshPhysicalMaterial({ color: 0x1f2937, roughness: 0.62, sheen: 0.5, sheenColor: new THREE.Color(0x64748b) });
    const housingMat = new THREE.MeshPhysicalMaterial({ color: 0xe5e7eb, roughness: 0.45, metalness: 0.02, clearcoat: 0.3, clearcoatRoughness: 0.45 });
    const panelMat = new THREE.MeshPhysicalMaterial({ color: 0x334155, roughness: 0.5, clearcoat: 0.2 });
    const add = (o: THREE.Object3D, x: number, y: number, z: number) => {
      o.position.set(x, y, z);
      this.root.add(o);
      return o;
    };

    // ── 1. Housing: upper body and lower column are the peel-away shell ─────
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xe5e7eb,
      roughness: 0.42,
      metalness: 0.05,
      clearcoat: 0.35,
      clearcoatRoughness: 0.4,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    this.shellMaterials.push(shellMat);
    // Fresnel rim: the outline stays readable while the X-ray slider clears the panels.
    this.shellRims.push(applyFresnelRim(shellMat, { power: 3.2, rimAlpha: 0.4, strength: 0 }));
    const shellBox = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      add(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, 0.1), shellMat), x, y, z);
      const boxGeo = new THREE.BoxGeometry(w, h, d);
      const edges = new THREE.EdgesGeometry(boxGeo);
      boxGeo.dispose();
      const wire = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.3 }));
      add(wire, x, y, z);
      this.shellWires.push(wire);
    };
    // Upper housing: 700 mm wide, from the worktable (860 mm) to just under the top shelf.
    shellBox(2.52, 1.62, 1.9, X0, 1.29, -0.1);
    // Lower column with two drawers, on the castor base.
    shellBox(2.25, 2.27, 1.85, X0, -0.795, -0.03);
    for (const y of [-0.25, -1.33]) {
      add(new THREE.Mesh(new RoundedBoxGeometry(2.0, 1.0, 0.06, 2, 0.04), shellMat), X0, y, 0.92);
      const pull = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.42, 4, 10), darkPlastic);
      pull.rotation.z = Math.PI / 2;
      add(pull, X0, y + 0.3, 0.97);
    }

    // Worktable (860 mm), side rails, pull-out writing tray, top shelf.
    add(new THREE.Mesh(new RoundedBoxGeometry(2.75, 0.13, 2.3, 3, 0.05), housingMat), X0, 0.41, 0.05);
    for (const x of [X0 - 1.4, X0 + 1.4]) add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 1.9), steel), x, 0.41, 0.05);
    add(new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.04, 0.62, 2, 0.015), housingMat), X0 - 0.45, 0.31, 1.33);
    add(new THREE.Mesh(new RoundedBoxGeometry(2.7, 0.12, 2.15, 3, 0.05), housingMat), X0, 2.17, -0.08);

    // Base and four castors (125 mm, all with brakes).
    add(new THREE.Mesh(new RoundedBoxGeometry(2.85, 0.16, 2.3, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.55 })), X0, -2.01, 0);
    for (const [x, z] of [[X0 - 1.22, 1.0], [X0 + 1.22, 1.0], [X0 - 1.22, -1.0], [X0 + 1.22, -1.0]]) {
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 10), steel), x, -2.18, z);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.11, 24), rubberMat);
      wheel.rotation.z = Math.PI / 2;
      add(wheel, x, -2.395, z);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.16), darkPlastic), x + 0.12, -2.22, z + Math.sign(z) * 0.2);
    }

    // ── 2. Pipeline hoses at the rear ──────────────────────────────────────
    this.o2PipeMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.35, clearcoat: 0.4 });
    this.airPipeMat = new THREE.MeshPhysicalMaterial({ color: 0x111827, roughness: 0.35, clearcoat: 0.4 });
    this.n2oPipeMat = new THREE.MeshPhysicalMaterial({ color: 0x2563eb, roughness: 0.35, clearcoat: 0.4 });
    this.wagdPipeMat = new THREE.MeshPhysicalMaterial({ color: 0xeab308, roughness: 0.4, clearcoat: 0.3 });
    const pipeMats: Record<GasKey, THREE.MeshStandardMaterial> = { o2: this.o2PipeMat, air: this.airPipeMat, n2o: this.n2oPipeMat };
    (['o2', 'n2o', 'air'] as GasKey[]).forEach((gas, i) => {
      const x = X0 + 0.35 + i * 0.32;
      const hose = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(x, 0.15, -1.08),
            new THREE.Vector3(x, 0.05, -1.5),
            new THREE.Vector3(x + 0.1, -1.6, -1.9),
            new THREE.Vector3(x + 0.25, -2.55, -2.6),
            new THREE.Vector3(x + 0.6 + i * 0.2, -2.56, -4.4),
          ]),
          60,
          0.055,
          12
        ),
        pipeMats[gas]
      );
      const fitting = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 6), steel);
      fitting.rotation.x = Math.PI / 2;
      fitting.position.set(x, 0.15, -1.08);
      this.root.add(hose, fitting);
    });

    // ── 3. Front panel under the screen: total flowmeter, electronic flowmeters, flow controls,
    //       pipeline gauges, system switch, O₂ flush, cylinder gauges (manual § 2.2.1). ─────────
    const FZ = 0.86;
    add(new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.58, 0.05, 2, 0.02), panelMat), 0.42, 0.82, FZ);
    // Total flowmeter: one glass tube with a float, mixed gas.
    const tubeGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.3, clearcoat: 1, depthWrite: false });
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.44, 20, 1, true), tubeGlass), -0.18, 0.83, FZ + 0.06);
    for (const y of [0.6, 1.06]) add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 16), steel), -0.18, y, FZ + 0.06);
    for (let k = 0; k <= 5; k++) add(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.005, 0.004), whitePlastic), -0.11, 0.64 + k * 0.075, FZ + 0.05);
    const float = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.05, 14), steel);
    float.rotation.x = Math.PI;
    add(float, -0.18, 0.64, FZ + 0.06);
    this.totalFloat = { mesh: float, y0: 0.64, h: 0.38 };

    // Electronic flowmeters: one small display per gas, above its control.
    const fmCanvas = document.createElement('canvas');
    fmCanvas.width = 512;
    fmCanvas.height = 80;
    const fmTex = new THREE.CanvasTexture(fmCanvas);
    fmTex.colorSpace = THREE.SRGBColorSpace;
    const fmPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.122), new THREE.MeshBasicMaterial({ map: fmTex, toneMapped: false }));
    fmPanel.userData.noCast = true;
    add(fmPanel, 0.42, 1.0, FZ + 0.03);
    this.flowDisplay = { canvas: fmCanvas, g: fmCanvas.getContext('2d')!, tex: fmTex, acc: 1 };

    // Flow controls and pipeline gauges, O₂ · N₂O · AIR (the order of the on-screen flow bars).
    const gaugeLabel: Record<GasKey, string> = { o2: 'O₂', air: 'AIR', n2o: 'N₂O' };
    const gauge = (x: number, y: number, label: string, ring: THREE.MeshStandardMaterial) => {
      const g = new THREE.Group();
      g.position.set(x, y, FZ + 0.03);
      const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 32), steel);
      bezel.rotation.x = Math.PI / 2;
      const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.01, 8, 32), ring);
      ringMesh.position.z = 0.02;
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.076, 32), new THREE.MeshBasicMaterial({ map: gaugeFaceTexture(label, '#94a3b8'), toneMapped: false }));
      face.position.z = 0.021;
      const pivot = new THREE.Group();
      pivot.position.z = 0.026;
      const needle = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.062, 0.004), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      needle.position.y = 0.026;
      pivot.add(needle);
      pivot.rotation.z = Math.PI * 0.75;
      g.add(bezel, ringMesh, face, pivot);
      this.root.add(g);
      return pivot;
    };
    (['o2', 'n2o', 'air'] as GasKey[]).forEach((gas, i) => {
      const x = 0.16 + i * 0.26;
      const knob = new THREE.Mesh(knurledCylinder(0.055, 0.08, gas === 'o2' ? 10 : 18), pipeMats[gas]);
      knob.rotation.x = Math.PI / 2;
      add(knob, x, 0.85, FZ + 0.07);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
      this.gaugeRings[gas] = ringMat;
      this.needles.push({ pivot: gauge(x, 0.65, gaugeLabel[gas], ringMat), gas, a: 0 });
    });
    // System switch and O₂ flush button, right of the controls.
    const sysSwitch = new THREE.Mesh(knurledCylinder(0.07, 0.06, 12), M.get('plastic'));
    sysSwitch.rotation.x = Math.PI / 2;
    add(sysSwitch, 0.98, 0.92, FZ + 0.06);
    const flush = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 24), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }));
    flush.rotation.x = Math.PI / 2;
    add(flush, 0.98, 0.68, FZ + 0.06);
    this.flushButton = flush;
    // Two cylinder gauges under the vaporizer (cylinders closed: needles at rest).
    const cylRing = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4 });
    for (const x of [1.4, 1.66]) gauge(x, 0.66, '', cylRing);

    // ── 4. Vaporizer on the right of the upper body (Selectatec-type bar) ──
    add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.08), steel), 1.62, 1.58, FZ + 0.02);
    const vap = new THREE.Group();
    vap.position.set(1.62, 0.98, 1.1);
    vap.scale.setScalar(0.72);
    const vapBody = new THREE.Mesh(new RoundedBoxGeometry(0.78, 1.05, 0.72, 3, 0.08), M.get('steel'));
    vapBody.position.y = 0.55;
    this.vaporizerCollarMat = new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.3, clearcoat: 0.6 });
    const collar = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.16, 0.74, 2, 0.05), this.vaporizerCollarMat);
    collar.position.y = 0.78;
    this.vapDial = new THREE.Group();
    this.vapDial.position.y = 1.12;
    const dial = new THREE.Mesh(knurledCylinder(0.3, 0.16, 36), whitePlastic);
    const marker = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 0.18), this.vaporizerCollarMat);
    marker.position.set(0, 0.085, 0.17);
    this.vapDial.add(dial, marker);
    const release = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.08), darkPlastic);
    release.position.set(0.2, 1.1, 0.25);
    this.vaporizerLiquidMat = new THREE.MeshPhysicalMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 0.25, roughness: 0.05, transparent: true, opacity: 0.8 });
    const sight = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.42, 0.03, 2, 0.01), this.vaporizerLiquidMat);
    sight.position.set(-0.2, 0.32, 0.365);
    const sightFrame = new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.5, 0.02, 2, 0.01), darkPlastic);
    sightFrame.position.set(-0.2, 0.36, 0.355);
    const filler = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 16), this.vaporizerCollarMat);
    filler.rotation.x = Math.PI / 2;
    filler.position.set(0.18, 0.25, 0.4);
    vap.add(vapBody, collar, this.vapDial, release, sightFrame, sight, filler);
    this.root.add(vap);

    // ── 5. Breathing system on the left, at worktable height (manual § 2.2.2) ─
    // Its block is a shell too, so the X-ray slider shows the gas paths inside.
    const blockMat = shellMat.clone();
    blockMat.color.set(0xa8b3c2);
    this.shellMaterials.push(blockMat);
    this.shellRims.push(applyFresnelRim(blockMat, { power: 3.2, rimAlpha: 0.4, strength: 0 }));
    add(new THREE.Mesh(new RoundedBoxGeometry(1.35, 0.16, 1.55, 3, 0.05), blockMat), -1.075, 0.5, 0.225);
    // Mounting arm into the side of the machine.
    add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.3), steel), -0.32, 0.42, 0.1);

    // Ventilator drive above the block (only the active drive is visible). The default, an ascending
    // bellows in an amber housing, is the one the manual shows; the others are for comparison.
    const amberGlass = (glassMat as THREE.MeshPhysicalMaterial).clone();
    amberGlass.color.set(0xfbbf24);
    const housing = (r: number, h: number, mat: THREE.Material = glassMat) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true), mat));
      for (let k = 1; k <= 5; k++) {
        const tick = new THREE.Mesh(new THREE.TorusGeometry(r + 0.004, 0.006, 4, 40, 0.5), whitePlastic);
        tick.rotation.set(Math.PI / 2, 0, Math.PI / 2 - 0.25);
        tick.position.y = -h / 2 + (k * h) / 6;
        g.add(tick);
      }
      return g;
    };
    const bay = (g: THREE.Group) => {
      g.position.copy(BAY);
      g.scale.setScalar(DRIVE_SCALE);
      this.root.add(g);
      return g;
    };
    const bellowsMat = new THREE.MeshPhysicalMaterial({ color: 0x9fb7cf, roughness: 0.55, sheen: 0.4, sheenColor: new THREE.Color(0xdbeafe), side: THREE.DoubleSide });

    const asc = new THREE.Group();
    const ascBase = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.7, 0.14, 40), darkPlastic);
    ascBase.position.y = -0.9;
    this.ascendingBellowsMesh = new THREE.Mesh(bellowsGeometry(0.5, 0.42, 1.55, 8, false), bellowsMat);
    this.ascendingBellowsMesh.position.y = -0.83;
    const ascLid = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.06, 40), darkPlastic);
    ascLid.position.y = 0.9;
    asc.add(housing(0.62, 1.75, amberGlass), ascBase, ascLid, this.ascendingBellowsMesh);
    this.driveGroups.ascending_bellows = bay(asc);

    const desc = new THREE.Group();
    const descTop = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.68, 0.14, 40), darkPlastic);
    descTop.position.y = 0.9;
    const descBellowsMat = bellowsMat.clone();
    descBellowsMat.color.set(0xd6c58a);
    this.descendingBellowsMesh = new THREE.Mesh(bellowsGeometry(0.5, 0.42, 1.55, 11, true), descBellowsMat);
    this.descendingBellowsMesh.position.y = 0.83;
    const weight = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.03, 8, 32), steel);
    weight.rotation.x = Math.PI / 2;
    this.descendingBellowsMesh.add(weight);
    weight.position.y = -1.5;
    desc.add(housing(0.62, 1.75), descTop, this.descendingBellowsMesh);
    this.driveGroups.descending_bellows = bay(desc);

    const piston = new THREE.Group();
    this.pistonHeadMesh = new THREE.Group();
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.18, 40), steel);
    const seal = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.02, 8, 40), rubberMat);
    seal.rotation.x = Math.PI / 2;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 12), steel);
    rod.position.y = -0.65;
    this.pistonHeadMesh.add(head, seal, rod);
    const motor = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.45, 0.6, 2, 0.05), darkPlastic);
    motor.position.y = -1.1;
    this.fgdIndicatorMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.6 });
    const fgd = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.26, 0.42, 2, 0.04), this.fgdIndicatorMat);
    fgd.position.set(0.72, 0.55, 0);
    piston.add(housing(0.56, 1.7), this.pistonHeadMesh, motor, fgd);
    this.driveGroups.piston_fgd = bay(piston);

    const turbine = new THREE.Group();
    const volute = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.16, 16, 48), M.get('glass'));
    const backPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.04, 40), darkPlastic);
    backPlate.rotation.x = Math.PI / 2;
    backPlate.position.z = -0.14;
    this.turbineBladeGroup = new THREE.Group();
    const hubT = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.2, 20), steel);
    hubT.rotation.x = Math.PI / 2;
    this.turbineBladeGroup.add(hubT);
    for (let i = 0; i < 11; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.38, 0.16), steel);
      const a = (i / 11) * Math.PI * 2;
      blade.position.set(Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0);
      blade.rotation.z = a - Math.PI / 2 + 0.5; // backward-curved impeller
      this.turbineBladeGroup.add(blade);
    }
    turbine.add(volute, backPlate, this.turbineBladeGroup);
    this.driveGroups.turbine = bay(turbine);

    const vr = new THREE.Group();
    const channel = new THREE.Mesh(new RoundedBoxGeometry(0.9, 1.7, 0.55, 3, 0.08), M.get('glass'));
    this.vriGasFrontMesh = new THREE.Mesh(
      new RoundedBoxGeometry(0.76, 0.85, 0.42, 2, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.45, transparent: true, opacity: 0.72 })
    );
    vr.add(channel, this.vriGasFrontMesh);
    this.driveGroups.volume_reflector = bay(vr);

    const glost = new THREE.Group();
    const conc = new THREE.Mesh(new RoundedBoxGeometry(1.15, 1.45, 0.85, 3, 0.08), new THREE.MeshPhysicalMaterial({ color: 0x0f766e, roughness: 0.45, clearcoat: 0.4 }));
    conc.position.set(-0.08, -0.35, 0);
    this.glostaventLedMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.2 });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), this.glostaventLedMat);
    led.position.set(0.28, 0.2, 0.44);
    const resTube = new THREE.Mesh(corrugatedTube(new THREE.LineCurve3(new THREE.Vector3(-0.9, 0.62, 0), new THREE.Vector3(0.5, 0.62, 0)), 0.11, 0.06, 0.12), new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, roughness: 0.5 }));
    glost.add(conc, led, resTube);
    this.driveGroups.glostavent_drawover = bay(glost);

    // CO₂ absorber canister hanging under the block: clear canister, steel end caps, granules.
    const absorber = new THREE.Group();
    absorber.position.copy(ABSORBER);
    absorber.scale.setScalar(ABSORBER_SCALE);
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.3, 40, 1, true), glassMat);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 40), steel);
    capTop.position.y = 0.69;
    const capBot = capTop.clone();
    capBot.position.y = -0.69;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 8, 24, Math.PI), darkPlastic);
    handle.rotation.set(0, Math.PI / 2, -Math.PI / 2);
    handle.position.set(-0.5, 0, 0);
    this.sodaLimeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.9 });
    // HIGH/MID: procedural granules with an indicator front moving down from the inlet at the top
    // (claim m1-soda-lime-indicator, illustrative). LOW: one flat colour.
    if (stage.tier !== 'LOW') this.sodaLime = new SodaLimeCanisterController(SODA_FRESH, SODA_EXHAUSTED);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.12, 40), this.sodaLime?.material ?? this.sodaLimeMat);
    absorber.add(can, capTop, capBot, handle, core);
    this.root.add(absorber);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 12), steel), ABSORBER.x, 0.4, ABSORBER.z);

    // Unidirectional valves: clear domes over discs, on top of the block.
    const valve = (pos: THREE.Vector3, color: number, emissive: number) => {
      const g = new THREE.Group();
      g.position.copy(pos);
      g.scale.setScalar(VALVE_SCALE);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), glassMat);
      const seat = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 10, 32), steel);
      seat.rotation.x = Math.PI / 2;
      seat.position.y = -0.02;
      const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 32), darkPlastic);
      cage.position.y = -0.09;
      const mat = new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.35, roughness: 0.3 });
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.02, 32), mat);
      disc.position.y = 0.02;
      g.add(dome, seat, cage, disc);
      this.root.add(g);
      return { disc, mat };
    };
    const iv = valve(INSP_VALVE, 0x38bdf8, 0x0284c7);
    this.inspValveDisc = iv.disc;
    this.inspValveMat = iv.mat;
    const ev = valve(EXP_VALVE, 0xf97316, 0xea580c);
    this.expValveDisc = ev.disc;
    this.expValveMat = ev.mat;
    // Inspiratory and expiratory ports, pointing forward.
    for (const x of [INSP_VALVE.x, EXP_VALVE.x]) {
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 18), whitePlastic);
      port.rotation.x = Math.PI / 2;
      add(port, x, 0.5, 1.07);
    }

    // Airway pressure gauge (dial, no numbers: the needle is qualitative) and bag/ventilator switch.
    const pg = new THREE.Group();
    pg.position.set(-1.42, 0.72, 0.78);
    pg.rotation.x = -0.55;
    const pgBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 32), steel);
    pgBezel.rotation.x = Math.PI / 2;
    const pgFace = new THREE.Mesh(new THREE.CircleGeometry(0.115, 32), new THREE.MeshBasicMaterial({ map: gaugeFaceTexture('cmH₂O', '#334155', false), toneMapped: false }));
    pgFace.position.z = 0.026;
    this.pawNeedle = new THREE.Group();
    this.pawNeedle.position.z = 0.03;
    const pgNeedle = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.095, 0.004), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
    pgNeedle.position.y = 0.04;
    this.pawNeedle.add(pgNeedle);
    pg.add(pgBezel, pgFace, this.pawNeedle);
    this.root.add(pg);
    const lever = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.06, 0.1, 2, 0.02), darkPlastic);
    add(lever, -1.08, 0.62, 0.86);

    // APL valve on the block.
    this.aplKnobMesh = new THREE.Mesh(knurledCylinder(0.11, 0.1, 20), new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.35, clearcoat: 0.5 }));
    add(this.aplKnobMesh, APL.x, APL.y, APL.z);
    const aplMark = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.09), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
    aplMark.position.set(0, 0.055, 0.05);
    this.aplKnobMesh.add(aplMark);

    // Bag arm (1045 mm high, 320 mm long) and the reservoir bag hanging from it.
    const armPts = [new THREE.Vector3(-1.62, 0.58, -0.45), new THREE.Vector3(-1.62, 1.14, -0.45), new THREE.Vector3(-1.7, 1.17, -0.35), new THREE.Vector3(BAG_MOUNT.x, 1.14, BAG_MOUNT.z)];
    add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(armPts, false, 'catmullrom', 0.1), 40, 0.045, 12, false), steel), 0, 0, 0);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 16), steel), BAG_MOUNT.x, BAG_MOUNT.y + 0.05, BAG_MOUNT.z);
    this.manualBagMesh = new THREE.Mesh(bagGeometry(0.95), new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.78, metalness: 0, side: THREE.DoubleSide }));
    add(this.manualBagMesh, BAG_MOUNT.x, BAG_MOUNT.y, BAG_MOUNT.z);

    // ── 6. AGSS transfer and receiving unit, left side under the worktable: a float in a sight
    //       glass shows the extraction flow; it drops below « MIN » when the flow is too low. ─────
    add(new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.85, 0.3, 2, 0.04), whitePlastic), AGSS.x, AGSS.y, AGSS.z);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 16, 1, true), tubeGlass), AGSS.x, AGSS.y, AGSS.z + 0.17);
    const minMark = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.012, 0.004), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
    add(minMark, AGSS.x, AGSS.y - 0.12, AGSS.z + 0.225);
    this.agssFloatMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x000000, roughness: 0.4 });
    this.agssFloat = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 12), this.agssFloatMat);
    add(this.agssFloat, AGSS.x, AGSS.y + 0.1, AGSS.z + 0.17);
    const hoseMat = new THREE.MeshPhysicalMaterial({ color: 0xcbd5e1, roughness: 0.3, transparent: true, opacity: 0.55 });
    const transfer = new THREE.Mesh(
      corrugatedTube(
        new THREE.CatmullRomCurve3([new THREE.Vector3(-0.72, 0.42, -0.1), new THREE.Vector3(-0.7, 0.2, -0.05), new THREE.Vector3(-0.45, 0.0, 0.1), new THREE.Vector3(AGSS.x, AGSS.y + 0.43, AGSS.z)]),
        0.04, 0.035, 0.14, 10
      ),
      hoseMat
    );
    const disposal = new THREE.Mesh(
      corrugatedTube(
        new THREE.CatmullRomCurve3([new THREE.Vector3(AGSS.x, AGSS.y - 0.43, AGSS.z), new THREE.Vector3(AGSS.x - 0.08, -1.45, 0.05), new THREE.Vector3(-0.78, -2.2, -0.9), new THREE.Vector3(-1.1, -2.56, -2.8)]),
        0.045, 0.04, 0.14, 10
      ),
      this.wagdPipeMat
    );
    this.root.add(transfer, disposal);

    // ── 7. Gas paths ─────────────────────────────────────────────────────
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const insp = INSP_VALVE.clone().setY(0.7);
    const exp = EXP_VALVE.clone().setY(0.7);
    this.splines = {
      // Flow controls → total flowmeter → inside the body → vaporizer → inside the body → breathing system.
      fgf: new THREE.CatmullRomCurve3([
        V(0.42, 0.84, 0.9), V(0.1, 0.63, 0.92), V(-0.18, 0.64, 0.92), V(-0.18, 1.02, 0.92), V(0.2, 1.15, 0.5),
        V(1.3, 1.2, 0.55), V(1.62, 1.22, 1.0), V(1.62, 1.6, 1.08), V(1.45, 1.05, 0.5), V(0.5, 0.6, 0.2),
        V(-0.36, 0.52, 0.3), V(-0.5, 0.54, 0.45), insp,
      ]),
      insp: new THREE.CatmullRomCurve3([insp, V(INSP_VALVE.x, 0.5, 0.95), V(-0.65, 0.5, 1.3), V(-1.2, 0.64, 1.72), V(-1.95, 0.64, 1.75), Y_PIECE]),
      exp: new THREE.CatmullRomCurve3([Y_PIECE, V(-1.95, 0.42, 1.5), V(-1.35, 0.4, 1.42), V(-0.95, 0.45, 1.25), V(EXP_VALVE.x, 0.5, 0.95), exp]),
      // Expiratory valve → absorber → bellows → inspiratory valve.
      return: new THREE.CatmullRomCurve3([
        exp, V(-0.95, 0.5, 0.45), V(ABSORBER.x + 0.1, 0.3, ABSORBER.z), V(ABSORBER.x + 0.1, -0.35, ABSORBER.z), V(ABSORBER.x - 0.1, -0.35, ABSORBER.z - 0.05),
        V(ABSORBER.x - 0.15, 0.3, 0.1), V(BAY.x, 0.55, BAY.z), V(BAY.x, 0.75, BAY.z), V(-1.0, 0.52, 0.3), insp,
      ]),
    };
    // Corrugated patient limbs (22 mm, drawn a little thicker); internal ducts are smooth and thinner.
    // Thinner wall when gas ribbons are drawn inside (HIGH/MID), so the gas stays visible.
    const limbMat = new THREE.MeshPhysicalMaterial({ color: 0xd6ecff, roughness: 0.22, clearcoat: 1, transparent: true, opacity: this.useFlowShaders ? 0.16 : 0.36, depthWrite: false });
    const ductMat = new THREE.MeshPhysicalMaterial({ color: 0xcbd5e1, roughness: 0.3, transparent: true, opacity: 0.18, depthWrite: false });
    const walls = [
      new THREE.Mesh(corrugatedTube(this.splines.insp, 0.075, 0.05, 0.1), limbMat),
      new THREE.Mesh(corrugatedTube(this.splines.exp, 0.075, 0.05, 0.1), limbMat),
      new THREE.Mesh(new THREE.TubeGeometry(this.splines.fgf, 120, 0.045, 10, false), ductMat),
      new THREE.Mesh(new THREE.TubeGeometry(this.splines.return, 100, 0.06, 10, false), ductMat),
    ];
    // Walls draw first; the gas ribbons (renderOrder 3) draw over them so the tint is not washed out by the white wall.
    for (const w of walls) w.renderOrder = 2;
    this.root.add(...walls);

    // Y-piece, pointing to the patient side.
    const yMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.15, transparent: true, opacity: 0.7, clearcoat: 1 });
    const yBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 20), yMat);
    yBody.rotation.z = Math.PI / 2;
    add(yBody, Y_PIECE.x - 0.08, Y_PIECE.y, Y_PIECE.z);
  }

  /**
   * Test lung on the Y-piece: a rubber bag, as on a real machine during the check. It stands for the whole
   * simulated lung (both compartments together), so it inflates with the model volume; there is no left or
   * right lung here. The anatomy lives in the fibroscopy room (M8).
   */
  private buildTestLung(): void {
    const steel = this.stage!.materials.get('steel');
    const x = Y_PIECE.x - 0.6;
    const { y, z } = Y_PIECE;
    // Filter (HME), then an elbow down to the bag neck.
    const filter = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 28), new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.3, clearcoat: 0.6 }));
    filter.rotation.z = Math.PI / 2;
    filter.position.set(Y_PIECE.x - 0.3, y, z);
    const elbow = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(Y_PIECE.x - 0.22, y, z), new THREE.Vector3(x + 0.08, y, z), new THREE.Vector3(x, y - 0.08, z), new THREE.Vector3(x, y - 0.24, z)]), 24, 0.04, 14, false),
      new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.15, transparent: true, opacity: 0.7, clearcoat: 1 })
    );
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 20), steel);
    collar.position.set(x, y - 0.26, z);
    this.testLungMesh = new THREE.Mesh(
      bagGeometry(0.8),
      new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.78, metalness: 0, side: THREE.DoubleSide })
    );
    this.testLungMesh.position.set(x, y - 0.29, z);
    this.root.add(filter, elbow, collar, this.testLungMesh);
  }

  /**
   * Ventilator display built into the upper body, top left of the front (10.4-inch, 4:3), with the keys on its
   * right and below it, the control knob bottom right and the alarm lamp top right (manual § 2.2.1).
   */
  private buildScreen(): void {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 768;
    const g = canvas.getContext('2d')!;
    g.fillStyle = SCREEN_BG;
    g.fillRect(0, 0, canvas.width, canvas.height);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const M = this.stage!.materials;
    const bezel = new THREE.Group();
    bezel.position.set(0.5, 1.6, 0.87);
    const frame = new THREE.Mesh(new RoundedBoxGeometry(1.2, 1.0, 0.08, 3, 0.04), M.get('plasticDark'));
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.585), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    panel.position.set(SCREEN_POS.x - 0.5, SCREEN_POS.y - 1.6, 0.041);
    panel.userData.noCast = true;
    bezel.add(frame, panel);
    const keyMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5 });
    const keyGeo = new RoundedBoxGeometry(0.075, 0.055, 0.025, 2, 0.01);
    for (let i = 0; i < 6; i++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(0.47, 0.33 - i * 0.1, 0.045);
      bezel.add(k);
    }
    for (let i = 0; i < 7; i++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.4 + i * 0.1, -0.33, 0.045);
      bezel.add(k);
    }
    for (let i = 0; i < 4; i++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.4 + i * 0.1, -0.43, 0.045);
      bezel.add(k);
    }
    const knob = new THREE.Mesh(knurledCylinder(0.06, 0.05, 16), M.get('plastic'));
    knob.rotation.x = Math.PI / 2;
    knob.position.set(0.46, -0.38, 0.06);
    this.alarmLampMat = new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x000000, roughness: 0.3 });
    const lamp = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.04, 0.03, 2, 0.01), this.alarmLampMat);
    lamp.position.set(0.47, 0.44, 0.045);
    bezel.add(knob, lamp);
    this.root.add(bezel);
    this.screenMesh = panel;
    this.screen = { canvas, g, tex, x: TRACE_X0, prev: null, acc: 0, numAcc: 1 };
  }

  /** One gas ribbon inside each circuit path (HIGH/MID). Radii sit just inside the tube walls. */
  private buildFlowRibbons(): void {
    const spec: { seg: 'fgf' | 'insp' | 'exp' | 'return'; r: number; repeat: number }[] = [
      { seg: 'fgf', r: 0.034, repeat: 14 },
      { seg: 'insp', r: 0.058, repeat: 6 },
      { seg: 'exp', r: 0.058, repeat: 6 },
      { seg: 'return', r: 0.046, repeat: 12 },
    ];
    for (const { seg, r, repeat } of spec) {
      const ctrl = new GasFlowTubeController(0.085, repeat);
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(this.splines[seg], 120, r, 12, false), ctrl.material);
      mesh.renderOrder = 3;
      mesh.userData.noCast = true;
      this.root.add(mesh);
      this.flowTubes.push({ seg, ctrl });
    }
  }

  /**
   * Feeds each ribbon from the snapshot. Directions mirror the particle view: inspiratory limb moves
   * on inspiration, expiratory limb on expiration; a stuck valve pushes gas backwards in its limb.
   * The share of reversed flow (0.5 × patient flow) and the return-path speed are display choices
   * (Simulator model), not measured values.
   */
  private updateFlowRibbons(s: SimulationSnapshot, p: MachineAndPatientParams, dt: number): void {
    const fgf = p.fgfO2Lpm + p.fgfAirLpm + p.fgfN2OLpm + (p.faults.o2FlushActive ? 45 : 0);
    const patientLpm = Math.abs(s.flowLps) * 60;
    const fio2 = s.circuitFiO2Pct / 100;
    const agent = s.circuitAgentPct / 100;
    const argon = s.circuitArgonPct / 100;
    const mmHgToFrac = 1 / 760;
    const fresh: GasMix = {
      o2: fgf > 0 ? (p.fgfO2Lpm + 0.21 * p.fgfAirLpm + (p.faults.o2FlushActive ? 45 : 0)) / fgf : 0,
      co2: 0,
      agent: 0,
      argon: 0,
    };
    const freshWithAgent: GasMix = { ...fresh, agent: p.faults.o2FlushActive ? 0 : Math.max(0, p.vaporizerDialPct) / 100 };
    const inspired: GasMix = { o2: fio2, co2: s.fico2MmHg * mmHgToFrac, agent, argon };
    const exhaled: GasMix = { o2: fio2 * 0.85, co2: s.etco2MmHg * mmHgToFrac, agent, argon };
    // Past the absorber CO₂ is removed unless the absorbent is spent.
    const scrubbed: GasMix = s.sodaLimeExhaustionNorm > 0.6 ? exhaled : { ...exhaled, co2: s.fico2MmHg * mmHgToFrac };
    const leak = p.faults.circuitDisconnect ? 0.4 : 1;

    for (const { seg, ctrl } of this.flowTubes) {
      if (seg === 'fgf') {
        ctrl.update({ flowLpm: fgf, upstream: fresh, downstream: freshWithAgent, split: 0.55 }, dt);
      } else if (seg === 'insp') {
        const back = !s.isInspiration && p.faults.stuckInspiratoryValve;
        const flow = s.isInspiration ? patientLpm : back ? -0.5 * patientLpm : 0;
        ctrl.update({ flowLpm: flow, upstream: back ? exhaled : inspired, integrity: leak }, dt);
      } else if (seg === 'exp') {
        const back = s.isInspiration && p.faults.stuckExpiratoryValve;
        const flow = !s.isInspiration ? patientLpm : back ? -0.5 * patientLpm : 0;
        ctrl.update({ flowLpm: flow, upstream: exhaled, integrity: leak }, dt);
      } else {
        ctrl.update({ flowLpm: 2 + Math.min(fgf, 10) * 0.6, upstream: exhaled, downstream: scrubbed, split: 0.45 }, dt);
      }
    }
  }

  private buildInstancedParticles(count: number): void {
    const geo = new THREE.SphereGeometry(0.036, 8, 6);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.particleMesh = new THREE.InstancedMesh(geo, mat, count);
    this.particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleMesh.userData.noCast = true;
    const segments: ParticleState['segment'][] = ['fgf', 'insp', 'exp', 'return'];
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        segment: segments[i % segments.length],
        t: Math.random(),
        speedOffset: 0.78 + Math.random() * 0.44,
        radialJitter: new THREE.Vector3((Math.random() - 0.5) * 0.08, (Math.random() - 0.5) * 0.08, (Math.random() - 0.5) * 0.08),
      });
      this.particleMesh.setColorAt(i, O2_COLOR);
    }
    this.root.add(this.particleMesh);
  }

  private buildLabels(): void {
    const add = (anchor: THREE.Vector3, offset: THREE.Vector3, fr: string, en: string, color?: string) => {
      const l = createLabel({ anchor, offset, text: this.fr ? fr : en, color, dotRadius: 0.03 });
      this.root.add(l.group);
      this.labels.push({ l, fr, en });
      return l;
    };
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    add(V(0.44, 1.95, 0.92), V(0.2, 0.6, 0.3), 'Écran du ventilateur', 'Ventilator screen', '#e2e8f0');
    add(V(0.42, 1.0, 0.9), V(1.05, -0.35, 0.8), 'Débitmètres (total et électroniques)', 'Flowmeters (total and electronic)', '#38bdf8');
    add(V(0.42, 0.66, 0.92), V(0.9, -0.75, 0.7), 'Manomètres réseau', 'Pipeline gauges', '#e2e8f0');
    add(V(1.62, 1.85, 1.1), V(0.75, 0.4, 0.3), 'Évaporateur', 'Vaporizer', '#facc15');
    add(V(BAY.x, BAY.y + 0.45, BAY.z), V(-0.8, 0.75, 0.2), 'Ventilateur (soufflet)', 'Ventilator (bellows)', '#a5b4fc');
    add(V(INSP_VALVE.x, 0.8, INSP_VALVE.z), V(0.55, 0.85, 0.6), 'Valve inspiratoire', 'Inspiratory valve', '#38bdf8');
    add(V(EXP_VALVE.x, 0.8, EXP_VALVE.z), V(-0.35, 0.3, 1.1), 'Valve expiratoire', 'Expiratory valve', '#f97316');
    add(V(APL.x, 0.7, APL.z), V(0.25, 1.35, -0.5), 'Valve APL', 'APL valve', '#e2e8f0');
    add(V(ABSORBER.x, -0.3, ABSORBER.z + 0.28), V(-0.55, -0.55, 0.6), 'Absorbeur de CO₂', 'CO₂ absorber', '#c084fc');
    add(V(BAG_MOUNT.x, 0.3, BAG_MOUNT.z + 0.4), V(-0.6, -0.2, 0.4), 'Ballon réservoir', 'Reservoir bag', '#94a3b8');
    add(V(AGSS.x, AGSS.y, AGSS.z + 0.2), V(0.55, -0.65, 0.8), 'Évacuation (AGSS)', 'Scavenging (AGSS)', '#eab308');
    add(V(Y_PIECE.x - 0.6, -0.25, Y_PIECE.z + 0.3), V(-0.45, -0.5, 0.4), 'Poumon test (poumon simulé)', 'Test lung (simulated lung)', '#d4d4d8');
  }

  private enableShadows(root: THREE.Object3D): void {
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || m.userData.noCast) return;
      const mat = m.material as THREE.Material;
      const opaque = !mat.transparent;
      m.castShadow = opaque;
      m.receiveShadow = true;
    });
  }

  // ── Public API (unchanged) ──────────────────────────────────────────────

  public setGasStandard(standardId: GasStandardId): void {
    if (!this.o2PipeMat) return;
    const std = REGIONAL_GAS_STANDARDS[standardId];
    this.o2PipeMat.color.set(std.gases.O2.hex);
    this.airPipeMat.color.set(std.gases.AIR.hex);
    this.n2oPipeMat.color.set(std.gases.N2O.hex);
    this.wagdPipeMat.color.set(std.gases.WAGD.hex);
    this.gaugeRings.o2?.color.set(std.gases.O2.hex);
    this.gaugeRings.air?.color.set(std.gases.AIR.hex);
    this.gaugeRings.n2o?.color.set(std.gases.N2O.hex);
  }

  public setVolatileAgent(agentId: VolatileAgentId): void {
    this.activeAgent = agentId;
    const hex = VOLATILE_AGENTS[agentId].iso5360ColorHex;
    this.agentColor.set(hex);
    for (const { ctrl } of this.flowTubes) ctrl.setAgentColor(hex);
    if (!this.vaporizerCollarMat) return;
    this.vaporizerCollarMat.color.set(hex);
    this.vaporizerLiquidMat.color.set(hex);
    this.vaporizerLiquidMat.emissive.set(hex);
  }

  public setDriveType(drive: VentilatorDriveType): void {
    (Object.keys(this.driveGroups) as VentilatorDriveType[]).forEach((key) => {
      this.driveGroups[key].visible = key === drive;
    });
  }

  public setXrayLevel(xray0To1: number): void {
    this.xrayOpacity = THREE.MathUtils.clamp(xray0To1, 0, 1);
    // 0 % = opaque machine (0.94); 100 % = clear cut-away (0.04)
    const shellAlpha = THREE.MathUtils.lerp(0.94, 0.04, this.xrayOpacity);
    this.shellMaterials.forEach((m) => {
      m.opacity = shellAlpha;
      m.depthWrite = shellAlpha > 0.85;
      m.needsUpdate = true;
    });
    // The rim grows with the X-ray level, so 0 % stays the plain opaque machine.
    for (const r of this.shellRims) r.setStrength(this.xrayOpacity);
    for (const w of this.shellWires) (w.material as THREE.LineBasicMaterial).opacity = THREE.MathUtils.lerp(0.04, 0.16, this.xrayOpacity);
  }

  /** Label language: French for fr-FR / fr-CA, English otherwise. */
  public setLanguage(fr: boolean): void {
    this.fr = fr;
    for (const { l, fr: f, en } of this.labels) l.setText(fr ? f : en);
  }

  /** Camera straight in front of the ventilator screen, close enough to read it (phones included). */
  public showScreen(): void {
    const st = this.stage;
    if (!st) return;
    const aspect = this.container.clientWidth / Math.max(1, this.container.clientHeight);
    const half = Math.tan(THREE.MathUtils.degToRad(st.camera.fov / 2));
    // Screen (0.78 × 0.585) fills about three quarters of the view height, or of the width on a phone.
    const dist = Math.max(0.39 / half, 0.88 / (2 * half * aspect));
    const p = SCREEN_POS;
    st.rig.flyTo({ position: [p.x, p.y + 0.04, p.z + dist], target: [p.x, p.y, p.z] });
  }

  /** Back to the whole machine. */
  public showMachine(): void {
    this.stage?.rig.reset();
  }

  /** Blind OSCE: alarms that would name the cause are shown by their symptom only. */
  public setBlindMode(b: boolean): void {
    this.blind = b;
  }

  public setLabelsVisible(v: boolean): void {
    this.stage?.setLabelsVisible(v);
    for (const { l } of this.labels) l.setVisible(v);
  }

  public pushSimulationState(snapshot: SimulationSnapshot, params: MachineAndPatientParams): void {
    this.latestSnapshot = snapshot;
    this.latestParams = params;
  }

  // ── Per-frame ────────────────────────────────────────────────────────────

  private frame(dt: number): void {
    const s = this.latestSnapshot;
    const p = this.latestParams;
    if (!s || !p) return;
    this.updateMechanicalVisuals(s, p, dt);
    if (this.useFlowShaders) this.updateFlowRibbons(s, p, dt);
    else this.updateGasParticles(s, p, dt);
    this.updateScreen(s, p, dt);
  }

  private updateMechanicalVisuals(s: SimulationSnapshot, p: MachineAndPatientParams, dt: number): void {
    const lvl = s.bellowsOrPistonPos;
    // Bellows compress fold by fold: scale along the axis from the fixed end.
    this.ascendingBellowsMesh.scale.y = Math.max(0.1, lvl);
    this.descendingBellowsMesh.scale.y = Math.max(0.12, lvl);
    this.pistonHeadMesh.position.y = -0.62 + lvl * 1.24;
    this.fgdIndicatorMat.color.set(s.fgdValveClosed ? 0xf59e0b : 0x22d3ee);
    this.fgdIndicatorMat.emissive.set(s.fgdValveClosed ? 0xd97706 : 0x06b6d4);
    this.turbineBladeGroup.rotation.z -= dt * (6 + Math.abs(s.flowLps) * 24);
    this.vriGasFrontMesh.scale.y = Math.max(0.15, s.vriGasFrontNorm);
    this.vriGasFrontMesh.position.y = -0.78 + 0.78 * Math.max(0.15, s.vriGasFrontNorm);
    const argonHigh = s.circuitArgonPct > 8;
    this.glostaventLedMat.color.set(argonHigh ? 0xf59e0b : 0x22c55e);
    this.glostaventLedMat.emissive.set(argonHigh ? 0xf59e0b : 0x22c55e);

    // Valve discs lift with flow; a stuck valve tilts and turns red.
    this.inspValveDisc.position.y = 0.02 + s.inspValveOpenNorm * 0.14;
    this.inspValveDisc.rotation.z = p.faults.stuckInspiratoryValve ? 0.42 : 0;
    this.inspValveMat.color.set(p.faults.stuckInspiratoryValve ? 0xef4444 : 0x38bdf8);
    this.expValveDisc.position.y = 0.02 + s.expValveOpenNorm * 0.14;
    this.expValveDisc.rotation.z = p.faults.stuckExpiratoryValve ? -0.42 : 0;
    this.expValveMat.color.set(p.faults.stuckExpiratoryValve ? 0xef4444 : 0xf97316);

    // Absorbent indicator: white → violet, front moving down from the inlet.
    const ex = s.sodaLimeExhaustionNorm;
    this.sodaLimeMat.color.lerpColors(SODA_FRESH, SODA_EXHAUSTED, ex);
    this.sodaLime?.update(ex, dt);

    // Fresh gas actually flowing (the O₂ failure cuts O₂ and, by the fail-safe, N₂O: same rule as the kernel).
    const o2Failed = p.faults.wallO2Failure && p.o2Source !== 'concentrator';
    const flows: Record<GasKey, number> = {
      o2: o2Failed ? 0 : Math.max(0, p.fgfO2Lpm),
      n2o: o2Failed ? 0 : Math.max(0, p.fgfN2OLpm),
      air: Math.max(0, p.fgfAirLpm),
    };
    // Total flowmeter float (display scale only).
    const total = flows.o2 + flows.n2o + flows.air;
    const tf = this.totalFloat;
    const target = tf.y0 + tf.h * Math.min(1, Math.log1p(total * 2) / Math.log1p(30));
    tf.mesh.position.y += (target - tf.mesh.position.y) * Math.min(1, dt * 6) + (total > 0 ? Math.sin(performance.now() / 90) * 0.001 : 0);
    tf.mesh.rotation.y += dt * total * 2;
    this.drawFlowDisplay(flows, dt);

    const supplied: Record<GasKey, boolean> = { o2: !p.faults.wallO2Failure, air: true, n2o: true };
    for (const n of this.needles) {
      const t = supplied[n.gas] ? 0.6 : 0;
      n.a += (t - n.a) * Math.min(1, dt * 2.5);
      n.pivot.rotation.z = Math.PI * 0.75 - n.a * Math.PI * 1.5;
    }
    // Airway pressure gauge on the breathing system (qualitative dial).
    const pawA = THREE.MathUtils.clamp((s.pawCmH2O + 10) / 70, 0, 1);
    this.pawNeedle.rotation.z = Math.PI * 0.75 - pawA * Math.PI * 1.5;
    this.vapDial.rotation.y += (-Math.min(p.vaporizerDialPct, 18) * 0.22 - this.vapDial.rotation.y) * Math.min(1, dt * 5);
    this.flushButton.position.z = p.faults.o2FlushActive ? 0.9 : 0.92;

    // Bag and APL
    const fill = s.bagFillNorm;
    this.manualBagMesh.scale.set(0.72 + fill * 0.42, 0.92 + fill * 0.12, 0.72 + fill * 0.42);
    this.aplKnobMesh.rotation.y = (p.aplCmH2O / 70) * Math.PI * 1.8;

    // AGSS receiver: the float drops below « MIN » when the extraction is blocked. It moves in blind mode
    // too (looking at the receiver is how the cause is found); only the red glow is kept for the open mode.
    const blocked = p.faults.scavengingObstruction;
    const fy = AGSS.y + (blocked ? -0.24 : 0.1);
    this.agssFloat.position.y += (fy - this.agssFloat.position.y) * Math.min(1, dt * 2);
    const glow = blocked && !this.blind;
    this.agssFloatMat.color.set(glow ? 0xef4444 : 0x22c55e);
    this.agssFloatMat.emissive.set(glow ? 0xdc2626 : 0x000000);
    this.agssFloatMat.emissiveIntensity = glow ? 0.8 : 0;

    // Alarm lamp above the screen: blinks red while an alarm is active.
    const on = s.alarms.length > 0 && Math.floor(performance.now() / 500) % 2 === 0;
    this.alarmLampMat.color.set(on ? 0xef4444 : 0x334155);
    this.alarmLampMat.emissive.set(on ? 0xdc2626 : 0x000000);
    this.alarmLampMat.emissiveIntensity = on ? 1.4 : 0;

    // Test lung: one bag for the whole simulated lung (both compartments), filled in proportion to its
    // volume. Bronchospasm shows on the curves (slow expiration, shark-fin capnogram), not as a lopsided lung.
    const lungFill = THREE.MathUtils.clamp(s.lungVolumeMl / TEST_LUNG_FULL_ML, 0, 1.15);
    this.testLungMesh.scale.set(0.55 + lungFill * 0.5, 0.85 + lungFill * 0.15, 0.55 + lungFill * 0.5);
  }

  /** Electronic flowmeters above the flow controls (L/min). */
  private drawFlowDisplay(flows: Record<GasKey, number>, dt: number): void {
    const fd = this.flowDisplay;
    fd.acc += dt;
    if (fd.acc < 0.3) return;
    fd.acc = 0;
    const g = fd.g;
    g.fillStyle = '#1e293b';
    g.fillRect(0, 0, 512, 80);
    (['o2', 'n2o', 'air'] as GasKey[]).forEach((gas, i) => {
      const x = 8 + i * 168;
      g.fillStyle = SCREEN_BG;
      g.fillRect(x, 6, 156, 68);
      g.fillStyle = '#94a3b8';
      g.font = '600 18px Inter, system-ui, sans-serif';
      g.fillText(gas === 'o2' ? 'O₂' : gas === 'n2o' ? 'N₂O' : 'AIR', x + 8, 28);
      g.fillText('L/min', x + 100, 28);
      g.fillStyle = '#f8fafc';
      g.font = '700 34px ui-monospace, monospace';
      g.fillText(this.num(flows[gas], 1), x + 10, 66);
    });
    fd.tex.needsUpdate = true;
  }

  private num(v: number, d: number): string {
    const t = v.toFixed(d);
    return this.fr ? t.replace('.', ',') : t;
  }

  /**
   * The ventilator screen, laid out like the main screen in the manual (§ 3): mode and alarms on the top bar,
   * measured values on the left, waveforms in the centre (pressure on top), menu keys on the right and the
   * settings along the bottom. Labels in French; numbers come from the simulation.
   */
  private updateScreen(s: SimulationSnapshot, p: MachineAndPatientParams, dt: number): void {
    const sc = this.screen;
    if (!sc) return;
    const g = sc.g;
    const fr = this.fr;
    const clamp = THREE.MathUtils.clamp;

    // Waveforms sweep left to right, erasing just ahead of the cursor.
    const dx = dt * 95;
    const yPaw = WAVES.paw.y + WAVES.paw.h - clamp(s.pawCmH2O / 40, 0, 1) * WAVES.paw.h;
    const yFlow = WAVES.flow.y + WAVES.flow.h / 2 - clamp(s.flowLps / 1.2, -1, 1) * (WAVES.flow.h / 2);
    const yCo2 = WAVES.co2.y + WAVES.co2.h - clamp(s.capnoMmHg / 60, 0, 1) * WAVES.co2.h;
    g.fillStyle = SCREEN_BG;
    g.fillRect(sc.x, WAVES.paw.y - 4, 24, WAVES.co2.y + WAVES.co2.h - WAVES.paw.y + 8);
    if (sc.prev) {
      g.lineWidth = 3;
      const seg = (y0: number, y1: number, c: string) => {
        g.strokeStyle = c;
        g.beginPath();
        g.moveTo(sc.x - dx, y0);
        g.lineTo(sc.x, y1);
        g.stroke();
      };
      seg(sc.prev[0], yPaw, '#facc15');
      seg(sc.prev[1], yFlow, '#4ade80');
      seg(sc.prev[2], yCo2, '#e2e8f0');
    }
    sc.prev = [yPaw, yFlow, yCo2];
    sc.x += dx;
    if (sc.x > TRACE_X1) {
      sc.x = TRACE_X0;
      sc.prev = null;
    }

    sc.numAcc += dt;
    if (sc.numAcc > 0.33) {
      sc.numAcc = 0;
      const W = sc.canvas.width;
      const H = sc.canvas.height;
      const font = (w: number, px: number, mono = false) => `${w} ${px}px ${mono ? 'ui-monospace, monospace' : 'Inter, system-ui, sans-serif'}`;

      // Top bar: mode, alarm, clock.
      g.fillStyle = '#0b1220';
      g.fillRect(0, 0, W, 62);
      g.fillStyle = '#1d4ed8';
      g.fillRect(8, 8, 170, 46);
      g.fillStyle = '#f8fafc';
      g.font = font(700, 26);
      const mode = p.ventMode === 'MANUAL_APL_SPONT' ? (fr ? 'Manuel' : 'Manual') : p.ventMode;
      g.fillText(mode, 22, 41);
      const code = s.alarms[0];
      if (code) {
        const shown = this.blind && code.includes('SCAVENGING') ? 'HIGH_PEEP_ALARM' : code;
        g.fillStyle = '#dc2626';
        g.fillRect(190, 8, 640, 46);
        g.fillStyle = '#ffffff';
        g.font = font(700, 26);
        const more = s.alarms.length > 1 ? `  (+${s.alarms.length - 1})` : '';
        g.fillText(alarmLabel(shown, fr) + more, 206, 41);
      }
      g.fillStyle = '#94a3b8';
      g.font = font(600, 24, true);
      g.fillText(new Date().toTimeString().slice(0, 5), 900, 41);

      // Left: measured values.
      g.fillStyle = SCREEN_BG;
      g.fillRect(0, 62, TRACE_X0 - 14, H - 62 - 96);
      const agent = VOLATILE_AGENTS[this.activeAgent].name;
      const rows: [string, string, string, string][] = [
        ['VTe', 'mL', s.deliveredVtMl.toFixed(0), '#4ade80'],
        [fr ? 'VM' : 'MV', 'L/min', this.num(s.minuteVolumeLpm, 1), '#4ade80'],
        [fr ? 'FR' : 'RR', fr ? 'c/min' : 'bpm', p.rrBpm.toFixed(0), '#4ade80'],
        [fr ? 'Ppic' : 'Ppeak', 'cmH₂O', s.peakPawCmH2O.toFixed(0), '#facc15'],
        [fr ? 'PEP' : 'PEEP', 'cmH₂O', s.peepBaseCmH2O.toFixed(0), '#facc15'],
        ['FiO₂', '%', s.circuitFiO2Pct.toFixed(0), '#e2e8f0'],
        ['EtCO₂', 'mmHg', s.etco2MmHg.toFixed(0), '#e2e8f0'],
        [agent.length > 8 ? agent.slice(0, 4) + '.' : agent, '%', this.num(s.circuitAgentPct, 1), '#' + this.agentColor.getHexString()],
      ];
      rows.forEach(([k, unit, v, c], i) => {
        const y = 76 + i * 62;
        g.fillStyle = '#94a3b8';
        g.font = font(600, 18);
        g.fillText(k, 14, y + 16);
        g.fillStyle = '#64748b';
        g.font = font(500, 15);
        g.fillText(unit, 150, y + 16);
        g.fillStyle = c;
        g.font = font(700, 36, true);
        g.fillText(v, 14, y + 54);
        g.strokeStyle = '#1e293b';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(10, y + 61);
        g.lineTo(TRACE_X0 - 24, y + 61);
        g.stroke();
      });

      // Waveform titles and baselines (redrawn over the sweep).
      g.font = font(600, 18);
      const title = (t: string, y: number, c: string) => {
        g.fillStyle = SCREEN_BG;
        g.fillRect(TRACE_X0, y - 18, 190, 24);
        g.fillStyle = c;
        g.fillText(t, TRACE_X0 + 4, y);
      };
      title('Paw (cmH₂O)', WAVES.paw.y + 2, '#facc15');
      title(fr ? 'Débit (L/s)' : 'Flow (L/s)', WAVES.flow.y + 2, '#4ade80');
      title('CO₂ (mmHg)', WAVES.co2.y + 2, '#e2e8f0');

      // Right: menu keys.
      g.fillStyle = '#0b1220';
      g.fillRect(TRACE_X1 + 26, 62, W - TRACE_X1 - 26, H - 62 - 96);
      const keys = fr ? ['Mode vent.', 'Alarmes', 'Écrans', 'Réglages', 'Maintenance'] : ['Vent mode', 'Alarms', 'Screens', 'User setup', 'Maintenance'];
      keys.forEach((k, i) => {
        const y = 80 + i * 112;
        g.fillStyle = '#1e293b';
        g.fillRect(TRACE_X1 + 34, y, W - TRACE_X1 - 42, 92);
        g.fillStyle = '#cbd5e1';
        g.font = font(600, k.length > 9 ? 15 : 18);
        g.fillText(k, TRACE_X1 + 42, y + 52);
      });

      // Bottom: settings of the current mode.
      g.fillStyle = '#0b1220';
      g.fillRect(0, H - 96, W, 96);
      const ie = `1:${this.num(p.ieExpiratoryPart, 1)}`;
      const settings: [string, string][] =
        p.ventMode === 'VCV'
          ? [['VT (mL)', p.vtMl.toFixed(0)], [fr ? 'FR (c/min)' : 'Rate', p.rrBpm.toFixed(0)], ['I:E', ie], [fr ? 'PEP (cmH₂O)' : 'PEEP', p.peepSetCmH2O.toFixed(0)]]
          : p.ventMode === 'PCV'
            ? [['Pinsp (cmH₂O)', p.pcvPinspCmH2O.toFixed(0)], [fr ? 'FR (c/min)' : 'Rate', p.rrBpm.toFixed(0)], ['I:E', ie], [fr ? 'PEP (cmH₂O)' : 'PEEP', p.peepSetCmH2O.toFixed(0)]]
            : [['APL (cmH₂O)', p.aplCmH2O.toFixed(0)]];
      settings.forEach(([k, v], i) => {
        const x = 8 + i * 200;
        g.fillStyle = '#1e293b';
        g.fillRect(x, H - 90, 190, 84);
        g.fillStyle = '#94a3b8';
        g.font = font(600, 17);
        g.fillText(k, x + 10, H - 64);
        g.fillStyle = '#f8fafc';
        g.font = font(700, 34, true);
        g.fillText(v, x + 10, H - 22);
      });
      // Flow bars (electronic flowmeters), bottom right.
      const o2Failed = p.faults.wallO2Failure && p.o2Source !== 'concentrator';
      const bars: [string, number][] = [
        ['O₂', o2Failed ? 0 : p.fgfO2Lpm],
        ['N₂O', o2Failed ? 0 : p.fgfN2OLpm],
        ['AIR', p.fgfAirLpm],
      ];
      bars.forEach(([k, v], i) => {
        const y = H - 84 + i * 26;
        g.fillStyle = '#94a3b8';
        g.font = font(600, 16);
        g.fillText(k, 820, y + 16);
        g.fillStyle = '#1e293b';
        g.fillRect(870, y + 4, 140, 14);
        g.fillStyle = '#38bdf8';
        g.fillRect(870, y + 4, 140 * clamp(v / 10, 0, 1), 14);
      });
    }
    sc.acc += dt;
    if (sc.acc > 1 / 30) {
      sc.acc = 0;
      sc.tex.needsUpdate = true;
    }
  }

  private updateGasParticles(s: SimulationSnapshot, p: MachineAndPatientParams, dt: number): void {
    const fgfTotal = p.fgfO2Lpm + p.fgfAirLpm + p.fgfN2OLpm + (p.faults.o2FlushActive ? 45 : 0);
    const agentMix = Math.min(s.circuitAgentPct / 5, 0.7);

    for (let i = 0; i < this.particles.length; i++) {
      const pt = this.particles[i];
      let dirSpeed = 0;
      if (pt.segment === 'fgf') {
        dirSpeed = (0.12 + Math.min(fgfTotal, 15) * 0.08) * pt.speedOffset;
      } else if (pt.segment === 'insp') {
        if (s.isInspiration) dirSpeed = (0.28 + Math.abs(s.flowLps) * 1.1) * pt.speedOffset;
        else if (p.faults.stuckInspiratoryValve) dirSpeed = -0.48 * pt.speedOffset; // exhaled gas pushed back up the inspiratory limb
        else dirSpeed = 0.02;
      } else if (pt.segment === 'exp') {
        if (!s.isInspiration) dirSpeed = (0.3 + Math.abs(s.flowLps) * 1.05) * pt.speedOffset;
        else if (p.faults.stuckExpiratoryValve) dirSpeed = -0.52 * pt.speedOffset; // exhaled gas drawn back on inspiration
        else dirSpeed = 0.02;
      } else {
        dirSpeed = (0.18 + Math.min(fgfTotal, 10) * 0.05) * pt.speedOffset;
      }
      pt.t = (pt.t + dirSpeed * dt) % 1;
      if (pt.t < 0) pt.t += 1;

      this.splines[pt.segment].getPoint(pt.t, this.tmpPos);
      this.tmpPos.add(pt.radialJitter);
      this.dummyObj.position.copy(this.tmpPos);
      this.dummyObj.rotation.set(0, 0, 0);
      this.dummyObj.scale.setScalar(p.faults.circuitDisconnect && pt.segment === 'insp' && pt.t > 0.8 ? 1.5 : 1.0);
      this.dummyObj.updateMatrix();
      this.particleMesh.setMatrixAt(i, this.dummyObj.matrix);

      if (pt.segment === 'exp') {
        this.tmpColor.copy(CO2_COLOR);
      } else if (pt.segment === 'return') {
        // Past the absorber (t > 0.45) CO₂ clears only if the absorbent still works
        if (pt.t < 0.45 || s.sodaLimeExhaustionNorm > 0.6) this.tmpColor.copy(CO2_COLOR);
        else if (s.circuitArgonPct > 6 && i % 5 === 0) this.tmpColor.copy(ARGON_COLOR);
        else this.tmpColor.copy(O2_COLOR).lerp(this.agentColor, agentMix);
      } else if (pt.segment === 'insp' && (s.fico2MmHg > 3.5 || p.faults.stuckInspiratoryValve) && i % 3 === 0) {
        this.tmpColor.copy(CO2_COLOR);
      } else if (s.circuitArgonPct > 6 && i % 6 === 0) {
        this.tmpColor.copy(ARGON_COLOR);
      } else if (pt.segment === 'fgf' && pt.t < 0.55) {
        this.tmpColor.copy(O2_COLOR); // upstream of the vaporizer: no agent yet
      } else {
        this.tmpColor.copy(O2_COLOR).lerp(this.agentColor, Math.min(agentMix, 0.65));
      }
      this.particleMesh.setColorAt(i, this.tmpColor);
    }
    this.particleMesh.instanceMatrix.needsUpdate = true;
    if (this.particleMesh.instanceColor) this.particleMesh.instanceColor.needsUpdate = true;
  }

  public dispose(): void {
    this.disposed = true;
    this.unsubFrame?.();
    this.screen?.tex.dispose();
    this.flowDisplay?.tex.dispose();
    for (const { ctrl } of this.flowTubes) ctrl.dispose();
    this.flowTubes = [];
    this.sodaLime?.dispose();
    this.sodaLime = null;
    this.sodaLimeMat?.dispose();
    this.stage?.dispose();
    this.stage = null;
  }
}
