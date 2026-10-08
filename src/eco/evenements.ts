/* Agenda de Kemeted & Association depuis janvier 2026.
 * Sources : publications Instagram de @kemetedassociation (dates, lieux, horaires)
 * et projets annoncés par l'association. Le statut « passé / à venir » se
 * calcule tout seul à partir de la date du jour. */

export const BATTANT = "Salle Battant, 48 rue Battant, Besançon";

export interface Evenement {
  slug: string;
  titre: string;
  /** Date lisible. */
  quand: string;
  /** AAAA-MM-JJ du premier jour. */
  date: string;
  /** AAAA-MM-JJ du dernier jour, si l'événement dure plusieurs jours. */
  fin?: string;
  /** false tant que la date n'est pas arrêtée. */
  dateFixe?: boolean;
  ou: string;
  texte: string;
  categorie: "exposition" | "atelier" | "scene" | "rencontre" | "festival" | "solidaire";
  image?: string;
  horaires?: { jour: string; heures: string }[];
  programme?: string[];
  /** Page dédiée sur le site. */
  page?: string;
  gratuit?: boolean;
}

export const CATEGORIES: Record<Evenement["categorie"], { label: string; couleur: string }> = {
  exposition: { label: "Exposition", couleur: "#d0583f" },
  atelier: { label: "Atelier", couleur: "#2e9a5a" },
  scene: { label: "Scène", couleur: "#1f6fd1" },
  rencontre: { label: "Rencontre", couleur: "#94730f" },
  festival: { label: "Festival", couleur: "#c2185b" },
  solidaire: { label: "Solidaire", couleur: "#cc7722" },
};

