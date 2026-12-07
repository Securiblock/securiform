import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CarteZones from "@/components/carte-zones";
import FormulaireDevis from "@/components/formulaire-devis";
import {
  BlocContact,
  BlocFormations,
  JsonLd,
  SectionFaq,
  questionCommuneAbsente,
  questionDeplacement,
  questionVgp,
} from "@/components/zones-sections";
import { REGIONS, type Region } from "@/data/zones-intervention";
import {
  CHEMIN_ZONES,
  ORGANISATION,
  URL_SITE,
  aUnePage,
  aVille,
  cheminRegion,
  cheminVille,
  departementsDe,
  enumerer,
  filAriane,
  trouverRegion,
  typo,
  villesDu,
} from "@/lib/zones-intervention";

type Props = { params: Promise<{ region: string }> };

// Seules les régions de data/zones-intervention.ts existent : toute autre adresse renvoie une 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return REGIONS.map((r) => ({ region: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const region = trouverRegion((await params).region);
  if (!region) return {};
  const chemin = cheminRegion(region);
  return {
    title: region.titreSeo,
    description: region.description,
    alternates: { canonical: chemin },
    openGraph: {
      type: "website",
      siteName: "SECURIFORM",
      locale: "fr_FR",
      url: chemin,
      title: region.titreSeo,
      description: region.description,
      images: [region.image],
    },
    twitter: { card: "summary_large_image", title: region.titreSeo, description: region.description, images: [region.image] },
  };
}

// Région entière (Hauts-de-France, Île-de-France) ou seulement certains de ses départements.
function zoneDesservie(region: Region) {
  const departements = departementsDe(region.slug);
  return region.slug === "hauts-de-france" || region.slug === "ile-de-france"
    ? { "@type": "State", name: region.nom }
    : departements.map((d) => ({ "@type": "AdministrativeArea", name: d.nom }));
}

export default async function Page({ params }: Props) {
  const region = trouverRegion((await params).region);
  if (!region) notFound();

  const departements = departementsDe(region.slug);
  const chemin = cheminRegion(region);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Formations à la sécurité au travail ${region.dans}`,
        serviceType: "Formation à la sécurité au travail",
        provider: ORGANISATION,
        areaServed: zoneDesservie(region),
        url: `${URL_SITE}${chemin}`,
      },
      filAriane([
        { nom: "Accueil", chemin: "/" },
        { nom: "Zones d'intervention", chemin: CHEMIN_ZONES },
        { nom: region.nom, chemin },
      ]),
    ],
  };

  const questions = [
    ...region.faq,
    questionDeplacement(region.dans),
    questionVgp(region.dans, region.vgp),
    questionCommuneAbsente,
  ];

  return (
    <>
      <JsonLd donnees={jsonLd} />

      <section className="page-hero" aria-label={region.titre} style={{ backgroundImage: `url('${region.image}')` }}>
        <div className="container page-hero-inner">
          <p className="fil-ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">›</span>
            <Link href={CHEMIN_ZONES}>Zones d&apos;intervention</Link>
            <span aria-hidden="true">›</span>
            <span>{region.nom}</span>
          </p>
          <h1>{region.titre}</h1>
          <p>{typo(region.accroche)}</p>
          <a href="#devis" className="btn btn-plein">
            Demander un devis
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="titre-presentation">
        <div className="container carte-zone carte-zone-grande">
          <div className="reveal">
            <CarteZones region={region.slug} />
          </div>
          <div className="zone-presentation reveal">
            <span className="surtitre">
              {departements.length} département{departements.length > 1 ? "s" : ""}
            </span>
            <h2 id="titre-presentation">Où intervenons-nous&nbsp;?</h2>
            {region.presentation.map((paragraphe) => (
              <p key={paragraphe}>{typo(paragraphe)}</p>
            ))}
            <nav className="carte-legende" aria-label={`Départements couverts ${region.dans}`}>
              {departements.map((d) => (
                <a key={d.code} className="carte-puce" href={`#departement-${d.code}`}>
                  {d.nom} ({d.code})
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label={`Départements et villes ${region.dans}`}>
        <div className="container">
          {departements.map((d) => (
            <div key={d.code} id={`departement-${d.code}`} className="departement-bloc reveal">
              <h2>
                {d.nom} <span className="departement-code">{d.code}</span>
              </h2>
              <div className="villes-grid">
                {villesDu(d.code).map((ville) => (
                  <article key={ville.slug} id={ville.slug} className="ville-card">
                    <h3>{ville.nom}</h3>
                    <p>{typo(ville.resume)}</p>
                    {aUnePage(ville) && (
                      <Link className="lien" href={cheminVille(ville)}>
                        Nos formations {aVille(ville.nom)}
                      </Link>
                    )}
                  </article>
                ))}
              </div>
              {d.autresCommunes.length > 0 && (
                <p className="autres-communes">
                  <strong>Nous intervenons aussi à&nbsp;:</strong> {enumerer(d.autresCommunes)}, et dans toutes les autres
                  communes du département.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <BlocFormations
        titre={`Nos formations ${region.dans}`}
        texte={
          region.vgp
            ? "Conduite en sécurité, habilitation électrique, secourisme, incendie, travaux en hauteur : toutes nos formations ont lieu sur vos sites, et nos vérificateurs réalisent vos VGP dans toute la région."
            : "Conduite en sécurité, habilitation électrique, secourisme, incendie, travaux en hauteur : toutes nos formations peuvent avoir lieu sur vos sites."
        }
        vgp={region.vgp}
      />

      <FormulaireDevis
        titre={`Votre formation ${region.dans}`}
        introduction="Précisez la ville de votre site : notre équipe vous recontacte dans l'heure pour organiser votre formation."
      />

      <SectionFaq questions={questions} />

      <BlocContact />
    </>
  );
}
