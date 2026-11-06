/* Ce qui se trouve sous le doigt ou la souris en mode édition : un texte, sinon
 * une image ou une vidéo. Partagé par le site principal et le script d'édition
 * des autres sites Kemeted (src/outils). */

import { normaliser, type TypeInterface } from "./interface-dom";

/** Valeurs d'origine des nœuds déjà remplacés (fournies par le moteur de remplacement). */
export interface Originaux {
  texteOriginal: (n: Text) => string;
  mediaOriginal: (el: Element, attr?: "src" | "poster") => string;
}

export interface Cible {
  type: TypeInterface;
  original: string;
  valeur: string;
  el: Element;
}

const rectDe = (n: Node) => {
  if (n.nodeType === 3) {
    const r = document.createRange();
    r.selectNodeContents(n);
    return r.getBoundingClientRect();
  }
  return (n as Element).getBoundingClientRect();
};

const dedans = (r: DOMRect, x: number, y: number) => x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2;

function texteSous(x: number, y: number): Text | null {
  const d = document as Document & { caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node } | null };
  const n = d.caretPositionFromPoint ? d.caretPositionFromPoint(x, y)?.offsetNode : document.caretRangeFromPoint?.(x, y)?.startContainer;
  if (!n || n.nodeType !== 3 || !normaliser(n.nodeValue ?? "")) return null;
  if (n.parentElement?.closest("[data-admin-ui]")) return null;
  return dedans(rectDe(n), x, y) ? (n as Text) : null;
}

/** Ce qui se trouve sous le pointeur : un texte d'abord, sinon la première image ou vidéo. */
export function cibleSous(x: number, y: number, api: Originaux): Cible | null {
  const pile = document.elementsFromPoint(x, y);
  if (pile[0]?.closest("[data-admin-ui]")) return null;
  const t = texteSous(x, y);
  if (t) {
    const o = api.texteOriginal(t);
    return { type: "texte", original: normaliser(o), valeur: normaliser(t.nodeValue ?? ""), el: t.parentElement! };
  }
  for (const el of pile.slice(0, 8)) {
    const media = el.tagName === "IMG" || el.tagName === "VIDEO" ? el : el.querySelector(":scope > img, :scope > video");
    if (!media) continue;
    const video = media.tagName === "VIDEO";
    const porteur = video && !media.getAttribute("src") ? media.querySelector("source") ?? media : media;
    const original = api.mediaOriginal(porteur);
    if (!original) continue;
    return { type: video ? "video" : "image", original, valeur: porteur.getAttribute("src") ?? original, el: media };
  }
  return null;
}
