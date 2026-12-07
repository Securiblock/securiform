// Zones d'intervention de SECURIFORM : régions, départements et villes des pages
// /zones-intervention. C'est ici qu'on ajoute une ville ou qu'on corrige un texte :
// pages, carte, sitemap, chatbot et plan du site suivent automatiquement.
// (Seule la recherche du site, lib/recherche.ts, se complète à la main.)
//
// Une ville avec un bloc « page » a sa propre page. Sans ce bloc, elle est présentée
// (titre + résumé) uniquement sur la page de sa région.
//
// Important pour le référencement : le texte de chaque page doit rester propre à la
// ville (son tissu économique, ses besoins, ses communes). Des pages qui ne diffèrent
// que par le nom de la ville sont considérées comme des « pages satellites » par Google
// et pénalisées.

import type { FormationZone } from "@/lib/zones-intervention";

export type SlugRegion = "hauts-de-france" | "grand-est" | "normandie" | "ile-de-france";

/** Position de l'étiquette d'une ville par rapport à son point sur la carte. */
export type PositionEtiquette = "gauche" | "droite" | "haut" | "bas";

export type QuestionReponse = { question: string; reponse: string };

export type Region = {
  slug: SlugRegion;
  nom: string;
  /** Tournure utilisée dans les phrases : « dans les Hauts-de-France », « en Normandie »… */
  dans: string;
  /** Image de la bannière de la page de la région. */
  image: string;
  /** Titre principal (H1) de la page de la région. */
  titre: string;
  /** Balise <title> et meta description de la page de la région. */
  titreSeo: string;
  description: string;
  /** Les VGP ne sont réalisées que dans les Hauts-de-France. */
  vgp: boolean;
  /** Texte sous le titre de la page de la région. */
  accroche: string;
  /** Présentation de la région, en tête de sa page. */
  presentation: string[];
  /** Résumé affiché sur la page générale des zones d'intervention. */
  resume: string;
  faq: QuestionReponse[];
};

export type Departement = {
  code: string;
  nom: string;
  region: SlugRegion;
  /** Autres communes desservies, citées sous les villes du département. */
  autresCommunes: string[];
};

export type PageVille = {
  /** Balise meta description de la page de la ville. */
  description: string;
  /** Texte sous le titre de la page. */
  accroche: string;
  /** Le contexte local : tissu économique, risques, besoins en formation. */
  contexte: string[];
  /** Les formations les plus utiles dans cette ville, et pourquoi. */
  formations: { href: FormationZone; texte: string }[];
  /** Communes alentour desservies. */
  communes: string[];
  /** Questions propres à la ville (les questions communes sont ajoutées automatiquement). */
  faq: QuestionReponse[];
};

export type Ville = {
  slug: string;
  nom: string;
  departement: string;
  /** Latitude et longitude du centre-ville : placent la ville sur la carte. */
  gps: [number, number];
  /** Place de l'étiquette sur la carte de la région. */
  etiquette: PositionEtiquette;
  /** Présente sur la carte de la page générale (sinon seulement sur celle de sa région). */
  surCarteGenerale?: boolean;
  /** Place de l'étiquette sur la carte générale, si elle diffère. */
  etiquetteCarteGenerale?: PositionEtiquette;
  /** Nom affiché sur la carte, si le nom complet est trop long. */
  nomCourt?: string;
  /** Étiquette gardée sur mobile (les autres villes n'y gardent que leur point). */
  principale?: boolean;
  /** Présentation en 1 à 2 phrases, sur la page de la région. */
  resume: string;
  page?: PageVille;
};

// ------------------------------------------------------------------ régions

