// Outils des pages /zones-intervention : liens, recherche dans les données, projection
// sur la carte et données structurées. Le contenu (textes, villes) est dans
// data/zones-intervention.ts.

import {
  DEPARTEMENTS,
  REGIONS,
  VILLES,
  type Departement,
  type PageVille,
  type Region,
  type SlugRegion,
  type Ville,
} from "@/data/zones-intervention";

export const URL_SITE = "https://securiform.fr";
export const CHEMIN_ZONES = "/zones-intervention";

// Formations qu'une page de ville peut mettre en avant : titre et photo repris des pages
// de formation. Une adresse absente de cette liste est refusée à la compilation.
export const FORMATIONS_ZONES = {
  "/caces": { titre: "Conduite en sécurité et CACES®", image: "/image/formation-caces.webp" },
  "/caces-R489A": { titre: "CACES® R489A : chariots de manutention", image: "/image/caces-R489A.webp" },
  "/caces-R485A": { titre: "CACES® R485A : gerbeurs", image: "/image/caces-R485A.webp" },
  "/caces-R486B": { titre: "CACES® R486B : nacelles élévatrices", image: "/image/caces-R486B.webp" },
  "/caces-R484A": { titre: "CACES® R484A : ponts roulants et portiques", image: "/image/caces-R484A.webp" },
  "/caces-R490A": { titre: "CACES® R490A : grues auxiliaires", image: "/image/caces-R490A.webp" },
  "/caces-R482B": { titre: "CACES® R482B : engins de chantier", image: "/image/caces-R482B.webp" },
  "/habilitation-electrique": { titre: "Habilitation électrique", image: "/image/formation-habilitation-electrique.webp" },
  "/habilitation-electricien": { titre: "Habilitation électrique : personnel électricien", image: "/image/formation-habilitation-electricien.webp" },
  "/habilitation-non-electricien": { titre: "Habilitation électrique : personnel non électricien", image: "/image/formation-habilitation-non-electricien.webp" },
  "/secourisme": { titre: "Secourisme (SST)", image: "/image/formation-secourisme-sst.webp" },
  "/sst-initiale": { titre: "Formation initiale SST", image: "/image/formation-sst-initiale.webp" },
  "/sst-mac": { titre: "MAC SST (recyclage)", image: "/image/formation-sst-mac.webp" },
  "/incendie-evacuation": { titre: "Incendie et évacuation", image: "/image/formation-incendie.webp" },
  "/manipulation-extincteurs": { titre: "Manipulation des extincteurs", image: "/image/formation-extincteurs.webp" },
  "/equipier-premiere-intervention": { titre: "Équipier de Première Intervention", image: "/image/formation-epi.webp" },
  "/evacuation": { titre: "Évacuation", image: "/image/formation-evacuation.webp" },
  "/travaux-en-hauteur": { titre: "Travaux en hauteur (harnais)", image: "/image/formation-harnais.webp" },
  "/gestes-postures": { titre: "Gestes et postures", image: "/image/formation-gestes-postures.webp" },
  "/aipr": { titre: "AIPR", image: "/image/formation-aipr.webp" },
  "/vgp": { titre: "Vérifications Générales Périodiques (VGP)", image: "/image/vgp-chariots-elevateurs.webp" },
  "/vgp-chariots-elevateurs": { titre: "VGP des chariots élévateurs", image: "/image/vgp-chariots-elevateurs.webp" },
  "/vgp-ponts-roulants": { titre: "VGP des ponts roulants", image: "/image/vgp-ponts-roulants.webp" },
  "/vgp-hayons-elevateurs": { titre: "VGP des hayons élévateurs", image: "/image/vgp-hayons-elevateurs.webp" },
} as const satisfies Record<string, { titre: string; image: string }>;

export type FormationZone = keyof typeof FORMATIONS_ZONES;

// ------------------------------------------------------------------ recherche

export type VilleAvecPage = Ville & { page: PageVille };

export const aUnePage = (ville: Ville): ville is VilleAvecPage => ville.page !== undefined;

