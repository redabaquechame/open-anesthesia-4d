/**
 * « Accueil › Médicaments › Propofol » above every reading page, with a star to keep the page in
 * « Mes favoris ». Opening the page also adds it to « Consultés récemment » (both shown on the home page).
 */
import { useEffect } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import { pushRoute } from '../utils/hashRoute';
import { addRecent, toggleFavourite, useFavourites, type Bookmark } from '../utils/bookmarks';

interface Crumb {
  label: string;
  onClick?: () => void;
}

export function Breadcrumbs({ trail, page }: { trail: Crumb[]; page: Bookmark }) {
  const favs = useFavourites();
  const fav = favs.some((f) => f.module === page.module && f.item === page.item);
  useEffect(() => addRecent(page), [page.module, page.item, page.label]); // eslint-disable-line react-hooks/exhaustive-deps

  const all: Crumb[] = [{ label: 'Accueil', onClick: () => pushRoute(null) }, ...trail, { label: page.label }];
  return (
    <div className="flex items-center justify-between gap-2 print:hidden">
      <nav aria-label="Fil d’Ariane" className="min-w-0">
        <ol className="flex flex-wrap items-center gap-x-1 text-[12px] text-oa-text-dim">
          {all.map((c, i) => (
            <li key={i} className="flex items-center gap-1 min-w-0">
              {i > 0 && <ChevronRight className="w-3 h-3 shrink-0" aria-hidden="true" />}
              {c.onClick ? (
                <button type="button" onClick={c.onClick} className="min-h-8 underline-offset-2 hover:underline hover:text-white cursor-pointer">
                  {c.label}
                </button>
              ) : (
                <span aria-current="page" className="text-slate-200 truncate">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <button
        type="button"
        onClick={() => toggleFavourite(page)}
        aria-pressed={fav}
        aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        title={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        className="shrink-0 min-h-11 min-w-11 flex items-center justify-center rounded text-oa-text-dim hover:text-white cursor-pointer"
      >
        <Star className={`w-5 h-5 ${fav ? 'fill-amber-400 text-amber-400' : ''}`} aria-hidden="true" />
      </button>
    </div>
  );
}
