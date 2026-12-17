// PROTOTYPE (Forge, throwaway) — fake data for the home page prototype.
// Assumptions to validate, see .agents/forge.md:
// - 6 provisional categories (verbs) and 13 provisional activity types under them.
// - Only ~45 municipalities out of ~1,100; synonyms table is a sample.
// - Activities exist in 3 regions only (Estrie, Capitale-Nationale, Laurentides).
// - Blurbs are written from public facts by Forge: to be reviewed by Prose.

export type Region = { slug: string; name: string };
export type Photo = {
  src: string;
  alt: string;
  place: string;
  region: string;
  credit: string;
  license: string;
  source: string;
};
export type Category = { slug: string; label: string; hint: string; photo: Photo };
/** A finer kind of outing (ski alpin, kayak…), always under one category (verb). */
export type ActivityType = {
  slug: string;
  label: string;
  category: string;
  /** Extra words the "où/quoi" search should match (accents and case ignored). */
  keywords: string[];
};
export type Municipality = { slug: string; name: string; region: string };
export type Activity = {
  name: string;
  municipality: string; // municipality slug
  region: string;
  types: string[];
  /** Derived from types. */
  categories: string[];
  /** One or two sentences: why we like it (excerpt on the "quoi" page and cards). */
  blurb: string;
  /** Home "Envie de partir ?" row: photo, why we like it, how it changes with the season. */
  feature?: { photo: Photo; why: string; season: string };
};

export function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/œ/g, "oe")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function slugify(s: string): string {
  return normalize(s).replace(/ /g, "-");
}

export const regions: Region[] = [
  { slug: "abitibi-temiscamingue", name: "Abitibi-Témiscamingue" },
  { slug: "bas-saint-laurent", name: "Bas-Saint-Laurent" },
  { slug: "capitale-nationale", name: "Capitale-Nationale" },
  { slug: "centre-du-quebec", name: "Centre-du-Québec" },
  { slug: "chaudiere-appalaches", name: "Chaudière-Appalaches" },
  { slug: "cote-nord", name: "Côte-Nord" },
  { slug: "estrie", name: "Estrie" },
  { slug: "gaspesie-iles-de-la-madeleine", name: "Gaspésie–Îles-de-la-Madeleine" },
  { slug: "lanaudiere", name: "Lanaudière" },
  { slug: "laurentides", name: "Laurentides" },
  { slug: "laval", name: "Laval" },
  { slug: "mauricie", name: "Mauricie" },
  { slug: "monteregie", name: "Montérégie" },
  { slug: "montreal", name: "Montréal" },
  { slug: "nord-du-quebec", name: "Nord-du-Québec" },
  { slug: "outaouais", name: "Outaouais" },
  { slug: "saguenay-lac-saint-jean", name: "Saguenay–Lac-Saint-Jean" },
];

