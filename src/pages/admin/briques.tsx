/* Briques communes aux onglets du tableau de bord : champs, boutons, liste
 * des éléments (code + base), filet d'erreur. */

import { Component, cloneElement, isValidElement, useId, useState, type ReactElement, type ReactNode } from "react";
import { Eye, EyeOff, Loader2, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { enregistrer, supabase, supprimer, useEnvoisEnCours } from "@/admin/supabase";
import { lignesDe } from "@/admin/donnees";
import type { Collection } from "@/admin/config";
import ChampMedia, { estVideo } from "@/admin/ChampMedia";

/* ------------------------------------------------------------------ */
/* Erreurs : jamais de page blanche, et une trace dans la table journal */

export function journaliser(message: string, pile?: string) {
  supabase
    .from("journal")
    .insert({ message: message.slice(0, 2000), pile: pile?.slice(0, 6000), page: location.pathname, navigateur: navigator.userAgent })
    .then(() => undefined);
}

export class FiletErreur extends Component<{ children: ReactNode; retour: () => void }, { erreur: Error | null }> {
  state = { erreur: null as Error | null };
  static getDerivedStateFromError(erreur: Error) {
    return { erreur };
  }
  componentDidCatch(e: Error, info: { componentStack?: string | null }) {
    journaliser(e.message, `${e.stack ?? ""}\n${info.componentStack ?? ""}`);
  }
  render() {
    if (!this.state.erreur) return this.props.children;
    return (
      <div className="rounded-3xl border border-red-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Un problème est survenu</h2>
        <p className="mt-2 text-sm text-ink/65">Il a été signalé automatiquement. Message : {this.state.erreur.message}</p>
        <div className="mt-4 flex gap-2">
          <Button onClick={() => location.reload()}>Recharger la page</Button>
          <Button variant="outline" onClick={() => (this.setState({ erreur: null }), this.props.retour())}>
            Retour à la liste
          </Button>
        </div>
      </div>
    );
  }
}

/* ------------------------------------------------------------------ */
/* Briques de formulaire                                               */

export function Champ({ label, aide, children, className }: { label: string; aide?: string; children: ReactNode; className?: string }) {
  const id = useId();
  const relie = isValidElement(children) && children.type !== ChampMedia;
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={relie ? id : undefined} className="text-sm font-semibold">
        {label}
      </Label>
      {relie ? cloneElement(children as ReactElement<{ id?: string }>, { id }) : children}
      {aide && <p className="text-xs text-ink/50">{aide}</p>}
    </div>
  );
}

export function Erreur({ texte }: { texte: string }) {
  return texte ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{texte}</p> : null;
}

export function useAction() {
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState("");
  const agir = async (f: () => Promise<unknown>) => {
    setEnCours(true);
    setErreur("");
    try {
      await f();
      return true;
    } catch (e) {
      setErreur((e as Error).message);
      return false;
    } finally {
      setEnCours(false);
    }
  };
  return { enCours, erreur, agir };
}

