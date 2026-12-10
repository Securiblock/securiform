import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FormulaireDevis from "@/components/formulaire-devis";
import {
  BlocContact,
  JsonLd,
  SectionFaq,
  questionDeplacement,
  questionVgp,
} from "@/components/zones-sections";
import {
  CHEMIN_ZONES,
  FORMATIONS_ZONES,
  ORGANISATION,
  URL_SITE,
  aUnePage,
  aVille,
  cheminRegion,
  cheminVille,
  departement,
  enumerer,
  filAriane,
  regionDe,
  trouverVilleAvecPage,
  typo,
  villesAvecPage,
  villesDe,
  type VilleAvecPage,
} from "@/lib/zones-intervention";

type Props = { params: Promise<{ region: string; ville: string }> };

// Seules les villes qui ont un bloc « page » dans data/zones-intervention.ts existent.
export const dynamicParams = false;

export function generateStaticParams() {
  return villesAvecPage().map((v) => ({ region: regionDe(v).slug, ville: v.slug }));
}

const titreSeo = (ville: VilleAvecPage) =>
  `Formation sécurité au travail ${aVille(ville.nom)} (${ville.departement}) - SECURIFORM`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region, ville: slug } = await params;
  const ville = trouverVilleAvecPage(region, slug);
  if (!ville) return {};
  const chemin = cheminVille(ville);
  const titre = titreSeo(ville);
  const image = FORMATIONS_ZONES[ville.page.formations[0].href].image;
  return {
    title: titre,
    description: ville.page.description,
    alternates: { canonical: chemin },
    openGraph: {
      type: "website",
      siteName: "SECURIFORM",
      locale: "fr_FR",
      url: chemin,
      title: titre,
      description: ville.page.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: titre, description: ville.page.description, images: [image] },
  };
}

export default async function Page({ params }: Props) {
  const { region: slugRegion, ville: slug } = await params;
  const ville = trouverVilleAvecPage(slugRegion, slug);
  if (!ville) notFound();

  const { page } = ville;
  const region = regionDe(ville);
  const dep = departement(ville.departement);
  const chemin = cheminVille(ville);
  const a = aVille(ville.nom);
  const voisines = villesDe(region.slug).filter(aUnePage).filter((v) => v.slug !== ville.slug);
  const image = FORMATIONS_ZONES[page.formations[0].href].image;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Formations à la sécurité au travail ${a}`,
        serviceType: "Formation à la sécurité au travail",
        provider: ORGANISATION,
        areaServed: {
          "@type": "City",
          name: ville.nom,
          geo: { "@type": "GeoCoordinates", latitude: ville.gps[0], longitude: ville.gps[1] },
          containedInPlace: { "@type": "AdministrativeArea", name: dep.nom },
        },
        url: `${URL_SITE}${chemin}`,
      },
      filAriane([
        { nom: "Accueil", chemin: "/" },
        { nom: "Zones d'intervention", chemin: CHEMIN_ZONES },
        { nom: region.nom, chemin: cheminRegion(region) },
        { nom: ville.nom, chemin },
      ]),
    ],
  };

  const questions = [...page.faq, questionDeplacement(a, page.communes), questionVgp(a, region.vgp)];

  return (
    <>
      <JsonLd donnees={jsonLd} />

      <section className="page-hero" aria-label={`Formation sécurité au travail ${a}`} style={{ backgroundImage: `url('${image}')` }}>
        <div className="container page-hero-inner">
          <p className="fil-ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">›</span>
            <Link href={CHEMIN_ZONES}>Zones d&apos;intervention</Link>
            <span aria-hidden="true">›</span>
            <Link href={cheminRegion(region)}>{region.nom}</Link>
            <span aria-hidden="true">›</span>
            <span>{ville.nom}</span>
          </p>
          <h1>Formation sécurité au travail {a}</h1>
          <p>{typo(page.accroche)}</p>
          <a href="#devis" className="btn btn-plein">
            Demander un devis
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="titre-presentation">
        <div className="container presentation">
          <div className="presentation-txt reveal">
            <span className="surtitre">
              {dep.nom} ({dep.code})
            </span>
            <h2 id="titre-presentation">SECURIFORM {a}</h2>
            {page.contexte.map((paragraphe) => (
              <p key={paragraphe}>{typo(paragraphe)}</p>
            ))}
            <a className="btn btn-contour" href="#formations">
              Les formations utiles {a}
            </a>
          </div>
          <aside className="presentation-visuel reveal" aria-label={`SECURIFORM ${a} en bref`}>
            <h3>À retenir</h3>
            <ul className="valeurs">
              <li>
                <span className="puce" aria-hidden="true">✓</span> Formation sur votre site, {a} et alentour
              </li>
              <li>
                <span className="puce" aria-hidden="true">✓</span> Organisme certifié Qualiopi
              </li>
              <li>
                <span className="puce" aria-hidden="true">✓</span> Réponse à votre demande dans l&apos;heure
              </li>
              <li>
                <span className="puce" aria-hidden="true">✓</span>{" "}
                {region.vgp
                  ? "VGP de vos équipements de levage et de manutention"
                  : "VGP : principalement dans les Hauts-de-France"}
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section-alt" id="formations" aria-labelledby="titre-formations">
        <div className="container">
          <div className="section-head reveal">
            <span className="surtitre">Nos formations</span>
            <h2 id="titre-formations">Former vos équipes {a}</h2>
            <hr className="trait" />
            <p>Les formations les plus utiles aux entreprises du secteur. Toutes nos autres formations sont également proposées sur site.</p>
          </div>
          <div className="formations-grid">
            {page.formations.map(({ href, texte }) => {
              const formation = FORMATIONS_ZONES[href];
              return (
                <article key={href} className="formation-card reveal">
                  <div className="formation-photo">
                    <img src={formation.image} alt={formation.titre} loading="lazy" />
                  </div>
                  {/* Espace insécable : « à » ne reste pas seul en fin de ligne. */}
                  <h3>
                    {formation.titre} {a.replace(" ", " ")}
                  </h3>
                  <p>{typo(texte)}</p>
                  <span className="lien">Découvrir</span>
                  <Link className="card-cover" href={href} aria-label={formation.titre} />
                </article>
              );
            })}
          </div>
          <p className="zone-suite reveal">
            <Link className="btn btn-contour" href="/#formations">
              Toutes nos formations
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="titre-communes">
        <div className="container">
          <div className="section-head reveal">
            <span className="surtitre">Autour de {ville.nom}</span>
            <h2 id="titre-communes">Les communes où nous intervenons</h2>
            <hr className="trait" />
            <p>
              Nos formateurs interviennent aussi à {enumerer(page.communes)}, et dans toutes les autres communes du
              département.
            </p>
          </div>
          {voisines.length > 0 && (
            <div className="zone-voisines reveal">
              <h3>Nos autres villes {region.dans}</h3>
              <ul className="zone-villes">
                {voisines.map((v) => (
                  <li key={v.slug}>
                    <Link href={cheminVille(v)}>{v.nom}</Link>
                  </li>
                ))}
              </ul>
              <p>
                <Link href={cheminRegion(region)}>Toute notre zone {region.dans}</Link>
              </p>
            </div>
          )}
        </div>
      </section>

      <FormulaireDevis
        titre={`Votre formation ${a}`}
        introduction={`Précisez l'adresse de votre site ${a} ou alentour : notre équipe vous recontacte dans l'heure.`}
      />

      <SectionFaq questions={questions} />

      <BlocContact />
    </>
  );
}
