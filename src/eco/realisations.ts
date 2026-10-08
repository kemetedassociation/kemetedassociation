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

// L'agenda vit dans evenements.ts ; réexporté ici pour les imports existants.
export { EVENEMENTS, PROCHAIN_EVENEMENT, type Evenement } from "./evenements";
