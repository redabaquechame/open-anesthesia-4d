/**
 * The M1 circuit on the shared fixed-step clock (audit F14/F23).
 *
 * The kernel is always integrated in steps of PHYSICS_DT of simulated time. The speed factor and the
 * browser timer only decide how many steps run on each tick, so the same settings give the same
 * numbers at ×0.25, ×1 or on a slow phone. A long stall (hidden or throttled tab) is not caught up:
 * it is counted in `clock.droppedWallSec`.
 */
import { CircuitLungKernel, PHYSICS_DT, type MachineAndPatientParams, type SimulationSnapshot } from '../physics/circuitLungKernel';
import { SimClock } from './simClock';

export class CircuitLoop {
  readonly clock = new SimClock({ stepSec: PHYSICS_DT });
  private readonly kernel = new CircuitLungKernel();

  /** Advance by `wallSec` of real time. Returns the latest snapshot, or null if no step was due. */
  advance(wallSec: number, params: MachineAndPatientParams, onStep?: (s: SimulationSnapshot, step: number) => void): SimulationSnapshot | null {
    const n = this.clock.tick(wallSec);
    const done = Math.round(this.clock.simTimeSec / PHYSICS_DT) - n;
    let last: SimulationSnapshot | null = null;
    for (let i = 0; i < n; i++) {
      last = this.kernel.step(params, PHYSICS_DT);
      onStep?.(last, done + i + 1);
    }
    return last;
  }

  reset(): void {
    this.kernel.reset();
    this.clock.reset();
  }
}
