import { useMemo, useState } from 'react';
import {
  DIAL_MAX, DIAL_STEP, ECONOMY_GOAL, ECONOMY_REFERENCE, ECONOMY_START, economyRun, LAB_AGENTS, mac, wakeCase, wakeRun, WAKE_GOAL, WAKE_START,
  WASHIN_GOAL, WASHIN_MINUTES, washinRun, type LabAgent, type Sample,
} from '../../../courses/volatils/labs';
import { fmt } from '../../../courses/helpers';
import { rngFor } from '../../../lesson/roomOfErrors';
import { VOLATILE_AGENTS } from '../../../standards/clinicalStandards';
import { BTN, BTN_OFF, BTN_ON } from '../../../revision/QuestionCard';
import { ModelLimits } from './ModelLimits';
import { Choice, newSeed, ReadingGrid, Stepper, Verdict, type LabProps } from './shared';

const NAME: Record<LabAgent, string> = { sevoflurane: 'Sévoflurane', isoflurane: 'Isoflurane', desflurane: 'Desflurane' };
const AGENT_OPTIONS = LAB_AGENTS.map((a) => ({ id: a, label: NAME[a] }));
const macText = (a: LabAgent) => `CAM utilisée : ${String(VOLATILE_AGENTS[a].macPct).replace('.', ',')} % (adulte, notice)`;
const digits = (a: LabAgent) => (a === 'desflurane' ? 0 : 1);

function Samples({ agent, rows }: { agent: LabAgent; rows: Sample[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs font-mono text-slate-200">
        <thead>
          <tr className="text-slate-400 text-left">
            <th className="font-normal py-1 pe-2">Temps</th>
            <th className="font-normal pe-2">Inspiré</th>
            <th className="font-normal pe-2">Télé-expiré</th>
            <th className="font-normal">Cerveau</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.min} className="border-t border-oa-hairline">
              <td className="py-1 pe-2">{fmt(s.min)} min</td>
              <td className="pe-2">{fmt(s.fi, 2)} %</td>
              <td className="pe-2">{fmt(s.fa, 2)} % ({fmt(s.fa / mac(agent), 2)} CAM)</td>
              <td>{fmt(s.brainMac, 2)} CAM</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function WashinLab({ onSuccess }: LabProps) {
  const [agent, setAgent] = useState<LabAgent>('sevoflurane');
  const [fgf, setFgf] = useState(1);
  const [dial, setDial] = useState(0);
  const [out, setOut] = useState<ReturnType<typeof washinRun> | null>(null);
  const change = <T,>(f: (v: T) => void) => (v: T) => { f(v); setOut(null); };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        Montée de l’anesthésie chez un adulte de 70 kg. Objectif de l’exercice : au moins {fmt(WASHIN_GOAL.brainMin, 1)} CAM au cerveau en {WASHIN_MINUTES} minutes, sans jamais dépasser {fmt(WASHIN_GOAL.faMax, 1)} CAM télé-expirée.
      </p>
      <Choice label="Agent" value={agent} set={change<LabAgent>((a) => { setAgent(a); setDial(0); })} options={AGENT_OPTIONS} />
      <p className="text-[11px] text-slate-500">{macText(agent)}.</p>
      <Stepper label="Gaz frais" value={fgf} set={change(setFgf)} min={1} max={8} step={1} unit="L/min" />
      <Stepper label="Évaporateur" value={dial} set={change(setDial)} min={0} max={DIAL_MAX[agent]} step={DIAL_STEP[agent]} unit="%" digits={digits(agent)} />
      <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { const r = washinRun(agent, fgf, dial); setOut(r); if (r.success) onSuccess(); }}>Observer {WASHIN_MINUTES} minutes</button>
      {out && (
        <>
          <Samples agent={agent} rows={out.samples} />
          <ReadingGrid items={[['Cerveau à 10 min', `${fmt(out.brain, 2)} CAM`], ['Pic télé-expiré', `${fmt(out.peak, 2)} CAM`], ['Liquide consommé', `${fmt(out.liquidMl, 1)} mL`]]} />
          <Verdict ok={out.success}>
            {out.success ? 'Objectif atteint. Comparez avec un autre agent : lequel monte le plus vite au même réglage ?' : out.peak > WASHIN_GOAL.faMax ? 'Trop fort : la concentration télé-expirée dépasse la limite. Baissez l’évaporateur ou le gaz frais.' : dial === 0 ? 'Évaporateur fermé : aucun agent n’arrive au patient. Réglez-le.' : 'Trop lent : à bas débit, le circuit suit mal l’évaporateur. Que changez-vous ?'}
          </Verdict>
        </>
      )}
      <ModelLimits ids={['m3-yasuda-sevo', 'm3-yasuda-des', 'm3-gasman-engine']} />
    </div>
  );
}

