import * as THREE from 'three';

/**
 * B-mode ultrasound computed from the 3D scene ("Simulator model").
 *
 * 1. Slice: every tissue mesh is intersected with the beam plane; analytic shapes (nerve trunks,
 *    pleural dome, local anaesthetic) are tested per pixel. Result: a tissue label per pixel.
 * 2. Echo: each scanline is marched from the transducer down. At every tissue boundary part of the
 *    energy is reflected (R = ((Z2 − Z1)/(Z2 + Z1))²); inside a tissue the energy is attenuated
 *    (dB/cm/MHz, round trip) and scattered (speckle). Bone shadows and enhancement behind fluid are
 *    therefore produced by the physics, not drawn.
 * 3. Air (lung) reflects almost everything: a bright pleural line and A-line reverberations below it.
 * 4. Needle: a specular reflector; brightness falls with the angle between the needle and the
 *    transducer face and with its distance from the thin beam (out-of-plane needles vanish).
 * 5. Speckle by the convolution model: tissue scatterers are random complex amplitudes tied to tissue
 *    position, convolved with the beam's point-spread function (narrow in depth, wider across the
 *    footprint, widest away from the focus), then envelope-detected. This gives the grain its real shape
 *    (elongated across the image, finer at the focus) instead of independent pixel noise.
 * 6. Time-gain compensation, log compression to a 60 dB display range.
 *
 * Acoustic values are typical textbook figures used to make the mechanisms visible; they are
 * illustrative, not tissue measurements.
 */

export type Tissue = 'soft' | 'skin' | 'fat' | 'muscle' | 'artery' | 'vein' | 'nerve' | 'bone' | 'air' | 'la';

export const ACOUSTIC: Record<Tissue, { z: number; att: number; scatter: number }> = {
  soft: { z: 1.63, att: 0.6, scatter: 0.3 },
  skin: { z: 1.7, att: 0.9, scatter: 0.75 },
  fat: { z: 1.38, att: 0.5, scatter: 0.12 },
  // Muscle attenuation kept close to soft tissue: a thicker value made a thick muscle (scalene) throw a dark
  // column down to the pleura, which real images do not show once TGC is set.
  muscle: { z: 1.7, att: 0.7, scatter: 0.32 },
  artery: { z: 1.61, att: 0.15, scatter: 0.004 },
  vein: { z: 1.61, att: 0.15, scatter: 0.006 },
  // Supraclavicular trunks/divisions look like a cluster of hypoechoic nodules (Yang 1998, AJR 171:1631):
  // dark inside, outlined by the bright echo of their sheath (wall echo below).
  nerve: { z: 1.6, att: 0.8, scatter: 0.05 },
  bone: { z: 7.8, att: 12, scatter: 0.6 },
  air: { z: 0.0004, att: 40, scatter: 0 },
  la: { z: 1.5, att: 0.08, scatter: 0.002 },
};

const TISSUES: Tissue[] = ['soft', 'skin', 'fat', 'muscle', 'artery', 'vein', 'nerve', 'bone', 'air', 'la'];
const TID: Record<Tissue, number> = Object.fromEntries(TISSUES.map((t, i) => [t, i])) as Record<Tissue, number>;

/** Probe frame in world space: origin on the skin, u = across the footprint, d = into the body. */
export interface ProbeFrame {
  origin: THREE.Vector3;
  u: THREE.Vector3;
  d: THREE.Vector3;
  /** Plane normal (elevation direction). */
  e: THREE.Vector3;
}

export interface MeshTissue {
  mesh: THREE.Mesh;
  tissue: Tissue;
  /** Higher wins where structures overlap. */
  priority: number;
}

export interface AnalyticTissue {
  tissue: Tissue;
  priority: number;
  /** World-space inside test. */
  inside(p: THREE.Vector3): boolean;
}

export interface NeedleState {
  hub: THREE.Vector3;
  tip: THREE.Vector3;
  visible: boolean;
}

export interface BmodeSettings {
  widthM: number;
  depthM: number;
  freqMHz: number;
  gainDb: number;
  time: number;
  /** Transmit focus depth (m); default half the display depth. */
  focusM?: number;
}

/**
 * Colour Doppler ("Simulator model"). The scanner only measures the velocity component along the
 * beam: v_beam = v · cos θ (Oglat 2018, J Med Ultrasound, PMC6029191). At θ = 90° cos θ = 0, so a
 * vessel cut exactly in short axis shows no colour however fast it flows.
 */
export interface DopplerSettings {
  /** Colour box as fractions of the image (0–1). */
  box: { c0: number; c1: number; r0: number; r1: number };
  /**
   * Flow velocity in display units (|v| = 1 is the top of the colour scale) for a structure, by its
   * index in the mesh/analytic lists, or null if it carries no flow.
   */
  flow: (labelKey: number) => THREE.Vector3 | null;
  /** Fraction of the scale below which the wall filter removes the signal. */
  wallFilter: number;
}

