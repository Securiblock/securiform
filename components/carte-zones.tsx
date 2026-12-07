import type { CSSProperties } from "react";
import { FRANCE_DEPARTEMENTS, FRANCE_REGIONS_CONTOURS } from "@/data/france-carte";
import { DEPARTEMENTS, REGIONS, VILLES, type PositionEtiquette, type SlugRegion, type Ville } from "@/data/zones-intervention";
import { aVille, cheminRegion, departementsDe, lienVille, projeter, villesDe } from "@/lib/zones-intervention";

// Carte zoomée des zones d'intervention (pages /zones-intervention), sans JavaScript :
// chaque région et chaque ville est un lien. Le cadrage est calculé pour contenir les
// départements de la zone et le nom de chaque ville.
//
// Les tailles (points, noms) sont exprimées en pixels à l'écran pour une carte large de
// LARGEUR_REFERENCE pixels, puis converties dans les unités de la carte via la variable
// CSS --u : elles restent identiques quel que soit le zoom (carte générale ou région).
const LARGEUR_REFERENCE = 700;
// Hauteur maximale de la carte (voir .carte-nord dans globals.css) : une zone plus haute
// que large (Hauts-de-France) s'affiche moins large, ce dont tient compte --u.
const HAUTEUR_MAX = 640;
const TAILLE_NOM = 14;
// Sur mobile, les noms sont proportionnellement plus gros (voir globals.css) : on leur
// réserve aussi la place, pour qu'ils ne soient pas coupés au bord de la carte.
const TAILLE_NOM_MOBILE = 26;
// Largeur moyenne d'un caractère, en em, pour estimer la place d'un nom.
const LARGEUR_CARACTERE = 0.56;
const MARGE = 12;

type Boite = [number, number, number, number]; // x min, y min, x max, y max

function boite(trace: string): Boite {
  const nombres = trace.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const b: Boite = [Infinity, Infinity, -Infinity, -Infinity];
  for (let i = 0; i + 1 < nombres.length; i += 2) {
    b[0] = Math.min(b[0], nombres[i]);
    b[1] = Math.min(b[1], nombres[i + 1]);
    b[2] = Math.max(b[2], nombres[i]);
    b[3] = Math.max(b[3], nombres[i + 1]);
  }
  return b;
}

const unir = (boites: Boite[]): Boite =>
  boites.reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);

const croise = (a: Boite, b: Boite) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

const TRACES = FRANCE_DEPARTEMENTS.map((d) => ({ ...d, boite: boite(d.d) }));
const TRACE = new Map(TRACES.map((t) => [t.code, t]));
const CONTOURS = FRANCE_REGIONS_CONTOURS.map((d) => ({ d, boite: boite(d) }));
const COUVERTS = new Set(DEPARTEMENTS.map((d) => d.code));

type Point = { ville: Ville; x: number; y: number; nom: string; position: PositionEtiquette };

// Décalage du nom par rapport au point, en em : suit la taille du texte, y compris sur mobile.
const PLACEMENT = {
  droite: { textAnchor: "start", dx: "0.7em", dy: "0.35em" },
  gauche: { textAnchor: "end", dx: "-0.7em", dy: "0.35em" },
  haut: { textAnchor: "middle", dx: "0", dy: "-0.75em" },
  bas: { textAnchor: "middle", dx: "0", dy: "1.35em" },
} as const;

function boiteNom(p: Point, taille: number): Boite {
  const largeur = p.nom.length * LARGEUR_CARACTERE * taille;
  const ecart = 0.7 * taille;
  const demiHauteur = 0.6 * taille;
  switch (p.position) {
    case "droite":
      return [p.x, p.y - demiHauteur, p.x + ecart + largeur, p.y + demiHauteur];
    case "gauche":
      return [p.x - ecart - largeur, p.y - demiHauteur, p.x, p.y + demiHauteur];
    case "haut":
      return [p.x - largeur / 2, p.y - 1.5 * taille, p.x + largeur / 2, p.y];
    case "bas":
      return [p.x - largeur / 2, p.y, p.x + largeur / 2, p.y + 1.7 * taille];
  }
}

