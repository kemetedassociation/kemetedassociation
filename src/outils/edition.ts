/* Mode édition des autres sites Kemeted (Museum, Saveur…), chargé par
 * kemeted-interface.js seulement pour un admin. Même fonctionnement que sur
 * kemeted-association.org : barre « Modifier la page », clic sur un texte, une
 * photo ou une vidéo, fenêtre pour le remplacer. Écrit sans framework pour
 * s'ajouter à n'importe quel site, React ou HTML simple. */

import { createClient, type Session } from "@supabase/supabase-js";
import { SUPABASE_CLE, SUPABASE_URL } from "@/admin/config";
import { cibleSous, type Cible } from "@/admin/cibles";
import { idRemplacement } from "@/admin/interface-dom";
import { envoyerFichier } from "@/admin/medias";

const api = window.kemetedInterface!;
const supabase = createClient(SUPABASE_URL, SUPABASE_CLE, { auth: { persistSession: true, autoRefreshToken: true } });
const ADMIN = "https://kemeted-association.org/admin";
const OR = "#d4af37";
const NOM_SITE: Record<string, string> = { museum: "Kemeted Museum", saveur: "Kemeted Saveur" };

/* ------------------------------------------------------------------ */
/* Petite fabrique d'éléments                                          */

type Attrs = Partial<Record<string, string>> & { style?: string };

function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...enfants: (Node | string)[]) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined) el.setAttribute(k, v);
  el.append(...enfants);
  return el;
}

const POLICE = "font-family:system-ui,-apple-system,'Segoe UI',sans-serif;";
const BOUTON = `${POLICE}border:0;border-radius:999px;padding:9px 16px;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;`;
const BOUTON_PLEIN = `${BOUTON}background:#1a1a1a;color:#fff;`;
const BOUTON_VIDE = `${BOUTON}background:#fff;color:#1a1a1a;border:1px solid rgba(0,0,0,.15);`;
const CHAMP = `${POLICE}width:100%;box-sizing:border-box;border:1px solid rgba(0,0,0,.15);border-radius:10px;padding:10px 12px;font-size:15px;color:#1a1a1a;background:#fff;`;

document.head.appendChild(
  h(
    "style",
    { "data-admin-ui": "" },
    ".kemeted-edition body *:not([data-admin-ui]):not([data-admin-ui] *){cursor:pointer!important}",
  ),
);

function fenetre(titre: string, sousTitre: string, corps: Node[], pied: Node[]) {
  const voile = h("div", {
    "data-admin-ui": "",
    style: `position:fixed;inset:0;z-index:2147483646;background:rgba(20,16,10,.45);display:flex;align-items:center;justify-content:center;padding:16px;${POLICE}`,
  });
  const carte = h(
    "div",
    { style: "background:#fff;color:#1a1a1a;border-radius:20px;max-width:480px;width:100%;padding:24px;box-shadow:0 30px 60px -20px rgba(0,0,0,.4);max-height:90vh;overflow:auto;" },
    h("div", { style: "font-size:19px;font-weight:600;" }, titre),
    h("div", { style: "font-size:13px;color:rgba(0,0,0,.55);margin:4px 0 16px;" }, sousTitre),
    ...corps,
    h("div", { style: "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:18px;" }, ...pied),
  );
  voile.append(carte);
  voile.addEventListener("click", (e) => e.target === voile && voile.remove());
  document.body.append(voile);
  return voile;
}

const erreurEl = () => h("div", { style: "color:#b91c1c;font-size:13px;margin-top:10px;" });

/* ------------------------------------------------------------------ */
/* Connexion                                                           */