// Wikimedia Commons photos, all flagged "à remplacer" by OFQ photos of the
// places the category actually lists. Licences checked on 2026-12-16.
export const categories: Category[] = [
  {
    slug: "marcher",
    label: "Marcher",
    hint: "Sentiers, boucles, belvédères",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Acropole_des_Draveurs_03.jpg/1280px-Acropole_des_Draveurs_03.jpg",
      alt: "La rivière Malbaie au fond d’une gorge profonde, vue du sommet de l’Acropole des Draveurs.",
      place: "Acropole des Draveurs, Hautes-Gorges-de-la-Rivière-Malbaie",
      region: "Capitale-Nationale",
      credit: "Cephas",
      license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Acropole_des_Draveurs_03.jpg",
    },
  },
  {
    slug: "glisser",
    label: "Glisser",
    hint: "Raquette, ski, patin, glissade",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Camp_Mercier_dans_la_r%C3%A9serve_faunique_des_Laurentides.jpg/1280px-Camp_Mercier_dans_la_r%C3%A9serve_faunique_des_Laurentides.jpg",
      alt: "Une piste damée entre des épinettes chargées de neige, sous un ciel bleu.",
      place: "Camp Mercier, réserve faunique des Laurentides",
      region: "Capitale-Nationale",
      credit: "Jean-Pierre Guillet",
      license: "CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Camp_Mercier_dans_la_r%C3%A9serve_faunique_des_Laurentides.jpg",
    },
  },
  {
    slug: "pagayer",
    label: "Pagayer",
    hint: "Canot, kayak, planche",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Canot_sur_le_lac-Cascap%C3%A9dia.jpg/1280px-Canot_sur_le_lac-Cascap%C3%A9dia.jpg",
      alt: "Un canot orange posé au bord d’un lac bleu, face aux montagnes.",
      place: "Lac Cascapédia, parc national de la Gaspésie",
      region: "Gaspésie–Îles-de-la-Madeleine",
      credit: "Emmanuel Milou",
      license: "CC BY-SA 2.0",
      source: "https://commons.wikimedia.org/wiki/File:Canot_sur_le_lac-Cascap%C3%A9dia.jpg",
    },
  },
  {
    slug: "pedaler",
    label: "Pédaler",
    hint: "Pistes cyclables, vélo de montagne",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Entr%C3%A9e_parc_national_de_la_Pointe-Taillon.jpg/1280px-Entr%C3%A9e_parc_national_de_la_Pointe-Taillon.jpg",
      alt: "Une piste cyclable asphaltée qui s’enfonce dans une forêt d’été.",
      place: "Parc national de la Pointe-Taillon",
      region: "Saguenay–Lac-Saint-Jean",
      credit: "Fralambert",
      license: "CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_parc_national_de_la_Pointe-Taillon.jpg",
    },
  },
  {
    slug: "se-baigner",
    label: "Se baigner",
    hint: "Plages, lacs, chutes",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Plage_du_lac_Stukely_%28Parc_national_du_Mont-Orford%29.jpg/1280px-Plage_du_lac_Stukely_%28Parc_national_du_Mont-Orford%29.jpg",
      alt: "Une plage de sable au bord d’un lac calme entouré de collines boisées.",
      place: "Plage du lac Stukely, parc national du Mont-Orford",
      region: "Estrie",
      credit: "Maxime Laterreur",
      license: "CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Plage_du_lac_Stukely_(Parc_national_du_Mont-Orford).jpg",
    },
  },
  {
    slug: "decouvrir",
    label: "Découvrir",
    hint: "Villages, marchés, patrimoine",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Quartier_Petit_Champlain_001.jpg/1280px-Quartier_Petit_Champlain_001.jpg",
      alt: "Une rue piétonne étroite du Vieux-Québec, bordée de vitrines et d’enseignes colorées.",
      place: "Quartier Petit-Champlain, Vieux-Québec",
      region: "Capitale-Nationale",
      credit: "Wilfredo Rodríguez",
      license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Quartier_Petit_Champlain_001.jpg",
    },
  },
];

export const activityTypes: ActivityType[] = [
  {
    slug: "randonnee",
    label: "Randonnée",
    category: "marcher",
    keywords: ["rando", "sentier", "marche", "hiking"],
  },
  {
    slug: "ski-alpin",
    label: "Ski alpin",
    category: "glisser",
    keywords: ["ski", "descente", "station", "planche a neige"],
  },
  {
    slug: "ski-de-fond",
    label: "Ski de fond",
    category: "glisser",
    keywords: ["ski", "fond", "nordique"],
  },
  { slug: "raquette", label: "Raquette", category: "glisser", keywords: ["raquettes"] },
  {
    slug: "patin",
    label: "Patin",
    category: "glisser",
    keywords: ["patinoire", "patiner", "glace"],
  },
  { slug: "canot", label: "Canot", category: "pagayer", keywords: ["canoe", "canotage"] },
  { slug: "kayak", label: "Kayak", category: "pagayer", keywords: ["pagaie"] },
  {
    slug: "velo",
    label: "Vélo",
    category: "pedaler",
    keywords: ["piste cyclable", "velo", "bicyclette", "cyclisme"],
  },
  {
    slug: "velo-de-montagne",
    label: "Vélo de montagne",
    category: "pedaler",
    keywords: ["vtt", "velo"],
  },
  {
    slug: "plage",
    label: "Plage",
    category: "se-baigner",
    keywords: ["baignade", "se baigner", "lac"],
  },
  {
    slug: "chute",
    label: "Chutes et gorges",
    category: "decouvrir",
    keywords: ["chute", "gorge", "cascade"],
  },
  {
    slug: "village",
    label: "Village",
    category: "decouvrir",
    keywords: ["marche", "patrimoine", "flaner"],
  },
];

