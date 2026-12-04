/**
 * Navigation checks: readable addresses round-trip, old « #M16:propofol » links still open the same screen,
 * room names in addresses are unique, and the search finds pages by abbreviation and by product name.
 */
import { parseHash, routeHash, ROOM_SLUG } from '../../src/utils/hashRoute';
import { search } from '../../src/components/search/searchIndex';

type Check = (name: string, ok: boolean, detail: string) => void;

export function runNavigationChecks(check: Check) {
  const slugs = Object.values(ROOM_SLUG);
  check('Navigation: one readable name per room', new Set(slugs).size === slugs.length && slugs.every((s) => /^[a-z-]+$/.test(s)), slugs.join(', '));

  const pairs: [string, string | null][] = [['M16', 'propofol'], ['M14', 'dr-securite'], ['M13', '1234'], ['M1_M2', null], ['M15', 'transfusion-massive']];
  const bad = pairs.filter(([m, i]) => {
    const r = parseHash(routeHash(m, i));
    return r.module !== m || r.item !== i;
  });
  check('Navigation: readable addresses open the same screen', bad.length === 0, bad.map((p) => p.join(':')).join(', ') || pairs.map(([m, i]) => routeHash(m, i)).join(' '));

  const old = [['#M16:propofol', 'M16', 'propofol'], ['#M13:42', 'M13', '42'], ['#M1+M2', 'M1_M2', null], ['#m15', 'M15', null], ['#M16:%', 'M16', '%']] as const;
  const oldBad = old.filter(([h, m, i]) => {
    const r = parseHash(h);
    return r.module !== m || r.item !== i;
  });
  check('Navigation: old « #M16:propofol » links still work, a cut link does not crash', oldBad.length === 0, oldBad.map((o) => o[0]).join(', ') || `${old.length} old forms`);
  check('Navigation: shared machine state is left alone', parseHash('#state=abc').module === null, 'ok');

  const expect: [string, string, string][] = [
    ['hm', 'M15', 'mh'],
    ['diprivan', 'M16', 'propofol'],
    ['last', 'M15', 'last'],
    ['txa', 'M16', 'tranexamique'],
    ['dantrolène', 'M15', 'mh'],
    ['intralipid', 'M15', 'last'],
  ];
  const miss = expect.filter(([q, m, id]) => !search(q, 5).some((e) => e.module === m && (e.item ?? '').includes(id)));
  const top = (q: string) => search(q, 3).map((e) => e.item).join('/');
  check('Search: abbreviations and product names find the page', miss.length === 0, miss.length ? miss.map(([q]) => `${q} → ${top(q)}`).join('; ') : expect.map(([q]) => `${q} → ${top(q)}`).join('; '));
}
