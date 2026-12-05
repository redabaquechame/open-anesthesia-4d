import { useEffect, useRef, useState } from 'react';
import { NeedleHistory, OIP_THRESHOLD_PSI, depositRadius, openingPressurePsi, type LatchedKind, type TipZone } from './needleHistory';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { AlertOctagon, CheckCircle2, Eye, EyeOff, RotateCcw, ScanLine } from 'lucide-react';
import { createStage, type Stage } from '../../engine/createStage';
import { createLabel, type AnatomyLabel } from '../../engine/labels';
import { loadAnatomy, anatomyCredit } from '../../engine/loadAnatomy';
import type { MaterialKey } from '../../engine/materials';
import type { LocaleCode } from '../../standards/clinicalStandards';
import { TIP_VISIBLE_WEIGHT, perineuralCue, tipBeamWeight } from './sonoFeedback';
import { UltrasoundSimulator, pointInMesh, type AnalyticTissue, type DopplerSettings, type MeshTissue, type ProbeFrame, type Tissue } from './ultrasoundSim';

/**
 * Supraclavicular brachial plexus lab.
 * Bones and vessels: real BodyParts3D meshes (right side). Brachial plexus and pleural dome are not in
 * BodyParts3D, so they are drawn schematically, positioned relative to the real subclavian artery.
 * The ultrasound image is computed from this exact 3D scene (see ultrasoundSim.ts).
 */

interface Controls {
  slideMm: number;
  tiltDeg: number;
  compression: number;
  gainDb: number;
  needleAngleDeg: number;
  needleAdvanceMm: number;
  labels: boolean;
  doppler: boolean;
}

const WIDTH_M = 0.038; // 38 mm linear footprint
const DEPTH_M = 0.04; // 4 cm display depth
const FREQ_MHZ = 12;

// Derived from the BodyParts3D right subclavian artery where it is closest to the first rib
// (model frame: metres, Y up, origin = first-rib centroid). See scripts/anatomy/build-anatomy.ts.
const ARTERY_AT_RIB = new THREE.Vector3(-0.0095, 0.0012, 0.0108);
const ARTERY_TANGENT = new THREE.Vector3(0.97, 0.2, -0.16).normalize();
const ARTERY_DEPTH_M = 0.018; // illustrative skin-to-artery depth (claim m6-sono-anatomy)
// Colour Doppler (claims m6-doppler-angle, m6-doppler-flow). Display units: 1 = top of the colour scale.
const DOPPLER_BOX = { c0: 0.16, c1: 0.84, r0: 0.18, r1: 0.86 };
const DOPPLER_WALL_FILTER = 0.04;

const MESH_SPEC: Record<string, { mat: MaterialKey; tissue?: Tissue; priority?: number; label?: [string, string] }> = {
  clavicle: { mat: 'bone', tissue: 'bone', priority: 6, label: ['Clavicle', 'Clavicule'] },
  firstRib: { mat: 'bone', tissue: 'bone', priority: 6, label: ['First rib', '1re côte'] },
  secondRib: { mat: 'bone', tissue: 'bone', priority: 6 },
  t1: { mat: 'bone', tissue: 'bone', priority: 6 },
  c7: { mat: 'bone', tissue: 'bone', priority: 6 },
  subclavianArtery: { mat: 'artery', tissue: 'artery', priority: 8, label: ['Subclavian artery', 'Artère subclavière'] },
  subclavianVein: { mat: 'vein', tissue: 'vein', priority: 8, label: ['Subclavian vein', 'Veine subclavière'] },
  internalJugularVein: { mat: 'vein', tissue: 'vein', priority: 8 },
  commonCarotid: { mat: 'artery', tissue: 'artery', priority: 8 },
  brachiocephalicArtery: { mat: 'artery', tissue: 'artery', priority: 8 },
  // Neck muscles (BodyParts3D IS-A tree): scalenes frame the plexus; drawn translucent in 3D.
  anteriorScalene: { mat: 'muscle', tissue: 'muscle', priority: 5, label: ['Anterior scalene', 'Scalène antérieur'] },
  middleScalene: { mat: 'muscle', tissue: 'muscle', priority: 5, label: ['Middle scalene', 'Scalène moyen'] },
  posteriorScalene: { mat: 'muscle', tissue: 'muscle', priority: 5 },
  sternocleidomastoid: { mat: 'muscle', tissue: 'muscle', priority: 5, label: ['Sternocleidomastoid', 'Sterno-cléido-mastoïdien'] },
  omohyoid: { mat: 'muscle', tissue: 'muscle', priority: 5, label: ['Omohyoid', 'Omo-hyoïdien'] },
};

/**
 * Coronal oblique view (Yadav 2016, PMC4784208): the probe is turned from the artery's exact short axis
 * toward the line of the clavicle. Straight across the artery, the beam plane would run along the shaft of
 * the first rib (model: lateral shaft at x ≈ −0.5 to −2 cm running antero-posteriorly), showing one long rib
 * line with the pleura hidden under it. Turned by this angle, the rib is crossed obliquely and the pleura
 * shows on the antero-medial side, as in the classic image. The beam stays perpendicular to the artery,
 * so there is still no Doppler colour at zero tilt. Angle chosen to reproduce the published view (Simulator
 * model).
 */
const OBLIQUE_DEG = 18;
/**
 * Default probe position: this far medial (+x) along the artery from where it is closest to the rib, so the
 * beam passes where the artery leaves the rib shaft and arches over the pleural dome: artery, rib, pleura
 * and plexus are then in one image, as Yadav 2016 requires before needling (Simulator model).
 */
const VIEW_SHIFT_M = 0.008;

/** Orthonormal probe basis for a given slide and tilt. */
function probeFrame(slideMm: number, tiltDeg: number, compression: number): ProbeFrame & { center: THREE.Vector3 } {
  const e0 = ARTERY_TANGENT.clone();
  const down = new THREE.Vector3(0, -1, 0);
  const d0 = down.sub(e0.clone().multiplyScalar(down.dot(e0))).normalize();
  const uStraight = new THREE.Vector3().crossVectors(e0, d0).normalize(); // points posterior (−z)
  // Turn the posterior end of the probe laterally (−x is lateral in this model: acromion at x ≈ −10 cm).
  const rot = THREE.MathUtils.degToRad(OBLIQUE_DEG);
  const uA = uStraight.clone().applyAxisAngle(d0, rot);
  const uB = uStraight.clone().applyAxisAngle(d0, -rot);
  const u0 = uA.x < uB.x ? uA : uB; // postero-lateral
  const eRot = new THREE.Vector3().crossVectors(d0, u0).normalize();
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const d = d0.clone().applyAxisAngle(u0, tilt);
  const e = eRot.clone().applyAxisAngle(u0, tilt);
  const center = ARTERY_AT_RIB.clone().addScaledVector(e0, slideMm / 1000 + VIEW_SHIFT_M);
  const origin = center.clone().addScaledVector(d, -(ARTERY_DEPTH_M - compression * 0.003));
  return { origin, u: u0, d, e, center };
}

