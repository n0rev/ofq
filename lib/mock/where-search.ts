// PROTOTYPE (Forge, throwaway) — single "où/quoi" search: places (regions,
// municipalities, tourist names) and things to do (categories, activity types).
// Accent-, case- and punctuation-insensitive prefix match on any word.

import {
  activitiesFor,
  activityTypes,
  categories,
  municipalities,
  normalize,
  regionBySlug,
  regions,
  synonyms,
} from "./data";

export type Suggestion = {
  id: string;
  group: "quoi" | "ou";
  label: string;
  /** Second line: the region for a place, the verb or count for an activity. */
  detail: string;
  href: string;
  /** Words matched against the query, besides the label. */
  keywords: string[];
  rank: number; // lower first, inside a group
};

function count(slug: string) {
  const n = activitiesFor(slug).length;
  return n === 1 ? "1 sortie" : `${n} sorties`;
}

const index: Suggestion[] = [
  ...categories.map((c) => ({
    id: `c-${c.slug}`,
    group: "quoi" as const,
    label: c.label,
    detail: count(c.slug),
    href: `/quoi/${c.slug}`,
    keywords: [c.hint],
    rank: 0,
  })),
  ...activityTypes.map((t) => ({
    id: `t-${t.slug}`,
    group: "quoi" as const,
    label: t.label,
    detail: count(t.slug),
    href: `/quoi/${t.slug}`,
    keywords: t.keywords,
    rank: 1,
  })),
  ...regions.map((r) => ({
    id: `r-${r.slug}`,
    group: "ou" as const,
    label: r.name,
    detail: "Région",
    href: `/ou/${r.slug}`,
    keywords: [],
    rank: 0,
  })),
  ...synonyms.map(([name, slug]) => ({
    id: `s-${normalize(name).replace(/ /g, "-")}`,
    group: "ou" as const,
    label: name,
    detail: regionBySlug(slug)!.name,
    href: `/ou/${slug}`,
    keywords: [],
    rank: 1,
  })),
  ...municipalities
    .filter((m) => !regionBySlug(m.slug))
    .map((m) => ({
      id: `m-${m.slug}`,
      group: "ou" as const,
      label: m.name,
      detail: regionBySlug(m.region)!.name,
      href: `/ou/${m.slug}`,
      keywords: [],
      rank: 2,
    })),
];

function score(s: Suggestion, q: string): number | null {
  const label = normalize(s.label);
  if (label.startsWith(q)) return 0;
  if (label.split(" ").some((w) => w.startsWith(q))) return 1;
  const kw = s.keywords.map(normalize);
  if (kw.some((k) => k.startsWith(q) || k.split(" ").some((w) => w.startsWith(q)))) return 2;
  return null;
}

/** Up to `perGroup` activities, then up to `perGroup` places. */
export function searchOuQuoi(raw: string, perGroup = 4): Suggestion[] {
  const q = normalize(raw);
  if (!q) return [];
  const scored = index
    .map((s) => ({ s, score: score(s, q) }))
    .filter((x): x is { s: Suggestion; score: number } => x.score !== null)
    .toSorted((a, b) => a.score - b.score || a.s.rank - b.s.rank);
  const pick = (g: Suggestion["group"]) =>
    scored
      .filter((x) => x.s.group === g)
      .slice(0, perGroup)
      .map((x) => x.s);
  return [...pick("quoi"), ...pick("ou")];
}
