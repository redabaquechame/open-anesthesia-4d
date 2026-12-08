/**
 * What a student watches on a real machine besides the screen: the ventilator reservoir (bellows or piston), the
 * two unidirectional valves and the reservoir bag. A flat schematic that replaces the 3D machine (owner's request,
 * 8 Dec 2026: show how to use the machine, not the machine). Every value comes from the physics snapshot; nothing
 * here is computed. Not to scale.
 */
import type { SimulationSnapshot, VentilatorDriveType } from '../physics/circuitLungKernel';

interface Props {
  snapshot: SimulationSnapshot | null;
  drive: VentilatorDriveType;
}

const RESERVOIR_TITLE: Record<VentilatorDriveType, string> = {
  ascending_bellows: 'Soufflet ascendant',
  descending_bellows: 'Soufflet descendant',
  piston_fgd: 'Piston',
  turbine: 'Turbine (pas de soufflet)',
  volume_reflector: 'Réflecteur de volume',
  glostavent_drawover: 'Soufflet du draw-over',
};

function Valve({ x, label, open, color }: { x: number; label: string; open: number; color: string }) {
  const lift = 10 * Math.max(0, Math.min(1, open));
  return (
    <g>
      <rect x={x} y={46} width={46} height={30} rx={4} fill="none" stroke="#475569" />
      <rect x={x + 8} y={66 - lift} width={30} height={5} rx={2} fill={color} opacity={0.35 + 0.65 * open} />
      <text x={x + 23} y={92} textAnchor="middle" fontSize={10} fill="#cbd5e1">
        {label}
      </text>
      <text x={x + 23} y={104} textAnchor="middle" fontSize={9} fill="#94a3b8">
        {open > 0.5 ? 'ouverte' : 'fermée'}
      </text>
    </g>
  );
}

export function MachineStateStrip({ snapshot, drive }: Props) {
  const s = snapshot;
  const pos = s ? Math.max(0, Math.min(1, s.bellowsOrPistonPos)) : 1;
  const bag = s ? Math.max(0, Math.min(1, s.bagFillNorm)) : 0.5;
  const insp = s?.inspValveOpenNorm ?? 0;
  const exp = s?.expValveOpenNorm ?? 0;

  // Housing 24..84 px tall (60 px). Ascending bellows rise from the base; descending hang from the top.
  const h = 8 + 52 * pos;
  let reservoir;
  if (drive === 'turbine') {
    reservoir = (
      <text x={60} y={60} textAnchor="middle" fontSize={10} fill="#94a3b8">
        Pas de réservoir mobile
      </text>
    );
  } else if (drive === 'piston_fgd') {
    const y = 24 + 52 * (1 - pos);
    reservoir = <rect x={36} y={y} width={48} height={8} rx={2} fill="#a5b4fc" />;
  } else if (drive === 'descending_bellows') {
    reservoir = <rect x={36} y={24} width={48} height={h} rx={3} fill="#a5b4fc" opacity={0.8} />;
  } else {
    reservoir = <rect x={36} y={84 - h} width={48} height={h} rx={3} fill="#a5b4fc" opacity={0.8} />;
  }

  return (
    <figure className="m-0">
      <svg viewBox="0 0 400 112" className="w-full max-w-[560px] h-auto" role="img" aria-label="Schéma du soufflet, des valves et du ballon, animé par la simulation">
        {/* Ventilator reservoir */}
        <rect x={30} y={20} width={60} height={68} rx={6} fill="none" stroke="#64748b" />
        {reservoir}
        <text x={60} y={104} textAnchor="middle" fontSize={10} fill="#cbd5e1">
          {RESERVOIR_TITLE[drive]}
        </text>
        <text x={60} y={12} textAnchor="middle" fontSize={9} fill="#94a3b8">
          Ventilateur
        </text>

        <Valve x={120} label="Valve insp." open={insp} color="#38bdf8" />
        <Valve x={190} label="Valve exp." open={exp} color="#f97316" />

        {/* Manual reservoir bag */}
        <ellipse cx={320} cy={58} rx={14 + 22 * bag} ry={18 + 12 * bag} fill="#94a3b8" opacity={0.35 + 0.4 * bag} stroke="#64748b" />
        <text x={320} y={104} textAnchor="middle" fontSize={10} fill="#cbd5e1">
          Ballon réservoir
        </text>
      </svg>
      <figcaption className="text-[10px] text-slate-500 px-1">Schéma animé par la simulation, pas à l’échelle.</figcaption>
    </figure>
  );
}