export const REGIONS: Region[] = [
  {
    slug: "hauts-de-france",
    nom: "Hauts-de-France",
    dans: "dans les Hauts-de-France",
    image: "/image/slide-2-caces.webp",
    titre: "Formations sécurité au travail dans les Hauts-de-France",
    titreSeo: "Formation sécurité au travail dans les Hauts-de-France - SECURIFORM",
    description:
      "CACES®, SST, habilitation électrique, incendie, travaux en hauteur et VGP dans le Nord, le Pas-de-Calais, la Somme, l'Oise et l'Aisne : SECURIFORM intervient sur vos sites.",
    vgp: true,
    accroche:
      "Nos locaux sont à Villeneuve-d'Ascq : dans les cinq départements des Hauts-de-France, nos formateurs et nos vérificateurs interviennent directement sur vos sites.",
    presentation: [
      "Les Hauts-de-France sont notre région d'implantation et notre première zone d'intervention. Du littoral dunkerquois au sud de l'Oise, en passant par la métropole lilloise, le bassin minier et la Somme, nous formons les salariés à la sécurité au travail dans leur environnement réel : entrepôts, ateliers, chantiers, bureaux ou établissements recevant du public.",
      "C'est aussi la région où nos vérificateurs réalisent les Vérifications Générales Périodiques (VGP) de vos équipements de levage et de manutention : chariots élévateurs, nacelles, ponts roulants, grues auxiliaires, hayons et accessoires de levage.",
    ],
    resume:
      "Notre région d'implantation : formations sur site et VGP dans les cinq départements, du littoral dunkerquois au sud de l'Oise.",
    faq: [
      {
        question: "Combien de temps faut-il pour organiser une formation ?",
        reponse:
          "Notre équipe répond à votre demande dans l'heure. La date de la session est ensuite fixée avec vous, selon vos contraintes et la disponibilité de nos formateurs, partout dans le Nord, le Pas-de-Calais, la Somme, l'Oise et l'Aisne.",
      },
    ],
  },
  {
    slug: "grand-est",
    nom: "Grand Est",
    dans: "dans la Marne, les Ardennes et l'Aube",
    image: "/image/slide-1-habilitation-electrique.webp",
    titre: "Formations sécurité au travail dans le Grand Est",
    titreSeo: "Formation sécurité au travail dans la Marne, les Ardennes et l'Aube - SECURIFORM",
    description:
      "CACES®, SST, habilitation électrique, incendie et travaux en hauteur à Reims, Charleville-Mézières, Troyes et dans toute la Marne, les Ardennes et l'Aube, sur vos sites.",
    vgp: false,
    accroche:
      "Dans la Marne, les Ardennes et l'Aube, nos formateurs se déplacent sur vos sites pour former vos équipes à la sécurité au travail.",
    presentation: [
      "Dans le Grand Est, SECURIFORM intervient dans les trois départements les plus proches des Hauts-de-France : la Marne, autour de Reims, d'Épernay et de Châlons-en-Champagne ; les Ardennes, de Charleville-Mézières à Sedan ; et l'Aube, autour de Troyes.",
      "Maisons de Champagne, métallurgie, agroalimentaire, textile, logistique : les besoins en formation sont variés. CACES®, habilitation électrique, secourisme, incendie ou travaux en hauteur, nos formations ont lieu directement dans vos locaux. Pour les VGP, nous intervenons principalement dans les Hauts-de-France : contactez-nous pour étudier votre demande.",
    ],
    resume: "La Marne, les Ardennes et l'Aube : champagne, métallurgie, textile et logistique.",
    faq: [
      {
        question: "Intervenez-vous dans tout le Grand Est ?",
        reponse:
          "Notre zone couvre la Marne, les Ardennes et l'Aube. Pour un site situé dans un autre département du Grand Est, n'hésitez pas à nous consulter.",
      },
    ],
  },
  {
    slug: "normandie",
    nom: "Normandie",
    dans: "en Seine-Maritime et dans l'Eure",
    image: "/image/slide-5-travaux-hauteur.webp",
    titre: "Formations sécurité au travail en Normandie",
    titreSeo: "Formation sécurité au travail en Seine-Maritime et dans l'Eure - SECURIFORM",
    description:
      "CACES®, SST, habilitation électrique, incendie et travaux en hauteur à Rouen, au Havre, à Évreux et dans toute la Seine-Maritime et l'Eure, directement sur vos sites.",
    vgp: false,
    accroche:
      "En Seine-Maritime et dans l'Eure, nos formateurs interviennent sur vos sites, de la vallée de la Seine au littoral.",
    presentation: [
      "En Normandie, SECURIFORM couvre la Seine-Maritime et l'Eure, deux départements très industriels le long de la vallée de la Seine : ports du Havre et de Rouen, chimie et énergie, pharmacie, aéronautique et logistique.",
      "Ces activités exposent les salariés à des risques importants : manutention et levage, interventions électriques, travail en hauteur, incendie. Nos formations sont organisées sur votre site pour coller à vos installations. Pour les VGP, nous intervenons principalement dans les Hauts-de-France : contactez-nous pour en parler.",
    ],
    resume: "La Seine-Maritime et l'Eure : ports, chimie, énergie et logistique le long de la Seine.",
    faq: [
      {
        question: "Intervenez-vous dans le Calvados, la Manche ou l'Orne ?",
        reponse:
          "Notre zone couvre la Seine-Maritime et l'Eure. Pour un site situé ailleurs en Normandie, n'hésitez pas à nous consulter.",
      },
    ],
  },
  {
    slug: "ile-de-france",
    nom: "Île-de-France",
    dans: "en Île-de-France",
    image: "/image/slide-3-secourisme.webp",
    titre: "Formations sécurité au travail en Île-de-France",
    titreSeo: "Formation sécurité au travail en Île-de-France - SECURIFORM",
    description:
      "CACES®, SST, habilitation électrique, incendie, évacuation et travaux en hauteur à Paris et dans toute l'Île-de-France : SECURIFORM forme vos équipes dans vos locaux.",
    vgp: false,
    accroche:
      "À Paris et dans les sept autres départements franciliens, nos formateurs se déplacent dans vos bureaux, vos entrepôts et sur vos chantiers.",
    presentation: [
      "SECURIFORM intervient dans toute l'Île-de-France : Paris, la petite couronne (Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne) et la grande couronne (Seine-et-Marne, Yvelines, Essonne, Val-d'Oise).",
      "Sièges sociaux et bureaux, établissements recevant du public, plateformes logistiques autour des aéroports, chantiers : nous adaptons chaque formation à votre activité et l'organisons dans vos locaux. Pour les VGP, nous intervenons principalement dans les Hauts-de-France : contactez-nous pour en parler.",
    ],
    resume: "Paris, petite et grande couronne : bureaux, établissements recevant du public, logistique et chantiers.",
    faq: [
      {
        question: "Pouvez-vous former nos salariés dans nos bureaux à Paris ?",
        reponse:
          "Oui : secourisme, incendie, évacuation, gestes et postures ou habilitation électrique peuvent se dérouler dans vos locaux, à Paris comme dans le reste de l'Île-de-France.",
      },
    ],
  },
];

// ------------------------------------------------------------------ départements

export const DEPARTEMENTS: Departement[] = [
  {
    code: "59",
    nom: "Nord",
    region: "hauts-de-france",
    autresCommunes: ["Roubaix", "Tourcoing", "Villeneuve-d'Ascq", "Armentières", "Hazebrouck", "Denain", "Caudry", "Avesnes-sur-Helpe", "Fourmies"],
  },
  {
    code: "62",
    nom: "Pas-de-Calais",
    region: "hauts-de-france",
    autresCommunes: ["Liévin", "Hénin-Beaumont", "Carvin", "Bruay-la-Buissière", "Berck", "Étaples", "Montreuil-sur-Mer", "Saint-Pol-sur-Ternoise"],
  },
  {
    code: "80",
    nom: "Somme",
    region: "hauts-de-france",
    autresCommunes: ["Péronne", "Albert", "Montdidier", "Doullens", "Ham", "Friville-Escarbotin"],
  },
  {
    code: "60",
    nom: "Oise",
    region: "hauts-de-france",
    autresCommunes: ["Senlis", "Chantilly", "Noyon", "Clermont", "Méru", "Crépy-en-Valois", "Nogent-sur-Oise", "Pont-Sainte-Maxence"],
  },
  {
    code: "02",
    nom: "Aisne",
    region: "hauts-de-france",
    autresCommunes: ["Château-Thierry", "Chauny", "Tergnier", "Hirson", "Guise", "Villers-Cotterêts", "Bohain-en-Vermandois"],
  },
  {
    code: "51",
    nom: "Marne",
    region: "grand-est",
    autresCommunes: ["Vitry-le-François", "Sézanne", "Sainte-Menehould", "Tinqueux", "Bezannes"],
  },
  {
    code: "08",
    nom: "Ardennes",
    region: "grand-est",
    autresCommunes: ["Rethel", "Givet", "Revin", "Nouzonville", "Bogny-sur-Meuse"],
  },
  {
    code: "10",
    nom: "Aube",
    region: "grand-est",
    autresCommunes: ["Romilly-sur-Seine", "Nogent-sur-Seine", "Bar-sur-Aube", "La Chapelle-Saint-Luc", "Saint-André-les-Vergers"],
  },
  {
    code: "76",
    nom: "Seine-Maritime",
    region: "normandie",
    autresCommunes: ["Fécamp", "Elbeuf", "Yvetot", "Bolbec", "Lillebonne", "Barentin", "Saint-Étienne-du-Rouvray", "Eu", "Le Tréport"],
  },
  {
    code: "27",
    nom: "Eure",
    region: "normandie",
    autresCommunes: ["Louviers", "Val-de-Reuil", "Bernay", "Pont-Audemer", "Gisors", "Les Andelys", "Gaillon"],
  },
  { code: "75", nom: "Paris", region: "ile-de-france", autresCommunes: [] },
  {
    code: "92",
    nom: "Hauts-de-Seine",
    region: "ile-de-france",
    autresCommunes: ["Boulogne-Billancourt", "Courbevoie", "Puteaux", "Gennevilliers", "Colombes", "Issy-les-Moulineaux", "Rueil-Malmaison"],
  },
  {
    code: "93",
    nom: "Seine-Saint-Denis",
    region: "ile-de-france",
    autresCommunes: ["Bobigny", "Montreuil", "Aubervilliers", "Saint-Ouen-sur-Seine", "Aulnay-sous-Bois", "Noisy-le-Grand"],
  },
  {
    code: "94",
    nom: "Val-de-Marne",
    region: "ile-de-france",
    autresCommunes: ["Rungis", "Vitry-sur-Seine", "Ivry-sur-Seine", "Orly", "Champigny-sur-Marne", "Bonneuil-sur-Marne"],
  },
  {
    code: "95",
    nom: "Val-d'Oise",
    region: "ile-de-france",
    autresCommunes: ["Pontoise", "Saint-Ouen-l'Aumône", "Argenteuil", "Roissy-en-France", "Gonesse", "Sarcelles"],
  },
  {
    code: "77",
    nom: "Seine-et-Marne",
    region: "ile-de-france",
    autresCommunes: ["Meaux", "Chelles", "Serris", "Bussy-Saint-Georges", "Lieusaint", "Fontainebleau", "Provins"],
  },
  {
    code: "78",
    nom: "Yvelines",
    region: "ile-de-france",
    autresCommunes: ["Saint-Germain-en-Laye", "Poissy", "Les Mureaux", "Mantes-la-Jolie", "Guyancourt", "Rambouillet"],
  },
  {
    code: "91",
    nom: "Essonne",
    region: "ile-de-france",
    autresCommunes: ["Massy", "Palaiseau", "Les Ulis", "Corbeil-Essonnes", "Savigny-sur-Orge", "Étampes"],
  },
];

