/**
 * One list of everything a learner may look for: drugs, protocols, crises, courses, lessons and rooms.
 * Loaded with the search dialog only (lazy chunk), so the first page load does not carry it.
 * Each entry opens one screen through its room id and item id (see utils/hashRoute.ts).
 */
import type { AppModuleId } from '../../standards/programmeTypes';
import { MODULE_GUIDES, GROUPS } from '../../standards/moduleGuides';
import { resolveLine } from '../../standards/sheetLine';
import { DRUG_CARDS, DRUG_GROUPS, rcpLines } from '../../modules/m16-drugs/drugCards';
import { ROUTINE_SHEETS } from '../../modules/m15-protocols/routineSheets';
import { CRISES } from '../../modules/m9-crisis/crisisProtocols';
import { COURSES } from '../../courses';

export type SearchKind = 'Médicament' | 'Protocole' | 'Crise' | 'Cours' | 'Leçon' | 'Outil' | 'Salle';

export interface SearchEntry {
  kind: SearchKind;
  title: string;
  sub: string;
  module: AppModuleId;
  item: string | null;
  /** Normalised title, matched first. */
  key: string;
  /** Normalised full text, matched second. */
  body: string;
}

/** Lower case, no accents, straight apostrophes: « Anesthésie » and « anesthesie » match. */
export const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();

function entry(kind: SearchKind, title: string, sub: string, module: AppModuleId, item: string | null, body: string[]): SearchEntry {
  return { kind, title, sub, module, item, key: norm(title), body: norm(`${title} ${sub} ${body.join(' ')}`) };
}

let cache: SearchEntry[] | null = null;

export function searchEntries(): SearchEntry[] {
  if (cache) return cache;
  const out: SearchEntry[] = [];

  for (const d of DRUG_CARDS) {
    const group = DRUG_GROUPS.find((g) => g.ids.includes(d.id))?.title ?? '';
    const lines = [...d.ma, ...rcpLines(d.id).flatMap((s) => s.lines)].map((l) => resolveLine(l)?.text ?? '');
    out.push(entry('Médicament', d.name, group, 'M16', d.id, [d.iso?.nameFr ?? '', ...lines]));
  }
  out.push(
    entry('Outil', 'Dose maximale d’anesthésiques locaux', 'Calculateur : lidocaïne, bupivacaïne, ropivacaïne', 'M16', 'calculateur', [
      'calcul toxicite anesthesique local mélange',
    ])
  );

  for (const s of ROUTINE_SHEETS) {
    out.push(entry('Protocole', s.title, s.when, 'M15', s.id, s.sections.flatMap((x) => [x.title, ...x.lines.map((l) => resolveLine(l)?.text ?? '')])));
  }
  for (const c of CRISES) {
    out.push(entry('Crise', c.title.fr, 'Fiche de crise : reconnaître, agir dans l’ordre, si un médicament manque', 'M15', c.id, [c.stem.fr, ...c.recognition.map((r) => r.fr)]));
  }

  for (const c of COURSES) {
    out.push(entry('Cours', c.title, c.summary, 'M14', c.id, []));
    for (const l of c.lessons) out.push(entry('Leçon', l.title, c.title, 'M14', l.id, l.objectives));
  }

  for (const g of MODULE_GUIDES) {
    const room = GROUPS.find((r) => r.id === g.group)?.title.fr ?? '';
    out.push(entry('Salle', g.title.fr, g.purpose.fr, g.id, null, [room, ...g.learn.map((x) => x.fr)]));
  }

  cache = out;
  return out;
}

/** Every word must appear; title matches rank above body matches, title starts above title contains. */
export function search(query: string, limit = 30): SearchEntry[] {
  const words = norm(query).trim().split(' ').filter(Boolean);
  if (words.length === 0) return [];
  const scored: { e: SearchEntry; score: number }[] = [];
  for (const e of searchEntries()) {
    if (!words.every((w) => e.body.includes(w))) continue;
    let score = 0;
    for (const w of words) {
      if (e.key.startsWith(w)) score += 4;
      else if (e.key.split(/[ '(-]/).some((t) => t.startsWith(w))) score += 3;
      else if (e.key.includes(w)) score += 2;
    }
    scored.push({ e, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.e);
}
