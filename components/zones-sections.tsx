import Link from "next/link";
import type { ReactNode } from "react";
import CarteZones from "@/components/carte-zones";
import { DEPARTEMENTS, REGIONS, type QuestionReponse } from "@/data/zones-intervention";
import { menuFormations } from "@/lib/nav";
import { cheminRegion, typo } from "@/lib/zones-intervention";

// Blocs communs aux pages /zones-intervention (générale, régions, villes).

export function JsonLd({ donnees }: { donnees: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />;
}

// Carte générale, avec les régions et les repères à côté. Sur la page des zones
// et sur l'accueil, qui ajoute ses liens en dessous des repères (children).
export function CarteGenerale({ children }: { children?: ReactNode }) {
  return (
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
        {children}
      </div>
    </div>
  );
}

// Les questions deviennent aussi des données structurées FAQPage (components/faq-json-ld.tsx).
export function SectionFaq({ questions, alt = false }: { questions: QuestionReponse[]; alt?: boolean }) {
  return (
    <section className={alt ? "section section-alt" : "section"} aria-labelledby="titre-faq">
      <div className="container">
        <div className="section-head reveal">
          <span className="surtitre">Questions fréquentes</span>
          <h2 id="titre-faq">Vous vous posez des questions&nbsp;?</h2>
          <hr className="trait" />
        </div>
        <div className="faq reveal">
          {questions.map((q) => (
            <details key={q.question} className="faq-item">
              <summary>{typo(q.question)}</summary>
              <p>{typo(q.reponse)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Bloc sombre : toutes les formations, et les VGP là où nous les réalisons. */
export function BlocFormations({ titre, texte, vgp }: { titre: string; texte: string; vgp: boolean }) {
  return (
    <section className="section" aria-labelledby="titre-formations">
      <div className="container">
        <div className="vgp reveal">
          <div>
            <span className="surtitre" style={{ color: "#FF8A8A" }}>
              Formations{vgp ? " et VGP" : ""}
            </span>
            <h2 id="titre-formations">{typo(titre)}</h2>
            <p>{typo(texte)}</p>
            <Link className="btn btn-blanc" href="/#formations">
              Découvrir nos formations
            </Link>
          </div>
          <nav className="vgp-liste" aria-label="Nos formations">
            {menuFormations.map((domaine) => (
              <Link key={domaine.href} href={domaine.href!}>
                {domaine.titre}
              </Link>
            ))}
            {vgp && <Link href="/vgp">Vérifications Générales Périodiques</Link>}
          </nav>
        </div>
      </div>
    </section>
  );
}

export function BlocContact() {
  return (
    <section className="cta" aria-labelledby="titre-contact">
      <div className="container reveal">
        <h2 id="titre-contact">Vous avez une question&nbsp;?</h2>
        <p>Notre équipe vous répond dans l&apos;heure et s&apos;assure de l&apos;adéquation de nos formations aux risques de votre entreprise.</p>
        <a className="cta-tel" href="tel:+33320673490">
          03 20 67 34 90
        </a>
        <div className="cta-actions">
          <Link className="btn btn-blanc" href="/nous-contacter">
            Nous contacter
          </Link>
          <Link className="btn btn-contour" href="/zones-intervention" style={{ borderColor: "#fff", color: "#fff" }}>
            Nos zones d&apos;intervention
          </Link>
        </div>
      </div>
    </section>
  );
}

// --- Questions communes, formulées pour le lieu de la page

export const questionCommuneAbsente: QuestionReponse = {
  question: "Ma commune n'est pas citée : pouvez-vous intervenir ?",
  reponse:
    "Les villes citées ne sont que les principales : nos formateurs interviennent dans toutes les communes des départements couverts. Indiquez-nous l'adresse de votre site dans votre demande de devis.",
};

export function questionDeplacement(lieu: string, communes?: string[]): QuestionReponse {
  return {
    question: `Vos formateurs se déplacent-ils ${lieu} ?`,
    reponse: `Oui. Nos formateurs interviennent directement sur votre site ${lieu}${
      communes?.length ? ` et dans les communes alentour (${communes.slice(0, 4).join(", ")}…)` : ""
    }. Vos salariés sont formés dans leur environnement de travail, sans avoir à se déplacer.`,
  };
}

export function questionVgp(lieu: string, vgp: boolean): QuestionReponse {
  return vgp
    ? {
        question: `Réalisez-vous les VGP ${lieu} ?`,
        reponse: `Oui. Nos vérificateurs contrôlent vos équipements de levage et de manutention ${lieu}, directement sur votre site, et vous remettent un rapport de vérification écrit.`,
      }
    : {
        question: `Réalisez-vous les VGP ${lieu} ?`,
        reponse:
          "Nos VGP sont réalisées principalement dans les Hauts-de-France. Pour un équipement situé dans cette zone, contactez-nous : nous étudierons votre demande.",
      };
}
