import type { Metadata } from "next";
import Link from "next/link";
import CarteZones from "@/components/carte-zones";
import FormulaireDevis from "@/components/formulaire-devis";
import { BlocContact, JsonLd, SectionFaq, questionCommuneAbsente } from "@/components/zones-sections";
import { DEPARTEMENTS, REGIONS } from "@/data/zones-intervention";
import {
  CHEMIN_ZONES,
  ORGANISATION,
  URL_SITE,
  ZONE_DESSERVIE,
  cheminRegion,
  departementsDe,
  filAriane,
  lienVille,
  typo,
  villesDu,
} from "@/lib/zones-intervention";

const TITRE = "Zones d'intervention : formations sécurité dans la moitié nord de la France - SECURIFORM";
const DESCRIPTION =
  "SECURIFORM forme vos équipes sur site dans les Hauts-de-France, l'Île-de-France, la Seine-Maritime, l'Eure, la Marne, les Ardennes et l'Aube. Carte et villes desservies.";
const IMAGE = "/image/lentreprise-salle-formation.webp";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: CHEMIN_ZONES },
  openGraph: {
    type: "website",
    siteName: "SECURIFORM",
    locale: "fr_FR",
    url: CHEMIN_ZONES,
    title: TITRE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION, images: [IMAGE] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Formations à la sécurité au travail",
      serviceType: "Formation à la sécurité au travail",
      provider: ORGANISATION,
      areaServed: ZONE_DESSERVIE,
      url: `${URL_SITE}${CHEMIN_ZONES}`,
    },
    {
      "@type": "Service",
      name: "Vérifications Générales Périodiques (VGP)",
      serviceType: "Vérification Générale Périodique d'équipements de levage et de manutention",
      provider: ORGANISATION,
      areaServed: { "@type": "State", name: "Hauts-de-France" },
      url: `${URL_SITE}/vgp`,
    },
    filAriane([
      { nom: "Accueil", chemin: "/" },
      { nom: "Zones d'intervention", chemin: CHEMIN_ZONES },
    ]),
  ],
};

const QUESTIONS = [
  {
    question: "Quelle est la zone d'intervention de SECURIFORM ?",
    reponse:
      "Nos formateurs se déplacent sur toute la moitié nord de la France : dans tous les Hauts-de-France (59, 62, 02, 60, 80), dans toute l'Île-de-France, dans la Marne, les Ardennes et l'Aube (51, 08, 10) ainsi que dans l'Eure et la Seine-Maritime (27, 76).",
  },
  {
    question: "Les formations ont-elles lieu dans nos locaux ?",
    reponse:
      "Oui, nos formateurs se déplacent directement sur vos sites : vos salariés sont formés dans leur environnement de travail, sur des situations proches de leur quotidien.",
  },
  {
    question: "Réalisez-vous les VGP dans toute cette zone ?",
    reponse:
      "Nos VGP sont réalisées principalement dans les Hauts-de-France. Pour vos formations, nous intervenons en revanche dans les 18 départements de notre zone.",
  },
  questionCommuneAbsente,
];

export default function Page() {
  return (
    <>
      <JsonLd donnees={jsonLd} />

      <section className="page-hero" aria-label="Zones d'intervention" style={{ backgroundImage: `url('${IMAGE}')` }}>
        <div className="container page-hero-inner">
          <p className="fil-ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">›</span>
            <span>Zones d&apos;intervention</span>
          </p>
          <h1>Nos zones d&apos;intervention</h1>
          <p>
            Nos formateurs se déplacent sur toute la moitié nord de la France, directement sur vos sites&nbsp;: Hauts-de-France,
            Île-de-France, Normandie et Grand Est.
          </p>
          <a href="#devis" className="btn btn-plein">
            Demander un devis
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="titre-carte">
        <div className="container">
          <div className="section-head reveal">
            <span className="surtitre">La moitié nord de la France</span>
            <h2 id="titre-carte">
              {REGIONS.length} régions, {DEPARTEMENTS.length} départements
            </h2>
            <hr className="trait" />
            <p>Cliquez sur une région ou sur une ville pour découvrir nos formations près de chez vous.</p>
          </div>
          <div className="carte-zone carte-zone-grande reveal">
            <CarteZones />
            <div className="carte-info">
              <nav className="carte-legende" aria-label="Nos régions d'intervention">
                {REGIONS.map((r) => (
                  <Link key={r.slug} className="carte-puce" href={cheminRegion(r)}>
                    {r.nom}
                  </Link>
                ))}
              </nav>
              <ul className="zone-reperes">
                <li>
                  <strong>Formations&nbsp;:</strong> sur vos sites, dans les {DEPARTEMENTS.length} départements de notre zone.
                </li>
                <li>
                  <strong>VGP&nbsp;:</strong> principalement dans les Hauts-de-France.
                </li>
                <li>
                  <strong>Nos locaux&nbsp;:</strong> Villeneuve-d&apos;Ascq, dans la métropole lilloise.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {REGIONS.map((region, i) => (
        <section
          key={region.slug}
          className={i % 2 === 0 ? "section section-alt" : "section"}
          aria-labelledby={`titre-${region.slug}`}
        >
          <div className="container">
            <div className="section-head reveal">
              <span className="surtitre">{departementsDe(region.slug).length} départements</span>
              <h2 id={`titre-${region.slug}`}>
                <Link href={cheminRegion(region)}>{region.nom}</Link>
              </h2>
              <hr className="trait" />
              <p>{typo(region.resume)}</p>
            </div>
            <div className="zone-departements reveal">
              {departementsDe(region.slug).map((d) => (
                <div key={d.code} className="zone-departement">
                  <h3>
                    {d.nom} ({d.code})
                  </h3>
                  <ul className="zone-villes">
                    {villesDu(d.code).map((v) => (
                      <li key={v.slug}>
                        <Link href={lienVille(v)}>{v.nom}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="zone-suite reveal">
              <Link className="btn btn-contour" href={cheminRegion(region)}>
                Nos formations {region.dans}
              </Link>
            </p>
          </div>
        </section>
      ))}

      {/* Les sections alternent fond blanc et fond gris : le formulaire (gris) suit la dernière région (blanche). */}
      <FormulaireDevis
        titre="Demander un devis"
        introduction="Indiquez la ville de votre site : notre équipe vous recontacte dans l'heure pour organiser votre formation."
      />

      <SectionFaq questions={QUESTIONS} />

      <BlocContact />
    </>
  );
}