export const EVENEMENTS: Evenement[] = [
  {
    slug: "scene-ouverte",
    titre: "Scène ouverte",
    quand: "Samedi 7 mars 2026",
    date: "2026-03-07",
    ou: "Besançon",
    texte: "Stand-up, chant, slam, danse : une journée pour révéler les talents locaux, de 10 h à 20 h.",
    categorie: "scene",
    image: "/eco/instagram/17995223909744805.jpg",
    gratuit: true,
  },
  {
    slug: "journee-projection",
    titre: "Journée projection",
    quand: "Samedi 25 avril 2026",
    date: "2026-04-25",
    ou: BATTANT,
    texte: "Un après-midi de détente et d'échange autour d'une projection culturelle : plus qu'une projection, une transmission.",
    categorie: "rencontre",
    image: "/eco/instagram/18011923295849340.webp",
  },
  {
    slug: "week-end-artistique-battant",
    titre: "Week-end artistique à Battant",
    quand: "16 et 17 mai 2026",
    date: "2026-05-16",
    fin: "2026-05-17",
    ou: BATTANT,
    texte: "Deux jours d'art, d'échanges et d'émotions pour faire vivre ensemble le quartier Battant.",
    categorie: "exposition",
    image: "/eco/instagram/17877088491454816.jpg",
    gratuit: true,
  },
  {
    slug: "village-des-associations",
    titre: "Village des associations",
    quand: "Samedi 23 mai 2026",
    date: "2026-05-23",
    ou: "Besançon",
    texte: "Kemeted présente ses pôles et ses projets aux Bisontins.",
    categorie: "rencontre",
    image: "/eco/instagram/18249671323306265.webp",
  },
  {
    slug: "expo-jeux-africains",
    titre: "Expo jeux africains",
    quand: "Samedi 6 juin 2026",
    date: "2026-06-06",
    ou: BATTANT,
    texte: "Des jeux traditionnels africains et d'ailleurs, de la musique et des échanges entre générations.",
    categorie: "exposition",
    image: "/eco/instagram/18116332723700536.jpg",
    gratuit: true,
  },
  {
    slug: "exposition-artistes-partenaires",
    titre: "Exposition des artistes partenaires",
    quand: "Samedis 11 et 18 juillet 2026",
    date: "2026-07-11",
    fin: "2026-07-18",
    ou: BATTANT,
    texte: "Les œuvres prêtées par Claudine Dan et nos artistes partenaires, pour une immersion artistique riche en émotions.",
    categorie: "exposition",
    image: "/eco/instagram/18099502223218973.webp",
  },
  {
    slug: "expo-art-aout",
    titre: "Expo d'art",
    quand: "29 et 30 août 2026",
    date: "2026-08-29",
    fin: "2026-08-30",
    ou: BATTANT,
    texte: "Un week-end d'œuvres originales, de rencontres et d'échanges, avec buvette.",
    categorie: "exposition",
    image: "/eco/instagram/18323423206263408.jpg",
    horaires: [
      { jour: "Samedi 29 août", heures: "15 h à 21 h" },
      { jour: "Dimanche 30 août", heures: "10 h à 20 h" },
    ],
    gratuit: true,
  },
  {
    slug: "atelier-peinture-claudine-dan",
    titre: "Atelier peinture avec Claudine Dan",
    quand: "4 et 5 septembre 2026",
    date: "2026-09-04",
    fin: "2026-09-05",
    ou: BATTANT,
    texte: "Deux journées pour créer, s'exprimer et partager, ouvertes à tous les âges et tous les niveaux, avec une grande fresque collective.",
    categorie: "atelier",
    image: "/eco/instagram/17931079752392072.webp",
    horaires: [
      { jour: "Vendredi 4 septembre", heures: "15 h à 20 h" },
      { jour: "Samedi 5 septembre", heures: "10 h à 20 h" },
    ],
    gratuit: true,
  },
  {
    slug: "nuit-etoilee",
    titre: "Nuit étoilée",
    quand: "Samedi 24 et dimanche 25 octobre 2026",
    date: "2026-10-24",
    fin: "2026-10-25",
    ou: BATTANT,
    texte:
      "Une expérience conviviale et immersive : se retrouver sous le même ciel, là où les cultures se rencontrent. Venez à l'heure que vous voulez !",
    categorie: "festival",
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
    gratuit: true,
  },
  {
    slug: "kemeted-a-la-recherche-de-cupidon",
    titre: "Kemeted à la recherche de Cupidon",
    quand: "Samedi 13 et dimanche 14 février 2027",
    date: "2027-02-13",
    fin: "2027-02-14",
    ou: BATTANT,
    texte:
      "Le festival des rencontres interculturelles de Besançon : speed dating, jeux, tombola culturelle, cuisine du monde et soirée afro, pour l'amour, l'amitié et le réseau.",
    categorie: "festival",
    page: "/evenements/kemeted-a-la-recherche-de-cupidon",
    horaires: [
      { jour: "Samedi 13 février", heures: "Dès 17 h" },
      { jour: "Dimanche 14 février", heures: "Version familiale" },
    ],
  },
  {
    slug: "couleurs-de-la-solidarite",
    titre: "Les Couleurs de la Solidarité",
    quand: "Date annoncée par la newsletter",
    date: "2027-03-01",
    dateFixe: false,
    ou: "En ligne et en public",
    texte:
      "Une tombola artistique solidaire : dix tableaux originaux offerts par un artiste partenaire, vingt participants par tableau, tirage au sort public. Les fonds soutiennent les femmes artisanes et agricultrices.",
    categorie: "solidaire",
  },
];

const finDe = (e: Evenement) => new Date(`${e.fin ?? e.date}T23:59:59`);

export const estPasse = (e: Evenement, maintenant = new Date()) => e.dateFixe !== false && finDe(e) < maintenant;

export const evenementsAVenir = (maintenant = new Date()) =>
  EVENEMENTS.filter((e) => !estPasse(e, maintenant) && e.dateFixe !== false).sort((a, b) => a.date.localeCompare(b.date));

export const evenementsPasses = (maintenant = new Date()) =>
  EVENEMENTS.filter((e) => estPasse(e, maintenant)).sort((a, b) => b.date.localeCompare(a.date));

export const PROCHAIN_EVENEMENT = evenementsAVenir()[0];

/** Jours restants avant le début d'un événement. */
export const joursAvant = (e: Evenement, maintenant = new Date()) =>
  Math.max(0, Math.ceil((new Date(`${e.date}T00:00:00`).getTime() - maintenant.getTime()) / 86_400_000));