export function EconomyLab({ onSuccess }: LabProps) {
  const [agent, setAgent] = useState<LabAgent>('sevoflurane');
  const [fgf, setFgf] = useState(ECONOMY_REFERENCE.fgfLpm);
  const [dial, setDial] = useState(() => Math.round(mac('sevoflurane') * ECONOMY_REFERENCE.dialMac * 5) / 5);
  const [out, setOut] = useState<ReturnType<typeof economyRun> | null>(null);
  const change = <T,>(f: (v: T) => void) => (v: T) => { f(v); setOut(null); };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        Une heure d’anesthésie : {ECONOMY_START.minutes} minutes de montée à {ECONOMY_START.fgfLpm} L/min (fixées), puis vos réglages. Objectif de l’exercice : cerveau entre {fmt(ECONOMY_GOAL.brainLo, 1)} et {fmt(ECONOMY_GOAL.brainHi, 1)} CAM à 20, 40 et 60 minutes, avec au plus {fmt(100 * ECONOMY_GOAL.liquidShare)} % du liquide consommé à {ECONOMY_REFERENCE.fgfLpm} L/min.
      </p>
      <Choice label="Agent" value={agent} set={change<LabAgent>((a) => { setAgent(a); setDial(Math.round(mac(a) * ECONOMY_REFERENCE.dialMac / DIAL_STEP[a]) * DIAL_STEP[a]); })} options={AGENT_OPTIONS} />
      <Stepper label="Gaz frais d’entretien" value={fgf} set={change(setFgf)} min={0.5} max={6} step={0.5} unit="L/min" digits={1} />
      <Stepper label="Évaporateur d’entretien" value={dial} set={change(setDial)} min={0} max={DIAL_MAX[agent]} step={DIAL_STEP[agent]} unit="%" digits={digits(agent)} />
      <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { const r = economyRun(agent, fgf, dial); setOut(r); if (r.success) onSuccess(); }}>Simuler l’heure</button>
      {out && (
        <>
          <Samples agent={agent} rows={out.samples} />
          <ReadingGrid items={[
            ['Liquide, vos réglages', `${fmt(out.liquidMl, 1)} mL`],
            [`Liquide à ${ECONOMY_REFERENCE.fgfLpm} L/min`, `${fmt(out.refLiquidMl, 1)} mL`],
            ['CO₂ équivalent, vous', `${fmt(out.co2eKg, 1)} kg`],
            [`CO₂ équivalent à ${ECONOMY_REFERENCE.fgfLpm} L/min`, `${fmt(out.refCo2eKg, 1)} kg`],
          ]} />
          <Verdict ok={out.success}>
            {out.success ? 'Même anesthésie, bien moins de liquide et d’impact. Surveillez toujours la FiO₂ et la concentration télé-expirée à bas débit.' : !out.held ? 'La profondeur sort de la cible. À bas débit, le réglage de l’évaporateur doit être plus haut que la concentration voulue.' : 'La profondeur est bonne, mais vous consommez trop : réduisez le gaz frais.'}
          </Verdict>
        </>
      )}
      <ModelLimits ids={['m3-gasman-engine']} />
    </div>
  );
}

export function WakeLab({ onSuccess }: LabProps) {
  const [s, setS] = useState(newSeed);
  const c = useMemo(() => wakeCase(rngFor(s)), [s]);
  const [fgf, setFgf] = useState(WAKE_START.fgfLpm);
  const [vent, setVent] = useState(WAKE_START.ventilationScale);
  const [out, setOut] = useState<ReturnType<typeof wakeRun> | null>(null);
  const change = <T,>(f: (v: T) => void) => (v: T) => { f(v); setOut(null); };
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        Une heure d’anesthésie au {NAME[c.agent].toLowerCase()}, puis fermeture de l’évaporateur. Objectif de l’exercice : le cerveau sous {fmt(WAKE_GOAL.brainMac, 2)} CAM en {WAKE_GOAL.minutes} minutes au plus.
      </p>
      <Stepper label="Gaz frais au réveil" value={fgf} set={change(setFgf)} min={1} max={10} step={1} unit="L/min" />
      <Choice label="Ventilation alvéolaire" value={vent} set={change<number>(setVent)} options={[{ id: 0.5, label: 'Basse' }, { id: 1, label: 'Normale' }, { id: 1.4, label: 'Haute' }]} />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { const r = wakeRun(c, fgf, vent); setOut(r); if (r.success) onSuccess(); }}>Fermer l’évaporateur</button>
        <button type="button" className={`${BTN} ${BTN_OFF} min-h-11`} onClick={() => { setS(newSeed()); setOut(null); setFgf(WAKE_START.fgfLpm); setVent(WAKE_START.ventilationScale); }}>Autre cas</button>
      </div>
      {out && (
        <>
          <p className="text-xs text-slate-400">À la fermeture : cerveau {fmt(out.startBrainMac, 2)} CAM. Temps comptés depuis la fermeture.</p>
          <Samples agent={c.agent} rows={out.samples} />
          <Verdict ok={out.success}>
            {out.minutes === null ? 'Toujours au-dessus de la cible après une heure.' : out.success ? `Cible atteinte en ${fmt(out.minutes, 1)} minutes.` : `${fmt(out.minutes, 1)} minutes : trop long. Deux réglages accélèrent l’élimination.`}
          </Verdict>
        </>
      )}
      <ModelLimits ids={['m3-weber-decrement', 'm3-yasuda-des', 'm3-yasuda-sevo']} />
    </div>
  );
}