/** Boutons du formulaire, toujours visibles en bas de l'écran, avec l'erreur éventuelle juste au-dessus. */
export function Pied({ enCours, annuler, nouveau, erreur }: { enCours: boolean; annuler: () => void; nouveau: boolean; erreur: string }) {
  const envois = useEnvoisEnCours();
  return (
    <div className="sticky bottom-0 -mx-5 space-y-2 border-t border-ink/10 bg-white/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8">
      <Erreur texte={erreur} />
      <div className="flex items-center justify-end gap-2">
        {envois > 0 && <span className="mr-auto text-sm text-ink/55">Envoi du média en cours…</span>}
        <Button type="button" variant="outline" onClick={annuler}>
          Annuler
        </Button>
        <Button type="submit" disabled={enCours || envois > 0}>
          {(enCours || envois > 0) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {nouveau ? "Publier" : "Enregistrer"}
        </Button>
      </div>
    </div>
  );
}

/** Refuse l'envoi avec un message clair s'il manque un champ indispensable. */
export function verifier(manques: [boolean, string][]) {
  const l = manques.filter(([ok]) => !ok).map(([, nom]) => nom);
  if (l.length) throw new Error(`Il manque : ${l.join(", ")}.`);
}

export const annoncer = (message: string, lien: string) =>
  toast.success(message, {
    description: "C'est en ligne sur le site.",
    action: { label: "Voir", onClick: () => window.open(lien, "_blank") },
  });

/* ------------------------------------------------------------------ */
/* Liste commune aux trois collections                                 */

export type CollectionListe = Exclude<Collection, "interface">;
type Etat = "origine" | "modifie" | "ajoute" | "masque";

export interface Item<T> {
  id: string;
  valeur: T;
  etat: Etat;
  /** Élément écrit dans le code du site (il ne peut qu'être masqué, pas supprimé). */
  duCode: boolean;
}

/** Les éléments du code et ceux de la base, avec leur état. */
export function elementsDe<T>(collection: CollectionListe, base: T[], id: (x: T) => string): Item<T>[] {
  const lignes = new Map(lignesDe(collection).map((l) => [l.id, l]));
  const connus = new Set<string>();
  const duCode = base.map((x): Item<T> => {
    const i = id(x);
    connus.add(i);
    const l = lignes.get(i);
    if (!l) return { id: i, valeur: x, etat: "origine", duCode: true };
    return { id: i, valeur: { ...x, ...l.data } as T, etat: l.masque ? "masque" : "modifie", duCode: true };
  });
  const ajoutes = [...lignes.values()]
    .filter((l) => !connus.has(l.id))
    .map((l): Item<T> => ({ id: l.id, valeur: l.data as T, etat: l.masque ? "masque" : "ajoute", duCode: false }));
  return [...ajoutes, ...duCode];
}

const ETATS: Record<Etat, { label: string; classe: string } | null> = {
  origine: null,
  modifie: { label: "Modifié", classe: "bg-amber-100 text-amber-800" },
  ajoute: { label: "Ajouté", classe: "bg-emerald-100 text-emerald-800" },
  masque: { label: "Masqué", classe: "bg-ink/10 text-ink/60" },
};

export function Liste<T>({
  collection,
  elements,
  apercu,
  ajouter,
  modifier,
  libelleAjout,
}: {
  collection: CollectionListe;
  elements: Item<T>[];
  apercu: (x: T) => { titre: string; sousTitre?: string; image?: string };
  ajouter: () => void;
  modifier: (e: Item<T>) => void;
  libelleAjout: string;
}) {
  const [recherche, setRecherche] = useState("");
  const { erreur, agir } = useAction();
  const filtres = elements.filter((e) => apercu(e.valeur).titre.toLowerCase().includes(recherche.toLowerCase()));

  const masquer = (e: Item<T>, masque: boolean) =>
    agir(() => {
      const data = lignesDe(collection).find((l) => l.id === e.id)?.data ?? {};
      // Un élément du code qu'on réaffiche sans l'avoir modifié n'a plus besoin de ligne.
      if (!masque && !Object.keys(data).length) return supprimer(collection, e.id);
      return enregistrer(collection, e.id, data, masque);
    });

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Rechercher…" className="sm:max-w-xs" />
        <Button onClick={ajouter} className="sm:ml-auto">
          <Plus className="mr-2 h-4 w-4" /> {libelleAjout}
        </Button>
      </div>
      <Erreur texte={erreur} />
      <ul className="divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white">
        {filtres.map((e) => {
          const a = apercu(e.valeur);
          const etat = ETATS[e.etat];
          return (
            <li key={e.id} className={cn("flex items-center gap-3 p-3", e.etat === "masque" && "opacity-55")}>
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                {a.image &&
                  (estVideo(a.image) ? (
                    <video src={a.image} className="h-full w-full object-cover" muted />
                  ) : (
                    <img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  ))}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-semibold">{a.titre || "Sans titre"}</span>
                  {etat && <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold", etat.classe)}>{etat.label}</span>}
                </div>
                {a.sousTitre && <div className="truncate text-sm text-ink/55">{a.sousTitre}</div>}
              </div>
              <div className="flex shrink-0 items-center">
                <Button variant="ghost" size="icon" title="Modifier" onClick={() => modifier(e)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                {e.etat === "masque" ? (
                  <Button variant="ghost" size="icon" title="Afficher de nouveau" onClick={() => masquer(e, false)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button variant="ghost" size="icon" title="Masquer du site" onClick={() => masquer(e, true)}>
                    <EyeOff className="h-4 w-4" />
                  </Button>
                )}
                {e.etat === "modifie" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Rétablir la version d'origine"
                    onClick={() => confirm("Annuler vos modifications et revenir à la version d'origine ?") && agir(() => supprimer(collection, e.id))}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                )}
                {!e.duCode && (
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Supprimer définitivement"
                    onClick={() => confirm("Supprimer définitivement ?") && agir(() => supprimer(collection, e.id))}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                )}
              </div>
            </li>
          );
        })}
        {!filtres.length && <li className="p-6 text-center text-sm text-ink/50">Rien à afficher.</li>}
      </ul>
    </div>
  );
}

/** Un élément masqué le reste quand on l'enregistre. */
export const estMasque = (c: CollectionListe, id: string) => lignesDe(c).find((l) => l.id === id)?.masque ?? false;
