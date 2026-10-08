/**
 * Dons réels reçus via le Kemeted Museum (mêmes données que kemeted-museum/src/data/soutiens.ts).
 * Ajoutez ici uniquement des dons vrais, avec l'accord des personnes pour le prénom.
 */
export interface Soutien {
  prenom: string;
  montant: number;
  objet: string;
  image: string;
  /** Mot laissé par la personne, uniquement son vrai texte validé par elle. */
  message?: string;
}

export const SOUTIENS: Soutien[] = [
  { prenom: "Yohanne", montant: 20, objet: "La Traversée (Gorée)", image: "/eco/museum/alachadio_scene1.jpg" },
  { prenom: "Maeliya", montant: 30, objet: "La Traversée (Gorée)", image: "/eco/museum/alachadio_scene1.jpg" },
  { prenom: "Youssef", montant: 5, objet: "les photographies de Laila", image: "/eco/museum/laila_mains.jpg" },
];

/**
 * Avis réels uniquement. Ceux envoyés par le formulaire arrivent dans
 * Netlify, site kemeted-museum, Forms, « avis » : recopiez ici ceux à publier.
 */
export interface Avis {
  nom: string;
  texte: string;
  note?: number;
  contexte?: string;
}

export const AVIS: Avis[] = [];