export const trouverRegion = (slug: string) => REGIONS.find((r) => r.slug === slug);

export function departement(code: string): Departement {
  const d = DEPARTEMENTS.find((d) => d.code === code);
  if (!d) throw new Error(`Département inconnu dans data/zones-intervention.ts : ${code}`);
  return d;
}

export function regionDe(ville: Ville): Region {
  const slug = departement(ville.departement).region;
  return REGIONS.find((r) => r.slug === slug)!;
}

export const departementsDe = (region: SlugRegion) => DEPARTEMENTS.filter((d) => d.region === region);
export const villesDu = (code: string) => VILLES.filter((v) => v.departement === code);
export const villesDe = (region: SlugRegion) => VILLES.filter((v) => departement(v.departement).region === region);
export const villesAvecPage = () => VILLES.filter(aUnePage);

export function trouverVilleAvecPage(region: string, slug: string): VilleAvecPage | undefined {
  const ville = VILLES.find((v) => v.slug === slug);
  return ville && aUnePage(ville) && regionDe(ville).slug === region ? ville : undefined;
}

// ------------------------------------------------------------------ liens

export const cheminRegion = (region: Region | SlugRegion) =>
  `${CHEMIN_ZONES}/${typeof region === "string" ? region : region.slug}`;

export const cheminVille = (ville: VilleAvecPage) => `${cheminRegion(regionDe(ville))}/${ville.slug}`;

/** La page de la ville si elle en a une, sinon sa présentation sur la page de sa région. */
export const lienVille = (ville: Ville) =>
  aUnePage(ville) ? cheminVille(ville) : `${cheminRegion(regionDe(ville))}#${ville.slug}`;

/** Toutes les adresses des zones d'intervention, pour le sitemap et le chatbot. */
export const CHEMINS_REGIONS_ET_VILLES = [
  ...REGIONS.map((r) => cheminRegion(r)),
  ...villesAvecPage().map(cheminVille),
];

// ------------------------------------------------------------------ texte

/** Espaces insécables de la typographie française, avant : ; ? ! et dans les guillemets. */
export const typo = (texte: string) =>
  texte.replace(/ ([:;?!»])/g, " $1").replace(/« /g, "« ");

/** « à Lille », « au Havre », « aux Andelys » */
export function aVille(nom: string): string {
  if (nom.startsWith("Le ")) return `au ${nom.slice(3)}`;
  if (nom.startsWith("Les ")) return `aux ${nom.slice(4)}`;
  return `à ${nom}`;
}

/** « A, B et C » */
export function enumerer(elements: string[]): string {
  if (elements.length < 2) return elements.join("");
  return `${elements.slice(0, -1).join(", ")} et ${elements[elements.length - 1]}`;
}

// ------------------------------------------------------------------ carte

// Projection des coordonnées GPS sur la carte de data/france-carte.ts, recalée sur les
// villes déjà placées dans ce fichier (écart inférieur à une unité).
export function projeter([latitude, longitude]: [number, number]): [number, number] {
  return [39.5495 * longitude + 211.856, 2944.86 - 57.4475 * latitude];
}

// ------------------------------------------------------------------ données structurées

export const ORGANISATION = {
  "@type": "EducationalOrganization",
  "@id": `${URL_SITE}/#organization`,
  name: "SECURIFORM",
  url: `${URL_SITE}/`,
};

/** Zone desservie pour les formations : régions entières ou départements couverts. */
export const ZONE_DESSERVIE = [
  { "@type": "State", name: "Hauts-de-France" },
  { "@type": "State", name: "Île-de-France" },
  ...DEPARTEMENTS.filter((d) => d.region === "grand-est" || d.region === "normandie").map((d) => ({
    "@type": "AdministrativeArea",
    name: d.nom,
  })),
];

export function filAriane(etapes: { nom: string; chemin: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: etapes.map((etape, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: etape.nom,
      item: `${URL_SITE}${etape.chemin}`,
    })),
  };
}
