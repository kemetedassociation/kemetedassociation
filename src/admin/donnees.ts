/* Contenu ajouté depuis l'admin, fusionné avec celui écrit dans le code.
 *
 * Les listes ARTICLES, EVENEMENTS et REALISATIONS restent la base : une ligne de
 * la base Supabase qui porte le même id remplace l'élément, un id nouveau
 * s'ajoute en tête, une ligne masquée le retire. Les listes sont modifiées sur
 * place, si bien que les pages existantes n'ont rien à changer pour les lire ;
 * elles appellent seulement useVersionContenu() pour se redessiner à l'arrivée
 * d'un contenu plus récent.
 *
 * Si Supabase ne répond pas, le site s'affiche avec le contenu du code (ou la
 * dernière version gardée dans le navigateur). */

import { useSyncExternalStore } from "react";
import { ARTICLES, type Article } from "@/eco/blog";
import { EVENEMENTS, type Evenement } from "@/eco/evenements";
import { REALISATIONS, type Realisation } from "@/eco/realisations";
import { SUPABASE_CLE, SUPABASE_URL, type Collection, type Ligne } from "./config";
import { appliquerInterface } from "./interface-dom";

const CLE_CACHE = "kemeted-contenu-v1";

/** Copie des listes telles qu'écrites dans le code, avant toute fusion. */
export const ORIGINAUX = {
  articles: [...ARTICLES],
  evenements: [...EVENEMENTS],
  publications: [...REALISATIONS],
};

/** Identifiant d'un élément : le slug, ou l'image pour une publication. */
export const idDe = {
  articles: (a: Article) => a.slug,
  evenements: (e: Evenement) => e.slug,
  publications: (r: Realisation) => r.image,
};

let lignes: Ligne[] = [];
let version = 0;
const abonnes = new Set<() => void>();

export const lignesDe = (c: Collection) => lignes.filter((l) => l.collection === c);

function fusion<T>(base: T[], id: (x: T) => string, propres: Ligne[]): T[] {
  const parId = new Map(propres.map((l) => [l.id, l]));
  const connus = new Set(base.map(id));
  const nouveaux = propres
    .filter((l) => !l.masque && !connus.has(l.id))
    .sort((a, b) => String(b.data.date ?? "").localeCompare(String(a.data.date ?? "")))
    .map((l) => l.data as T);
  const modifies = base.flatMap((x) => {
    const l = parId.get(id(x));
    if (!l) return [x];
    return l.masque ? [] : [{ ...x, ...l.data } as T];
  });
  return [...nouveaux, ...modifies];
}

function remplacer<T>(cible: T[], par: T[]) {
  cible.splice(0, cible.length, ...par);
}

function appliquer(nouvelles: Ligne[]) {
  lignes = nouvelles;
  remplacer(ARTICLES, fusion(ORIGINAUX.articles, idDe.articles, lignesDe("articles")));
  remplacer(EVENEMENTS, fusion(ORIGINAUX.evenements, idDe.evenements, lignesDe("evenements")));
  remplacer(REALISATIONS, fusion(ORIGINAUX.publications, idDe.publications, lignesDe("publications")));
  appliquerInterface(lignesDe("interface").filter((l) => !l.masque && (l.data.site ?? "org") === "org"));
  version++;
  abonnes.forEach((f) => f());
}

async function telecharger(): Promise<Ligne[]> {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/contenu?select=*`, {
    headers: { apikey: SUPABASE_CLE, Authorization: `Bearer ${SUPABASE_CLE}` },
  });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  return r.json();
}

/** Recharge depuis Supabase et met à jour le site. Renvoie false si la base est injoignable. */
export async function rafraichirContenu(): Promise<boolean> {
  try {
    const l = await telecharger();
    try {
      localStorage.setItem(CLE_CACHE, JSON.stringify(l));
    } catch {
      /* stockage indisponible : tant pis pour le cache */
    }
    appliquer(l);
    return true;
  } catch {
    return false;
  }
}

/**
 * À appeler avant le premier rendu. Avec une version en cache, le site s'affiche
 * tout de suite et se met à jour en arrière-plan ; sinon on attend la base, au
 * plus 1,5 s.
 */
export function chargerContenu(): Promise<void> {
  let cache: Ligne[] | null = null;
  try {
    cache = JSON.parse(localStorage.getItem(CLE_CACHE) ?? "null");
  } catch {
    cache = null;
  }
  const frais = rafraichirContenu();
  if (Array.isArray(cache)) {
    appliquer(cache);
    return Promise.resolve();
  }
  return Promise.race([frais.then(() => undefined), new Promise<void>((r) => setTimeout(r, 1500))]);
}

/** Les pages qui lisent ARTICLES, EVENEMENTS ou REALISATIONS l'appellent pour suivre les mises à jour. */
export function useVersionContenu() {
  return useSyncExternalStore(
    (f) => {
      abonnes.add(f);
      return () => abonnes.delete(f);
    },
    () => version,
  );
}
