import instagram from "./instagram.json";
import { TITRES_INSTAGRAM } from "./instagram-titres";

/** Une réalisation affichée sur la corde à polaroïds. */
export interface Realisation {
  titre: string;
  legende: string;
  image: string;
  video?: string;
  /** Toutes les images d'une publication en plusieurs vues. */
  galerie?: string[];
  /** AAAA-MM-JJ, quand on la connaît. */
  date?: string;
  /** Lien vers la publication d'origine (Instagram) ou une page du site. */
  lien?: string;
  source?: "instagram" | "kemeted";
}

const fichier = (p: string) => p.split("/").pop() ?? p;

/**
 * Publications et Reels importés depuis l'export Instagram de @kemetedassociation
 * (scripts/import-instagram.mjs), avec des titres courts choisis à la main.
 */
const DEPUIS_INSTAGRAM: Realisation[] = (instagram as Realisation[]).map((r) => ({
  ...r,
  titre: TITRES_INSTAGRAM[fichier(r.image)] ?? r.titre,
}));

/** Réalisations hors Instagram, à partir des médias déjà publiés par Kemeted. */
const SELECTION: Realisation[] = [
  {
    titre: "Kemeted se présente",
    legende: "Unir, sensibiliser, former, entreprendre : notre vidéo de présentation.",
    image: "/eco/realisations/presentation-kemeted.jpg",
    video: "/eco/realisations/presentation-kemeted.mp4",
  },
  {
    titre: "Révéler, Relier, Réparer",
    legende: "Une association engagée entre la France et l'Afrique, dédiée à l'éveil, la transmission et la valorisation des talents.",
    image: "/eco/realisations/reveler-relier-reparer.jpg",
    video: "/eco/realisations/reveler-relier-reparer.mp4",
  },
  {
    titre: "Danse du Ciel",
    legende: "Claudine Dan, acrylique sur toile : la première œuvre du registre Kemeted, avec puce NFC et certificat numérique.",
    image: "/eco/museum/danse-du-ciel.webp",
    date: "2026-10-03",
    lien: "/museum",
  },
  {
    titre: "Kemeted Saveur",
    legende: "Bouye, ditakh, bissap : le lancement de notre gamme de jus naturels.",
    image: "/eco/realisations/saveur-nouvelles-saveurs.jpg",
    video: "/eco/realisations/saveur-nouvelles-saveurs.mp4",
    lien: "/saveur",
  },
  {
    titre: "Le coffret découverte",
    legende: "Trois jus et un pass tombola, en série limitée pour le lancement de Kemeted Saveur.",
    image: "/eco/saveur/trinquer.webp",
    lien: "/saveur",
  },
  {
    titre: "Toute la gamme",
    legende: "Les bouteilles Kemeted Saveur, du bouye au bissap.",
    image: "/eco/realisations/saveur-gamme.jpg",
    video: "/eco/realisations/saveur-gamme.mp4",
  },
  {
    titre: "Le Kemeted Museum",
    legende: "Masques, peintures, sculptures et photographies, avec leurs histoires et leurs artistes, réunis en ligne.",
    image: "/eco/museum/masque_africain.jpg",
    lien: "/museum",
  },
].map((r) => ({ ...r, source: "kemeted" as const }));

export const REALISATIONS: Realisation[] = [
  ...[...DEPUIS_INSTAGRAM].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
  ...SELECTION,
];

/* ------------------------------------------------------------------ */
/*  Agenda (d'après les publications Instagram de l'association)        */
/* ------------------------------------------------------------------ */

const BATTANT = "Salle Battant, 48 rue Battant, Besançon";

export interface Evenement {
  titre: string;
  /** Date lisible. */
  quand: string;
  /** AAAA-MM-JJ du premier jour, pour le tri. */
  date: string;
  ou: string;
  texte: string;
  statut: "a-venir" | "en-preparation" | "passe";
  image?: string;
  horaires?: { jour: string; heures: string }[];
  programme?: string[];
}

