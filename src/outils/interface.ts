/* Script public des autres sites Kemeted (Museum, Saveur…), servi par
 * kemeted-association.org/outils/kemeted-interface.js :
 *
 *   <script src="https://kemeted-association.org/outils/kemeted-interface.js" data-site="museum"></script>
 *
 * Il applique les textes, photos et vidéos remplacés depuis le mode édition
 * pour ce site, et charge le script d'édition (kemeted-edition.js) quand un
 * admin est connecté ou qu'on ouvre la page avec ?edition. */

import { appliquerInterface, mediaOriginal, texteOriginal } from "@/admin/interface-dom";
import { CLE_SESSION, SUPABASE_CLE, SUPABASE_URL, type Ligne } from "@/admin/config";

export interface KemetedInterface {
  site: string;
  base: string;
  recharger: () => Promise<Ligne[]>;
  lignes: () => Ligne[];
  texteOriginal: typeof texteOriginal;
  mediaOriginal: typeof mediaOriginal;
}

declare global {
  interface Window {
    kemetedInterface?: KemetedInterface;
  }
}

const script = document.currentScript as HTMLScriptElement | null;
const site = script?.dataset.site ?? location.hostname;
const base = script ? new URL(".", script.src).href : "https://kemeted-association.org/outils/";
const CLE_CACHE = `kemeted-interface-${site}`;

let lignes: Ligne[] = [];

function appliquer(l: Ligne[]) {
  lignes = l;
  appliquerInterface(l.filter((x) => !x.masque));
}

async function recharger() {
  const url = `${SUPABASE_URL}/rest/v1/contenu?select=*&collection=eq.interface&data->>site=eq.${encodeURIComponent(site)}`;
  const r = await fetch(url, { headers: { apikey: SUPABASE_CLE, Authorization: `Bearer ${SUPABASE_CLE}` } });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  const l: Ligne[] = await r.json();
  try {
    localStorage.setItem(CLE_CACHE, JSON.stringify(l));
  } catch {
    /* stockage indisponible */
  }
  appliquer(l);
  return l;
}

try {
  const cache = JSON.parse(localStorage.getItem(CLE_CACHE) ?? "null");
  if (Array.isArray(cache)) appliquer(cache);
} catch {
  /* pas de cache */
}
recharger().catch(() => undefined);

window.kemetedInterface = { site, base, recharger, lignes: () => lignes, texteOriginal, mediaOriginal };

const demandeEdition =
  /[?&]edition\b/.test(location.search) ||
  (() => {
    try {
      return !!localStorage.getItem(CLE_SESSION);
    } catch {
      return false;
    }
  })();

if (demandeEdition) {
  const s = document.createElement("script");
  s.src = base + "kemeted-edition.js";
  s.async = true;
  document.head.appendChild(s);
}