export interface BmodeOutput {
  image: ImageData;
  cols: number;
  rows: number;
  /** Pixel centroid of each labelled structure present in the image (for 2D labels). */
  centroids: Partial<Record<string, { x: number; y: number; n: number }>>;
  /** Needle visibility 0..1 (for the teaching readout). */
  needleVisibility: number;
  /** Largest |beam-axis velocity| seen in the colour box (display units), 0 when Doppler is off. */
  dopplerPeak: number;
  /** Number of vessel pixels inside the colour box (0 = no vessel to sample). */
  dopplerVesselPixels: number;
}

/** Stable pseudo-random value in [0,1) from integer lattice coordinates. */
function hash3(x: number, y: number, z: number): number {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Smooth value noise in [0,1) from a real-valued 3D position (trilinear, smoothstep). */
function vnoise3(x: number, y: number, z: number, seed: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = x - xi, fy = y - yi, fz = z - zi;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), sz = fz * fz * (3 - 2 * fz);
  const X = xi + seed * 131, Y = yi - seed * 71, Z = zi + seed * 37;
  const h000 = hash3(X, Y, Z), h100 = hash3(X + 1, Y, Z), h010 = hash3(X, Y + 1, Z), h110 = hash3(X + 1, Y + 1, Z);
  const h001 = hash3(X, Y, Z + 1), h101 = hash3(X + 1, Y, Z + 1), h011 = hash3(X, Y + 1, Z + 1), h111 = hash3(X + 1, Y + 1, Z + 1);
  const x00 = h000 + (h100 - h000) * sx;
  const x10 = h010 + (h110 - h010) * sx;
  const x01 = h001 + (h101 - h001) * sx;
  const x11 = h011 + (h111 - h011) * sx;
  const y0 = x00 + (x10 - x00) * sy;
  const y1 = x01 + (x11 - x01) * sy;
  return y0 + (y1 - y0) * sz;
}

const smooth01 = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Tissue texture ("Simulator model", qualitative sonographic appearance): fat is dark with thin bright
 * connective septa, muscle shows bright fibro-adipose streaks (perimysium) on a darker background,
 * deeper soft tissue varies slowly in brightness. Returns a multiplier of the scatter strength.
 * Positions are world metres (texture moves with the anatomy) and in-image metres (u across, d down).
 */
function textureGain(t: Tissue, w: THREE.Vector3, u: number, d: number): number {
  if (t === 'fat') {
    const n = vnoise3(w.x / 0.0014, w.y / 0.0014, w.z / 0.0014, 1);
    const ridge = 1 - Math.abs(2 * n - 1);
    return 0.55 + 9 * smooth01(0.86, 0.97, ridge);
  }
  if (t === 'muscle') {
    // Streaks stretched across the image (fibres cut obliquely), slightly wavy.
    const n = vnoise3(u / 0.0035, d / 0.00045, w.z / 0.004, 2);
    const ridge = 1 - Math.abs(2 * n - 1);
    return 0.6 + 4 * smooth01(0.8, 0.96, ridge);
  }
  if (t === 'soft') {
    return 0.4 + 1.2 * vnoise3(w.x / 0.0032, w.y / 0.0032, w.z / 0.0032, 3);
  }
  return 1;
}

/** Scatterer lattice: ~0.15 mm cells, finer than the resolution cell, tied to tissue position. */
const SCATTER_CELL_M = 0.00015;

/**
 * Two independent standard normal values (Box–Muller) from integer lattice coordinates: the real and
 * imaginary parts of a scatterer's echo amplitude.
 */
function gaussPair(x: number, y: number, z: number, out: [number, number]): [number, number] {
  const u1 = hash3(x, y, z);
  const u2 = hash3(x + 7919, y - 104729, z + 1299709);
  const r = Math.sqrt(-2 * Math.log(1 - u1 * 0.999));
  out[0] = r * Math.cos(2 * Math.PI * u2);
  out[1] = r * Math.sin(2 * Math.PI * u2);
  return out;
}

/**
 * 1D Gaussian kernel. `energy` normalises Σh² = 1 (incoherent speckle keeps its mean intensity);
 * otherwise Σh = 1 (a coherent echo keeps its total brightness).
 */
function gaussKernel(sigmaPx: number, energy: boolean): Float32Array {
  const rad = Math.max(1, Math.ceil(3 * sigmaPx));
  const k = new Float32Array(2 * rad + 1);
  let sum = 0;
  for (let j = -rad; j <= rad; j++) {
    const v = Math.exp(-(j * j) / (2 * Math.max(1e-3, sigmaPx) ** 2));
    k[j + rad] = v;
    sum += energy ? v * v : v;
  }
  const norm = energy ? 1 / Math.sqrt(sum) : 1 / sum;
  for (let j = 0; j < k.length; j++) k[j] *= norm;
  return k;
}

/**
 * Point-spread function of a linear probe ("Simulator model", typical textbook behaviour):
 * axial size set by the pulse length (~2 cycles), lateral size ≈ λ·F-number at the focus, widening
 * away from it like a focused Gaussian beam. Values in metres (standard deviations).
 */
export function psfSigmas(freqMHz: number, depthM: number, focusM: number): { axial: number; lateral: number } {
  const lambda = 1540 / (freqMHz * 1e6);
  const axialFwhm = lambda * 1.0; // ~2-cycle pulse, round trip
  const lateralFwhm0 = lambda * 3.5; // F-number ≈ 3.5 at the focus
  const zR = 0.009; // depth of field scale, illustrative
  const lateralFwhm = lateralFwhm0 * Math.sqrt(1 + ((depthM - focusM) / zR) ** 2);
  return { axial: axialFwhm / 2.355, lateral: lateralFwhm / 2.355 };
}

