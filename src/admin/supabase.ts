/* Client Supabase des outils d'administration (chargé seulement pour un admin connecté). */

import { useSyncExternalStore } from "react";
import { createClient } from "@supabase/supabase-js";
import { BUCKET, SUPABASE_CLE, SUPABASE_URL, type Collection, type Ligne } from "./config";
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

export const LIMITE_FICHIER = 50 * 1024 * 1024;

/** Réduit une photo à 2 000 px de large au plus, en WebP : plus légère pour les visiteurs. */
async function alleger(f: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return f;
  try {
    return await reduire(f);
  } catch {
    return f;
  }
}

async function reduire(f: File): Promise<Blob> {
  const img = await createImageBitmap(f);
  const k = Math.min(1, 2000 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  // Safari ne sait pas encoder le WebP : il rend alors du PNG, souvent plus lourd.
  const b = await new Promise<Blob | null>((r) => c.toBlob(r, "image/webp", 0.85));
  if (b?.type === "image/webp" && b.size < f.size) return b;
  const j = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
  return j && j.size < f.size ? j : f;
}

const nettoyer = (nom: string) =>
  nom
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-+|-+$/g, "");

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

async function envoyer(f: File): Promise<string> {
  const corps = await alleger(f);
  if (corps.size > LIMITE_FICHIER) {
    throw new Error(`Fichier trop lourd (${Math.round(corps.size / 1e6)} Mo) : 50 Mo au maximum. Compressez la vidéo avant de l'envoyer.`);
  }
  const base = nettoyer(f.name.replace(/\.[^.]+$/, "")) || "media";
  const ext = corps === f ? (f.name.split(".").pop() ?? "bin").toLowerCase() : corps.type === "image/webp" ? "webp" : "jpg";
  const chemin = `${new Date().toISOString().slice(0, 7)}/${Date.now().toString(36)}-${base}.${ext}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(chemin, corps, { contentType: corps.type || f.type, cacheControl: "31536000" });
  if (error) throw new Error(error.message);
  return supabase.storage.from(BUCKET).getPublicUrl(chemin).data.publicUrl;
}
