import type { TransitionKind } from "./transition";

/** Sites externes de l'écosystème. Un seul endroit à modifier si une adresse change. */
export const LIENS = {
  saveur: "https://kemetedassociation.github.io/kemeted-pop-soda/",
  // kemeted-association.fr pointe encore vers l'ancien hébergement IONOS :
  // on passe par l'adresse Netlify tant que le DNS n'est pas corrigé.
  museum: "https://kemeted-museum.netlify.app/",
  registre: "https://kemetedassociation.github.io/kemeted-art-registry/",
  stripeDon: "https://buy.stripe.com/3cI4gr6hs77d9GcdJS8N201",
  email: "kemeted.association@gmail.com",
  instagram: "https://www.instagram.com/kemetedassociation/",
  instagramPseudo: "@kemetedassociation",
  telephone: "+33758715276",
  telephoneAffiche: "07 58 71 52 76",
};

/** Coordonnées officielles (avis Sirene, bureaux depuis le 09/09/2026). */
export const COORDONNEES = {
  nom: "Kemeted & Association",
  // Bureaux depuis le 9 septembre 2026
  rue: "3 rue Granvelle",
  ville: "25000 Besançon",
  siege: "3 rue Granvelle, 25000 Besançon",
  siren: "988 173 738",
  rna: "W251010973",
  creation: "14 juin 2025",
  carte: "https://www.google.com/maps/search/?api=1&query=3+rue+Granvelle+25000+Besan%C3%A7on",
};

/** Les autres sites de l'écosystème, reliés entre eux par le bouton « Écosystème Kemeted ». */
export const SITES_KEMETED = [
  { nom: "Kemeted Saveur", texte: "La boutique de nos jus naturels", url: LIENS.saveur, image: "/eco/saveur/bissap.webp" },
  { nom: "Kemeted Museum", texte: "Les œuvres et leurs histoires", url: LIENS.museum, image: "/eco/museum/danse-du-ciel.webp" },
  { nom: "Registre des œuvres", texte: "Passeports numériques et certificats", url: LIENS.registre, image: "/eco/museum/masque_africain.jpg" },
];

export interface Branche {
  slug: string;
  nom: string;
  accroche: string;
  description: string;
  to: string;
  transition: TransitionKind;
  /** Couleur signature de la branche (transitions, accents). */
  couleur: string;
  image?: string;
}

export const BRANCHES: Branche[] = [
  {
    slug: "saveur",
    nom: "Kemeted Saveur",
    accroche: "La saveur d'Afrique en bouteille",
    description:
      "Jus de bouye, de ditakh et de bissap : des fruits africains transformés en boissons naturelles. Chaque bouteille fait vivre les producteurs et finance l'association.",
    to: "/saveur",
    transition: "saveur",
    couleur: "#7a1631",
    image: "/eco/saveur/bissap.webp",
  },
  {
    slug: "nexus",
    nom: "Kemeted Nexus",
    accroche: "Le numérique pour tous",
    description:
      "Programme d'inclusion numérique à Besançon : intelligence artificielle, no-code et portfolio en ligne pour celles et ceux qui sont éloignés de l'emploi.",
    to: "/nexus",
    transition: "nexus",
    couleur: "#1f6fd1",
    image: "/eco/nexus/poster.jpg",
  },
  {
    slug: "museum",
    nom: "Kemeted Museum",
    accroche: "Gardien des arts et des mémoires vivantes",
    description:
      "Masques, peintures, sculptures et photographies, leurs histoires et leurs artistes. Chaque œuvre peut être soutenue par un don.",
    to: "/museum",
    transition: "museum",
    couleur: "#94730f",
    image: "/eco/museum/danse-du-ciel.webp",
  },
];

export interface Pole {
  slug: "culture" | "femme" | "education" | "reinsertion";
  nom: string;
  accroche: string;
  intro: string;
  couleur: string;
  /** Style d'animation signature de la page. */
  style: "pile" | "manifeste" | "chemin" | "barreaux";
  piliers: { titre: string; texte: string }[];
  liens?: { label: string; to?: string; href?: string; transition?: TransitionKind }[];
}

