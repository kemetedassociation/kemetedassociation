/* Barre d'administration et mode édition, affichés sur tout le site pour un
 * admin connecté. En mode édition, un clic sur un texte, une photo ou une vidéo
 * ouvre une fenêtre pour le remplacer ; le remplacement vaut partout où ce
 * texte ou ce média apparaît. */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { Check, LayoutDashboard, Loader2, LogOut, MousePointerClick, Pencil, RotateCcw } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { enregistrer, signalerSession, supabase, supprimer } from "./supabase";
import { lignesDe } from "./donnees";
import { idRemplacement, mediaOriginal, normaliser, texteOriginal, type TypeInterface } from "./interface-dom";
import ChampMedia from "./ChampMedia";

interface Cible {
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
function cibleSous(x: number, y: number): Cible | null {
  const pile = document.elementsFromPoint(x, y);
  if (pile[0]?.closest("[data-admin-ui]")) return null;
  const t = texteSous(x, y);
  if (t) {
    const o = texteOriginal(t);
    return { type: "texte", original: normaliser(o), valeur: normaliser(t.nodeValue ?? ""), el: t.parentElement! };
  }
  for (const el of pile.slice(0, 8)) {
    const media = el.tagName === "IMG" || el.tagName === "VIDEO" ? el : el.querySelector(":scope > img, :scope > video");
    if (!media) continue;
    const video = media.tagName === "VIDEO";
    const porteur = video && !media.getAttribute("src") ? media.querySelector("source") ?? media : media;
    const original = mediaOriginal(porteur);
    if (!original) continue;
    return { type: video ? "video" : "image", original, valeur: porteur.getAttribute("src") ?? original, el: media };
  }
  return null;
}

function Editeur({ cible, fermer }: { cible: Cible; fermer: () => void }) {
  const id = idRemplacement(cible.type, cible.original);
  const existe = lignesDe("interface").some((l) => l.id === id);
  const [valeur, setValeur] = useState(cible.valeur);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState("");

  const agir = async (f: () => Promise<void>) => {
    setEnCours(true);
    setErreur("");
    try {
      await f();
      fermer();
    } catch (e) {
      setErreur((e as Error).message);
    } finally {
      setEnCours(false);
    }
  };

  const sauver = () =>
    agir(() =>
      valeur.trim() === cible.original
        ? supprimer("interface", id)
        : enregistrer("interface", id, { type: cible.type, original: cible.original, valeur: valeur.trim() }),
    );

  const titre = { texte: "Modifier ce texte", image: "Remplacer cette photo", video: "Remplacer cette vidéo" }[cible.type];

  return (
    <Dialog open onOpenChange={(o) => !o && fermer()}>
      <DialogContent data-admin-ui className="eco max-w-lg">
        <DialogHeader>
          <DialogTitle>{titre}</DialogTitle>
          <DialogDescription>Le changement s'applique partout où {cible.type === "texte" ? "ce texte" : "ce média"} apparaît sur le site.</DialogDescription>
        </DialogHeader>
        {cible.type === "texte" ? (
          <div className="space-y-2">
            <Textarea value={valeur} onChange={(e) => setValeur(e.target.value)} rows={Math.min(10, Math.max(3, Math.ceil(valeur.length / 60)))} autoFocus />
            {existe && <p className="text-xs text-ink/50">Texte d'origine : « {cible.original} »</p>}
          </div>
        ) : (
          <ChampMedia valeur={valeur} onChange={setValeur} accepte={cible.type} />
        )}
        {erreur && <p className="text-sm text-red-600">{erreur}</p>}
        <DialogFooter className="gap-2 sm:justify-between">
          {existe ? (
            <Button variant="ghost" disabled={enCours} onClick={() => agir(() => supprimer("interface", id))}>
              <RotateCcw className="mr-2 h-4 w-4" /> Rétablir l'original
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="outline" onClick={fermer}>Annuler</Button>
            <Button disabled={enCours || !valeur.trim()} onClick={sauver}>
              {enCours ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />} Enregistrer
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function EditionSite() {
  const [admin, setAdmin] = useState(false);
  const [actif, setActif] = useState(false);
  const [survol, setSurvol] = useState<DOMRect | null>(null);
  const [cible, setCible] = useState<Cible | null>(null);
  const cibleRef = useRef(cible);
  cibleRef.current = cible;

  useEffect(() => {
    let vivant = true;
    supabase.rpc("est_admin").then(({ data }) => vivant && setAdmin(data === true));
    const { data } = supabase.auth.onAuthStateChange((_, s) => !s && setAdmin(false));
    return () => {
      vivant = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!actif) {
      setSurvol(null);
      return;
    }
    const bouge = (e: PointerEvent) => {
      if (cibleRef.current) return;
      const c = cibleSous(e.clientX, e.clientY);
      setSurvol(c ? c.el.getBoundingClientRect() : null);
    };
    const clic = (e: MouseEvent) => {
      if ((e.target as Element).closest?.("[data-admin-ui]") || cibleRef.current) return;
      e.preventDefault();
      e.stopPropagation();
      const c = cibleSous(e.clientX, e.clientY);
      if (c) {
        setSurvol(null);
        setCible(c);
      }
    };
    const efface = () => setSurvol(null);
    document.addEventListener("pointermove", bouge, true);
    document.addEventListener("click", clic, true);
    window.addEventListener("scroll", efface, true);
    document.documentElement.classList.add("kemeted-edition");
    return () => {
      document.removeEventListener("pointermove", bouge, true);
      document.removeEventListener("click", clic, true);
      window.removeEventListener("scroll", efface, true);
      document.documentElement.classList.remove("kemeted-edition");
    };
  }, [actif]);

  if (!admin) return null;

  const quitter = async () => {
    await supabase.auth.signOut();
    setActif(false);
    signalerSession();
  };

  return createPortal(
    <>
      {survol && (
        <div
          data-admin-ui
          className="pointer-events-none fixed z-[9998] rounded-md outline outline-2 outline-offset-2 outline-[#d4af37] transition-all duration-75"
          style={{ top: survol.top, left: survol.left, width: survol.width, height: survol.height, background: "rgba(212,175,55,0.08)" }}
        />
      )}
      <div
        data-admin-ui
        className="fixed bottom-24 left-1/2 z-[9999] flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-[#1a1a1a]/95 p-1.5 font-grotesk text-sm text-white shadow-2xl backdrop-blur md:bottom-5"
      >
        <button
          onClick={() => setActif((a) => !a)}
          className={cn(
            "flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 transition-colors",
            actif ? "bg-[#d4af37] text-[#1a1a1a]" : "hover:bg-white/10",
          )}
        >
          {actif ? <MousePointerClick className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
          {actif ? "Touchez un élément" : "Modifier la page"}
        </button>
        <Link to="/admin" onClick={() => setActif(false)} className="flex items-center gap-2 rounded-full px-3 py-2 hover:bg-white/10" title="Tableau de bord">
          <LayoutDashboard className="h-4 w-4" /> <span className="hidden sm:inline">Admin</span>
        </Link>
        <button onClick={quitter} className="rounded-full px-3 py-2 hover:bg-white/10" title="Se déconnecter" aria-label="Se déconnecter">
          <LogOut className="h-4 w-4" />
        </button>
      </div>
      {cible && <Editeur cible={cible} fermer={() => setCible(null)} />}
    </>,
    document.body,
  );
}