// Sample of the ~1,100 municipalities. Slugs equal to a region slug (Laval,
// Montréal) resolve to the region.
export const municipalities: Municipality[] = (
  [
    { name: "Magog", region: "estrie" },
    { name: "Sherbrooke", region: "estrie" },
    { name: "Orford", region: "estrie" },
    { name: "North Hatley", region: "estrie" },
    { name: "Coaticook", region: "estrie" },
    { name: "Lac-Mégantic", region: "estrie" },
    { name: "Sutton", region: "estrie" },
    { name: "Bromont", region: "estrie" },
    { name: "Québec", region: "capitale-nationale" },
    { name: "Baie-Saint-Paul", region: "capitale-nationale" },
    { name: "La Malbaie", region: "capitale-nationale" },
    { name: "Stoneham-et-Tewkesbury", region: "capitale-nationale" },
    { name: "Lac-Beauport", region: "capitale-nationale" },
    { name: "Saint-Joachim", region: "capitale-nationale" },
    { name: "Beaupré", region: "capitale-nationale" },
    { name: "Petite-Rivière-Saint-François", region: "capitale-nationale" },
    { name: "Montréal", region: "montreal" },
    { name: "Laval", region: "laval" },
    { name: "Gatineau", region: "outaouais" },
    { name: "Mont-Tremblant", region: "laurentides" },
    { name: "Saint-Sauveur", region: "laurentides" },
    { name: "Val-David", region: "laurentides" },
    { name: "Trois-Rivières", region: "mauricie" },
    { name: "Shawinigan", region: "mauricie" },
    { name: "Rimouski", region: "bas-saint-laurent" },
    { name: "Kamouraska", region: "bas-saint-laurent" },
    { name: "Saguenay", region: "saguenay-lac-saint-jean" },
    { name: "Alma", region: "saguenay-lac-saint-jean" },
    { name: "Tadoussac", region: "cote-nord" },
    { name: "Sept-Îles", region: "cote-nord" },
    { name: "Gaspé", region: "gaspesie-iles-de-la-madeleine" },
    { name: "Percé", region: "gaspesie-iles-de-la-madeleine" },
    { name: "Lévis", region: "chaudiere-appalaches" },
    { name: "Saint-Georges", region: "chaudiere-appalaches" },
    { name: "Drummondville", region: "centre-du-quebec" },
    { name: "Victoriaville", region: "centre-du-quebec" },
    { name: "Joliette", region: "lanaudiere" },
    { name: "Saint-Donat", region: "lanaudiere" },
    { name: "Longueuil", region: "monteregie" },
    { name: "Granby", region: "monteregie" },
    { name: "Rouyn-Noranda", region: "abitibi-temiscamingue" },
    { name: "Val-d'Or", region: "abitibi-temiscamingue" },
    { name: "Chibougamau", region: "nord-du-quebec" },
  ] as Omit<Municipality, "slug">[]
).map((m) => ({ ...m, slug: slugify(m.name) }));

// Tourist names → region slug. A name covering part of a region leads to it.
export const synonyms: [string, string][] = [
  ["Cantons-de-l'Est", "estrie"],
  ["Charlevoix", "capitale-nationale"],
  ["Gaspésie", "gaspesie-iles-de-la-madeleine"],
  ["Îles-de-la-Madeleine", "gaspesie-iles-de-la-madeleine"],
  ["Lac-Saint-Jean", "saguenay-lac-saint-jean"],
  ["Fjord du Saguenay", "saguenay-lac-saint-jean"],
  ["Cœur-du-Québec", "mauricie"],
  ["Beauce", "chaudiere-appalaches"],
  ["Manicouagan", "cote-nord"],
  ["Eeyou Istchee Baie-James", "nord-du-quebec"],
];