export class UltrasoundSimulator {
  readonly cols: number;
  readonly rows: number;
  labels: Uint8Array;
  private labelKey: Int16Array;
  private echo: Float32Array;
  /** Incoherent (speckle) echo, real and imaginary parts, before the point-spread function. */
  private scI: Float32Array;
  private scQ: Float32Array;
  private tmpI: Float32Array;
  private tmpQ: Float32Array;
  private gp: [number, number] = [0, 0];
  /**
   * Scatterer field cache: the random amplitude (× √texture) of each pixel depends only on where the
   * pixel lies in the tissue, so it is recomputed only when the probe moves or the tissue there changes.
   */
  private nI: Float32Array;
  private nQ: Float32Array;
  private nT: Uint8Array;
  private nKey = '';
  private latKey = '';
  private latK: Float32Array[] = [];
  private latRatio = new Float32Array(0);
  private beamAtten: Float32Array;
  private beamAttenScratch: Float32Array | null = null;
  private image: ImageData;
  private tmpA = new THREE.Vector3();
  private tmpB = new THREE.Vector3();
  private tmpC = new THREE.Vector3();
  private world = new THREE.Vector3();

  constructor(cols = 200, rows = 168) {
    this.cols = cols;
    this.rows = rows;
    this.labels = new Uint8Array(cols * rows);
    this.labelKey = new Int16Array(cols * rows);
    this.echo = new Float32Array(cols * rows);
    this.scI = new Float32Array(cols * rows);
    this.scQ = new Float32Array(cols * rows);
    this.tmpI = new Float32Array(cols * rows);
    this.tmpQ = new Float32Array(cols * rows);
    this.nI = new Float32Array(cols * rows);
    this.nQ = new Float32Array(cols * rows);
    this.nT = new Uint8Array(cols * rows).fill(255);
    this.beamAtten = new Float32Array(cols * rows);
    this.image = new ImageData(cols, rows);
  }

