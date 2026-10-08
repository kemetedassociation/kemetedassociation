/**
 * Newsletter Kemeted : une seule liste pour tout l'écosystème, la table
 * « subscribers » du projet Supabase Kemeted Saveur (envoi des campagnes et
 * désinscription en un clic déjà en place là-bas).
 * La clé ci-dessous est la clé publique « anon » : elle permet seulement
 * d'ajouter une adresse (règle RLS « anyone can subscribe »), pas de lire la liste.
 */
const SUPABASE_URL = "https://kpsuwkbrovbuudcndaot.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtwc3V3a2Jyb3ZidXVkY25kYW90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkwNDQ1NTUsImV4cCI6MjEwNDYyMDU1NX0.lBKRBxWji0AK7h2b985Z4PRe51MmwJTMQrKj36Qp_JU";

export type ResultatInscription = "ok" | "deja" | "erreur";

export async function inscrireNewsletter(email: string): Promise<ResultatInscription> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/subscribers`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ email: email.trim().toLowerCase() }),
    });
    if (res.ok) return "ok";
    // 409 : adresse déjà inscrite (contrainte d'unicité)
    if (res.status === 409) return "deja";
    return "erreur";
  } catch {
    return "erreur";
  }
}