export function SonoLab({ locale }: { locale: LocaleCode }) {
  const fr = locale !== 'en-INT';
  const [c, setC] = useState<Controls>({
    slideMm: 0,
    tiltDeg: 0,
    compression: 0,
    gainDb: 0,
    needleAngleDeg: 22,
    needleAdvanceMm: 12,
    labels: true,
    doppler: false,
  });
  const [alert, setAlert] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  /** The current note is a caution (tip not seen), not positive feedback. */
  const [infoWarn, setInfoWarn] = useState(false);
  const [dop, setDop] = useState<{ peak: number; vessel: boolean }>({ peak: 0, vessel: false });
  const [needleVis, setNeedleVis] = useState(1);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const ctrlRef = useRef(c);
  ctrlRef.current = c;
  const viewRef = useRef<HTMLDivElement | null>(null);
  const usRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<Stage | null>(null);
  /** Procedure record: latched injuries and injectate deposits (survives locale switches). */
  const historyRef = useRef(new NeedleHistory());
  const tipRef = useRef(new THREE.Vector3());
  const timeRef = useRef(0);
  const [zone, setZone] = useState<TipZone>('tissue');
  const zoneRef = useRef<TipZone>('tissue');
  const [histRev, setHistRev] = useState(0);
  const [lastInjection, setLastInjection] = useState<{ ml: number; psi: number; deposited: boolean } | null>(null);

  useEffect(() => {
    const container = viewRef.current;
    if (!container) return;
    let stage: Stage | null = null;
    let disposeLaGeo: (() => void) | null = null;
    let cancelled = false;
    const labels: AnatomyLabel[] = [];

    createStage({
      container,
      background: '#05080f',
      fov: 35,
      near: 0.002,
      far: 3,
      home: { position: [-0.1, 0.13, 0.21], target: [-0.008, 0.002, 0.008] },
      presets: {
        probe: { position: [-0.16, 0.012, 0.01], target: [0, 0.0, 0.01] },
        above: { position: [-0.02, 0.2, 0.03], target: [0, 0, 0.01] },
      },
      controls: { minDistance: 0.04, maxDistance: 0.6 },
      shadows: true,
      // Bone is pale but not luminous: keep bloom for the screen-like image only.
      bloom: { strength: 0.12, radius: 0.4, threshold: 0.97 },
    }).then(async (s) => {
      if (cancelled) {
        s.dispose();
        return;
      }
      stage = s;
      stageRef.current = s;
      const M = s.materials;

      let model: THREE.Group;
      try {
        model = await loadAnatomy('supraclavicular_right.glb');
      } catch {
        setStatus('error');
        return;
      }
      if (cancelled) {
        model.traverse((o) => {
          const m = o as THREE.Mesh;
          if (!m.isMesh) return;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else (m.material as THREE.Material | undefined)?.dispose();
        });
        return;
      }
      s.scene.add(model);

      // Muscles are see-through so the vessels, plexus and rib under them stay visible.
      const muscleMat = M.clone('muscle');
      muscleMat.transparent = true;
      muscleMat.opacity = 0.38;
      muscleMat.depthWrite = false;
      const meshes: Record<string, THREE.Mesh> = {};
      model.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        const key = (m.parent && m.parent !== model ? m.parent.name : m.name) || m.name;
        const spec = MESH_SPEC[key] ?? MESH_SPEC[m.name];
        const matKey = spec?.mat ?? 'bone';
        (m.material as THREE.Material).dispose();
        m.material = matKey === 'muscle' ? muscleMat : M.get(matKey);
        m.castShadow = true;
        m.receiveShadow = true;
        meshes[spec ? key : m.name] = m;
      });

      // Pivots so the vein can be compressed and the artery can pulse along the probe axes.
      const f0 = probeFrame(0, 0, 0);
      // Right-handed basis: u × d = −e.
      const basis = new THREE.Matrix4().makeBasis(f0.u, f0.d, f0.e.clone().negate());
      const pivotQuat = new THREE.Quaternion().setFromRotationMatrix(basis);
      const makePivot = (mesh: THREE.Mesh | undefined, anchor: THREE.Vector3) => {
        if (!mesh) return null;
        const pivot = new THREE.Object3D();
        pivot.position.copy(anchor);
        pivot.quaternion.copy(pivotQuat);
        model.add(pivot);
        pivot.updateMatrixWorld(true);
        pivot.attach(mesh);
        return pivot;
      };
      const veinBox = meshes.subclavianVein ? new THREE.Box3().setFromObject(meshes.subclavianVein) : null;
      const veinTop = veinBox ? veinBox.getCenter(new THREE.Vector3()).setY(veinBox.max.y) : new THREE.Vector3();
      const veinPivot = makePivot(meshes.subclavianVein, veinTop);
      const arteryPivot = makePivot(meshes.subclavianArtery, ARTERY_AT_RIB.clone());

      // ── Schematic brachial plexus: trunks/divisions posterior-superficial to the artery ──
      const plexusOffsets: [number, number, number][] = [
        // [u (posterior) m, d (depth) m, radius m]
        [0.0075, -0.0035, 0.0021],
        [0.0105, -0.0058, 0.0019],
        [0.0128, -0.0025, 0.0018],
        [0.0098, -0.0002, 0.0017],
        [0.0142, -0.0052, 0.0016],
        [0.0072, -0.0072, 0.0015],
      ];
      const nerveSegs = plexusOffsets.map(([ou, od, r]) => {
        const mid = ARTERY_AT_RIB.clone().addScaledVector(f0.u, ou).addScaledVector(f0.d, od);
        const a = mid.clone().addScaledVector(ARTERY_TANGENT, -0.03).addScaledVector(f0.d, -0.004);
        const b = mid.clone().addScaledVector(ARTERY_TANGENT, 0.03).addScaledVector(f0.d, 0.003);
        const curve = new THREE.CatmullRomCurve3([a, mid, b]);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 12, false), M.get('nerve'));
        tube.castShadow = true;
        s.scene.add(tube);
        return { a, mid, b, r };
      });
      const segTmp = new THREE.Line3();
      const qTmp = new THREE.Vector3();
      const distToPolyline = (p: THREE.Vector3, pts: THREE.Vector3[]) => {
        let best = Infinity;
        for (let i = 0; i + 1 < pts.length; i++) {
          segTmp.set(pts[i], pts[i + 1]);
          segTmp.closestPointToPoint(p, true, qTmp);
          best = Math.min(best, qTmp.distanceTo(p));
        }
        return best;
      };
      const plexusCenter = ARTERY_AT_RIB.clone().addScaledVector(f0.u, 0.011).addScaledVector(f0.d, -0.004);
      const insidePlexus = (p: THREE.Vector3) => {
        if (p.distanceToSquared(plexusCenter) > 0.04 * 0.04) return false;
        for (const n of nerveSegs) if (distToPolyline(p, [n.a, n.mid, n.b]) < n.r) return true;
        return false;
      };

      // ── Schematic pleural dome (cervical pleura over the lung apex) ──
      // Inside the curve of the first rib (medial to its lateral shaft, model x > 0), its top a few mm under
      // the subclavian artery, which arches over it. The earlier dome sat lateral and under the rib, so the
      // rib's shadow always hid the pleura. Model frame: metres, origin = first-rib centroid, −x lateral.
      // Size and place found by search: the highest dome that holds no vertex of the bones or vessels.
      const domeCenter = new THREE.Vector3(0.008, -0.036, 0.0);
      const domeRadii = new THREE.Vector3(0.018, 0.036, 0.022);
      // Only the upper half (the cupola) is drawn, faint, so it does not hide the vessels and rib.
      const domeMat = M.clone('pleura');
      domeMat.transparent = true;
      domeMat.opacity = 0.28;
      domeMat.depthWrite = false;
      domeMat.side = THREE.DoubleSide;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
      dome.renderOrder = 2;
      dome.scale.copy(domeRadii);
      dome.position.copy(domeCenter);
      s.scene.add(dome);
      const insideDome = (p: THREE.Vector3) => {
        const x = (p.x - domeCenter.x) / domeRadii.x;
        const y = (p.y - domeCenter.y) / domeRadii.y;
        const z = (p.z - domeCenter.z) / domeRadii.z;
        return x * x + y * y + z * z < 1;
      };

      // ── Skin patch, probe, beam plane with the live image, needle, local anaesthetic ──
      // Skin under the probe: a round patch that fades out at its edge (no hard square), with a faint sheen.
      const skinFade = document.createElement('canvas');
      skinFade.width = skinFade.height = 128;
      {
        const g2 = skinFade.getContext('2d');
        if (g2) {
          const grad = g2.createRadialGradient(64, 64, 8, 64, 64, 64);
          grad.addColorStop(0, '#fff');
          grad.addColorStop(0.55, '#bbb');
          grad.addColorStop(1, '#000');
          g2.fillStyle = grad;
          g2.fillRect(0, 0, 128, 128);
        }
      }
      const skinMat = M.clone('skin');
      skinMat.alphaMap = new THREE.CanvasTexture(skinFade);
      skinMat.opacity = 0.42;
      const skin = new THREE.Mesh(new THREE.CircleGeometry(0.055, 64), skinMat);
      s.scene.add(skin);

      const probe = new THREE.Group();
      const probeBody = new THREE.Mesh(new RoundedBoxGeometry(WIDTH_M + 0.008, 0.05, 0.014, 4, 0.004), M.get('plasticDark'));
      probeBody.position.y = 0.026;
      const lens = new THREE.Mesh(new RoundedBoxGeometry(WIDTH_M + 0.002, 0.004, 0.009, 2, 0.0015), M.get('plastic'));
      lens.position.y = 0.0015;
      probe.add(probeBody, lens);
      s.scene.add(probe);

      const usTexCanvas = document.createElement('canvas');
      const sim = new UltrasoundSimulator(200, 168);
      usTexCanvas.width = sim.cols;
      usTexCanvas.height = sim.rows;
      const usTex = new THREE.CanvasTexture(usTexCanvas);
      usTex.colorSpace = THREE.SRGBColorSpace;
      const beam = new THREE.Mesh(
        new THREE.PlaneGeometry(WIDTH_M, DEPTH_M),
        // toneMapped: false: the image is already display-ready; ACES would shift its grey levels and colours.
        new THREE.MeshBasicMaterial({ map: usTex, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })
      );
      s.scene.add(beam);

      const needleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.00036, 0.00036, 1, 12), M.get('steel'));
      const needleHub = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0012, 0.008, 16), M.get('plastic'));
      s.scene.add(needleShaft, needleHub);

      // Injectate deposits: one ellipsoid per deposit, fixed in world space where it was injected (audit F32).
      const laGeo = new THREE.SphereGeometry(1, 32, 20);
      disposeLaGeo = () => laGeo.dispose();
      const laMeshes: THREE.Mesh[] = [];

      // Labels
      const L = (en: string, frL: string) => (fr ? frL : en);
      const addLabel = (anchor: THREE.Vector3, offset: THREE.Vector3, text: string, color: string) => {
        const l = createLabel({ anchor, offset, text, color });
        s.scene.add(l.group);
        labels.push(l);
      };
      const centerOf = (m?: THREE.Object3D) => (m ? new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()) : new THREE.Vector3());
      addLabel(ARTERY_AT_RIB.clone().addScaledVector(ARTERY_TANGENT, -0.02), new THREE.Vector3(-0.01, 0.022, 0.01), L('Subclavian artery', 'Artère subclavière'), '#f87171');
      if (meshes.subclavianVein) addLabel(centerOf(meshes.subclavianVein), new THREE.Vector3(-0.02, 0.012, 0.025), L('Subclavian vein', 'Veine subclavière'), '#60a5fa');
      if (meshes.clavicle) addLabel(centerOf(meshes.clavicle), new THREE.Vector3(-0.02, -0.015, 0.03), L('Clavicle', 'Clavicule'), '#e2e8f0');
      if (meshes.firstRib) addLabel(centerOf(meshes.firstRib).add(new THREE.Vector3(0, 0, -0.015)), new THREE.Vector3(-0.015, -0.025, -0.02), L('First rib', '1re côte'), '#e2e8f0');
      addLabel(nerveSegs[0].a.clone(), new THREE.Vector3(-0.012, 0.02, -0.02), L('Brachial plexus (schematic)', 'Plexus brachial (schéma)'), '#facc15');
      addLabel(domeCenter.clone().add(new THREE.Vector3(0.004, domeRadii.y * 0.92, -0.006)), new THREE.Vector3(0.03, -0.004, -0.03), L('Pleura / lung apex (schematic)', 'Plèvre / apex pulmonaire (schéma)'), '#f472b6');

      // Tissue lists for the simulator
      const meshTissues: MeshTissue[] = [];
      const labelNames: (string | null)[] = [];
      const meshKeys: string[] = [];
      for (const [key, mesh] of Object.entries(meshes)) {
        const spec = MESH_SPEC[key];
        if (!spec?.tissue) continue;
        meshTissues.push({ mesh, tissue: spec.tissue, priority: spec.priority ?? 5 });
        labelNames.push(spec.label ? L(...spec.label) : null);
        meshKeys.push(key);
      }

      // Flow directions (schematic, claim m6-doppler-flow): the subclavian artery carries blood
      // laterally, away from the carotid / brachiocephalic side, toward the arm; the subclavian vein
      // returns it medially. Both are taken parallel to the artery axis at the rib.
      const medialRef = meshes.commonCarotid ?? meshes.brachiocephalicArtery;
      const lateralSign = medialRef ? Math.sign(ARTERY_TANGENT.dot(ARTERY_AT_RIB.clone().sub(centerOf(medialRef)))) || 1 : 1;
      const lateralDir = ARTERY_TANGENT.clone().multiplyScalar(lateralSign);
      const arteryIdx = meshKeys.indexOf('subclavianArtery');
      const veinIdx = meshKeys.indexOf('subclavianVein');
      const arteryFlow = new THREE.Vector3();
      const veinFlow = new THREE.Vector3();
      const history = historyRef.current;
      const analytic: AnalyticTissue[] = [
        {
          tissue: 'nerve',
          priority: 7,
          inside: insidePlexus,
        },
        { tissue: 'air', priority: 4, inside: insideDome },
        {
          tissue: 'la',
          priority: 9,
          inside: (p) => history.insideDeposit(p),
        },
      ];
      labelNames.push(L('Brachial plexus', 'Plexus brachial'), L('Pleura', 'Plèvre'), L('Local anaesthetic', 'Anesthésique local'));

      const usCanvas = usRef.current;
      let usAccum = 1;
      let lastAlert: string | null = null;
      let lastInfo: string | null = null;
      let lastVis = -1;
      let lastDop = '';
      setStatus('ready');

      s.onFrame(({ dt, time }) => {
        const u = ctrlRef.current;
        const frame = probeFrame(u.slideMm, u.tiltDeg, u.compression);
        const frameNoTilt = probeFrame(u.slideMm, 0, u.compression);

        // Probe pose: face on the skin, long axis along u, pointing along d.
        const basisM = new THREE.Matrix4().makeBasis(frame.u, frame.d.clone().negate(), frame.e);
        probe.quaternion.setFromRotationMatrix(basisM);
        probe.position.copy(frame.origin);
        skin.position.copy(frameNoTilt.origin).addScaledVector(frameNoTilt.d, 0.0004);
        skin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), frameNoTilt.d.clone().negate());

        beam.position.copy(frame.origin).addScaledVector(frame.d, DEPTH_M / 2);
        beam.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(frame.u, frame.d.clone().negate(), frame.e));
        beam.material.opacity = u.labels ? 0.9 : 0.75;

        // Vein compression and arterial pulsation (along probe axes)
        if (veinPivot) veinPivot.scale.set(1 + u.compression * 0.25, Math.max(0.12, 1 - u.compression * 0.85), 1);
        const pulse = 1 + 0.05 * Math.pow(Math.max(0, Math.sin(time * 7.2)), 4);
        if (arteryPivot) arteryPivot.scale.set(pulse, pulse, 1);

        // Needle: in-plane, from the posterior end of the probe, held in the untilted plane.
        const ang = THREE.MathUtils.degToRad(u.needleAngleDeg);
        const entry = frameNoTilt.origin.clone().addScaledVector(frameNoTilt.u, WIDTH_M / 2 + 0.004);
        const dir = frameNoTilt.u.clone().multiplyScalar(-Math.cos(ang)).addScaledVector(frameNoTilt.d, Math.sin(ang)).normalize();
        const hub = entry.clone().addScaledVector(dir, -0.012);
        const tip = entry.clone().addScaledVector(dir, u.needleAdvanceMm / 1000);
        const len = hub.distanceTo(tip);
        needleShaft.position.copy(hub).add(tip).multiplyScalar(0.5);
        needleShaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        needleShaft.scale.set(1, len, 1);
        needleHub.position.copy(hub).addScaledVector(dir, -0.004);
        needleHub.quaternion.copy(needleShaft.quaternion);

        tipRef.current.copy(tip);
        timeRef.current = time;

        // Deposits stay where they were injected; draw one ellipsoid each, elongated along the plexus sheath.
        while (laMeshes.length < history.deposits.length) {
          const m = new THREE.Mesh(laGeo, M.get('localAnaesthetic'));
          m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), ARTERY_TANGENT);
          s.scene.add(m);
          laMeshes.push(m);
        }
        laMeshes.forEach((m, i) => {
          const d = history.deposits[i];
          m.visible = !!d;
          if (!d) return;
          const a = depositRadius(d.ml);
          m.position.copy(d.center);
          m.scale.set(2 * a, a, a);
        });

        // Safety: where is the tip? (zone → latched in the procedure record on entry, audit F11)
        let msg: string | null = null;
        let tipZone: TipZone = 'tissue';
        const nerveDist = Math.min(...nerveSegs.map((n) => distToPolyline(tip, [n.a, n.mid, n.b]) - n.r));
        if (meshes.subclavianArtery && pointInMesh(tip, meshes.subclavianArtery)) {
          tipZone = 'artery';
          msg = fr ? 'PONCTION ARTÉRIELLE (artère subclavière) — retirer ; ne pas injecter (risque de LAST).' : 'ARTERIAL PUNCTURE (subclavian artery) — withdraw; do not inject (LAST risk).';
        } else if (meshes.subclavianVein && pointInMesh(tip, meshes.subclavianVein)) {
          tipZone = 'vein';
          msg = fr ? 'Ponction veineuse (veine subclavière) — retirer.' : 'Venous puncture (subclavian vein) — withdraw.';
        } else if (insideDome(tip)) {
          tipZone = 'pleura';
          msg = fr ? 'PLÈVRE FRANCHIE — risque de pneumothorax. Retirer immédiatement.' : 'PLEURA BREACHED — pneumothorax risk. Withdraw immediately.';
        } else if (nerveSegs.some((n) => distToPolyline(tip, [n.a, n.mid, n.b]) < n.r * 0.8)) {
          tipZone = 'intraneural';
          msg = fr ? 'Pointe intraneurale probable — ne pas injecter contre résistance.' : 'Tip probably intraneural — do not inject against resistance.';
        } else if (meshes.firstRib && pointInMesh(tip, meshes.firstRib)) {
          tipZone = 'bone';
          msg = fr ? 'Contact osseux (1re côte).' : 'Bone contact (first rib).';
        } else if (nerveDist < 0.0005) tipZone = 'nerveContact';
        const before = history.events.size + [...history.events.values()].reduce((n, e) => n + e.count, 0);
        history.observe(tipZone, time);
        const after = history.events.size + [...history.events.values()].reduce((n, e) => n + e.count, 0);
        if (after !== before) setHistRev((r) => r + 1);
        if (tipZone !== zoneRef.current) {
          zoneRef.current = tipZone;
          setZone(tipZone);
        }
        if (msg !== lastAlert) {
          lastAlert = msg;
          setAlert(msg);
        }
        // Positive feedback: a teaching principle only, never proof of a safe or successful block.
        // It needs the TIP itself in the ultrasound slice (audit F10): a perineural position you cannot see is not a success.
        let note: string | null = null;
        let cueWarn = false;
        {
          const near = nerveSegs.some((n) => distToPolyline(tip, [n.a, n.mid, n.b]) < n.r + 0.002);
          const tipVisible = tipBeamWeight(frame, tip, WIDTH_M, DEPTH_M) >= TIP_VISIBLE_WEIGHT;
          const spreadNear = history.deposits.some((d) => nerveSegs.some((n) => distToPolyline(d.center, [n.a, n.mid, n.b]) < n.r + 0.004));
          const cue = perineuralCue({ hazard: msg !== null, nearNerve: near, tipVisible, laMl: spreadNear ? history.deposits.reduce((v, d) => v + d.ml, 0) : 0 });
          cueWarn = cue === 'tip-not-seen';
          if (cue === 'tip-not-seen')
            note = fr
              ? 'Pointe près du plexus mais HORS du plan de l’image : vous ne la voyez pas. Ne pas avancer ni injecter tant que la pointe n’est pas retrouvée (inclinez ou glissez la sonde).'
              : 'Tip near the plexus but OUT of the image plane: you cannot see it. Do not advance or inject until the tip is found again (tilt or slide the probe).';
          else if (cue === 'perineural-spread')
            note = fr
              ? 'Pointe périneurale, l’anesthésique s’étale autour des troncs : c’est l’image recherchée. Principe : aspirer, injecter par petits volumes, sans résistance, en surveillant le patient.'
              : 'Perineural tip, local anaesthetic spreading around the trunks: this is the image you look for. Principle: aspirate, inject small volumes without resistance, watch the patient.';
          else if (cue === 'perineural')
            note = fr
              ? 'Pointe au contact du plexus (périneurale). Principe : garder toute l’aiguille visible, aspirer, puis injecter un petit volume pour voir la diffusion.'
              : 'Tip next to the plexus (perineural). Principle: keep the whole needle in view, aspirate, then inject a small volume to see the spread.';
        }
        if (note !== lastInfo) {
          lastInfo = note;
          setInfoWarn(cueWarn);
          setInfo(note);
        }

        // Flow for the Doppler: arterial velocity peaks on the same beat as the pulsation above.
        const systole = Math.pow(Math.max(0, Math.sin(time * 7.2)), 2);
        arteryFlow.copy(lateralDir).multiplyScalar(0.35 + 1.65 * systole);
        veinFlow.copy(lateralDir).multiplyScalar(-0.5 * (1 + 0.35 * Math.sin(time * 1.6)));
        const doppler: DopplerSettings | null = u.doppler
          ? {
              box: DOPPLER_BOX,
              wallFilter: DOPPLER_WALL_FILTER,
              flow: (k) => (k === arteryIdx ? arteryFlow : k === veinIdx ? veinFlow : null),
            }
          : null;

        // Ultrasound at ~30 Hz
        usAccum += dt;
        if (usAccum < 1 / 30) return;
        usAccum = 0;
        const out = sim.render(frame, meshTissues, analytic, { hub, tip, visible: true }, { widthM: WIDTH_M, depthM: DEPTH_M, freqMHz: FREQ_MHZ, gainDb: u.gainDb, time }, (k) => labelNames[k] ?? null, doppler);
        const tctx = usTexCanvas.getContext('2d');
        tctx?.putImageData(out.image, 0, 0);
        usTex.needsUpdate = true;
        drawDisplay(usCanvas, usTexCanvas, out.centroids, out.cols, out.rows, u.labels, fr, u.doppler);
        if (u.doppler) {
          const vessel = out.dopplerVesselPixels > 20;
          const key = `${vessel}:${out.dopplerPeak > DOPPLER_WALL_FILTER}`;
          if (key !== lastDop) {
            lastDop = key;
            setDop({ peak: out.dopplerPeak, vessel });
          }
        }
        const vis = Math.round(out.needleVisibility * 100) / 100;
        if (vis !== lastVis) {
          lastVis = vis;
          setNeedleVis(vis);
        }
      });
    });

    return () => {
      cancelled = true;
      stageRef.current = null;
      disposeLaGeo?.();
      stage?.dispose();
    };
  }, [fr]);

  const inject = (ml: number) => {
    const r = historyRef.current.inject(ml, tipRef.current, zoneRef.current, timeRef.current);
    setLastInjection({ ml, psi: r.pressurePsi, deposited: r.deposited });
    setHistRev((x) => x + 1);
  };
  const newProcedure = () => {
    historyRef.current.reset();
    setLastInjection(null);
    setHistRev((x) => x + 1);
  };
  const livePsi = openingPressurePsi(zone);
  const EVENT_TEXT: Record<LatchedKind, [string, string]> = {
    arterialPuncture: ['Ponction artérielle (artère subclavière)', 'Arterial puncture (subclavian artery)'],
    venousPuncture: ['Ponction veineuse (veine subclavière)', 'Venous puncture (subclavian vein)'],
    pleuralBreach: ['Plèvre franchie (risque de pneumothorax)', 'Pleura breached (pneumothorax risk)'],
    intraneural: ['Pointe intraneurale', 'Intraneural tip'],
    boneContact: ['Contact osseux (1re côte)', 'Bone contact (first rib)'],
    intravascularInjection: ['Injection intravasculaire (risque de LAST)', 'Intravascular injection (LAST risk)'],
    highPressureInjection: [`Injection à pression d’ouverture ≥ ${OIP_THRESHOLD_PSI} psi`, `Injection at opening pressure ≥ ${OIP_THRESHOLD_PSI} psi`],
  };
  void histRev;
  const record = [...historyRef.current.events.values()].sort((a, b) => a.firstSec - b.firstSec);
  const depositedMl = historyRef.current.deposits.reduce((v, d) => v + d.ml, 0);

  useEffect(() => {
    stageRef.current?.setLabelsVisible(c.labels);
  }, [c.labels]);

  const set = <K extends keyof Controls>(k: K, v: Controls[K]) => setC((p) => ({ ...p, [k]: v }));
  const slider = (k: keyof Controls, label: string, min: number, max: number, step: number, unit: string, accent = 'text-slate-200') => (
    <label className="block">
      <div className="flex justify-between text-[11px]">
        <span>{label}</span>
        <span className={`font-mono ${accent}`}>
          {c[k] as number}
          {unit}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={c[k] as number} onChange={(e) => set(k, parseFloat(e.target.value) as never)} className="w-full" />
    </label>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
      <section className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-oa-canvas border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="px-3 py-2 bg-oa-surface2 border-b border-slate-800 flex items-center justify-between text-xs">
            <span className="font-bold text-cyan-300">{fr ? 'Anatomie 3D réelle — région supraclaviculaire droite' : 'Real 3D anatomy — right supraclavicular region'}</span>
            <div className="flex gap-1">
              <button onClick={() => stageRef.current?.rig.flyTo('probe')} className="px-1.5 py-0.5 rounded border border-slate-700 hover:border-cyan-500 text-[10px] cursor-pointer">
                {fr ? 'Vue sonde' : 'Probe view'}
              </button>
              <button onClick={() => stageRef.current?.rig.reset()} className="px-1.5 py-0.5 rounded border border-slate-700 hover:border-cyan-500 cursor-pointer" aria-label={fr ? 'Réinitialiser la vue' : 'Reset view'}>
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
          <div ref={viewRef} className="w-full h-[360px] touch-none relative">
            {status !== 'ready' && (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400 pointer-events-none">
                {status === 'loading' ? (fr ? 'Chargement de l’anatomie…' : 'Loading anatomy…') : fr ? 'Modèle anatomique introuvable.' : 'Anatomy model could not be loaded.'}
              </div>
            )}
          </div>
          {alert && (
            <div className="px-3 py-1.5 bg-rose-950/90 border-t border-rose-500 text-[11px] font-bold text-rose-200 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0" />
              {alert}
            </div>
          )}
          {!alert && info && infoWarn && (
            <div className="px-3 py-1.5 bg-amber-950/80 border-t border-amber-500 text-[11px] text-amber-100 flex items-start gap-1.5">
              <EyeOff className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{info}</span>
            </div>
          )}
          {!alert && info && !infoWarn && (
            <div className="px-3 py-1.5 bg-emerald-950/80 border-t border-emerald-600 text-[11px] text-emerald-200 flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {info} <span className="text-emerald-400/80">{fr ? '(repère pédagogique, pas une garantie)' : '(teaching cue, not a guarantee)'}</span>
              </span>
            </div>
          )}
          <div className="px-3 py-1 text-[9px] text-slate-500 border-t border-slate-800">{anatomyCredit(locale !== 'en-INT')}. {fr ? 'Plexus et dôme pleural : schématiques.' : 'Plexus and pleural dome: schematic.'}</div>
        </div>

        <div className="bg-black border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="px-3 py-2 bg-oa-surface2 border-b border-slate-800 flex justify-between items-center text-xs">
            <span className="font-bold text-slate-100 flex items-center gap-1.5">
              <ScanLine className="w-3.5 h-3.5 text-cyan-400" /> {fr ? 'Image échographique calculée (linéaire 12 MHz)' : 'Computed ultrasound image (linear 12 MHz)'}
            </span>
            <button onClick={() => set('labels', !c.labels)} className="flex items-center gap-1 text-[11px] text-slate-300 cursor-pointer">
              {c.labels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />} {fr ? 'Repères' : 'Labels'}
            </button>
          </div>
          <canvas ref={usRef} className="w-full h-[360px] block bg-black" />
          <div className="px-3 py-1.5 bg-oa-surface2 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between gap-2">
            <span>{fr ? 'Ombre osseuse, renforcement postérieur et lignes A sont calculés, pas dessinés.' : 'Bone shadow, posterior enhancement and A-lines are computed, not drawn.'}</span>
            <span className={`font-mono shrink-0 ${needleVis > 0.5 ? 'text-emerald-300' : needleVis > 0.15 ? 'text-amber-300' : 'text-rose-300'}`}>
              {fr ? 'Aiguille' : 'Needle'} {Math.round(needleVis * 100)}%
            </span>
          </div>
        </div>
      </section>

      <aside className="lg:col-span-4 flex flex-col gap-3 text-xs">
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">{fr ? 'Sonde' : 'Probe'}</h3>
          {slider('slideMm', fr ? 'Glissement le long de l’artère' : 'Slide along the artery', -14, 14, 1, ' mm')}
          {slider('tiltDeg', fr ? 'Bascule (sort l’aiguille du plan)' : 'Tilt (takes the needle out of plane)', -15, 15, 1, '°', 'text-amber-300')}
          {slider('compression', fr ? 'Compression (test veineux)' : 'Compression (vein test)', 0, 1, 0.05, '')}
          {slider('gainDb', fr ? 'Gain' : 'Gain', -12, 12, 1, ' dB')}
          <label className="flex items-center justify-between text-[11px] cursor-pointer">
            <span>{fr ? 'Doppler couleur' : 'Colour Doppler'}</span>
            <input type="checkbox" checked={c.doppler} onChange={(e) => set('doppler', e.target.checked)} className="accent-cyan-500" />
          </label>
          {c.doppler && (
            <div className="text-[10px] leading-relaxed text-slate-400 space-y-1">
              <div>
                {fr ? 'Angle faisceau / axe de l’artère' : 'Beam / artery-axis angle'} :{' '}
                <span className="font-mono text-amber-300">{90 - Math.abs(c.tiltDeg)}°</span>
              </div>
              <p>
                {!dop.vessel
                  ? fr
                    ? 'Aucun vaisseau dans la boîte couleur.'
                    : 'No vessel inside the colour box.'
                  : dop.peak <= DOPPLER_WALL_FILTER
                    ? fr
                      ? 'Pas de couleur : à 90°, cos θ = 0, la vitesse mesurée le long du faisceau est nulle. Basculez la sonde.'
                      : 'No colour: at 90°, cos θ = 0, so the velocity along the beam is zero. Tilt the probe.'
                    : fr
                      ? 'Le Doppler ne mesure que v·cos θ. Rouge = vers la sonde, bleu = s’éloigne (convention réglable sur l’appareil) ; la couleur s’inverse quand on bascule de l’autre côté.'
                      : 'Doppler measures only v·cos θ. Red = toward the probe, blue = away (a convention the machine can invert); the colour flips when you tilt the other way.'}
              </p>
            </div>
          )}
        </div>
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">{fr ? 'Aiguille (dans le plan, postéro-latérale)' : 'Needle (in-plane, from posterolateral)'}</h3>
          {slider('needleAngleDeg', fr ? 'Angle avec la peau' : 'Angle to the skin', 10, 60, 1, '°')}
          {slider('needleAdvanceMm', fr ? 'Progression' : 'Advance', 0, 45, 0.5, ' mm', 'text-cyan-300')}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span>{fr ? 'Pression d’ouverture si vous injectez ici' : 'Opening pressure if you inject here'}</span>
              <span className={`font-mono ${livePsi >= OIP_THRESHOLD_PSI ? 'text-rose-300 font-bold' : 'text-emerald-300'}`}>
                ~{fr ? String(livePsi).replace('.', ',') : livePsi} psi
              </span>
            </div>
            {livePsi >= OIP_THRESHOLD_PSI && (
              <p className="text-[10px] text-rose-200 bg-rose-950/60 border border-rose-500/50 rounded px-2 py-1">
                {fr
                  ? `≥ ${OIP_THRESHOLD_PSI} psi : contact aiguille-nerf probable. Ne pas injecter ; reculer légèrement l’aiguille.`
                  : `≥ ${OIP_THRESHOLD_PSI} psi: needle-nerve contact likely. Do not inject; withdraw the needle slightly.`}
              </p>
            )}
            <div className="flex gap-1.5">
              {[1, 5].map((ml) => (
                <button key={ml} onClick={() => inject(ml)} className="flex-1 h-9 rounded border border-cyan-600/60 bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-100 cursor-pointer">
                  {fr ? `Injecter ${ml} mL` : `Inject ${ml} mL`}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>
                {fr ? 'Injecté' : 'Injected'} <span className="font-mono text-cyan-300">{historyRef.current.totalMl} mL</span>
                {depositedMl !== historyRef.current.totalMl && (
                  <span className="text-rose-300"> ({fr ? 'dont' : 'of which'} {historyRef.current.totalMl - depositedMl} mL {fr ? 'dans un vaisseau' : 'into a vessel'})</span>
                )}
              </span>
              {lastInjection && (
                <span className={`font-mono ${lastInjection.psi >= OIP_THRESHOLD_PSI ? 'text-rose-300' : 'text-slate-300'}`}>
                  {fr ? 'dernière' : 'last'} : {lastInjection.ml} mL · ~{fr ? String(lastInjection.psi).replace('.', ',') : lastInjection.psi} psi
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              {fr
                ? 'Le dépôt reste où il a été injecté, même si l’aiguille bouge. Pressions : moyennes de Gadsden 2014 (8,2 psi à 1 mm de la racine, 20,9 psi au contact) ; modèle du simulateur, pas une mesure.'
                : 'The deposit stays where it was injected, even if the needle moves. Pressures: Gadsden 2014 means (8.2 psi at 1 mm from the root, 20.9 psi on contact); simulator model, not a measurement.'}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            {fr
              ? 'Une aiguille raide renvoie moins d’écho vers la sonde (réflexion spéculaire) ; une bascule de quelques degrés la sort du faisceau fin.'
              : 'A steep needle returns less echo to the probe (specular reflection); a few degrees of tilt moves it out of the thin beam.'}
          </p>
        </div>
        <div className="bg-oa-surface border border-slate-800 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">{fr ? 'Relevé de la procédure' : 'Procedure record'}</h3>
            <button onClick={newProcedure} className="h-7 px-2 rounded border border-slate-700 hover:border-cyan-500 text-[11px] flex items-center gap-1 cursor-pointer">
              <RotateCcw className="w-3 h-3" /> {fr ? 'Nouvelle procédure' : 'New procedure'}
            </button>
          </div>
          {record.length === 0 ? (
            <p className="text-[11px] text-slate-500">{fr ? 'Aucun incident enregistré.' : 'No incident recorded.'}</p>
          ) : (
            <ul className="space-y-1">
              {record.map((e) => (
                <li key={e.kind} className="flex items-start gap-1.5 text-[11px]">
                  <AlertOctagon className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${e.kind === 'boneContact' ? 'text-amber-400' : 'text-rose-400'}`} />
                  <span className="text-slate-200">
                    {fr ? EVENT_TEXT[e.kind][0] : EVENT_TEXT[e.kind][1]}
                    {e.count > 1 && <span className="font-mono text-slate-400"> ×{e.count}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="text-[10px] text-slate-500">
            {fr
              ? 'Un incident reste inscrit même après le retrait de l’aiguille : une ponction artérielle ne s’efface pas en reculant.'
              : 'An incident stays on the record after the needle is withdrawn: an arterial puncture is not undone by pulling back.'}
          </p>
        </div>
      </aside>
    </div>
  );
}

function drawDisplay(
  canvas: HTMLCanvasElement | null,
  src: HTMLCanvasElement,
  centroids: Partial<Record<string, { x: number; y: number; n: number }>>,
  cols: number,
  rows: number,
  labels: boolean,
  fr: boolean,
  doppler = false
) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  // Keep the true aspect ratio (38 mm × 40 mm).
  const scale = Math.min((w - 34) / WIDTH_M, (h - 10) / DEPTH_M);
  const iw = WIDTH_M * scale;
  const ih = DEPTH_M * scale;
  const ox = (w - 28 - iw) / 2;
  const oy = 5;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, ox, oy, iw, ih);

  // Depth scale (cm) on the right
  ctx.strokeStyle = '#64748b';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px ui-monospace, monospace';
  for (let mm = 0; mm <= DEPTH_M * 1000; mm += 5) {
    const y = oy + (mm / 1000) * scale;
    const major = mm % 10 === 0;
    ctx.beginPath();
    ctx.moveTo(ox + iw + 3, y);
    ctx.lineTo(ox + iw + (major ? 10 : 6), y);
    ctx.stroke();
    if (major && mm > 0) ctx.fillText(`${mm / 10}`, ox + iw + 12, y + 3);
  }
  ctx.fillText('cm', ox + iw + 12, oy + 10);
  if (doppler) {
    // Colour box and scale (no velocity numbers: the scale is illustrative).
    ctx.save();
    ctx.strokeStyle = 'rgba(226,232,240,0.7)';
    ctx.setLineDash([4, 3]);
    ctx.strokeRect(ox + DOPPLER_BOX.c0 * iw, oy + DOPPLER_BOX.r0 * ih, (DOPPLER_BOX.c1 - DOPPLER_BOX.c0) * iw, (DOPPLER_BOX.r1 - DOPPLER_BOX.r0) * ih);
    ctx.restore();
    const bx = ox + 5;
    const by = oy + 6;
    const bh = 54;
    const g = ctx.createLinearGradient(0, by, 0, by + bh);
    g.addColorStop(0, '#ffdc00');
    g.addColorStop(0.45, '#6e0000');
    g.addColorStop(0.5, '#000000');
    g.addColorStop(0.55, '#000078');
    g.addColorStop(1, '#00c8ff');
    ctx.fillStyle = g;
    ctx.fillRect(bx, by, 6, bh);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(bx, by, 6, bh);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '9px Inter, system-ui, sans-serif';
    ctx.fillText(fr ? 'vers la sonde' : 'toward probe', bx + 10, by + 8);
    ctx.fillText(fr ? 's’éloigne' : 'away', bx + 10, by + bh);
  }
  // Orientation marker
  ctx.fillStyle = '#22d3ee';
  ctx.beginPath();
  ctx.arc(ox + iw - 8, oy + 8, 3.5, 0, Math.PI * 2);
  ctx.fill();

  if (labels) {
    ctx.font = '600 10px Inter, system-ui, sans-serif';
    // Key structures are placed first; a label that would overlap one already drawn is moved up or down a
    // line, and a muscle label that still has no room is left out (the 3D view names it).
    const rank = (n: string) =>
      /plexus/i.test(n) ? 0 : /(artery|artère)/i.test(n) ? 1 : /(anaesthetic|anesthésique)/i.test(n) ? 2 : /(vein|veine)/i.test(n) ? 3 : /(pleura|plèvre)/i.test(n) ? 4 : /(rib|côte)/i.test(n) ? 5 : 6;
    const entries = Object.entries(centroids)
      .filter((e): e is [string, { x: number; y: number; n: number }] => !!e[1] && e[1].n >= 25)
      .sort((a, b) => rank(a[0]) - rank(b[0]));
    const placed: { x0: number; y0: number; x1: number; y1: number }[] = [];
    const hits = (r: { x0: number; y0: number; x1: number; y1: number }) => placed.some((q) => r.x0 < q.x1 && r.x1 > q.x0 && r.y0 < q.y1 && r.y1 > q.y0);
    for (const [name, cc] of entries) {
      const tw = ctx.measureText(name).width;
      // Keep the whole label inside the image (a vessel at the edge must not have its name cut off).
      const x = Math.min(ox + iw - tw / 2 - 4, Math.max(ox + tw / 2 + 4, ox + (cc.x / cols) * iw));
      const y0 = oy + (cc.y / rows) * ih;
      let y: number | null = null;
      for (const dy of [0, -14, 14, -28, 28, -42, 42]) {
        const yy = Math.min(oy + ih - 20, Math.max(oy + 20, y0 + dy));
        if (!hits({ x0: x - tw / 2 - 3, y0: yy - 18, x1: x + tw / 2 + 3, y1: yy - 5 })) {
          y = yy;
          break;
        }
      }
      if (y === null) continue;
      placed.push({ x0: x - tw / 2 - 3, y0: y - 18, x1: x + tw / 2 + 3, y1: y - 5 });
      const col = /(artery|artère)/i.test(name) ? '#f87171' : /(vein|veine)/i.test(name) ? '#60a5fa' : /plexus/i.test(name) ? '#fde047' : /(pleura|plèvre)/i.test(name) ? '#f472b6' : /(anaesthetic|anesthésique)/i.test(name) ? '#22d3ee' : /(scal|sterno|omo)/i.test(name) ? '#fca5a5' : '#e2e8f0';
      ctx.fillStyle = 'rgba(2,6,23,0.7)';
      ctx.fillRect(x - tw / 2 - 3, y - 18, tw + 6, 13);
      ctx.fillStyle = col;
      ctx.fillText(name, x - tw / 2, y - 8);
    }
    const orient = fr ? '← antéro-médial   postéro-latéral →' : '← anteromedial   posterolateral →';
    const ow = ctx.measureText(orient).width;
    ctx.fillStyle = 'rgba(2,6,23,0.75)';
    ctx.fillRect(ox + 1, oy + ih - 16, ow + 8, 14);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(orient, ox + 4, oy + ih - 5);
  }
}