  /**
   * Intersect a mesh with the beam plane. Returns, per column, the sorted depths where the
   * scanline crosses the mesh surface (inside = between pairs).
   */
  private sliceMesh(mesh: THREE.Mesh, frame: ProbeFrame, s: BmodeSettings): number[][] {
    const cross: number[][] = Array.from({ length: this.cols }, () => []);
    const geo = mesh.geometry;
    const pos = geo.getAttribute('position');
    const index = geo.getIndex();
    const triCount = index ? index.count / 3 : pos.count / 3;
    mesh.updateWorldMatrix(true, false);
    const m = mesh.matrixWorld;
    const local = (i: number, out: THREE.Vector3) => {
      out.fromBufferAttribute(pos, i).applyMatrix4(m).sub(frame.origin);
      return [out.dot(frame.u), out.dot(frame.d), out.dot(frame.e)] as const;
    };
    const half = s.widthM / 2;
    for (let t = 0; t < triCount; t++) {
      const i0 = index ? index.getX(t * 3) : t * 3;
      const i1 = index ? index.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = index ? index.getX(t * 3 + 2) : t * 3 + 2;
      const a = local(i0, this.tmpA);
      const b = local(i1, this.tmpB);
      const c = local(i2, this.tmpC);
      const pts: [number, number][] = [];
      const edge = (p: readonly number[], q: readonly number[]) => {
        if ((p[2] > 0) === (q[2] > 0)) return;
        const k = p[2] / (p[2] - q[2]);
        pts.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]);
      };
      edge(a, b);
      edge(b, c);
      edge(c, a);
      if (pts.length !== 2) continue;
      const [[u0, d0], [u1, d1]] = pts;
      if (u0 === u1) continue;
      const lo = Math.min(u0, u1);
      const hi = Math.max(u0, u1);
      const c0 = Math.max(0, Math.ceil(((lo + half) / s.widthM) * this.cols - 0.5));
      const c1 = Math.min(this.cols - 1, Math.floor(((hi + half) / s.widthM) * this.cols - 0.5));
      for (let col = c0; col <= c1; col++) {
        const u = ((col + 0.5) / this.cols) * s.widthM - half;
        if (u < lo || u >= hi) continue;
        cross[col].push(d0 + ((d1 - d0) * (u - u0)) / (u1 - u0));
      }
    }
    for (const list of cross) list.sort((x, y) => x - y);
    return cross;
  }

  render(
    frame: ProbeFrame,
    meshes: MeshTissue[],
    analytic: AnalyticTissue[],
    needle: NeedleState | null,
    s: BmodeSettings,
    labelFor: (tissueIndexInLists: number) => string | null,
    doppler?: DopplerSettings | null
  ): BmodeOutput {
    const { cols, rows, labels, labelKey, echo } = this;
    const dz = s.depthM / rows;
    const half = s.widthM / 2;

    // ── 1. Tissue labels ──────────────────────────────────────────────────
    const prio = new Int8Array(cols * rows).fill(-1);
    labels.fill(TID.soft);
    labelKey.fill(-1);
    // Superficial layers: skin ~1.6 mm, subcutaneous fat to ~4.5 mm, a superficial muscle layer to ~9 mm.
    // Their boundaries undulate gently along the image (real fascial planes are not ruler-straight).
    for (let c = 0; c < cols; c++) {
      const u = ((c + 0.5) / cols) * s.widthM;
      const wob = (seed: number, scale: number) => 2 * vnoise3(u / scale, seed * 3.1, 0.5, seed) - 1;
      const skinEnd = 0.0016 + 0.00015 * wob(4, 0.006);
      const fatEnd = 0.0045 + 0.0007 * wob(5, 0.009) + 0.0003 * wob(6, 0.003);
      const muscleEnd = 0.009 + 0.0012 * wob(7, 0.012) + 0.0004 * wob(8, 0.004);
      for (let r = 0; r < rows; r++) {
        const depth = (r + 0.5) * dz;
        labels[r * cols + c] = depth < skinEnd ? TID.skin : depth < fatEnd ? TID.fat : depth < muscleEnd ? TID.muscle : TID.soft;
      }
    }

    const vesselKeys: number[] = [];
    meshes.forEach((mt, k) => {
      const cross = this.sliceMesh(mt.mesh, frame, s);
      for (let c = 0; c < cols; c++) {
        const list = cross[c];
        for (let j = 0; j + 1 < list.length; j += 2) {
          const r0 = Math.max(0, Math.floor(list[j] / dz));
          const r1 = Math.min(rows - 1, Math.floor(list[j + 1] / dz));
          for (let r = r0; r <= r1; r++) {
            const i = r * cols + c;
            if (mt.priority > prio[i]) {
              prio[i] = mt.priority;
              labels[i] = TID[mt.tissue];
              labelKey[i] = k;
            }
          }
        }
      }
      if (mt.tissue === 'artery' || mt.tissue === 'vein') vesselKeys.push(k);
    });
    // Vessel outlines: the reduced anatomy meshes are faceted (an artery cut across looks like an
    // octagon). Real vessel walls are smooth, so each vessel's cross-section is rounded by blurring its
    // mask (Gaussian, ~0.8 mm) and re-thresholding at one half. Area and position are kept.
    for (const k of vesselKeys) this.roundRegion(k, meshes[k], prio, 3.5);

    if (analytic.length) {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          this.pixelWorld(frame, c, r, s, this.world);
          analytic.forEach((at, k) => {
            if (at.priority > prio[i] && at.inside(this.world)) {
              prio[i] = at.priority;
              labels[i] = TID[at.tissue];
              labelKey[i] = meshes.length + k;
            }
          });
        }
      }
    }

    // ── 2. Echo formation, scanline by scanline ───────────────────────────
    const f = s.freqMHz;
    const tgcPerRow = Math.pow(10, (2 * ACOUSTIC.soft.att * f * (dz * 100)) / 10);
    const gain = Math.pow(10, s.gainDb / 10);
    echo.fill(0);
    const scI = this.scI;
    const scQ = this.scQ;
    scI.fill(0);
    scQ.fill(0);
    const gp = this.gp;
    const cell = 1 / SCATTER_CELL_M;
    const fk = (v: THREE.Vector3) => `${v.x.toFixed(6)},${v.y.toFixed(6)},${v.z.toFixed(6)}`;
    const key = `${fk(frame.origin)}|${fk(frame.u)}|${fk(frame.d)}|${s.widthM}|${s.depthM}`;
    if (key !== this.nKey) {
      this.nKey = key;
      this.nT.fill(255);
    }
    const { nI, nQ, nT } = this;
    // Mean of the old Rayleigh-amplitude multiplier, so overall tissue brightness is unchanged.
    const SPECKLE_MEAN = 1.25;
    const pleuraRows: number[] = new Array(cols).fill(-1);
    // One-way-per-row attenuation factor of each tissue (round trip, dB/cm/MHz).
    const attStep = TISSUES.map((tt) => Math.pow(10, -(2 * ACOUSTIC[tt].att * f * (dz * 100)) / 10));
    for (let c = 0; c < cols; c++) {
      let intensity = 1;
      let tgc = 1;
      let prev = labels[c];
      for (let r = 0; r < rows; r++) {
        const i = r * cols + c;
        const t = labels[i];
        const ac = ACOUSTIC[TISSUES[t]];
        if (t !== prev) {
          const z1 = ACOUSTIC[TISSUES[prev]].z;
          const z2 = ac.z;
          const R = ((z2 - z1) / (z2 + z1)) ** 2;
          // Specular boundary echo (bright interface), spread over two rows.
          // Vessel walls and nerve sheaths are fibrous layers: add a wall echo on top of the impedance step.
          const wall = TISSUES[t] === 'artery' || TISSUES[prev] === 'artery' ? 0.22 : TISSUES[t] === 'vein' || TISSUES[prev] === 'vein' ? 0.12 : TISSUES[t] === 'nerve' || TISSUES[prev] === 'nerve' ? 0.3 : 0;
          // Specular echoes return to the probe only when the interface faces the beam: the top and
          // bottom of a vessel or nerve are bright, its sides fade (the beam grazes them).
          const facing = this.interfaceFacing(c, r, prev, t, dz, s.widthM / cols);
          const layer = labelKey[i] < 0 && labelKey[i - cols] < 0;
          // Fascial planes are not perfectly continuous: their brightness varies along the image.
          const continuity = layer ? 0.03 + 1.5 * vnoise3((((c + 0.5) / cols) * s.widthM) / 0.0022, r * 0.37, 0.5, 9) ** 3 : 1;
          let spec = intensity * Math.min(1, R * 60 + 0.002 + wall) * continuity;
          // Strong reflectors (bone cortex, pleura/air): near-total reflection plus the finite pulse
          // length make a thick, saturated line.
          const strong = R > 0.2;
          spec *= strong ? 0.4 + 0.6 * facing : 0.06 + 0.94 * facing;
          if (strong) spec *= 6;
          echo[i] += spec * tgc;
          if (r + 1 < rows) echo[i + cols] += spec * (strong ? 0.8 : 0.5) * tgc;
          if (strong && r + 2 < rows) echo[i + 2 * cols] += spec * 0.35 * tgc;
          intensity *= 1 - R;
          if (TISSUES[t] === 'air' && pleuraRows[c] < 0) pleuraRows[c] = r;
          prev = t;
        }
        this.beamAtten[i] = intensity;
        if (ac.scatter > 0) {
          if (nT[i] !== t) {
            const w = this.pixelWorld(frame, c, r, s, this.world);
            gaussPair(Math.floor(w.x * cell), Math.floor(w.y * cell), Math.floor(w.z * cell), gp);
            const st = Math.sqrt(textureGain(TISSUES[t], w, ((c + 0.5) / cols) * s.widthM, (r + 0.5) * dz));
            nI[i] = gp[0] * st;
            nQ[i] = gp[1] * st;
            nT[i] = t;
          }
          const amp = Math.sqrt((intensity * ac.scatter * 0.02 * SPECKLE_MEAN * tgc) / 2);
          scI[i] += amp * nI[i];
          scQ[i] += amp * nQ[i];
        }
        intensity *= attStep[t];
        if (intensity < 1e-30) intensity = 0; // avoid slow denormal arithmetic deep in a bone shadow
        tgc *= tgcPerRow;
      }
    }

    // Below the pleural line: lung sliding and A-lines (Lichtenstein 2014, Ann Intensive Care 4:1).
    // Under a rib the beam is gone (anechoic shadow, still); under the pleura the reverberations of the
    // pleural line make a faint grainy texture that slides to and fro with breathing. That difference is
    // how the pleura is told from the rib. Its strength follows the energy that reached the pleura, so the
    // pleura hidden in a rib's shadow shows nothing.
    const slide = Math.round(2.2 * Math.sin((s.time * 2 * Math.PI) / 4)); // ~15 breaths/min, illustrative
    const softEcho = ACOUSTIC.soft.scatter * 0.02;
    for (let c = 0; c < cols; c++) {
      const pr = pleuraRows[c];
      if (pr < 1) continue;
      const incident = this.beamAtten[(pr - 1) * cols + c];
      const tgcAtPleura = Math.pow(tgcPerRow, pr);
      // Depth attenuation is undone by the TGC; only an obstacle (bone) leaves the product small.
      if (incident * tgcAtPleura < 0.05) continue;
      const decayRows = Math.max(6, rows * 0.22);
      for (let r = pr + 2; r < rows; r++) {
        gaussPair(c + slide, r, 7, gp);
        const amp = Math.sqrt((incident * softEcho * 0.55 * SPECKLE_MEAN * Math.exp(-(r - pr) / decayRows) * tgcAtPleura) / 2);
        scI[r * cols + c] += amp * gp[0];
        scQ[r * cols + c] += amp * gp[1];
      }
    }
    // A-lines: reverberations of the pleural line at multiples of its depth, with lung "shimmer".
    for (let c = 0; c < cols; c++) {
      const pr = pleuraRows[c];
      if (pr < 0) continue;
      const shimmer = 0.75 + 0.25 * Math.sin(s.time * 7 + c * 0.35);
      echo[pr * cols + c] *= shimmer;
      for (let k = 2; k <= 4; k++) {
        const rr = pr * k;
        if (rr >= rows) break;
        const amp = echo[pr * cols + c] * Math.pow(0.35, k - 1);
        echo[rr * cols + c] += amp;
        if (rr + 1 < rows) echo[(rr + 1) * cols + c] += amp * 0.5;
      }
    }

    // ── 3. Needle (specular) ──────────────────────────────────────────────
    let needleVisibility = 0;
    if (needle?.visible) {
      const toLocal = (p: THREE.Vector3) => {
        const v = this.tmpA.copy(p).sub(frame.origin);
        return [v.dot(frame.u), v.dot(frame.d), v.dot(frame.e)];
      };
      const h = toLocal(needle.hub);
      const tp = toLocal(needle.tip);
      const du = tp[0] - h[0];
      const dd = tp[1] - h[1];
      // Angle between the shaft and the transducer face (0° = parallel = brightest).
      const inPlaneAngle = Math.abs(Math.atan2(dd, Math.abs(du) + 1e-9));
      const angleFactor = Math.exp(-Math.pow(inPlaneAngle / THREE.MathUtils.degToRad(32), 2));
      const steps = 260;
      let vis = 0;
      for (let k = 0; k <= steps; k++) {
        const a = k / steps;
        const u = h[0] + du * a;
        const d = h[1] + dd * a;
        const e = h[2] + (tp[2] - h[2]) * a;
        if (d < 0) continue;
        const beam = Math.exp(-Math.pow(e / 0.0007, 2)); // ~1.4 mm slice thickness
        const c = Math.floor(((u + half) / s.widthM) * cols);
        const r = Math.floor(d / dz);
        if (c < 0 || c >= cols || r < 0 || r >= rows) continue;
        const idx = r * cols + c;
        const atten = this.beamAtten[idx];
        const amp = 0.25 * beam * (0.12 + 0.88 * angleFactor) * atten;
        vis = Math.max(vis, beam * (0.12 + 0.88 * angleFactor) * atten);
        const tgcHere = Math.pow(tgcPerRow, r);
        echo[idx] += amp * tgcHere;
        // Reverberation "comet tail" below a bright shaft (attenuated by acoustic shadow above).
        for (let q = 1; q <= 3; q++) {
          const rr = r + q * 3;
          if (rr < rows) echo[rr * cols + c] += amp * Math.pow(0.3, q) * Math.pow(tgcPerRow, rr);
        }
      }
      needleVisibility = vis;
    }

    // ── 4. Point-spread function and envelope ────────────────────────────
    // Speckle: complex scatterer field ⊗ PSF (Σh² = 1), then |·|². Coherent echoes (interfaces,
    // needle, A-lines) are spread by the same PSF with Σh = 1. Lateral width depends on depth.
    const pxAx = s.depthM / rows;
    const pxLat = s.widthM / cols;
    const focusM = s.focusM ?? s.depthM * 0.5;
    const axSigmaPx = psfSigmas(f, focusM, focusM).axial / pxAx;
    const axE = gaussKernel(axSigmaPx, true);
    const axC = gaussKernel(Math.max(0.35, axSigmaPx), false);
    const tI = this.tmpI;
    const tQ = this.tmpQ;
    const tE = this.beamAttenScratch ?? (this.beamAttenScratch = new Float32Array(cols * rows));
    // Axial pass (down each column). At this pixel size a ~2-cycle pulse is under one pixel tall:
    // the pass is skipped (identity) unless the axial spread reaches half a pixel.
    if (axSigmaPx < 0.5) {
      tI.set(scI);
      tQ.set(scQ);
      tE.set(echo);
    } else {
      const ra = (axE.length - 1) / 2;
      const rc = (axC.length - 1) / 2;
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          let si = 0, sq = 0, se = 0;
          for (let j = -ra; j <= ra; j++) {
            const rr = r + j;
            if (rr < 0 || rr >= rows) continue;
            const w = axE[j + ra];
            si += w * scI[rr * cols + c];
            sq += w * scQ[rr * cols + c];
          }
          for (let j = -rc; j <= rc; j++) {
            const rr = r + j;
            if (rr < 0 || rr >= rows) continue;
            se += axC[j + rc] * echo[rr * cols + c];
          }
          const i = r * cols + c;
          tI[i] = si;
          tQ[i] = sq;
          tE[i] = se;
        }
      }
    }
    // Lateral pass (along each row, kernel width set by depth). Kernels depend only on the probe settings,
    // so they are built once. The Σh = 1 kernel is the Σh² = 1 kernel times a constant (ratio).
    const latKey = `${f}|${focusM}|${pxAx}|${pxLat}`;
    if (latKey !== this.latKey) {
      this.latKey = latKey;
      this.latK = [];
      this.latRatio = new Float32Array(rows);
      for (let r = 0; r < rows; r++) {
        const sig = psfSigmas(f, (r + 0.5) * pxAx, focusM).lateral / pxLat;
        const kE = gaussKernel(sig, true);
        let sum = 0;
        for (let j = 0; j < kE.length; j++) sum += kE[j];
        this.latK.push(kE);
        this.latRatio[r] = 1 / sum;
      }
    }
    for (let r = 0; r < rows; r++) {
      const kE = this.latK[r];
      const ratio = this.latRatio[r];
      const rad = (kE.length - 1) / 2;
      const base = r * cols;
      for (let c = 0; c < cols; c++) {
        let si = 0, sq = 0, se = 0;
        const j0 = c - rad < 0 ? rad - c : 0;
        const j1 = c + rad >= cols ? rad + (cols - 1 - c) : 2 * rad;
        for (let j = j0; j <= j1; j++) {
          const i2 = base + c - rad + j;
          const w = kE[j];
          si += w * tI[i2];
          sq += w * tQ[i2];
          se += w * tE[i2];
        }
        echo[base + c] = si * si + sq * sq + se * ratio;
      }
    }

    // ── 5. Display: log compression ──────────────────────────────────────
    const out = this.image.data;
    const dr = 60;
    const centroids: BmodeOutput['centroids'] = {};
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const v = echo[i] * gain;
        const db = 10 * Math.log10(v + 1e-12);
        let g = (db + dr - 12) / dr;
        g = g < 0 ? 0 : g > 1 ? 1 : g;
        const px = Math.round(255 * Math.pow(g, 1.15));
        const o = i * 4;
        out[o] = px;
        out[o + 1] = px;
        out[o + 2] = Math.min(255, px + 4);
        out[o + 3] = 255;
        const k = labelKey[i];
        // Bone and lung are seen only by their bright upper surface (cortex, pleural line); everything
        // below is shadow or artefact. Their label goes on that line, not in the dark area beneath it.
        const surfaceOnly = labels[i] === TID.bone || labels[i] === TID.air;
        if (k >= 0 && (!surfaceOnly || (r > 0 && labelKey[i - cols] !== k))) {
          const name = labelFor(k);
          if (name) {
            const cc = (centroids[name] ??= { x: 0, y: 0, n: 0 });
            cc.x += c;
            cc.y += r;
            cc.n++;
          }
        }
      }
    }
    for (const cc of Object.values(centroids)) {
      if (!cc) continue;
      cc.x /= cc.n;
      cc.y /= cc.n;
    }

    // ── 6. Colour Doppler overlay ─────────────────────────────────────────
    let dopplerPeak = 0;
    let dopplerVesselPixels = 0;
    if (doppler) {
      const cl = (x: number) => (Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0);
      const c0 = Math.floor(cl(doppler.box.c0) * cols);
      const c1 = Math.ceil(cl(doppler.box.c1) * cols);
      const r0 = Math.floor(cl(doppler.box.r0) * rows);
      const r1 = Math.ceil(cl(doppler.box.r1) * rows);
      const wf = cl(doppler.wallFilter);
      const seed = Math.floor(s.time * 30);
      const flowCache = new Map<number, number | null>();
      // Beam-axis component, positive = toward the transducer (frame.d points into the body).
      const beamVel = (k: number): number | null => {
        if (flowCache.has(k)) return flowCache.get(k) ?? null;
        const v = doppler.flow(k);
        const out = v ? -v.dot(frame.d) : null;
        flowCache.set(k, out !== null && Number.isFinite(out) ? out : null);
        return flowCache.get(k) ?? null;
      };
      for (let r = r0; r < r1; r++) {
        for (let c = c0; c < c1; c++) {
          const i = r * cols + c;
          const k = labelKey[i];
          if (k < 0) continue;
          const t = TISSUES[labels[i]];
          if (t !== 'artery' && t !== 'vein') continue;
          const vb = beamVel(k);
          if (vb === null) continue;
          dopplerVesselPixels++;
          // Slower near the wall (laminar profile, schematic): fewer same-lumen neighbours → slower.
          let same = 0;
          for (const [dc, dr2] of [[-2, 0], [2, 0], [0, -2], [0, 2]] as const) {
            const cc = c + dc;
            const rr = r + dr2;
            if (cc >= 0 && cc < cols && rr >= 0 && rr < rows && labelKey[rr * cols + cc] === k) same++;
          }
          const profile = 0.45 + 0.55 * (same / 4);
          const jitter = 0.85 + 0.3 * hash3(c, r, seed);
          const v = vb * profile * jitter;
          const m = Math.abs(v);
          dopplerPeak = Math.max(dopplerPeak, Math.abs(vb));
          if (m < wf) continue; // wall filter: slow signal is rejected, so 90° shows no colour
          const a = Math.min(1, m);
          const o = i * 4;
          if (v > 0) {
            // Toward the probe: dark red → yellow (BART: "blue away, red toward").
            out[o] = Math.round(110 + 145 * a);
            out[o + 1] = Math.round(220 * a * a);
            out[o + 2] = 0;
          } else {
            // Away from the probe: dark blue → cyan.
            out[o] = 0;
            out[o + 1] = Math.round(200 * a * a);
            out[o + 2] = Math.round(120 + 135 * a);
          }
        }
      }
    }
    return { image: this.image, cols, rows, centroids, needleVisibility, dopplerPeak, dopplerVesselPixels };
  }

  /**
   * How squarely an interface faces the beam (1 = perpendicular to the scanline, 0 = parallel), from the
   * depth of the same transition in neighbouring columns. Specular reflection falls steeply with angle.
   */
  private interfaceFacing(c: number, r: number, above: number, below: number, dz: number, dx: number): number {
    const { cols, rows, labels } = this;
    const find = (cc: number): number | null => {
      if (cc < 0 || cc >= cols) return null;
      for (let q = 0; q <= 10; q++) {
        for (let side = 0; side < (q === 0 ? 1 : 2); side++) {
          const rr = side === 0 ? r - q : r + q;
          if (rr < 1 || rr >= rows) continue;
          if (labels[rr * cols + cc] === below && labels[(rr - 1) * cols + cc] === above) return rr;
        }
      }
      return null;
    };
    const L = find(c - 2);
    const Rr = find(c + 2);
    let slope: number;
    if (L !== null && Rr !== null) slope = ((Rr - L) * dz) / (4 * dx);
    else if (L !== null) slope = ((r - L) * dz) / (2 * dx);
    else if (Rr !== null) slope = ((Rr - r) * dz) / (2 * dx);
    else slope = 4; // no neighbour within reach: a near-vertical wall
    const cos = 1 / Math.sqrt(1 + slope * slope);
    return cos ** 4;
  }

  /** Round the outline of one labelled region (see the vessel note in render). */
  private roundRegion(k: number, mt: MeshTissue, prio: Int8Array, sigmaPx: number) {
    const { cols, rows, labels, labelKey } = this;
    let c0 = cols, c1 = -1, r0 = rows, r1 = -1;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        if (labelKey[r * cols + c] === k) {
          if (c < c0) c0 = c;
          if (c > c1) c1 = c;
          if (r < r0) r0 = r;
          if (r > r1) r1 = r;
        }
    if (c1 < 0) return;
    const m = Math.ceil(3 * sigmaPx);
    c0 = Math.max(0, c0 - m); c1 = Math.min(cols - 1, c1 + m);
    r0 = Math.max(0, r0 - m); r1 = Math.min(rows - 1, r1 + m);
    const W = c1 - c0 + 1, H = r1 - r0 + 1;
    const ker = gaussKernel(sigmaPx, false);
    const rad = (ker.length - 1) / 2;
    const a = new Float32Array(W * H);
    const b = new Float32Array(W * H);
    for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) a[r * W + c] = labelKey[(r + r0) * cols + c + c0] === k ? 1 : 0;
    // Edges of the image: extend the mask outward (clamp) so a vessel cut by the border keeps its size.
    const clampC = (c: number) => (c < 0 ? 0 : c >= W ? W - 1 : c);
    const clampR = (r: number) => (r < 0 ? 0 : r >= H ? H - 1 : r);
    for (let r = 0; r < H; r++)
      for (let c = 0; c < W; c++) {
        let v = 0;
        for (let j = -rad; j <= rad; j++) v += ker[j + rad] * a[r * W + clampC(c + j)];
        b[r * W + c] = v;
      }
    for (let r = 0; r < H; r++)
      for (let c = 0; c < W; c++) {
        let v = 0;
        for (let j = -rad; j <= rad; j++) v += ker[j + rad] * b[clampR(r + j) * W + c];
        a[r * W + c] = v;
      }
    const tid = TID[mt.tissue];
    for (let r = 0; r < H; r++)
      for (let c = 0; c < W; c++) {
        const i = (r + r0) * cols + c + c0;
        const inside = a[r * W + c] >= 0.5;
        if (inside && labelKey[i] !== k && mt.priority >= prio[i]) {
          labels[i] = tid;
          labelKey[i] = k;
          prio[i] = mt.priority;
        } else if (!inside && labelKey[i] === k) {
          // Give the pixel back to the surrounding tissue: copy the nearest non-vessel pixel above or below.
          let src = -1;
          for (let q = 1; q < rows && src < 0; q++) {
            const up = i - q * cols, dn = i + q * cols;
            if (up >= 0 && labelKey[up] !== k) src = up;
            else if (dn < cols * rows && labelKey[dn] !== k) src = dn;
          }
          if (src >= 0) {
            labels[i] = labels[src];
            labelKey[i] = labelKey[src];
            prio[i] = prio[src];
          }
        }
      }
  }

  private pixelWorld(frame: ProbeFrame, c: number, r: number, s: BmodeSettings, out: THREE.Vector3) {
    const u = ((c + 0.5) / this.cols) * s.widthM - s.widthM / 2;
    const d = ((r + 0.5) / this.rows) * s.depthM;
    return out.copy(frame.origin).addScaledVector(frame.u, u).addScaledVector(frame.d, d);
  }
}