// Unités de carte par pixel à l'écran, pour la largeur à laquelle la carte s'affiche.
function unitesParPixel([x0, y0, x1, y1]: Boite): number {
  const largeur = x1 - x0;
  return largeur / Math.min(LARGEUR_REFERENCE, (HAUTEUR_MAX * largeur) / (y1 - y0));
}

// La taille des noms dépend du zoom, et le zoom de la place des noms : quelques
// passes suffisent à stabiliser le cadre.
function cadrer(zone: Boite, points: Point[]): { cadre: Boite; echelle: number } {
  let cadre = zone;
  for (let passe = 0; passe < 4; passe++) {
    const echelle = unitesParPixel(cadre);
    const noms = points.flatMap((p) => [
      boiteNom(p, TAILLE_NOM * echelle),
      ...(p.ville.principale ? [boiteNom(p, TAILLE_NOM_MOBILE * echelle)] : []),
    ]);
    const contenu = unir([zone, ...noms]);
    const marge = MARGE * echelle;
    cadre = [contenu[0] - marge, contenu[1] - marge, contenu[2] + marge, contenu[3] + marge];
  }
  return { cadre, echelle: unitesParPixel(cadre) };
}

const arrondi = (n: number) => Math.round(n * 100) / 100;

export default function CarteZones({ region }: { region?: SlugRegion }) {
  const villes = region ? villesDe(region) : VILLES.filter((v) => v.surCarteGenerale);
  const points: Point[] = villes.map((ville) => {
    const [x, y] = projeter(ville.gps);
    const position = (!region && ville.etiquetteCarteGenerale) || ville.etiquette;
    return { ville, x, y, nom: ville.nomCourt ?? ville.nom, position };
  });

  const codesZone = region ? departementsDe(region).map((d) => d.code) : [...COUVERTS];
  const zone = unir(codesZone.map((code) => TRACE.get(code)!.boite));
  const { cadre, echelle } = cadrer(zone, points);
  const [x0, y0, x1, y1] = cadre.map(arrondi);
  const visibles = TRACES.filter((t) => croise(t.boite, cadre));

  const nomZone = region ? REGIONS.find((r) => r.slug === region)!.nom : "la moitié nord de la France";

  return (
    <svg
      className="carte-nord"
      viewBox={`${x0} ${y0} ${arrondi(x1 - x0)} ${arrondi(y1 - y0)}`}
      style={{ "--u": echelle.toFixed(4) } as CSSProperties}
      role="group"
      aria-label={`Carte des zones d'intervention de SECURIFORM : ${nomZone}`}
    >
      {visibles
        .filter((t) => !COUVERTS.has(t.code))
        .map((t) => (
          <path key={t.code} d={t.d} className="cn-dep" />
        ))}

      {REGIONS.map((r) => {
        const traces = departementsDe(r.slug)
          .map((d) => TRACE.get(d.code)!)
          .filter((t) => croise(t.boite, cadre));
        if (traces.length === 0) return null;
        const chemins = traces.map((t) => <path key={t.code} d={t.d} className="cn-dep cn-couvert" />);
        // Pas de lien vers la page affichée.
        return r.slug === region ? (
          <g key={r.slug} className="cn-region is-active">
            {chemins}
          </g>
        ) : (
          <a
            key={r.slug}
            href={cheminRegion(r)}
            className={region ? "cn-region is-attenue" : "cn-region"}
            aria-label={`Zone ${r.nom}`}
          >
            {chemins}
          </a>
        );
      })}

      <g className="cn-contours" aria-hidden="true">
        {CONTOURS.filter((c) => croise(c.boite, cadre)).map((c, i) => (
          <path key={i} d={c.d} />
        ))}
      </g>

      {points.map((p) => (
        <a
          key={p.ville.slug}
          href={lienVille(p.ville)}
          className={p.ville.principale ? "cn-ville is-principale" : "cn-ville"}
          aria-label={p.ville.page ? `Formations ${aVille(p.ville.nom)}` : p.ville.nom}
        >
          <circle cx={arrondi(p.x)} cy={arrondi(p.y)} r={arrondi(4.2 * echelle)} />
          <text x={arrondi(p.x)} y={arrondi(p.y)} {...PLACEMENT[p.position]}>
            {p.nom}
          </text>
        </a>
      ))}
    </svg>
  );
}
