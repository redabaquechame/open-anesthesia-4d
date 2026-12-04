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

/**
 * Abbreviations and other names a learner types, expanded to the words the pages use. Only names and
 * abbreviations, never a clinical value. Brand names come from the sources themselves (product names
 * in each card's RCP and AMMPS lines), not from this list.
 */
export const SYNONYMS: Record<string, string[]> = {
  hm: ['hyperthermie maligne'],
  acr: ['arret cardiaque'],
  rcp: ['arret cardiaque', 'resume des caracteristiques'],
  hpp: ['hemorragie du post-partum', 'post-partum'],
  pph: ['hemorragie du post-partum', 'post-partum'],
  last: ['toxicite systemique des anesthesiques locaux', 'anesthesiques locaux'],
  al: ['anesthesique local', 'anesthesiques locaux'],
  alr: ['locoregionale', 'bloc'],
  isr: ['sequence rapide', 'induction rapide'],
  iot: ['intubation'],
  vad: ['voies aeriennes difficiles', 'intubation difficile'],
  cico: ['ni intuber ni oxygener', 'cico'],
  tof: ['train de quatre', 'curare'],
  sspi: ['salle de surveillance post-interventionnelle', 'reveil'],
  aivoc: ['aivoc', 'anesthesie intraveineuse a objectif de concentration'],
  tci: ['aivoc'],
  nvpo: ['nausees', 'vomissements'],
  pbm: ['epargne sanguine', 'patient blood management'],
  atb: ['antibioprophylaxie'],
  txa: ['acide tranexamique'],
  hbpm: ['enoxaparine', 'heparine de bas poids moleculaire'],
  sux: ['suxamethonium'],
  succinylcholine: ['suxamethonium'],
  celocurine: ['suxamethonium'],
  adrenaline: ['adrenaline', 'epinephrine'],
  epinephrine: ['adrenaline'],
  norepinephrine: ['noradrenaline'],
  rachi: ['rachianesthesie'],
  peri: ['peridurale'],
  cesar: ['cesarienne'],
  iade: ['infirmier anesthesiste'],
  iar: ['infirmier anesthesiste', 'iar'],
  dantrolene: ['hyperthermie maligne'],
  dantrium: ['hyperthermie maligne'],
  agilus: ['hyperthermie maligne'],
  intralipid: ['toxicite systemique des anesthesiques locaux', 'intoxication aux anesthesiques locaux'],
  intralipide: ['toxicite systemique des anesthesiques locaux', 'intoxication aux anesthesiques locaux'],
  mgso4: ['eclampsie', 'sulfate de magnesium'],
  magnesium: ['eclampsie', 'sulfate de magnesium'],
  fona: ['cico', 'cricothyroidotomie'],
  cricothyroidotomie: ['cico'],
  bridion: ['sugammadex'],
};

let cache: SearchEntry[] | null = null;

export function searchEntries(): SearchEntry[] {
  if (cache) return cache;
  const out: SearchEntry[] = [];

  for (const d of DRUG_CARDS) {
    const group = DRUG_GROUPS.find((g) => g.ids.includes(d.id))?.title ?? '';
    const resolved = [...d.ma, ...rcpLines(d.id).flatMap((s) => s.lines)].map((l) => resolveLine(l));
    const lines = resolved.map((r) => r?.text ?? '');
    // Product names (Diprivan, Xylocaïne…) are in the sources the card quotes: index them too.
    const products = [...new Set(resolved.map((r) => r?.source.split(',')[0] ?? ''))];
    out.push(entry('Médicament', d.name, group, 'M16', d.id, [d.iso?.nameFr ?? '', ...products, ...lines]));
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
    out.push(
      entry('Crise', c.title.fr, 'Fiche de crise : reconnaître, agir dans l’ordre, si un médicament manque', 'M15', c.id, [
        c.stem.fr,
        ...c.recognition.map((r) => r.fr),
        ...c.actions.map((a) => `${a.label.fr} ${a.detail?.fr ?? ''}`),
        ...(c.shortages ?? []).map((s) => `${s.item} ${s.instead}`),
      ])
    );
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
  // Each word matches as typed or through one of its expansions (« hm » finds « hyperthermie maligne »).
  const alts = words.map((w) => [w, ...(SYNONYMS[w] ?? [])]);
  for (const e of searchEntries()) {
    if (!alts.every((a) => a.some((w) => e.body.includes(w)))) continue;
    let score = 0;
    for (const a of alts) {
      let best = 0;
      for (const w of a) {
        if (e.key.startsWith(w)) best = Math.max(best, 4);
        else if (e.key.split(/[ '(-]/).some((t) => t.startsWith(w))) best = Math.max(best, 3);
        else if (e.key.includes(w)) best = Math.max(best, 2);
      }
      score += best;
    }
    scored.push({ e, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.e);
}
