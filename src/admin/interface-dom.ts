/* Remplacements de l'interface faits depuis le mode édition.
 *
 * Un remplacement est repéré par sa valeur d'origine (un texte, ou l'adresse
 * d'une image ou d'une vidéo) et s'applique partout où elle apparaît, sur
 * toutes les pages : il n'y a donc rien à baliser dans les composants. Un
 * MutationObserver suit les rendus de React et réapplique les remplacements
 * aux nœuds qui apparaissent ou changent. */

import type { Ligne } from "./config";

export type TypeInterface = "texte" | "image" | "video";

export interface Remplacement {
  /** org (kemeted-association.org), museum ou saveur ; absent = org. */
  site?: string;
  type: TypeInterface;
  original: string;
  valeur: string;
}

const ATTRS = ["src", "poster"] as const;
const IGNORES = "script,style,textarea,input,select,noscript,[data-admin-ui]";

let textes = new Map<string, string>();
let medias = new Map<string, string>();

/** Valeur d'origine de chaque nœud ou attribut que nous avons modifié, et ce que nous y avons écrit. */
const origTexte = new WeakMap<Text, string>();
const poseTexte = new WeakMap<Text, string>();
const origAttr = new WeakMap<Element, Record<string, string>>();
const poseAttr = new WeakMap<Element, Record<string, string>>();

export const normaliser = (t: string) => t.replace(/\s+/g, " ").trim();

/** Identifiant stable d'un remplacement (sert de clé dans la base). */
export function idRemplacement(type: TypeInterface, original: string, site: string) {
  let h = 5381;
  const s = `${site}:${type}:${original}`;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return `${site}-${type}-${(h >>> 0).toString(36)}`;
}

const ignore = (n: Node) => {
  const el = n.nodeType === 1 ? (n as Element) : n.parentElement;
  return !el || !!el.closest(IGNORES);
};

/** Texte d'origine d'un nœud, même s'il a déjà été remplacé. */
export function texteOriginal(n: Text) {
  const v = n.nodeValue ?? "";
  return poseTexte.get(n) === v ? origTexte.get(n) ?? v : v;
}

/** Adresse d'origine d'une image ou d'une vidéo, même si elle a déjà été remplacée. */
export function mediaOriginal(el: Element, attr: "src" | "poster" = "src") {
  const v = el.getAttribute(attr) ?? "";
  return poseAttr.get(el)?.[attr] === v ? origAttr.get(el)?.[attr] ?? v : v;
}

function traiterTexte(n: Text) {
  if (ignore(n)) return;
  const orig = texteOriginal(n);
  const cle = normaliser(orig);
  if (!cle) return;
  const rempl = textes.get(cle);
  const voulu = rempl === undefined ? orig : orig.replace(orig.trim(), rempl);
  if (n.nodeValue !== voulu) {
    origTexte.set(n, orig);
    poseTexte.set(n, voulu);
    n.nodeValue = voulu;
  } else if (rempl === undefined) {
    poseTexte.delete(n);
  }
}

function traiterAttr(el: Element, attr: (typeof ATTRS)[number]) {
  if (!el.hasAttribute(attr) || ignore(el)) return;
  const orig = mediaOriginal(el, attr);
  const rempl = medias.get(orig);
  const voulu = rempl ?? orig;
  if (el.getAttribute(attr) === voulu) return;
  origAttr.set(el, { ...origAttr.get(el), [attr]: orig });
  poseAttr.set(el, { ...poseAttr.get(el), [attr]: voulu });
  el.setAttribute(attr, voulu);
  if (el.hasAttribute("srcset")) el.removeAttribute("srcset");
  const video = el.tagName === "SOURCE" ? el.parentElement : el;
  if (video instanceof HTMLVideoElement && attr === "src") video.load();
}

function parcourir(racine: Node) {
  if (racine.nodeType === 3) return traiterTexte(racine as Text);
  if (racine.nodeType !== 1 || ignore(racine)) return;
  const el = racine as Element;
  ATTRS.forEach((a) => traiterAttr(el, a));
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (n.nodeType === 3) traiterTexte(n as Text);
    else ATTRS.forEach((a) => traiterAttr(n as Element, a));
  }
}

let observateur: MutationObserver | null = null;

function demarrer() {
  if (observateur || typeof document === "undefined") return;
  observateur = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "childList") m.addedNodes.forEach(parcourir);
      else if (m.type === "characterData") traiterTexte(m.target as Text);
      else if (m.type === "attributes") traiterAttr(m.target as Element, m.attributeName as (typeof ATTRS)[number]);
    }
  });
  observateur.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS],
  });
}

/** Installe une nouvelle liste de remplacements et la réapplique à toute la page. */
export function appliquerInterface(l: Ligne[]) {
  const r = l.map((x) => x.data as unknown as Remplacement).filter((x) => x?.original && typeof x.valeur === "string");
  textes = new Map(r.filter((x) => x.type === "texte").map((x) => [normaliser(x.original), x.valeur]));
  medias = new Map(r.filter((x) => x.type !== "texte").map((x) => [x.original, x.valeur]));
  if (typeof document === "undefined") return;
  if (document.body) {
    demarrer();
    parcourir(document.body);
  } else {
    document.addEventListener("DOMContentLoaded", () => (demarrer(), parcourir(document.body)), { once: true });
  }
}
