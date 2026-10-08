/**
 * Envoi des formulaires du site à Netlify Forms (déclarés en statique dans
 * index.html). Chaque envoi déclenche un email de notification à l'association.
 */
export async function envoyerFormulaire(nom: "contact" | "avis", donnees: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": nom, ...donnees }).toString(),
    });
    return res.ok;
  } catch {
    return false;
  }
}