function connexion() {
  const email = h("input", { type: "email", placeholder: "Adresse e-mail", autocomplete: "username", style: CHAMP });
  const mdp = h("input", { type: "password", placeholder: "Mot de passe", autocomplete: "current-password", style: `${CHAMP}margin-top:10px;` });
  const err = erreurEl();
  const ok = h("button", { style: BOUTON_PLEIN }, "Se connecter");
  const non = h("button", { style: BOUTON_VIDE }, "Annuler");
  const f = fenetre("Mode édition", NOM_SITE[api.site] ?? location.hostname, [email, mdp, err], [non, ok]);
  non.onclick = () => f.remove();
  const entrer = async () => {
    err.textContent = "";
    ok.textContent = "Connexion…";
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.value, password: mdp.value });
    ok.textContent = "Se connecter";
    if (error) {
      err.textContent = error.message === "Invalid login credentials" ? "Adresse ou mot de passe incorrect." : error.message;
      return;
    }
    f.remove();
    demarrer(data.session);
  };
  ok.onclick = entrer;
  mdp.addEventListener("keydown", (e) => e.key === "Enter" && entrer());
  email.focus();
}

/* ------------------------------------------------------------------ */
/* Fenêtre de modification                                             */

function apercu(url: string, type: Cible["type"]) {
  const style = "width:100%;max-height:220px;object-fit:contain;border-radius:12px;background:#faf6ef;display:block;";
  return type === "video" ? h("video", { src: url, style, muted: "", playsinline: "", controls: "" }) : h("img", { src: url, style, alt: "" });
}

function editer(cible: Cible) {
  const id = idRemplacement(cible.type, cible.original, api.site);
  const existe = api.lignes().some((l) => l.id === id);
  const err = erreurEl();
  let lire: () => string;
  const corps: Node[] = [];

  if (cible.type === "texte") {
    const zone = h("textarea", { rows: String(Math.min(10, Math.max(3, Math.ceil(cible.valeur.length / 50)))), style: `${CHAMP}resize:vertical;` });
    zone.value = cible.valeur;
    lire = () => zone.value.trim();
    corps.push(zone);
    if (existe) corps.push(h("div", { style: "font-size:12px;color:rgba(0,0,0,.5);margin-top:8px;" }, `Texte d'origine : « ${cible.original} »`));
    setTimeout(() => zone.focus(), 30);
  } else {
    let valeur = cible.valeur;
    const vue = h("div", {}, apercu(valeur, cible.type));
    const fichier = h("input", { type: "file", accept: cible.type === "video" ? "video/*" : "image/*", style: "display:none;" });
    const choisir = h("button", { style: `${BOUTON_VIDE}margin-top:12px;width:100%;justify-content:center;` }, cible.type === "video" ? "Choisir une vidéo" : "Choisir une photo");
    const adresse = h("input", { placeholder: "ou collez une adresse", style: `${CHAMP}margin-top:8px;font-size:13px;` });
    const maj = (v: string) => {
      valeur = v;
      vue.replaceChildren(apercu(v, cible.type));
    };
    choisir.onclick = () => fichier.click();
    fichier.onchange = async () => {
      const f = fichier.files?.[0];
      if (!f) return;
      err.textContent = "";
      choisir.textContent = "Envoi en cours…";
      choisir.setAttribute("disabled", "");
      try {
        maj(await envoyerFichier(supabase, f));
      } catch (e) {
        err.textContent = (e as Error).message;
      } finally {
        choisir.textContent = cible.type === "video" ? "Choisir une vidéo" : "Choisir une photo";
        choisir.removeAttribute("disabled");
      }
    };
    adresse.oninput = () => adresse.value.trim() && maj(adresse.value.trim());
    lire = () => valeur;
    corps.push(vue, choisir, adresse, fichier);
  }
  corps.push(err);

  const annuler = h("button", { style: BOUTON_VIDE }, "Annuler");
  const enregistrer = h("button", { style: BOUTON_PLEIN }, "Enregistrer");
  const pied: Node[] = [annuler, enregistrer];
  const retablir = existe ? h("button", { style: `${BOUTON_VIDE}margin-right:auto;` }, "Rétablir l'original") : null;
  if (retablir) pied.unshift(retablir);

  const titre = { texte: "Modifier ce texte", image: "Remplacer cette photo", video: "Remplacer cette vidéo" }[cible.type];
  const f = fenetre(titre, `Le changement s'applique partout où ${cible.type === "texte" ? "ce texte" : "ce média"} apparaît sur ${NOM_SITE[api.site] ?? "ce site"}.`, corps, pied);

  const agir = async (action: () => PromiseLike<{ error: { message: string } | null }>) => {
    err.textContent = "";
    enregistrer.setAttribute("disabled", "");
    const { error } = await action();
    enregistrer.removeAttribute("disabled");
    if (error) {
      err.textContent = error.message;
      return;
    }
    await api.recharger();
    f.remove();
  };
  const supprimer = () => supabase.from("contenu").delete().match({ collection: "interface", id });

  annuler.onclick = () => f.remove();
  if (retablir) retablir.onclick = () => agir(supprimer);
  enregistrer.onclick = () => {
    const v = lire();
    if (!v) return;
    if (v === cible.original) return agir(supprimer);
    agir(() =>
      supabase.from("contenu").upsert({
        collection: "interface",
        id,
        data: { site: api.site, type: cible.type, original: cible.original, valeur: v },
        masque: false,
      }),
    );
  };
}