const rawActivities: Omit<Activity, "categories">[] = [
  {
    name: "Sentier des Crêtes",
    municipality: "orford",
    region: "estrie",
    types: ["randonnee", "raquette"],
    blurb: "Des crêtes dégagées au-dessus de la forêt, avec le lac Memphrémagog en contrebas.",
  },
  {
    name: "Boucle du lac Fraser",
    municipality: "orford",
    region: "estrie",
    types: ["randonnee"],
    blurb: "Une boucle facile autour d’un petit lac, idéale avec des enfants.",
  },
  {
    name: "Mont Orford",
    municipality: "orford",
    region: "estrie",
    types: ["ski-alpin"],
    blurb: "Trois sommets et des pistes qui descendent face au lac Memphrémagog.",
  },
  {
    name: "Pointe Merry",
    municipality: "magog",
    region: "estrie",
    types: ["plage", "kayak"],
    blurb: "Une plage en pleine ville et des kayaks à louer au bord du Memphrémagog.",
  },
  {
    name: "Gorge de Coaticook",
    municipality: "coaticook",
    region: "estrie",
    types: ["randonnee", "chute"],
    blurb: "Une passerelle suspendue au-dessus de la gorge, puis des sentiers en forêt.",
    feature: {
      why: "Une passerelle suspendue à 50 mètres au-dessus de la gorge : ça balance un peu, et c’est tout le plaisir. Ensuite, des sentiers en forêt le long de la rivière, pour toute la famille.",
      season:
        "Les soirs d’été et d’automne, le sentier s’illumine pour une balade nocturne (Foresta Lumina).",
      photo: {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Pont_vue_raproch%C3%A9e%2C_ponts_sur_la_rivi%C3%A8re_Coaticook.jpg/1280px-Pont_vue_raproch%C3%A9e%2C_ponts_sur_la_rivi%C3%A8re_Coaticook.jpg",
        alt: "Une passerelle suspendue traverse une gorge boisée, au-dessus de la rivière Coaticook.",
        place: "Gorge de Coaticook",
        region: "Estrie",
        credit: "Benoit Nadeau",
        license: "CC BY 2.0",
        source:
          "https://commons.wikimedia.org/wiki/File:Pont_vue_raproch%C3%A9e,_ponts_sur_la_rivi%C3%A8re_Coaticook.jpg",
      },
    },
  },
  {
    name: "Véloroute des Grandes-Fourches",
    municipality: "sherbrooke",
    region: "estrie",
    types: ["velo"],
    blurb: "Des pistes cyclables qui relient Sherbrooke aux villages autour.",
  },
  {
    name: "Village de North Hatley",
    municipality: "north-hatley",
    region: "estrie",
    types: ["village"],
    blurb: "Un village au bout du lac Massawippi, ses galeries et ses terrasses.",
  },
  {
    name: "Patinoire du lac des Nations",
    municipality: "sherbrooke",
    region: "estrie",
    types: ["patin"],
    blurb: "Un anneau de glace au centre-ville, éclairé le soir.",
  },
  {
    name: "Ski Bromont",
    municipality: "bromont",
    region: "estrie",
    types: ["ski-alpin"],
    blurb: "Le plus grand domaine skiable éclairé d’Amérique du Nord : on skie jusqu’en soirée.",
  },
  {
    name: "Sentiers de Bromont",
    municipality: "bromont",
    region: "estrie",
    types: ["velo-de-montagne", "randonnee"],
    blurb: "Un grand réseau de sentiers en forêt, des plus doux aux plus techniques.",
  },
  {
    name: "Mont Sutton",
    municipality: "sutton",
    region: "estrie",
    types: ["ski-alpin", "raquette"],
    blurb: "Des sous-bois skiables entre les érables, et une ambiance de petite montagne.",
  },
  {
    name: "Chute Montmorency",
    municipality: "quebec",
    region: "capitale-nationale",
    types: ["randonnee", "chute"],
    blurb: "Une chute plus haute que le Niagara, à un quart d’heure du Vieux-Québec.",
    feature: {
      why: "Une chute de 83 mètres, plus haute que celles du Niagara, à un quart d’heure du Vieux-Québec. On monte par l’escalier panoramique, puis on traverse le pont suspendu juste au-dessus du vide.",
      season:
        "L’hiver, les embruns gèlent au pied de la chute et forment le « pain de sucre », un cône de glace qu’on voit grossir de semaine en semaine.",
      photo: {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Chute_Montmorency_panorama.jpg/1280px-Chute_Montmorency_panorama.jpg",
        alt: "La chute Montmorency tombe d’une falaise rocheuse dans un nuage d’embruns, entourée de forêt.",
        place: "Chute Montmorency",
        region: "Capitale-Nationale",
        credit: "The Cosmonaut",
        license: "CC BY-SA 2.5 CA",
        source: "https://commons.wikimedia.org/wiki/File:Chute_Montmorency_panorama.jpg",
      },
    },
  },
  {
    name: "Sentier des Caps",
    municipality: "saint-joachim",
    region: "capitale-nationale",
    types: ["randonnee", "raquette"],
    blurb: "Un sentier en balcon au-dessus du fleuve, avec vue jusqu’à l’île d’Orléans.",
  },
  {
    name: "La Jacques-Cartier en kayak",
    municipality: "stoneham-et-tewkesbury",
    region: "capitale-nationale",
    types: ["kayak", "canot"],
    blurb: "Une rivière tranquille au fond d’une vallée glaciaire.",
    feature: {
      why: "Une rivière tranquille au fond d’une vallée glaciaire, avec des montagnes de chaque côté. On loue l’embarcation sur place et on se laisse descendre au fil de l’eau, sans se presser.",
      season:
        "Fin septembre, les érables rougissent les versants : c’est le moment de prévoir la sortie.",
      photo: {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Kayakers_on_the_Jacques-Cartier_River.jpg/1280px-Kayakers_on_the_Jacques-Cartier_River.jpg",
        alt: "Des kayaks sur la rivière Jacques-Cartier, entre des montagnes boisées, sous un ciel bleu.",
        place: "Rivière Jacques-Cartier, parc national de la Jacques-Cartier",
        region: "Capitale-Nationale",
        credit: "Wilfredo Rodríguez",
        license: "CC0",
        source: "https://commons.wikimedia.org/wiki/File:Kayakers_on_the_Jacques-Cartier_River.jpg",
      },
    },
  },
  {
    name: "Plage du lac Beauport",
    municipality: "lac-beauport",
    region: "capitale-nationale",
    types: ["plage"],
    blurb: "Une plage surveillée à vingt minutes de Québec.",
  },
  {
    name: "Marché de Baie-Saint-Paul",
    municipality: "baie-saint-paul",
    region: "capitale-nationale",
    types: ["village"],
    blurb: "Les produits de Charlevoix et des galeries d’art dans la même rue.",
  },
  {
    name: "Plaines d’Abraham en hiver",
    municipality: "quebec",
    region: "capitale-nationale",
    types: ["ski-de-fond", "patin"],
    blurb: "Ski de fond et sentier de patin en pleine ville.",
    feature: {
      why: "En pleine ville, des pistes de ski de fond et un sentier de patin qui serpentent entre les arbres. Une heure de glisse au coucher du soleil, puis un chocolat chaud dans un café de la Grande Allée.",
      season:
        "L’été, le même parc devient un immense terrain de pique-nique, avec des concerts en plein air.",
      photo: {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Plaines_d_Abraham_en_hiver_029.JPG/1280px-Plaines_d_Abraham_en_hiver_029.JPG",
        alt: "Une piste de ski de fond damée longe un sentier de patin glacé sur les plaines enneigées, sous un ciel rose de fin de journée.",
        place: "Plaines d’Abraham",
        region: "Capitale-Nationale",
        credit: "Jeangagnon",
        license: "CC BY-SA 3.0",
        source: "https://commons.wikimedia.org/wiki/File:Plaines_d_Abraham_en_hiver_029.JPG",
      },
    },
  },
  {
    name: "Le Massif de Charlevoix",
    municipality: "petite-riviere-saint-francois",
    region: "capitale-nationale",
    types: ["ski-alpin"],
    blurb: "On skie face au fleuve, avec l’impression de descendre droit dedans.",
  },
  {
    name: "Mont-Sainte-Anne",
    municipality: "beaupre",
    region: "capitale-nationale",
    types: ["ski-alpin", "velo-de-montagne"],
    blurb: "Du ski l’hiver, du vélo de montagne l’été, sur la même montagne.",
  },
  {
    name: "Tremblant",
    municipality: "mont-tremblant",
    region: "laurentides",
    types: ["ski-alpin"],
    blurb: "La plus haute station des Laurentides, et un village piéton au pied des pistes.",
  },
  {
    name: "Lac Monroe",
    municipality: "mont-tremblant",
    region: "laurentides",
    types: ["canot", "kayak", "plage"],
    blurb: "Un grand lac du parc national, à explorer en canot ou à la nage.",
  },
  {
    name: "Le P’tit Train du Nord",
    municipality: "val-david",
    region: "laurentides",
    types: ["velo", "ski-de-fond"],
    blurb: "Une ancienne voie ferrée devenue piste : vélo l’été, ski de fond l’hiver.",
  },
  {
    name: "Mont Saint-Sauveur",
    municipality: "saint-sauveur",
    region: "laurentides",
    types: ["ski-alpin"],
    blurb: "Du ski en soirée, à une heure de Montréal.",
  },
];

