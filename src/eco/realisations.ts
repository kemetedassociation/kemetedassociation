import instagram from "./instagram.json";

/** Une réalisation affichée sur la corde à polaroïds. */
export interface Realisation {
  titre: string;
  legende: string;
  image: string;
  video?: string;
  /** AAAA-MM-JJ, quand on la connaît. */
  date?: string;
  /** Lien vers la publication d'origine (Instagram) ou une page du site. */
  lien?: string;
  source?: "instagram" | "kemeted";
}

/**
 * Publications importées depuis l'export Instagram de @kemetedassociation
 * (voir scripts/import-instagram.mjs). Vide tant que l'export n'a pas été importé.
 */
const DEPUIS_INSTAGRAM = instagram as Realisation[];

/** Réalisations choisies, à partir des médias déjà publiés par Kemeted. */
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
    titre: "Qui sommes-nous ?",
    legende: "Une association qui lie l'Afrique et l'Europe par des projets de formation, d'inclusion et de coopération culturelle.",
    image: "/eco/realisations/qui-sommes-nous.jpg",
    video: "/eco/realisations/qui-sommes-nous.mp4",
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
  {
    titre: "Gelée de bissap",
    legende: "Le bissap se décline : donuts à la gelée de bissap.",
    image: "/eco/realisations/saveur-donuts-bissap.jpg",
    video: "/eco/realisations/saveur-donuts-bissap.mp4",
  },
].map((r) => ({ ...r, source: "kemeted" as const }));

export const REALISATIONS: Realisation[] = [
  ...[...DEPUIS_INSTAGRAM].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
  ...SELECTION,
];

/** Événements et formats récurrents de l'association. */
export interface Evenement {
  titre: string;
  quand: string;
  ou: string;
  texte: string;
  statut: "recurrent" | "a-venir" | "en-preparation";
  programme?: { heure: string; titre: string }[];
}

export const EVENEMENTS: Evenement[] = [
  {
    titre: "Atelier peinture, le vendredi",
    quand: "Vendredi, 15 h à 20 h",
    ou: "Kemeted, Le iOiO, 3 rue Granvelle, Besançon",
    texte: "Ouvert à tous, tous niveaux, tous âges. Matériel fourni, aucune expérience requise : venez comme vous êtes.",
    statut: "recurrent",
    programme: [
      { heure: "15 h", titre: "Accueil et installation" },
      { heure: "15 h 30", titre: "Échauffement créatif en musique" },
      { heure: "16 h 15", titre: "Atelier thématique guidé" },
      { heure: "17 h 45", titre: "Fresque collective, le moment fort" },
      { heure: "19 h", titre: "Restitution et verre de l'amitié" },
    ],
  },
  {
    titre: "Journée immersive, le samedi",
    quand: "Samedi, 10 h à 20 h",
    ou: "Kemeted, Le iOiO, 3 rue Granvelle, Besançon",
    texte: "Venez sur le créneau de votre choix : session du matin, pique-nique créatif, nouveau thème l'après-midi.",
    statut: "recurrent",
    programme: [
      { heure: "10 h", titre: "Session du matin" },
      { heure: "13 h", titre: "Pause déjeuner conviviale" },
      { heure: "14 h", titre: "Session de l'après-midi" },
      { heure: "17 h 30", titre: "Fresque collective et mini-vernissage" },
      { heure: "19 h", titre: "Restitution et clôture" },
    ],
  },
  {
    titre: "Les Couleurs de la Solidarité",
    quand: "Date annoncée par la newsletter",
    ou: "En ligne et en public",
    texte:
      "Une tombola artistique solidaire : dix tableaux originaux offerts par un artiste partenaire, vingt participants par tableau, tirage au sort public. Les fonds soutiennent les femmes artisanes et agricultrices.",
    statut: "en-preparation",
  },
];
