/* Client Supabase des outils d'administration (chargé seulement pour un admin connecté). */

import { useSyncExternalStore } from "react";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_CLE, SUPABASE_URL, type Collection, type Ligne } from "./config";
import { envoyerFichier } from "./medias";
import { rafraichirContenu } from "./donnees";

export const supabase = createClient(SUPABASE_URL, SUPABASE_CLE, {
  auth: { persistSession: true, autoRefreshToken: true },
});

/** Prévient le reste du site qu'on vient de se connecter ou de se déconnecter. */
export const signalerSession = () => window.dispatchEvent(new Event("kemeted-session"));

export async function enregistrer(collection: Collection, id: string, data: Record<string, unknown>, masque = false) {
  const { error } = await supabase.from("contenu").upsert({ collection, id, data, masque } satisfies Ligne);
  if (error) throw new Error(error.message);
  await rafraichirContenu();
}

export async function supprimer(collection: Collection, id: string) {
  const { error } = await supabase.from("contenu").delete().match({ collection, id });
  if (error) throw new Error(error.message);
  await rafraichirContenu();
}

/* Envois en cours : on ne publie pas un élément tant que sa photo n'est pas arrivée. */
let envois = 0;
const abonnesEnvois = new Set<() => void>();
const compterEnvoi = (d: number) => {
  envois += d;
  abonnesEnvois.forEach((f) => f());
};

export const useEnvoisEnCours = () =>
  useSyncExternalStore(
    (f) => {
      abonnesEnvois.add(f);
      return () => abonnesEnvois.delete(f);
    },
    () => envois,
  );

/** Envoie une photo ou une vidéo et renvoie son adresse publique. */
export async function envoyerMedia(f: File): Promise<string> {
  compterEnvoi(1);
  try {
    return await envoyer(f);
  } finally {
    compterEnvoi(-1);
  }
}

const envoyer = (f: File) => envoyerFichier(supabase, f);