// ------------------------------------------------------------------ villes

export const VILLES: Ville[] = [
  // --- Nord (59)
  {
    slug: "lille",
    nom: "Lille",
    departement: "59",
    gps: [50.6292, 3.0573],
    etiquette: "droite",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Nos locaux sont à Villeneuve-d'Ascq, au cœur de la métropole : formations sur site et VGP dans toutes ses communes, de Roubaix et Tourcoing à Seclin et Armentières.",
    page: {
      description:
        "Formations CACES®, SST, habilitation électrique et incendie à Lille et dans toute la métropole, sur vos sites. VGP de vos équipements. Locaux à Villeneuve-d'Ascq.",
      accroche:
        "Nos locaux sont à Villeneuve-d'Ascq : dans toute la métropole lilloise, nos formateurs et nos vérificateurs interviennent directement sur vos sites, des entrepôts de Lesquin aux ateliers de Roubaix et Tourcoing.",
      contexte: [
        "La Métropole Européenne de Lille réunit 95 communes et concentre une grande partie de l'activité économique de la région : sièges sociaux et bureaux autour d'Euralille, commerce, enseignement et santé, mais aussi un tissu industriel et logistique dense, du port fluvial de Lille aux plateformes de Lesquin et de Seclin.",
        "Cette diversité se retrouve dans les besoins en formation : CACES® pour les caristes des entrepôts, habilitation électrique pour les équipes de maintenance, secourisme, incendie et évacuation pour les bureaux et les établissements recevant du public. Notre proximité facilite l'organisation des sessions et des VGP sur votre site.",
      ],
      formations: [
        { href: "/caces-R489A", texte: "Pour les caristes des entrepôts et des plateformes logistiques de la métropole." },
        { href: "/habilitation-electrique", texte: "Pour les équipes techniques et de maintenance des sites industriels et tertiaires." },
        { href: "/secourisme", texte: "Pour disposer de sauveteurs secouristes du travail dans vos bureaux, ateliers et commerces." },
        { href: "/vgp", texte: "Nos vérificateurs réalisent les VGP de vos chariots, nacelles et ponts roulants dans toute la métropole." },
      ],
      communes: ["Roubaix", "Tourcoing", "Villeneuve-d'Ascq", "Marcq-en-Barœul", "Lambersart", "Wasquehal", "Croix", "Wattrelos", "Lesquin", "Seclin", "Armentières", "Haubourdin"],
      faq: [
        {
          question: "Où se trouvent vos locaux ?",
          reponse:
            "Nos locaux sont situés 17 rue du Carillon à Villeneuve-d'Ascq, au cœur de la métropole lilloise. Nos formateurs et vérificateurs en partent pour intervenir directement sur vos sites.",
        },
      ],
    },
  },
  {
    slug: "dunkerque",
    nom: "Dunkerque",
    departement: "59",
    gps: [51.0344, 2.3768],
    etiquette: "droite",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Port, sidérurgie, énergie et chimie : le littoral dunkerquois concentre des sites industriels où formations sécurité et VGP sont incontournables.",
    page: {
      description:
        "Formations sécurité à Dunkerque et sur le littoral : CACES® ponts roulants et chariots, habilitation électrique, équipiers de première intervention. VGP sur site.",
      accroche:
        "Port, sidérurgie, énergie, chimie : à Dunkerque, nos formateurs et nos vérificateurs interviennent sur des sites industriels où la sécurité est une priorité de chaque instant.",
      contexte: [
        "Le Grand Port Maritime de Dunkerque, l'un des premiers ports de France, est le moteur d'une des plus grandes zones industrielles du pays : sidérurgie, métallurgie, chimie, agroalimentaire et production d'énergie, avec la centrale nucléaire de Gravelines à proximité. Plusieurs sites sont classés Seveso, et de nouveaux projets industriels, notamment autour des batteries électriques, s'y installent.",
        "Sur ces sites, la manutention lourde, le levage, le travail en hauteur et les risques électriques font partie du quotidien. Les formations à la conduite des engins de levage et de manutention, les habilitations électriques et la formation d'équipiers de première intervention y sont essentielles, tout comme les VGP des équipements.",
      ],
      formations: [
        { href: "/caces-R484A", texte: "Ponts roulants et portiques, très présents dans les ateliers sidérurgiques et métallurgiques." },
        { href: "/caces-R489A", texte: "Pour les chariots de manutention des zones portuaires et des entrepôts." },
        { href: "/habilitation-electrique", texte: "Pour intervenir en sécurité sur ou à proximité des installations électriques." },
        { href: "/equipier-premiere-intervention", texte: "Pour former des équipiers capables d'agir dès les premières minutes d'un départ de feu." },
      ],
      communes: ["Grande-Synthe", "Coudekerque-Branche", "Gravelines", "Loon-Plage", "Bourbourg", "Leffrinckoucke", "Bergues", "Wormhout"],
      faq: [
        {
          question: "Pouvez-vous former nos équipes sur notre site industriel ?",
          reponse:
            "Oui. Nos formateurs se déplacent sur votre site à Dunkerque ou sur le littoral, ce qui permet de former vos salariés dans leur environnement de travail. Les exercices pratiques sont adaptés à vos installations et à vos consignes de sécurité.",
        },
      ],
    },
  },
  {
    slug: "valenciennes",
    nom: "Valenciennes",
    departement: "59",
    gps: [50.357, 3.5235],
    etiquette: "droite",
    surCarteGenerale: true,
    resume:
      "Automobile et ferroviaire font la réputation du Valenciennois, qui compte aussi de nombreuses entreprises de métallurgie, de maintenance et de logistique.",
    page: {
      description:
        "Formations sécurité dans le Valenciennois : CACES® ponts roulants et nacelles, habilitation électrique, secourisme, sur vos sites. VGP de vos ponts roulants et engins.",
      accroche:
        "Industrie automobile, ferroviaire, métallurgie : dans le Valenciennois, nos formateurs et nos vérificateurs interviennent directement dans vos ateliers et sur vos chantiers.",
      contexte: [
        "Le Valenciennois est l'un des grands territoires industriels des Hauts-de-France. On y construit des automobiles, à Onnaing et à Hordain, et du matériel ferroviaire, avec tout autour un réseau de sous-traitants, d'entreprises de maintenance et de logisticiens.",
        "Ponts roulants, nacelles, chariots, interventions électriques : ces activités exposent les salariés à des risques que les formations CACES® et l'habilitation électrique permettent de maîtriser, tandis que les VGP garantissent la conformité des équipements.",
      ],
      formations: [
        { href: "/caces-R484A", texte: "Pour les ponts roulants et portiques des ateliers industriels." },
        { href: "/caces-R486B", texte: "Pour les nacelles utilisées en maintenance et sur les chantiers." },
        { href: "/habilitation-electrique", texte: "Pour les équipes de production et de maintenance." },
        { href: "/vgp-ponts-roulants", texte: "Vérification annuelle de vos ponts roulants, sur votre site." },
      ],
      communes: ["Anzin", "Saint-Saulve", "Marly", "Onnaing", "Petite-Forêt", "Trith-Saint-Léger", "Raismes", "Denain", "Condé-sur-l'Escaut"],
      faq: [
        {
          question: "Pouvez-vous former nos conducteurs de ponts roulants sur nos installations ?",
          reponse:
            "Oui, lorsque vos installations le permettent, la formation a lieu sur votre site et sur vos équipements : vos salariés s'exercent dans leurs conditions réelles de travail. Nos vérificateurs peuvent aussi réaliser la VGP de ces ponts roulants.",
        },
      ],
    },
  },
  {
    slug: "douai",
    nom: "Douai",
    departement: "59",
    gps: [50.3714, 3.08],
    etiquette: "haut",
    surCarteGenerale: true,
    resume:
      "Berceau de l'automobile régionale, le Douaisis se tourne vers la voiture électrique et les batteries, entouré de sous-traitants et de logisticiens.",
    page: {
      description:
        "Formations sécurité dans le Douaisis : habilitation électrique, CACES® chariots et ponts roulants, recyclage SST, sur vos sites. VGP de vos équipements de levage.",
      accroche:
        "Automobile, batteries, logistique : dans le Douaisis, nous formons vos équipes à la sécurité sur vos sites et réalisons les VGP de vos équipements de levage et de manutention.",
      contexte: [
        "Le Douaisis est l'un des grands pôles automobiles des Hauts-de-France : l'usine Renault de Douai y produit des véhicules électriques et une usine de batteries s'est implantée à Lambres-lez-Douai. Autour de ces sites, de nombreux sous-traitants, transporteurs et logisticiens travaillent en flux tendu.",
        "Lignes de production, maintenance d'équipements électriques, approvisionnement des lignes en chariots : les besoins en habilitation électrique, en CACES® et en secourisme y sont permanents.",
      ],
      formations: [
        { href: "/habilitation-electricien", texte: "Pour les techniciens de maintenance qui interviennent sur les équipements électriques." },
        { href: "/caces-R489A", texte: "Pour l'approvisionnement des lignes de production et la logistique." },
        { href: "/caces-R484A", texte: "Pour les ponts roulants des ateliers de production." },
        { href: "/sst-mac", texte: "Pour maintenir les compétences de vos sauveteurs secouristes tous les 24 mois." },
      ],
      communes: ["Sin-le-Noble", "Waziers", "Cuincy", "Lambres-lez-Douai", "Guesnain", "Flers-en-Escrebieux", "Somain", "Aniche"],
      faq: [
        {
          question: "Formez-vous aussi les sous-traitants et les petites entreprises ?",
          reponse:
            "Oui, nos formations s'adressent à toutes les entreprises du Douaisis, quelle que soit leur taille : constructeurs, sous-traitants, transporteurs ou logisticiens. Nous intervenons directement sur votre site.",
        },
      ],
    },
  },
  {
    slug: "maubeuge",
    nom: "Maubeuge",
    departement: "59",
    gps: [50.2775, 3.9734],
    etiquette: "droite",
    resume:
      "Dans le bassin de la Sambre, Maubeuge est connue pour son usine automobile et sa tradition métallurgique : CACES®, habilitation électrique et secourisme y répondent aux besoins des ateliers.",
  },
  {
    slug: "cambrai",
    nom: "Cambrai",
    departement: "59",
    gps: [50.176, 3.2345],
    etiquette: "droite",
    resume:
      "Desservi par l'A2 et l'A26, le Cambrésis vit de l'agroalimentaire et de la logistique, avec notamment le parc E-Valley installé sur l'ancienne base aérienne.",
  },

  // --- Pas-de-Calais (62)
  {
    slug: "arras",
    nom: "Arras",
    departement: "62",
    gps: [50.291, 2.7775],
    etiquette: "gauche",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Préfecture du Pas-de-Calais, Arras associe administrations, agroalimentaire et zones logistiques au croisement de l'A1 et de l'A26.",
    page: {
      description:
        "Formations sécurité à Arras et dans l'Arrageois : SST, évacuation, CACES®, habilitation électrique, sur vos sites. VGP de vos équipements dans tout le Pas-de-Calais.",
      accroche:
        "Administrations, agroalimentaire, logistique : à Arras et dans l'Arrageois, nous formons vos équipes à la sécurité sur vos sites et réalisons les VGP de vos équipements.",
      contexte: [
        "Préfecture du Pas-de-Calais, Arras concentre de nombreux services publics et établissements tertiaires. Sa position au croisement de l'A1 et de l'A26 en fait aussi une base logistique, avec des zones d'activités comme Artoipole, et un pôle agroalimentaire tourné vers les productions agricoles de l'Artois.",
        "Les besoins sont donc variés : secourisme, évacuation et incendie pour les établissements tertiaires et recevant du public, CACES® et gestes et postures pour les entrepôts et les usines, habilitation électrique pour les services techniques.",
      ],
      formations: [
        { href: "/evacuation", texte: "Pour organiser l'évacuation des bureaux et des établissements recevant du public." },
        { href: "/sst-initiale", texte: "Pour former des sauveteurs secouristes du travail dans vos équipes." },
        { href: "/caces-R489A", texte: "Pour les caristes des plateformes logistiques de l'Arrageois." },
        { href: "/habilitation-non-electricien", texte: "Pour le personnel qui travaille à proximité d'installations électriques sans être électricien." },
      ],
      communes: ["Saint-Laurent-Blangy", "Achicourt", "Beaurains", "Dainville", "Saint-Nicolas", "Tilloy-lès-Mofflaines", "Monchy-le-Preux"],
      faq: [
        {
          question: "Formez-vous le personnel des administrations et des collectivités ?",
          reponse:
            "Oui : secourisme, incendie, évacuation ou habilitation électrique concernent aussi les services publics. La formation a lieu dans vos locaux, à Arras ou dans les communes alentour.",
        },
      ],
    },
  },
  {
    slug: "lens",
    nom: "Lens",
    departement: "62",
    gps: [50.432, 2.8333],
    etiquette: "gauche",
    surCarteGenerale: true,
    resume:
      "Au cœur de l'ancien bassin minier, Lens et Liévin accueillent aujourd'hui logistique, industrie et services, près de la plateforme multimodale Delta 3 de Dourges.",
    page: {
      description:
        "Formations sécurité à Lens, Liévin et Hénin-Beaumont : CACES® chariots et gerbeurs, gestes et postures, secourisme, sur vos sites. VGP de vos chariots élévateurs.",
      accroche:
        "Logistique, industrie, commerce : à Lens, Liévin et dans tout l'ancien bassin minier, nos formateurs se déplacent sur vos sites.",
      contexte: [
        "Ancienne capitale du bassin minier, l'agglomération de Lens-Liévin s'est reconvertie vers la logistique, l'industrie et les services. La plateforme multimodale Delta 3 de Dourges, les zones d'activités le long de l'A21 et la proximité de l'A1 en font un territoire où entrepôts et centres de distribution se sont multipliés.",
        "Dans ces entrepôts, la conduite de chariots et de gerbeurs, la préparation de commandes et la manutention manuelle sont au cœur du travail. Nous proposons sur place les formations CACES®, gestes et postures et secourisme, et nos vérificateurs assurent les VGP des engins.",
      ],
      formations: [
        { href: "/caces-R489A", texte: "La formation de base des caristes en entrepôt." },
        { href: "/caces-R485A", texte: "Pour les gerbeurs utilisés en préparation de commandes." },
        { href: "/gestes-postures", texte: "Pour réduire les risques liés aux manutentions répétées." },
        { href: "/vgp-chariots-elevateurs", texte: "Vérification de vos chariots tous les 6 mois, sur votre site." },
      ],
      communes: ["Liévin", "Avion", "Hénin-Beaumont", "Harnes", "Loison-sous-Lens", "Sallaumines", "Bully-les-Mines", "Dourges", "Carvin"],
      faq: [
        {
          question: "Intervenez-vous sur la plateforme Delta 3 et à Hénin-Beaumont ?",
          reponse:
            "Oui, nos formateurs et nos vérificateurs se déplacent dans tout le secteur de Lens-Liévin et d'Hénin-Carvin, y compris sur la plateforme Delta 3 à Dourges.",
        },
      ],
    },
  },
  {
    slug: "calais",
    nom: "Calais",
    departement: "62",
    gps: [50.9513, 1.8587],
    etiquette: "gauche",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Premier port de passagers de France et terminal du tunnel sous la Manche, le Calaisis vit du transport, de la logistique et de l'industrie.",
    page: {
      description:
        "Formations sécurité à Calais et dans le Calaisis : CACES® chariots, gestes et postures, secourisme, sur vos sites. VGP de vos hayons élévateurs et engins de manutention.",
      accroche:
        "Transport transmanche, logistique, industrie : à Calais et dans le Calaisis, nous formons vos équipes à la sécurité directement sur vos sites et réalisons les VGP de vos équipements.",
      contexte: [
        "Avec son port, le premier de France pour le trafic de passagers, et le terminal du tunnel sous la Manche à Coquelles, le Calaisis est un carrefour du transport entre le continent et le Royaume-Uni. Transporteurs routiers, plateformes logistiques, entreprises de maintenance et industries se partagent le territoire, aux côtés de savoir-faire historiques comme la dentelle.",
        "Chargement, déchargement et stockage de marchandises exposent les salariés aux risques liés aux engins de manutention, aux hayons et aux quais. Les formations CACES®, gestes et postures et secourisme répondent directement à ces besoins.",
      ],
      formations: [
        { href: "/caces-R489A", texte: "Pour les caristes des entrepôts et des quais de chargement." },
        { href: "/gestes-postures", texte: "Pour limiter les troubles musculo-squelettiques liés à la manutention manuelle." },
        { href: "/vgp-hayons-elevateurs", texte: "Les hayons des véhicules de livraison et de transport se vérifient tous les 6 mois." },
        { href: "/secourisme", texte: "Pour disposer de sauveteurs secouristes du travail dans chaque équipe." },
      ],
      communes: ["Coquelles", "Marck", "Coulogne", "Sangatte", "Guînes", "Ardres", "Oye-Plage"],
      faq: [
        {
          question: "Réalisez-vous les VGP des hayons élévateurs de nos véhicules ?",
          reponse:
            "Oui, nos vérificateurs interviennent à Calais et dans le Calaisis pour les VGP des hayons élévateurs, des chariots et des autres équipements de levage. La vérification a lieu sur votre site, ce qui limite l'immobilisation de vos véhicules.",
        },
      ],
    },
  },
  {
    slug: "boulogne-sur-mer",
    nom: "Boulogne-sur-Mer",
    departement: "62",
    gps: [50.7264, 1.6147],
    etiquette: "gauche",
    surCarteGenerale: true,
    resume:
      "Premier port de pêche français, Boulogne-sur-Mer abrite avec Capécure l'un des plus grands centres européens de transformation des produits de la mer.",
    page: {
      description:
        "Formations sécurité à Boulogne-sur-Mer et à Capécure : gestes et postures, CACES® gerbeurs et chariots, incendie, sur vos sites. VGP de vos équipements de manutention.",
      accroche:
        "Pêche, transformation des produits de la mer, logistique du froid : à Boulogne-sur-Mer, nos formateurs interviennent dans vos ateliers, vos entrepôts et sur vos quais.",
      contexte: [
        "Premier port de pêche de France, Boulogne-sur-Mer s'appuie sur la zone de Capécure, l'un des plus grands centres européens de transformation et de commercialisation des produits de la mer. Autour de cette filière gravitent des entreprises de logistique du froid, de transport, de maintenance et d'emballage.",
        "Sols humides, chambres froides, gestes répétitifs et manutention de charges : ces environnements demandent des formations adaptées. Gestes et postures, CACES® pour les chariots et les gerbeurs, secourisme et incendie sont les plus utiles dans ce type d'entreprise.",
      ],
      formations: [
        { href: "/gestes-postures", texte: "Pour prévenir les troubles musculo-squelettiques sur les lignes de transformation." },
        { href: "/caces-R485A", texte: "Les gerbeurs à conducteur accompagnant, très utilisés en chambre froide et en préparation de commandes." },
        { href: "/caces-R489A", texte: "Pour les chariots de manutention des entrepôts et des quais." },
        { href: "/manipulation-extincteurs", texte: "Pour que chaque salarié sache réagir face à un début d'incendie." },
      ],
      communes: ["Outreau", "Le Portel", "Saint-Martin-Boulogne", "Saint-Léonard", "Wimereux", "Desvres", "Marquise"],
      faq: [
        {
          question: "Intervenez-vous sur la zone de Capécure ?",
          reponse:
            "Oui. Nos formateurs se déplacent dans les entreprises de Capécure et de toute l'agglomération boulonnaise : la formation a lieu sur votre site, avec vos propres équipements quand c'est possible.",
        },
      ],
    },
  },
  {
    slug: "bethune",
    nom: "Béthune",
    departement: "62",
    gps: [50.5303, 2.6408],
    etiquette: "gauche",
    resume:
      "Entre agroalimentaire, logistique et anciennes cités minières, le Béthunois et le Bruaysis comptent de nombreuses PME, que nous formons sur site au CACES®, au SST et à l'habilitation électrique.",
  },
  {
    slug: "saint-omer",
    nom: "Saint-Omer",
    departement: "62",
    gps: [50.75, 2.252],
    etiquette: "droite",
    resume:
      "Verrerie, agroalimentaire et logistique font de l'Audomarois un territoire industriel actif, où les formations CACES®, incendie et secourisme répondent aux besoins des usines.",
  },

  // --- Somme (80)
  {
    slug: "amiens",
    nom: "Amiens",
    departement: "80",
    gps: [49.8941, 2.2958],
    etiquette: "droite",
    etiquetteCarteGenerale: "gauche",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Préfecture de la Somme et plus grande ville de l'ancienne Picardie, Amiens réunit industrie, logistique, santé et enseignement supérieur.",
    page: {
      description:
        "Formations sécurité à Amiens et dans la Somme : SST, évacuation, CACES®, gestes et postures, sur vos sites. VGP de vos équipements de levage et de manutention.",
      accroche:
        "Industrie, logistique, santé, enseignement : à Amiens et dans la Somme, SECURIFORM forme vos équipes à la sécurité au travail directement sur vos sites.",
      contexte: [
        "Préfecture de la Somme et ancienne capitale régionale de la Picardie, Amiens est un pôle d'emploi majeur : sites industriels, plateformes logistiques aux portes de la ville, centre hospitalier universitaire et université.",
        "Établissements de santé, entrepôts et sites de production n'ont pas les mêmes besoins : secourisme et évacuation pour les uns, CACES® et gestes et postures pour les autres, habilitation électrique pour les services techniques. Nous construisons la formation avec vous pour qu'elle corresponde à vos risques.",
      ],
      formations: [
        { href: "/secourisme", texte: "Pour former des sauveteurs secouristes du travail dans vos équipes." },
        { href: "/evacuation", texte: "Pour préparer l'évacuation de vos locaux et de vos établissements recevant du public." },
        { href: "/caces-R489A", texte: "Pour les caristes des plateformes logistiques de l'agglomération." },
        { href: "/gestes-postures", texte: "Pour prévenir les troubles musculo-squelettiques, en atelier comme en établissement de santé." },
      ],
      communes: ["Boves", "Longueau", "Camon", "Rivery", "Salouël", "Dury", "Saleux", "Glisy", "Pont-de-Metz"],
      faq: [
        {
          question: "Intervenez-vous dans toute la Somme ?",
          reponse:
            "Oui. Au-delà d'Amiens Métropole, nos formateurs se déplacent dans toute la Somme, d'Abbeville à Péronne et Albert, jusqu'en Baie de Somme.",
        },
      ],
    },
  },
  {
    slug: "abbeville",
    nom: "Abbeville",
    departement: "80",
    gps: [50.1054, 1.8357],
    etiquette: "gauche",
    resume:
      "Porte de la Baie de Somme, Abbeville rassemble des entreprises agroalimentaires, industrielles et de services, que nous accompagnons sur site pour leurs formations et leurs VGP.",
  },

  // --- Oise (60)
  {
    slug: "beauvais",
    nom: "Beauvais",
    departement: "60",
    gps: [49.4295, 2.0807],
    etiquette: "gauche",
    surCarteGenerale: true,
    resume:
      "Préfecture de l'Oise, Beauvais allie un tissu industriel solide, notamment dans le machinisme agricole, à l'activité de son aéroport.",
    page: {
      description:
        "Formations sécurité à Beauvais et dans l'ouest de l'Oise : CACES® ponts roulants et chariots, habilitation électrique, SST, sur vos sites. VGP de vos équipements.",
      accroche:
        "Industrie, agroalimentaire, aéroport : à Beauvais et dans l'ouest de l'Oise, nos formateurs interviennent sur vos sites.",
      contexte: [
        "Préfecture de l'Oise, Beauvais accueille une importante production de tracteurs agricoles et un réseau d'entreprises industrielles et agroalimentaires. L'aéroport de Beauvais-Tillé génère de son côté une activité de transport, de logistique et de services.",
        "Lignes d'assemblage, levage de pièces lourdes, maintenance électrique, chariots en entrepôt : les besoins vont du CACES® à l'habilitation électrique, en passant par le secourisme.",
      ],
      formations: [
        { href: "/caces-R484A", texte: "Pour le levage de pièces lourdes avec ponts roulants et portiques." },
        { href: "/caces-R489A", texte: "Pour les caristes des ateliers et des entrepôts." },
        { href: "/habilitation-electricien", texte: "Pour les électriciens et les techniciens de maintenance." },
        { href: "/sst-initiale", texte: "Pour former vos sauveteurs secouristes du travail." },
      ],
      communes: ["Allonne", "Tillé", "Goincourt", "Auneuil", "Noailles", "Méru", "Grandvilliers"],
      faq: [
        {
          question: "Intervenez-vous aussi dans le sud et l'est de l'Oise ?",
          reponse:
            "Oui : Beauvais, Méru, Chambly, Creil, Senlis ou Compiègne, nos formateurs se déplacent dans tout le département de l'Oise, et nos vérificateurs y réalisent les VGP.",
        },
      ],
    },
  },
  {
    slug: "compiegne",
    nom: "Compiègne",
    departement: "60",
    gps: [49.4179, 2.8261],
    etiquette: "gauche",
    etiquetteCarteGenerale: "droite",
    surCarteGenerale: true,
    resume:
      "Tissu industriel diversifié, zones d'activités le long de l'Oise et Université de technologie : l'agglomération de Compiègne est l'un des pôles économiques de l'Oise.",
    page: {
      description:
        "Formations sécurité à Compiègne et dans l'est de l'Oise : habilitation électrique, incendie, CACES®, travaux en hauteur, sur vos sites. VGP de vos équipements.",
      accroche:
        "Industrie, logistique, recherche : à Compiègne et dans l'est de l'Oise, nous formons vos équipes à la sécurité et réalisons les VGP de vos équipements.",
      contexte: [
        "L'agglomération de Compiègne s'appuie sur un tissu industriel diversifié, des zones d'activités réparties le long de l'Oise et un accès rapide à l'A1 et à l'Île-de-France. L'Université de technologie de Compiègne et ses laboratoires y attirent aussi des entreprises innovantes.",
        "Laboratoires, ateliers de production, entrepôts : chaque environnement a ses risques. Habilitation électrique, incendie, secourisme ou CACES®, nous adaptons la formation à votre activité et l'organisons sur votre site.",
      ],
      formations: [
        { href: "/habilitation-non-electricien", texte: "Pour le personnel de laboratoire ou de production qui travaille à proximité d'installations électriques." },
        { href: "/incendie-evacuation", texte: "Pour que chacun sache réagir en cas d'incendie et évacuer les locaux." },
        { href: "/caces-R489A", texte: "Pour les caristes des sites industriels et logistiques." },
        { href: "/travaux-en-hauteur", texte: "Pour les interventions en hauteur avec harnais antichute." },
      ],
      communes: ["Margny-lès-Compiègne", "Venette", "Lacroix-Saint-Ouen", "Jaux", "Clairoix", "Choisy-au-Bac", "Noyon", "Pont-Sainte-Maxence"],
      faq: [
        {
          question: "Intervenez-vous à Noyon et à Pont-Sainte-Maxence ?",
          reponse:
            "Oui, nos formateurs se déplacent dans tout l'est de l'Oise, de Noyon à Pont-Sainte-Maxence, et jusqu'à Creil et Senlis.",
        },
      ],
    },
  },
  {
    slug: "creil",
    nom: "Creil",
    departement: "60",
    gps: [49.2597, 2.475],
    etiquette: "droite",
    resume:
      "Bassin industriel historique du sud de l'Oise, l'agglomération Creil Sud Oise mêle industrie, logistique et services, à proximité de l'Île-de-France et de l'aéroport de Roissy.",
  },

  // --- Aisne (02)
  {
    slug: "saint-quentin",
    nom: "Saint-Quentin",
    departement: "02",
    gps: [49.8465, 3.2876],
    etiquette: "droite",
    surCarteGenerale: true,
    resume:
      "Première ville de l'Aisne, Saint-Quentin est un carrefour autoroutier (A26 et A29) qui attire industries et plateformes logistiques.",
    page: {
      description:
        "Formations sécurité à Saint-Quentin et dans l'Aisne : CACES® chariots et nacelles, habilitation électrique, secourisme, sur vos sites. VGP de vos chariots élévateurs.",
      accroche:
        "Industrie, agroalimentaire, logistique : à Saint-Quentin et dans le nord de l'Aisne, nos formateurs et nos vérificateurs interviennent sur vos sites.",
      contexte: [
        "Première ville de l'Aisne, Saint-Quentin se trouve au croisement de l'A26 et de l'A29, entre Paris, Lille et Reims. Cette position attire des plateformes logistiques et des industries, notamment agroalimentaires, qui transforment les productions agricoles de la région.",
        "Entrepôts, silos, ateliers de production : la manutention, le levage et les risques électriques y sont présents au quotidien. Les formations CACES®, habilitation électrique et secourisme, ainsi que les VGP de vos équipements, répondent à ces enjeux.",
      ],
      formations: [
        { href: "/caces-R489A", texte: "Pour les caristes des plateformes logistiques et des entrepôts." },
        { href: "/caces-R486B", texte: "Pour les nacelles utilisées en maintenance de bâtiments et d'installations." },
        { href: "/habilitation-electrique", texte: "Pour vos équipes de production et de maintenance." },
        { href: "/vgp-chariots-elevateurs", texte: "Vérification de vos chariots tous les 6 mois, sur votre site." },
      ],
      communes: ["Gauchy", "Harly", "Fayet", "Rouvroy", "Omissy", "Bohain-en-Vermandois", "Guise"],
      faq: [
        {
          question: "Intervenez-vous dans toute l'Aisne ?",
          reponse:
            "Oui : de Saint-Quentin à Laon, Soissons et Château-Thierry, nos formateurs se déplacent dans tout le département. Les VGP y sont également réalisées, l'Aisne faisant partie des Hauts-de-France.",
        },
      ],
    },
  },
  {
    slug: "laon",
    nom: "Laon",
    departement: "02",
    gps: [49.5641, 3.6199],
    etiquette: "droite",
    resume:
      "Préfecture de l'Aisne, Laon compte de nombreux services publics et établissements de santé, entourés d'exploitations et d'industries agroalimentaires : secourisme, incendie et évacuation y répondent aux besoins.",
  },
  {
    slug: "soissons",
    nom: "Soissons",
    departement: "02",
    gps: [49.3817, 3.3236],
    etiquette: "droite",
    resume:
      "Dans le sud de l'Aisne, Soissons et son agglomération accueillent des entreprises agroalimentaires, industrielles et logistiques, que nous formons sur site.",
  },

  // --- Marne (51)
  {
    slug: "reims",
    nom: "Reims",
    departement: "51",
    gps: [49.2583, 4.0317],
    etiquette: "droite",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Première ville de la Marne, Reims réunit maisons de Champagne, industrie, logistique et un important pôle de santé : CACES®, habilitation électrique et secourisme y sont des formations clés.",
  },
  {
    slug: "epernay",
    nom: "Épernay",
    departement: "51",
    gps: [49.04, 3.959],
    etiquette: "gauche",
    resume:
      "Capitale du Champagne, Épernay et ses caves demandent des formations adaptées : conduite de chariots et de gerbeurs, gestes et postures, secourisme et incendie.",
  },
  {
    slug: "chalons-en-champagne",
    nom: "Châlons-en-Champagne",
    departement: "51",
    gps: [48.9566, 4.3631],
    etiquette: "droite",
    nomCourt: "Châlons",
    resume:
      "Préfecture de la Marne, Châlons-en-Champagne compte de nombreuses administrations et des entreprises agroalimentaires et logistiques, que nous formons dans leurs locaux.",
  },

  // --- Ardennes (08)
  {
    slug: "charleville-mezieres",
    nom: "Charleville-Mézières",
    departement: "08",
    gps: [49.762, 4.726],
    etiquette: "gauche",
    etiquetteCarteGenerale: "droite",
    nomCourt: "Charleville",
    surCarteGenerale: true,
    resume:
      "Préfecture des Ardennes, Charleville-Mézières s'inscrit dans une longue tradition de métallurgie et de fonderie : CACES® ponts roulants, habilitation électrique et secourisme y sont essentiels.",
  },
  {
    slug: "sedan",
    nom: "Sedan",
    departement: "08",
    gps: [49.7019, 4.9403],
    etiquette: "droite",
    resume:
      "Dans la vallée de la Meuse, Sedan et ses environs comptent des entreprises de métallurgie et d'industrie pour lesquelles nos formateurs se déplacent sur site.",
  },

  // --- Aube (10)
  {
    slug: "troyes",
    nom: "Troyes",
    departement: "10",
    gps: [48.2973, 4.0744],
    etiquette: "droite",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Capitale historique de la bonneterie, Troyes reste un pôle textile et industriel, complété par la logistique et le commerce, dont ses magasins d'usine.",
  },

  // --- Seine-Maritime (76)
  {
    slug: "rouen",
    nom: "Rouen",
    departement: "76",
    gps: [49.4432, 1.0999],
    etiquette: "droite",
    etiquetteCarteGenerale: "gauche",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Grand port de la Seine et pôle de la chimie et de l'énergie, l'agglomération rouennaise compte de nombreux sites industriels : habilitation électrique, CACES® et incendie y sont des formations clés.",
  },
  {
    slug: "le-havre",
    nom: "Le Havre",
    departement: "76",
    gps: [49.4944, 0.1079],
    etiquette: "gauche",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Premier port français pour les conteneurs, Le Havre concentre logistique portuaire, pétrochimie et industrie : CACES®, travail en hauteur et incendie y répondent aux besoins des sites.",
  },
  {
    slug: "dieppe",
    nom: "Dieppe",
    departement: "76",
    gps: [49.9229, 1.0775],
    etiquette: "droite",
    resume:
      "Port de la Côte d'Albâtre, Dieppe accueille industrie, pêche et activités portuaires, avec la centrale de Penly à proximité.",
  },

  // --- Eure (27)
  {
    slug: "evreux",
    nom: "Évreux",
    departement: "27",
    gps: [49.027, 1.1508],
    etiquette: "gauche",
    surCarteGenerale: true,
    resume:
      "Préfecture de l'Eure, Évreux réunit industrie pharmaceutique, logistique et services publics : secourisme, habilitation électrique et CACES® répondent aux besoins de ces entreprises.",
  },
  {
    slug: "vernon",
    nom: "Vernon",
    departement: "27",
    gps: [49.0929, 1.4847],
    etiquette: "droite",
    resume:
      "Dans la vallée de la Seine, Vernon accueille des industries de pointe, notamment dans le spatial, et des entreprises logistiques proches de l'A13.",
  },

  // --- Île-de-France
  {
    slug: "paris",
    nom: "Paris",
    departement: "75",
    gps: [48.8566, 2.3522],
    etiquette: "droite",
    surCarteGenerale: true,
    principale: true,
    resume:
      "Bureaux, commerces, établissements recevant du public, chantiers : à Paris, nos formateurs interviennent dans vos locaux pour le secourisme, l'incendie et l'évacuation, l'habilitation électrique ou le travail en hauteur.",
  },
  {
    slug: "nanterre",
    nom: "Nanterre",
    departement: "92",
    gps: [48.8924, 2.2071],
    etiquette: "gauche",
    resume:
      "Avec le quartier d'affaires de La Défense, les Hauts-de-Seine concentrent bureaux et sièges sociaux : formations SST, évacuation et incendie pour vos équipes, directement dans vos locaux.",
  },
  {
    slug: "saint-denis",
    nom: "Saint-Denis",
    departement: "93",
    gps: [48.9362, 2.3574],
    etiquette: "droite",
    resume:
      "Entre plateformes logistiques, chantiers et grands équipements, la Seine-Saint-Denis demande des formations CACES®, travaux en hauteur et AIPR, organisées sur vos sites.",
  },
  {
    slug: "creteil",
    nom: "Créteil",
    departement: "94",
    gps: [48.7904, 2.4556],
    etiquette: "droite",
    resume:
      "Préfecture du Val-de-Marne, Créteil est proche du marché international de Rungis et de grandes zones logistiques : CACES®, gestes et postures et secourisme répondent aux besoins de ces entreprises.",
  },
  {
    slug: "cergy",
    nom: "Cergy",
    departement: "95",
    gps: [49.0364, 2.0761],
    etiquette: "gauche",
    resume:
      "Préfecture du Val-d'Oise, Cergy et son agglomération accueillent industries et zones d'activités, tandis que l'est du département vit au rythme de l'aéroport de Roissy-Charles-de-Gaulle et de ses plateformes logistiques.",
  },
  {
    slug: "melun",
    nom: "Melun",
    departement: "77",
    gps: [48.5397, 2.6553],
    etiquette: "droite",
    resume:
      "Préfecture de la Seine-et-Marne, Melun est au cœur d'un vaste département où se mêlent logistique, industrie, agriculture et grands sites touristiques comme Marne-la-Vallée.",
  },
  {
    slug: "versailles",
    nom: "Versailles",
    departement: "78",
    gps: [48.8049, 2.1204],
    etiquette: "gauche",
    resume:
      "Préfecture des Yvelines, Versailles est au centre d'un département qui accueille industrie automobile et aéronautique, centres de recherche et nombreux établissements recevant du public.",
  },
  {
    slug: "evry-courcouronnes",
    nom: "Évry-Courcouronnes",
    departement: "91",
    gps: [48.629, 2.44],
    etiquette: "gauche",
    nomCourt: "Évry",
    resume:
      "Préfecture de l'Essonne, Évry-Courcouronnes est proche du plateau de Saclay, des zones logistiques du sud francilien et de l'aéroport d'Orly.",
  },
];