export const activities: Activity[] = rawActivities.map((a) => ({
  ...a,
  categories: [...new Set(a.types.map((t) => typeBySlug(t)!.category))],
}));

export function regionBySlug(slug: string): Region | undefined {
  return regions.find((r) => r.slug === slug);
}

export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function typeBySlug(slug: string): ActivityType | undefined {
  return activityTypes.find((t) => t.slug === slug);
}

export function municipalityBySlug(slug: string): Municipality | undefined {
  return municipalities.find((m) => m.slug === slug);
}

/** A "quoi": a category (verb) or an activity type. */
export type Quoi =
  | { kind: "category"; slug: string; label: string; category: Category }
  | { kind: "type"; slug: string; label: string; category: Category; type: ActivityType };

export function quoiBySlug(slug: string): Quoi | undefined {
  const c = categoryBySlug(slug);
  if (c) return { kind: "category", slug, label: c.label, category: c };
  const t = typeBySlug(slug);
  if (t)
    return { kind: "type", slug, label: t.label, category: categoryBySlug(t.category)!, type: t };
  return undefined;
}

export function matchesQuoi(a: Activity, quoi: string): boolean {
  return a.types.includes(quoi) || a.categories.includes(quoi);
}

/** An "où": a region, or a municipality (Laval and Montréal resolve to the region). */
export type Lieu =
  | { kind: "region"; slug: string; name: string; region: Region }
  | { kind: "municipality"; slug: string; name: string; region: Region };

export function lieuBySlug(slug: string): Lieu | undefined {
  const r = regionBySlug(slug);
  if (r) return { kind: "region", slug, name: r.name, region: r };
  const m = municipalityBySlug(slug);
  if (m) return { kind: "municipality", slug, name: m.name, region: regionBySlug(m.region)! };
  return undefined;
}

export function activitiesAt(lieu: Lieu): Activity[] {
  return activities.filter((a) =>
    lieu.kind === "region" ? a.region === lieu.slug : a.municipality === lieu.slug,
  );
}

export function activitiesIn(region: string, quoi?: string): Activity[] {
  return activities.filter((a) => a.region === region && (!quoi || matchesQuoi(a, quoi)));
}

export function activitiesFor(quoi: string): Activity[] {
  return activities.filter((a) => matchesQuoi(a, quoi));
}

/** Home "Envie de partir ?" row, in display order. */
export const featured = [
  "Chute Montmorency",
  "Plaines d’Abraham en hiver",
  "Gorge de Coaticook",
  "La Jacques-Cartier en kayak",
].map((name) => activities.find((a) => a.name === name && a.feature)!);