export const POLES: Pole[] = [
  {
    slug: "culture",
    nom: "Kemeted Culture",
    accroche: "Art et créativité",
    intro:
      "Nous faisons connaître les artistes, artisans, stylistes et musiciens d'Afrique et de la diaspora, et nous leur ouvrons des lieux, des publics et des acheteurs.",
    couleur: "#d0583f",
    style: "pile",
    piliers: [
      { titre: "Expositions", texte: "Des œuvres accrochées à Besançon et ailleurs, avec leurs histoires racontées au public." },
      { titre: "Événements", texte: "Vernissages, soirées et rencontres où les artistes présentent leur travail en personne." },
      { titre: "Marketplace", texte: "Une vitrine en ligne pour vendre les créations, avec une part juste reversée aux artistes." },
      { titre: "Ateliers créatifs", texte: "Peinture, gravure laser, jeux traditionnels : apprendre en faisant, pour tous les âges." },
      { titre: "Passeport des œuvres", texte: "Une puce NFC et un certificat numérique pour prouver l'authenticité de chaque pièce." },
    ],
    liens: [
      { label: "Visiter le Kemeted Museum", to: "/museum", transition: "museum" },
      { label: "Registre des œuvres", href: LIENS.registre },
    ],
  },
  {
    slug: "femme",
    nom: "Kemeted Femme",
    accroche: "Accompagnement économique",
    intro:
      "Nous accompagnons les femmes vers l'autonomie économique et sociale : apprendre, créer, vendre et s'organiser ensemble.",
    couleur: "#2e9a5a",
    style: "manifeste",
    piliers: [
      { titre: "Formation", texte: "Des parcours concrets pour acquérir un métier ou renforcer ses compétences." },
      { titre: "Artisanat", texte: "Valoriser les savoir-faire et les transformer en revenus." },
      { titre: "Recyclage", texte: "Créer de la valeur à partir de ce qui était jeté." },
      { titre: "Micro-entrepreneuriat", texte: "Lancer son activité, avec un accompagnement de l'idée aux premières ventes." },
      { titre: "Alphabétisation", texte: "Lire, écrire, compter : la base de toutes les autonomies." },
      { titre: "Coopératives", texte: "S'unir pour produire, acheter et vendre ensemble." },
    ],
  },
  {
    slug: "education",
    nom: "Kemeted Éducation",
    accroche: "Transmettre et former",
    intro:
      "L'accès au savoir et aux compétences est le premier levier d'autonomie. Nous construisons des parcours qui vont de la découverte au métier.",
    couleur: "#cc7722",
    style: "chemin",
    piliers: [
      { titre: "Ateliers éducatifs", texte: "Découvrir l'histoire, les langues et les cultures africaines par le jeu et la pratique." },
      { titre: "Formations", texte: "Des modules professionnalisants, du numérique à l'artisanat." },
      { titre: "Mentorat", texte: "Un binôme pour avancer : un professionnel accompagne un jeune dans son projet." },
      { titre: "Échanges Afrique-Europe", texte: "Des partenariats entre écoles, associations et structures des deux continents." },
    ],
    liens: [{ label: "Découvrir Kemeted Nexus", to: "/nexus", transition: "nexus" }],
  },
  {
    slug: "reinsertion",
    nom: "Kemeted Prison",
    accroche: "Réinsertion et formation",
    intro:
      "Un programme d'insertion et de formation pour les personnes incarcérées, pour que la sortie soit un nouveau départ et non un retour en arrière.",
    couleur: "#4d6a85",
    style: "barreaux",
    piliers: [
      { titre: "Artisanat", texte: "Apprendre un geste, produire un objet, retrouver la fierté du travail fini." },
      { titre: "Agriculture", texte: "Cultiver, récolter, comprendre la chaîne du champ à l'assiette." },
      { titre: "Transformation", texte: "Transformer les produits, en lien avec Kemeted Saveur." },
      { titre: "Couture", texte: "Un métier transmissible, utile dedans comme dehors." },
      { titre: "Numérique", texte: "Les outils d'aujourd'hui pour postuler, créer et entreprendre demain." },
    ],
  },
];

export const poleParSlug = (slug?: string) => POLES.find((p) => p.slug === slug);
