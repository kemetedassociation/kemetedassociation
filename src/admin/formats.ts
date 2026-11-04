/* Conversions entre les formulaires de l'admin et les objets du site. */

import type { BlocArticle } from "@/eco/blog";
import type { Evenement } from "@/eco/evenements";

export const slugifier = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

/** Un slug libre : ajoute -2, -3… s'il est déjà pris. */
export function slugLibre(titre: string, pris: Set<string>) {
  const base = slugifier(titre) || "sans-titre";
  let s = base;
  for (let i = 2; pris.has(s); i++) s = `${base}-${i}`;
  return s;
}

/**
 * Texte d'un article, écrit simplement :
 *   ## Intertitre      ### Sous-intertitre      - élément de liste
 * et une ligne vide entre deux paragraphes.
 */
export function blocsVersTexte(blocs: BlocArticle[]) {
  return blocs
    .map((b) => (b.t === "ul" ? b.items.map((i) => `- ${i}`).join("\n") : b.t === "p" ? b.text : `${b.t === "h2" ? "##" : "###"} ${b.text}`))
    .join("\n\n");
}

export function texteVersBlocs(texte: string): BlocArticle[] {
  const blocs: BlocArticle[] = [];
  for (const morceau of texte.replace(/\r/g, "").split(/\n\s*\n/)) {
    const lignes = morceau.split("\n").map((l) => l.trim()).filter(Boolean);
    let para: string[] = [];
    const finirPara = () => para.length && (blocs.push({ t: "p", text: para.join(" ") }), (para = []));
    for (const l of lignes) {
      const titre = l.match(/^(#{2,3})\s+(.*)$/);
      const puce = l.match(/^[-•*]\s+(.*)$/);
      if (titre) {
        finirPara();
        blocs.push({ t: titre[1] === "##" ? "h2" : "h3", text: titre[2] });
      } else if (puce) {
        finirPara();
        const dernier = blocs[blocs.length - 1];
        if (dernier?.t === "ul") dernier.items.push(puce[1]);
        else blocs.push({ t: "ul", items: [puce[1]] });
      } else {
        para.push(l);
      }
    }
    finirPara();
  }
  return blocs;
}

export const minutesDeLecture = (texte: string) => Math.max(1, Math.round(texte.split(/\s+/).filter(Boolean).length / 200));

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const JOURS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

/** « Samedi 7 mars 2026 », « 16 et 17 mai 2026 », « Du 3 au 10 juin 2026 »… */
export function quandDe(date: string, fin?: string) {
  if (!date) return "";
  const d = new Date(`${date}T12:00:00`);
  if (!fin || fin === date) return `${JOURS[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
  const f = new Date(`${fin}T12:00:00`);
  const memeMois = d.getMonth() === f.getMonth() && d.getFullYear() === f.getFullYear();
  if (memeMois && f.getDate() - d.getDate() === 1) return `${d.getDate()} et ${f.getDate()} ${MOIS[f.getMonth()]} ${f.getFullYear()}`;
  if (memeMois) return `Du ${d.getDate()} au ${f.getDate()} ${MOIS[f.getMonth()]} ${f.getFullYear()}`;
  const annee = d.getFullYear() === f.getFullYear() ? "" : ` ${d.getFullYear()}`;
  return `Du ${d.getDate()} ${MOIS[d.getMonth()]}${annee} au ${f.getDate()} ${MOIS[f.getMonth()]} ${f.getFullYear()}`;
}

/** Horaires écrits une ligne par jour : « Samedi | 10 h – 18 h ». */
export const horairesVersTexte = (h?: Evenement["horaires"]) => (h ?? []).map((x) => `${x.jour} | ${x.heures}`).join("\n");

export const texteVersHoraires = (t: string): Evenement["horaires"] =>
  t
    .split("\n")
    .map((l) => l.split("|").map((x) => x.trim()))
    .filter(([j, h]) => j && h)
    .map(([jour, heures]) => ({ jour, heures }));

export const lignesVersListe = (t: string) => t.split("\n").map((l) => l.trim()).filter(Boolean);
