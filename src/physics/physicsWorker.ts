import { CircuitLoop } from '../sim/circuitLoop';
import type { MachineAndPatientParams, SimulationSnapshot } from './circuitLungKernel';

/**
 * Dedicated physics Web Worker: fixed-step integration (CircuitLoop), snapshots posted at up to 50 Hz.
 * Runs off the main thread so 3D orbiting on mid-range phones never stalls the physics clock,
 * and needs no SharedArrayBuffer (works inside Moodle / LMS iframes).
 */

export type WorkerInMessage =
  | { type: 'INIT'; params: MachineAndPatientParams }
  | { type: 'UPDATE_PARAMS'; params: MachineAndPatientParams }
  | { type: 'SET_SPEED'; speed: number }
  | { type: 'SET_PAUSED'; paused: boolean }
  | { type: 'RESET' };

export type WorkerOutMessage = {
  type: 'SNAPSHOT';
  snapshot: SimulationSnapshot;
};

// Minimal typing of the dedicated-worker global, so this file type-checks alongside the DOM lib.
const ctx = self as unknown as {
  postMessage(message: WorkerOutMessage): void;
  onmessage: ((event: MessageEvent<WorkerInMessage>) => void) | null;
};

const loop = new CircuitLoop();
let currentParams: MachineAndPatientParams | null = null;
let timerId: ReturnType<typeof setInterval> | null = null;

function stopLoop(): void {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startLoop(): void {
  stopLoop();
  let last = performance.now();
  // Look at the clock about every 20 ms; the step size never changes (see CircuitLoop).
  timerId = setInterval(() => {
    const now = performance.now();
    const wallSec = (now - last) / 1000;
    last = now;
    if (!currentParams) return;
    const snapshot = loop.advance(wallSec, currentParams);
    if (snapshot) ctx.postMessage({ type: 'SNAPSHOT', snapshot });
  }, 20);
}

ctx.onmessage = (event) => {
  const msg = event.data;
  switch (msg.type) {
    case 'INIT':
      currentParams = msg.params;
      loop.reset();
      startLoop();
      break;
    case 'UPDATE_PARAMS':
      currentParams = msg.params;
      break;
    case 'SET_SPEED':
      loop.clock.speed = Math.max(0.1, Math.min(2.0, msg.speed));
      break;
    case 'SET_PAUSED':
      loop.clock.paused = msg.paused;
      if (msg.paused) stopLoop();
      else if (currentParams && timerId === null) startLoop();
      break;
    case 'RESET':
      loop.reset();
      break;
  }
};