export const EVENEMENTS: Evenement[] = [
  {
    titre: "Nuit étoilée",
    quand: "Samedi 24 et dimanche 25 octobre 2026",
    date: "2026-10-24",
    ou: BATTANT,
    texte:
      "Une expérience conviviale et immersive : se retrouver sous le même ciel, là où les cultures se rencontrent. Entrée gratuite, venez à l'heure que vous voulez !",
    statut: "a-venir",
    image: "/eco/instagram/17992179762032226.webp",
    horaires: [
      { jour: "Samedi 24 octobre", heures: "16 h à 21 h 30" },
      { jour: "Dimanche 25 octobre", heures: "14 h à 19 h 30" },
    ],
    programme: [
      "Projections de constellations, d'étoiles et de planètes au plafond",
      "Jeux traditionnels comme l'awalé",
      "Découverte des saveurs",
      "Atelier « Fais ton thé marocain »",
    ],
  },
  {
    titre: "Les Couleurs de la Solidarité",
    quand: "Date annoncée par la newsletter",
    date: "2026-12-01",
    ou: "En ligne et en public",
    texte:
      "Une tombola artistique solidaire : dix tableaux originaux offerts par un artiste partenaire, vingt participants par tableau, tirage au sort public. Les fonds soutiennent les femmes artisanes et agricultrices.",
    statut: "en-preparation",
  },
  {
    titre: "Atelier peinture avec Claudine Dan",
    quand: "4 et 5 septembre 2026",
    date: "2026-09-04",
    ou: BATTANT,
    texte: "Deux journées gratuites pour créer, s'exprimer et partager, ouvertes à tous les âges et tous les niveaux, avec une grande fresque collective.",
    statut: "passe",
    image: "/eco/instagram/17931079752392072.webp",
  },
  {
    titre: "Expo d'art",
    image: "/eco/instagram/18323423206263408.jpg",
    quand: "29 et 30 août 2026",
    date: "2026-08-29",
    ou: BATTANT,
    texte: "Un week-end d'œuvres originales, de rencontres et d'échanges, avec buvette et entrée gratuite.",
    statut: "passe",
  },
  {
    titre: "Exposition des artistes partenaires",
    image: "/eco/instagram/18099502223218973.webp",
    quand: "11 et 18 juillet 2026",
    date: "2026-07-11",
    ou: BATTANT,
    texte: "Les œuvres prêtées par Claudine Dan et nos artistes partenaires, pour une immersion artistique riche en émotions.",
    statut: "passe",
  },
  {
    titre: "Expo jeux africains",
    image: "/eco/instagram/18116332723700536.jpg",
    quand: "6 juin 2026",
    date: "2026-06-06",
    ou: BATTANT,
    texte: "Des jeux traditionnels africains et d'ailleurs, de la musique et des échanges entre générations.",
    statut: "passe",
  },
  {
    titre: "Village des associations",
    image: "/eco/instagram/18249671323306265.webp",
    quand: "23 mai 2026",
    date: "2026-05-23",
    ou: "Besançon",
    texte: "Kemeted présente ses pôles et ses projets aux Bisontins.",
    statut: "passe",
  },
  {
    titre: "Week-end artistique à Battant",
    image: "/eco/instagram/17877088491454816.jpg",
    quand: "16 et 17 mai 2026",
    date: "2026-05-16",
    ou: BATTANT,
    texte: "Deux jours d'art, d'échanges et d'émotions pour faire vivre ensemble le quartier Battant.",
    statut: "passe",
  },
  {
    titre: "Journée projection",
    image: "/eco/instagram/18011923295849340.webp",
    quand: "25 avril 2026",
    date: "2026-04-25",
    ou: BATTANT,
    texte: "Un après-midi de détente et d'échange autour d'une projection culturelle.",
    statut: "passe",
  },
  {
    titre: "Scène ouverte",
    image: "/eco/instagram/17995223909744805.jpg",
    quand: "7 mars 2026",
    date: "2026-03-07",
    ou: "Besançon",
    texte: "Stand-up, chant, slam, danse : une journée pour révéler les talents locaux, de 10 h à 20 h, entrée gratuite.",
    statut: "passe",
  },
];

export const PROCHAIN_EVENEMENT = EVENEMENTS.find((e) => e.statut === "a-venir");
