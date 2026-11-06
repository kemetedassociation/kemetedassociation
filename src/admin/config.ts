/* Projet Supabase « kemeted-site » (organisation « crm payment », région Paris).
 * La clé publiable est faite pour être dans le navigateur : la base n'accepte
 * l'écriture que des comptes inscrits dans la table admins (voir supabase/schema.sql). */

export const SUPABASE_URL = "https://lmtfzklophhuubxxadcw.supabase.co";
export const SUPABASE_CLE = "sb_publishable_OtVSw63C_LbK0QkSqPTpTQ_lsHDLETX";

/** Clé où supabase-js garde la session : sa présence suffit pour charger les outils d'édition. */
export const CLE_SESSION = "sb-lmtfzklophhuubxxadcw-auth-token";

export const BUCKET = "medias";

export type Collection = "articles" | "evenements" | "publications" | "interface" | "oeuvres";

export interface Ligne {
  collection: Collection;
  id: string;
  data: Record<string, unknown>;
  masque: boolean;
  updated_at?: string;
}
