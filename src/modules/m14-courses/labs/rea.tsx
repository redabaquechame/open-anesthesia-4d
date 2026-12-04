import { useMemo, useState } from 'react';
import { correctedGap, DISORDER_LABEL, explain, gapHigh, gasCase, type Disorder } from '../../../courses/rea/labs';
import { fmt } from '../../../courses/helpers';
import { rngFor } from '../../../lesson/roomOfErrors';
import { BTN, BTN_OFF, BTN_ON } from '../../../revision/QuestionCard';
import { newSeed, ReadingGrid, Verdict, type LabProps } from './shared';

const NEEDED = 3;
const DISORDERS: Disorder[] = ['metabolic', 'mixed', 'resp-alkalosis'];

export function BloodGasLab({ onSuccess }: LabProps) {
  const [s, setS] = useState(newSeed);
  const c = useMemo(() => gasCase(rngFor(s)), [s]);
  const [disorder, setDisorder] = useState<Disorder | null>(null);
  const [gap, setGap] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);
  const answered = disorder !== null && gap !== null;
  const ok = answered && disorder === c.intended && gap === gapHigh(c);

  const answer = (d: Disorder | null, g: boolean | null) => {
    setDisorder(d);
    setGap(g);
    if (d !== null && g !== null) {
      const right = d === c.intended && g === gapHigh(c);
      const next = right ? streak + 1 : 0;
      setStreak(next);
      if (next >= NEEDED) onSuccess();
    }
  };
  const chip = (selected: boolean, right: boolean) =>
    `${BTN} min-h-11 text-left ${answered && right ? 'bg-emerald-950/50 border-emerald-500 text-emerald-100' : answered && selected ? 'bg-rose-950/50 border-rose-500 text-rose-100' : selected ? BTN_ON : BTN_OFF}`;

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        Adulte en réanimation, bicarbonates bas sur l’ionogramme. Gaz du sang artériel et ionogramme du même prélèvement.
        Lisez-les comme la SRLF/SFMU 2019 : trois lectures justes de suite valident l’atelier ({streak}/{NEEDED}).
      </p>
      <ReadingGrid items={[
        ['pH', fmt(c.ph, 2)],
        ['PaCO₂', `${c.paco2} mmHg`],
        ['HCO₃⁻', `${c.hco3} mmol/L`],
        ['Na⁺', `${c.na} mmol/L`],
        ['Cl⁻', `${c.cl} mmol/L`],
        ['Albumine', `${c.albumin} g/L`],
      ]} />
      <div className="space-y-1.5" role="group" aria-label="Trouble acide-base">
        <p className="text-xs text-slate-400">1. Quel trouble ?</p>
        <div className="grid sm:grid-cols-3 gap-2">
          {DISORDERS.map((d) => (
            <button key={d} type="button" disabled={answered} aria-pressed={disorder === d} className={chip(disorder === d, d === c.intended)} onClick={() => answer(d, gap)}>
              {DISORDER_LABEL[d]}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-1.5" role="group" aria-label="Trou anionique corrigé">
        <p className="text-xs text-slate-400">2. Trou anionique corrigé par l’albumine ?</p>
        <div className="flex flex-wrap gap-2">
          {[true, false].map((g) => (
            <button key={String(g)} type="button" disabled={answered} aria-pressed={gap === g} className={chip(gap === g, g === gapHigh(c))} onClick={() => answer(disorder, g)}>
              {g ? 'Élevé (> 12 mmol/L)' : 'Normal (≤ 12 mmol/L)'}
            </button>
          ))}
        </div>
      </div>
      {answered && (
        <>
          <Verdict ok={ok}>
            {ok ? 'Juste. ' : `Pas tout à fait : ${DISORDER_LABEL[c.intended].toLowerCase()}, TA corrigé ${fmt(correctedGap(c), 1)} mmol/L. `}
            {explain(c)}
          </Verdict>
          <button type="button" className={`${BTN} ${BTN_ON} min-h-11`} onClick={() => { setS(newSeed()); setDisorder(null); setGap(null); }}>Cas suivant</button>
        </>
      )}
      <p className="text-[11px] text-slate-500">
        Règles de lecture : SRLF/SFMU 2019 (R1.1 et R1.3). Le pH affiché est calculé par l’équation de Henderson–Hasselbalch
        (modèle du simulateur, pas une mesure). Cas fictifs.
      </p>
    </div>
  );
}