/* ------------------------------------------------------------------ */
/* Barre et mode édition                                               */

function demarrer(session: Session) {
  void session;
  let actif = false;
  const cadre = h("div", {
    "data-admin-ui": "",
    style: `position:fixed;z-index:2147483645;pointer-events:none;border-radius:6px;outline:2px solid ${OR};outline-offset:2px;background:rgba(212,175,55,.08);display:none;`,
  });
  const basculer = h("button", { style: `${BOUTON}background:transparent;color:#fff;white-space:nowrap;` }, "✎ Modifier la page");
  const admin = h("a", { href: ADMIN, style: `${BOUTON}background:transparent;color:#fff;text-decoration:none;` }, "Admin");
  const quitter = h("button", { style: `${BOUTON}background:transparent;color:#fff;`, title: "Se déconnecter" }, "⏻");
  const barre = h(
    "div",
    {
      "data-admin-ui": "",
      style: `position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483645;display:flex;gap:2px;padding:5px;border-radius:999px;background:rgba(26,26,26,.95);box-shadow:0 20px 40px -12px rgba(0,0,0,.5);${POLICE}`,
    },
    basculer,
    admin,
    quitter,
  );
  document.body.append(cadre, barre);

  const bouge = (e: PointerEvent) => {
    const c = cibleSous(e.clientX, e.clientY, api);
    if (!c) return (cadre.style.display = "none");
    const r = c.el.getBoundingClientRect();
    Object.assign(cadre.style, { display: "block", top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px` });
  };
  const clic = (e: MouseEvent) => {
    if ((e.target as Element).closest?.("[data-admin-ui]")) return;
    e.preventDefault();
    e.stopPropagation();
    const c = cibleSous(e.clientX, e.clientY, api);
    if (c) {
      cadre.style.display = "none";
      editer(c);
    }
  };
  const efface = () => (cadre.style.display = "none");

  const mettre = (on: boolean) => {
    actif = on;
    basculer.textContent = on ? "☝ Touchez un élément" : "✎ Modifier la page";
    basculer.style.background = on ? OR : "transparent";
    basculer.style.color = on ? "#1a1a1a" : "#fff";
    document.documentElement.classList.toggle("kemeted-edition", on);
    const f = on ? document.addEventListener : document.removeEventListener;
    f.call(document, "pointermove", bouge as EventListener, true);
    f.call(document, "click", clic as EventListener, true);
    (on ? window.addEventListener : window.removeEventListener).call(window, "scroll", efface, true);
    if (!on) efface();
  };
  basculer.onclick = () => mettre(!actif);
  quitter.onclick = async () => {
    mettre(false);
    await supabase.auth.signOut();
    barre.remove();
    cadre.remove();
  };
  if (/[?&]edition\b/.test(location.search)) mettre(true);
}

/* ------------------------------------------------------------------ */
/* Démarrage                                                           */

async function lancer() {
  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    if (/[?&]edition\b/.test(location.search)) connexion();
    return;
  }
  const { data: admin } = await supabase.rpc("est_admin");
  if (admin === true) demarrer(data.session);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lancer, { once: true });
else lancer();