/** Point-in-closed-mesh test (ray parity along +x), used for needle-tip safety alerts. */
export function pointInMesh(p: THREE.Vector3, mesh: THREE.Mesh): boolean {
  const geo = mesh.geometry;
  const pos = geo.getAttribute('position');
  const index = geo.getIndex();
  const triCount = index ? index.count / 3 : pos.count / 3;
  mesh.updateWorldMatrix(true, false);
  const inv = new THREE.Matrix4().copy(mesh.matrixWorld).invert();
  const o = p.clone().applyMatrix4(inv);
  const dir = new THREE.Vector3(1, 0.0001, 0.0002).normalize();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), pv = new THREE.Vector3(), tv = new THREE.Vector3(), qv = new THREE.Vector3();
  let hits = 0;
  for (let t = 0; t < triCount; t++) {
    a.fromBufferAttribute(pos, index ? index.getX(t * 3) : t * 3);
    b.fromBufferAttribute(pos, index ? index.getX(t * 3 + 1) : t * 3 + 1);
    c.fromBufferAttribute(pos, index ? index.getX(t * 3 + 2) : t * 3 + 2);
    e1.subVectors(b, a);
    e2.subVectors(c, a);
    pv.crossVectors(dir, e2);
    const det = e1.dot(pv);
    if (Math.abs(det) < 1e-12) continue;
    const inv = 1 / det;
    tv.subVectors(o, a);
    const uu = tv.dot(pv) * inv;
    if (uu < 0 || uu > 1) continue;
    qv.crossVectors(tv, e1);
    const vv = dir.dot(qv) * inv;
    if (vv < 0 || uu + vv > 1) continue;
    if (e2.dot(qv) * inv > 0) hits++;
  }
  return hits % 2 === 1;
}
