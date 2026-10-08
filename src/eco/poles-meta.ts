import type { Article } from "./blog";
import type { TransitionKind } from "./transition";

/** Libellé, couleur et page de chaque pôle, pour le blog. */
export const POLE_META: Record<
  Article["pole"],
  { label: string; couleur: string; to: string; kind: TransitionKind }
> = {
  association: { label: "L'association", couleur: "#94730f", to: "/about", kind: "or" },
  saveur: { label: "Kemeted Saveur", couleur: "#a3213f", to: "/saveur", kind: "saveur" },
  nexus: { label: "Kemeted Nexus", couleur: "#1f6fd1", to: "/nexus", kind: "nexus" },
  femme: { label: "Kemeted Femme", couleur: "#2e9a5a", to: "/pole/femme", kind: "pole" },
  culture: { label: "Kemeted Culture", couleur: "#d0583f", to: "/pole/culture", kind: "pole" },
  museum: { label: "Kemeted Museum", couleur: "#94730f", to: "/museum", kind: "museum" },
  reinsertion: { label: "Kemeted Prison", couleur: "#4d6a85", to: "/pole/reinsertion", kind: "pole" },
};

export const dateLongue = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
