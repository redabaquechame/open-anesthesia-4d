/**
 * Bottom tab bar for phones (< 768 px): the four screens used every day and the search, always one thumb away.
 * Hidden on the machine screen (M1), which has its own section dock. The page reserves pb-16 so nothing is covered.
 */
import { ClipboardList, GraduationCap, Home, Pill, Search } from 'lucide-react';

type Tab = { id: 'HOME' | 'M14' | 'M15' | 'M16'; label: string; Icon: typeof Home };

const TABS: Tab[] = [
  { id: 'HOME', label: 'Accueil', Icon: Home },
  { id: 'M14', label: 'Cours', Icon: GraduationCap },
  { id: 'M15', label: 'Protocoles', Icon: ClipboardList },
  { id: 'M16', label: 'Médicaments', Icon: Pill },
];

export function AppTabBar({ active, onGo, onSearch }: { active: string; onGo: (id: Tab['id']) => void; onSearch: () => void }) {
  const cls = (on: boolean) =>
    `flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 text-[11px] cursor-pointer border-t-2 ${
      on ? 'border-slate-200 text-white' : 'border-transparent text-slate-400'
    }`;
  return (
    <nav
      aria-label="Navigation principale"
      className="md:hidden print:hidden fixed bottom-0 inset-x-0 z-40 bg-oa-surface border-t border-oa-border-strong"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="h-14 flex">
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} type="button" onClick={() => onGo(id)} aria-current={active === id ? 'page' : undefined} className={cls(active === id)}>
            <Icon className="w-5 h-5" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{label}</span>
          </button>
        ))}
        <button type="button" onClick={onSearch} className={cls(false)}>
          <Search className="w-5 h-5" aria-hidden="true" />
          <span>Chercher</span>
        </button>
      </div>
    </nav>
  );
}
