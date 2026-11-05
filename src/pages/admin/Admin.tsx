/* Tableau de bord de l'association : articles du blog, agenda, publications
 * de la page Réalisations, remplacements faits sur l'interface, et compte. */

import { Component, cloneElement, isValidElement, useEffect, useId, useMemo, useState, type ReactElement, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import {
  ArrowLeft,
  CalendarDays,
  Eye,
  EyeOff,
  FileText,
  Images,
  KeyRound,
  Loader2,
  LogOut,
  Paintbrush,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { Article } from "@/eco/blog";
import { CATEGORIES, type Evenement } from "@/eco/evenements";
import type { Realisation } from "@/eco/realisations";
import { POLE_META, dateLongue } from "@/eco/poles-meta";
import { enregistrer, signalerSession, supabase, supprimer, useEnvoisEnCours } from "@/admin/supabase";
import { toast } from "sonner";
import { ORIGINAUX, idDe, lignesDe, rafraichirContenu, useVersionContenu } from "@/admin/donnees";
import type { Ligne } from "@/admin/config";
import type { Remplacement } from "@/admin/interface-dom";
import ChampMedia, { estVideo } from "@/admin/ChampMedia";
import {
  blocsVersTexte,
  horairesVersTexte,
  lignesVersListe,
  minutesDeLecture,
  quandDe,
  slugLibre,
  texteVersBlocs,
  texteVersHoraires,
} from "@/admin/formats";

/* ------------------------------------------------------------------ */
/* Erreurs : jamais de page blanche, et une trace dans la table journal */

function journaliser(message: string, pile?: string) {
  supabase
    .from("journal")
    .insert({ message: message.slice(0, 2000), pile: pile?.slice(0, 6000), page: location.pathname, navigateur: navigator.userAgent })
    .then(() => undefined);
}

class FiletErreur extends Component<{ children: ReactNode; retour: () => void }, { erreur: Error | null }> {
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

function Champ({ label, aide, children, className }: { label: string; aide?: string; children: ReactNode; className?: string }) {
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

function Erreur({ texte }: { texte: string }) {
  return texte ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{texte}</p> : null;
}

function useAction() {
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
function Pied({ enCours, annuler, nouveau, erreur }: { enCours: boolean; annuler: () => void; nouveau: boolean; erreur: string }) {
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
function verifier(manques: [boolean, string][]) {
  const l = manques.filter(([ok]) => !ok).map(([, nom]) => nom);
  if (l.length) throw new Error(`Il manque : ${l.join(", ")}.`);
}

const annoncer = (message: string, lien: string) =>
  toast.success(message, {
    description: "C'est en ligne sur le site.",
    action: { label: "Voir", onClick: () => window.open(lien, "_blank") },
  });

/* ------------------------------------------------------------------ */
/* Liste commune aux trois collections                                 */

type CollectionListe = "articles" | "evenements" | "publications";
type Etat = "origine" | "modifie" | "ajoute" | "masque";

interface Item<T> {
  id: string;
  valeur: T;
  etat: Etat;
}

/** Les éléments du code et ceux de la base, avec leur état. */
function elementsDe<T>(collection: CollectionListe, base: T[], id: (x: T) => string): Item<T>[] {
  const lignes = new Map(lignesDe(collection).map((l) => [l.id, l]));
  const connus = new Set<string>();
  const duCode = base.map((x): Item<T> => {
    const i = id(x);
    connus.add(i);
    const l = lignes.get(i);
    if (!l) return { id: i, valeur: x, etat: "origine" };
    return { id: i, valeur: { ...x, ...l.data } as T, etat: l.masque ? "masque" : "modifie" };
  });
  const ajoutes = [...lignes.values()]
    .filter((l) => !connus.has(l.id))
    .map((l): Item<T> => ({ id: l.id, valeur: l.data as T, etat: l.masque ? "masque" : "ajoute" }));
  return [...ajoutes, ...duCode];
}

const ETATS: Record<Etat, { label: string; classe: string } | null> = {
  origine: null,
  modifie: { label: "Modifié", classe: "bg-amber-100 text-amber-800" },
  ajoute: { label: "Ajouté", classe: "bg-emerald-100 text-emerald-800" },
  masque: { label: "Masqué", classe: "bg-ink/10 text-ink/60" },
};

function Liste<T>({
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
                {(e.etat === "ajoute" || (e.etat === "masque" && !ORIGINE.has(`${collection}:${e.id}`))) && (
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
const estMasque = (c: CollectionListe, id: string) => lignesDe(c).find((l) => l.id === id)?.masque ?? false;

const ORIGINE = new Set([
  ...ORIGINAUX.articles.map((x) => `articles:${idDe.articles(x)}`),
  ...ORIGINAUX.evenements.map((x) => `evenements:${idDe.evenements(x)}`),
  ...ORIGINAUX.publications.map((x) => `publications:${idDe.publications(x)}`),
]);

/* ------------------------------------------------------------------ */
/* Articles                                                            */

function FormArticle({ depart, id, pris, fermer }: { depart?: Article; id?: string; pris: Set<string>; fermer: () => void }) {
  const [a, setA] = useState<Article>(
    depart ?? {
      slug: "",
      titre: "",
      resume: "",
      motCle: "",
      pole: "association",
      couverture: null,
      date: new Date().toISOString().slice(0, 10),
      lecture: 1,
      blocs: [],
    },
  );
  const [texte, setTexte] = useState(() => blocsVersTexte(depart?.blocs ?? []));
  const { enCours, erreur, agir } = useAction();
  const maj = (p: Partial<Article>) => setA((x) => ({ ...x, ...p }));

  const envoyer = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const slug = id ?? slugLibre(a.titre, pris);
    const blocs = texteVersBlocs(texte);
    const premier = blocs.find((b) => b.t === "p");
    const resume = a.resume.trim() || (premier && "text" in premier ? premier.text.slice(0, 200) : "");
    const fini: Article = { ...a, slug, resume, blocs, lecture: minutesDeLecture(texte), date: a.date || new Date().toISOString().slice(0, 10) };
    const ok = await agir(() => {
      verifier([[!!a.titre.trim(), "le titre"], [blocs.length > 0, "le texte de l'article"]]);
      return enregistrer("articles", slug, fini as unknown as Record<string, unknown>, estMasque("articles", slug));
    });
    if (ok) {
      annoncer(id ? "Article enregistré" : "Article publié", `/blog/${slug}`);
      fermer();
    }
  };

  return (
    <form onSubmit={envoyer} noValidate className="space-y-5">
      <Champ label="Titre">
        <Input required value={a.titre} onChange={(e) => maj({ titre: e.target.value })} />
      </Champ>
      <Champ label="Résumé" aide="Affiché sur la carte du blog et dans Google. Vide : le début de l'article.">
        <Textarea required rows={3} value={a.resume} onChange={(e) => maj({ resume: e.target.value })} />
      </Champ>
      <div className="grid gap-5 sm:grid-cols-3">
        <Champ label="Pôle">
          <Select value={a.pole} onValueChange={(v) => maj({ pole: v as Article["pole"] })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(POLE_META).map(([k, m]) => (
                <SelectItem key={k} value={k}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Champ>
        <Champ label="Date">
          <Input type="date" required value={a.date} onChange={(e) => maj({ date: e.target.value })} />
        </Champ>
        <Champ label="Mots-clés" aide="Pour le référencement.">
          <Input value={a.motCle} onChange={(e) => maj({ motCle: e.target.value })} />
        </Champ>
      </div>
      <Champ label="Photo de couverture">
        <ChampMedia valeur={a.couverture ?? ""} onChange={(v) => maj({ couverture: v || null })} />
      </Champ>
      <Champ
        label="Texte de l'article"
        aide="Une ligne vide entre deux paragraphes. « ## » au début d'une ligne pour un intertitre, « ### » pour un sous-titre, « - » pour une liste à puces."
      >
        <Textarea required rows={18} value={texte} onChange={(e) => setTexte(e.target.value)} className="font-mono text-sm" />
      </Champ>
      <Pied enCours={enCours} annuler={fermer} nouveau={!id} erreur={erreur} />
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Événements                                                          */

function FormEvenement({ depart, id, pris, fermer }: { depart?: Evenement; id?: string; pris: Set<string>; fermer: () => void }) {
  const [e, setE] = useState<Evenement>(
    // Date du jour d'emblée : sur iPhone, un champ de date vide affiche quand même une date en gris.
    depart ?? { slug: "", titre: "", quand: "", date: new Date().toISOString().slice(0, 10), ou: "", texte: "", categorie: "rencontre", gratuit: false },
  );
  const [horaires, setHoraires] = useState(() => horairesVersTexte(depart?.horaires));
  const [programme, setProgramme] = useState(() => (depart?.programme ?? []).join("\n"));
  const [quandManuel, setQuandManuel] = useState(!!depart && depart.quand !== quandDe(depart.date, depart.fin));
  const { enCours, erreur, agir } = useAction();
  const maj = (p: Partial<Evenement>) => setE((x) => ({ ...x, ...p }));
  const quand = quandManuel ? e.quand : quandDe(e.date, e.fin);

  const envoyer = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const slug = id ?? slugLibre(e.titre, pris);
    const h = texteVersHoraires(horaires);
    const p = lignesVersListe(programme);
    const fini: Evenement = {
      ...e,
      slug,
      quand: quand || "Date à venir",
      date: e.date || new Date().toISOString().slice(0, 10),
      fin: e.fin || undefined,
      horaires: h?.length ? h : undefined,
      programme: p.length ? p : undefined,
      image: e.image || undefined,
      page: e.page || undefined,
    };
    const ok = await agir(() => {
      verifier([[!!e.titre.trim(), "le titre"], [e.dateFixe === false || !!e.date, "la date"]]);
      return enregistrer("evenements", slug, JSON.parse(JSON.stringify(fini)), estMasque("evenements", slug));
    });
    if (ok) {
      annoncer(id ? "Événement enregistré" : "Événement publié", "/evenements");
      fermer();
    }
  };

  return (
    <form onSubmit={envoyer} noValidate className="space-y-5">
      <Champ label="Titre">
        <Input required value={e.titre} onChange={(x) => maj({ titre: x.target.value })} />
      </Champ>
      <div className="grid gap-5 sm:grid-cols-2">
        <Champ label="Date (premier jour)">
          <Input type="date" required={e.dateFixe !== false} value={e.date} onChange={(x) => maj({ date: x.target.value })} />
        </Champ>
        <Champ label="Dernier jour (facultatif)" aide="Seulement si l'événement dure plusieurs jours.">
          <Input type="date" value={e.fin ?? ""} min={e.date} onChange={(x) => maj({ fin: x.target.value || undefined })} />
        </Champ>
      </div>
      <div className="flex items-center gap-3">
        <Switch checked={e.dateFixe !== false} onCheckedChange={(v) => maj({ dateFixe: v ? undefined : false })} id="date-fixe" />
        <Label htmlFor="date-fixe">Date arrêtée</Label>
        <span className="text-xs text-ink/50">(sinon l'événement apparaît dans « bientôt »)</span>
      </div>
      <Champ label="Date affichée" aide={quandManuel ? undefined : "Calculée à partir des dates ; cliquez pour l'écrire vous-même."}>
        <Input
          value={quand}
          onFocus={() => !quandManuel && (setQuandManuel(true), maj({ quand }))}
          onChange={(x) => maj({ quand: x.target.value })}
          placeholder="Samedi 7 mars 2026"
        />
      </Champ>
      <div className="grid gap-5 sm:grid-cols-2">
        <Champ label="Lieu">
          <Input required value={e.ou} onChange={(x) => maj({ ou: x.target.value })} placeholder="Salle Battant, 48 rue Battant, Besançon" />
        </Champ>
        <Champ label="Catégorie">
          <Select value={e.categorie} onValueChange={(v) => maj({ categorie: v as Evenement["categorie"] })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(CATEGORIES).map(([k, c]) => (
                <SelectItem key={k} value={k}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Champ>
      </div>
      <Champ label="Description">
        <Textarea required rows={4} value={e.texte} onChange={(x) => maj({ texte: x.target.value })} />
      </Champ>
      <Champ label="Affiche ou photo">
        <ChampMedia valeur={e.image ?? ""} onChange={(v) => maj({ image: v })} />
      </Champ>
      <div className="flex items-center gap-3">
        <Switch checked={!!e.gratuit} onCheckedChange={(v) => maj({ gratuit: v })} id="gratuit" />
        <Label htmlFor="gratuit">Entrée gratuite</Label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Champ label="Horaires" aide="Une ligne par jour : « Samedi | 10 h – 18 h ».">
          <Textarea rows={3} value={horaires} onChange={(x) => setHoraires(x.target.value)} />
        </Champ>
        <Champ label="Programme" aide="Un point par ligne.">
          <Textarea rows={3} value={programme} onChange={(x) => setProgramme(x.target.value)} />
        </Champ>
      </div>
      <Champ label="Lien vers une page dédiée" aide="Facultatif, par exemple /evenements/kemeted-a-la-recherche-de-cupidon ou une adresse https://…">
        <Input value={e.page ?? ""} onChange={(x) => maj({ page: x.target.value })} />
      </Champ>
      <Pied enCours={enCours} annuler={fermer} nouveau={!id} erreur={erreur} />
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Publications (page Réalisations)                                    */

function FormPublication({ depart, id, fermer }: { depart?: Realisation; id?: string; fermer: () => void }) {
  const [r, setR] = useState<Realisation>(depart ?? { titre: "", legende: "", image: "", date: new Date().toISOString().slice(0, 10), source: "kemeted" });
  const [galerie, setGalerie] = useState<string[]>((depart?.galerie ?? []).filter((x) => x !== depart?.image));
  const { enCours, erreur, agir } = useAction();
  const maj = (p: Partial<Realisation>) => setR((x) => ({ ...x, ...p }));

  const envoyer = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const cle = id ?? `pub-${Date.now().toString(36)}`;
    const g = galerie.filter(Boolean);
    const fini: Realisation = { ...r, video: r.video || undefined, lien: r.lien || undefined, galerie: g.length ? [r.image, ...g] : undefined };
    const ok = await agir(() => {
      verifier([[!!r.titre.trim(), "le titre"], [!!r.image, "la photo (pour une vidéo : l'image d'aperçu)"]]);
      return enregistrer("publications", cle, JSON.parse(JSON.stringify(fini)), estMasque("publications", cle));
    });
    if (ok) {
      annoncer(id ? "Publication enregistrée" : "Publication publiée", "/realisations");
      fermer();
    }
  };

  return (
    <form onSubmit={envoyer} noValidate className="space-y-5">
      <Champ label="Titre">
        <Input required value={r.titre} onChange={(e) => maj({ titre: e.target.value })} />
      </Champ>
      <Champ label="Légende">
        <Textarea rows={3} value={r.legende} onChange={(e) => maj({ legende: e.target.value })} />
      </Champ>
      <div className="grid gap-5 sm:grid-cols-2">
        <Champ label="Photo (ou image d'aperçu de la vidéo)">
          <ChampMedia valeur={r.image} onChange={(v) => maj({ image: v })} />
        </Champ>
        <Champ label="Vidéo" aide="Facultatif, 50 Mo au maximum.">
          <ChampMedia valeur={r.video ?? ""} onChange={(v) => maj({ video: v })} accepte="video" vide="Pas de vidéo" />
        </Champ>
      </div>
      <Champ label="Autres photos de la publication" aide="Facultatif : elles défilent quand on ouvre la publication.">
        <div className="space-y-3">
          {galerie.map((g, i) => (
            <ChampMedia key={i} valeur={g} onChange={(v) => setGalerie((l) => (v ? l.map((x, j) => (j === i ? v : x)) : l.filter((_, j) => j !== i)))} />
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => setGalerie((l) => [...l, ""])}>
            <Plus className="mr-2 h-4 w-4" /> Ajouter une photo
          </Button>
        </div>
      </Champ>
      <div className="grid gap-5 sm:grid-cols-2">
        <Champ label="Date">
          <Input type="date" value={r.date ?? ""} onChange={(e) => maj({ date: e.target.value })} />
        </Champ>
        <Champ label="Lien" aide="Facultatif : publication Instagram ou page du site (/saveur…).">
          <Input value={r.lien ?? ""} onChange={(e) => maj({ lien: e.target.value })} />
        </Champ>
      </div>
      <Pied enCours={enCours} annuler={fermer} nouveau={!id} erreur={erreur} />
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Interface et compte                                                 */

function Interface() {
  const lignes = lignesDe("interface");
  const { erreur, agir } = useAction();
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-gold/40 bg-gold/[0.07] p-5">
        <h3 className="font-semibold">Changer un texte, une photo ou une vidéo du site</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink/70">
          <li>Ouvrez la page du site à modifier (vous restez connecté).</li>
          <li>Touchez « Modifier la page » dans la barre noire en bas de l'écran.</li>
          <li>Cliquez sur le texte, la photo ou la vidéo, puis enregistrez.</li>
        </ol>
        <Button asChild className="mt-4">
          <Link to="/">
            <Paintbrush className="mr-2 h-4 w-4" /> Ouvrir le site en mode édition
          </Link>
        </Button>
      </div>
      <Erreur texte={erreur} />
      <h3 className="font-semibold">Remplacements en place ({lignes.length})</h3>
      <ul className="divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white">
        {lignes.map((l: Ligne) => {
          const r = l.data as unknown as Remplacement;
          return (
            <li key={l.id} className="flex items-start gap-3 p-3 text-sm">
              {r.type === "texte" ? (
                <div className="min-w-0 flex-1">
                  <div className="text-ink/45 line-through">{r.original}</div>
                  <div className="font-medium">{r.valeur}</div>
                </div>
              ) : (
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {[r.original, r.valeur].map((u, i) => (
                    <div key={i} className={cn("h-14 w-20 overflow-hidden rounded-md bg-sand", i === 0 && "opacity-50")}>
                      {r.type === "video" ? <video src={u} className="h-full w-full object-cover" muted /> : <img src={u} alt="" className="h-full w-full object-cover" />}
                    </div>
                  ))}
                  <span className="text-ink/50">{r.type === "video" ? "Vidéo" : "Photo"} remplacée</span>
                </div>
              )}
              <Button variant="ghost" size="sm" onClick={() => agir(() => supprimer("interface", l.id))}>
                <RotateCcw className="mr-1 h-4 w-4" /> Rétablir
              </Button>
            </li>
          );
        })}
        {!lignes.length && <li className="p-6 text-center text-sm text-ink/50">Aucun changement pour l'instant.</li>}
      </ul>
    </div>
  );
}

function Compte({ session }: { session: Session }) {
  const [mdp, setMdp] = useState("");
  const [ok, setOk] = useState(false);
  const { enCours, erreur, agir } = useAction();
  const changer = async (e: React.FormEvent) => {
    e.preventDefault();
    setOk(false);
    if (
      await agir(async () => {
        const { error } = await supabase.auth.updateUser({ password: mdp });
        if (error) throw new Error(error.message);
      })
    ) {
      setMdp("");
      setOk(true);
    }
  };
  return (
    <form onSubmit={changer} className="max-w-md space-y-4">
      <p className="text-sm text-ink/60">
        Connecté en tant que <strong>{session.user.email}</strong>.
      </p>
      <Champ label="Nouveau mot de passe" aide="8 caractères au minimum.">
        <Input type="password" minLength={8} required value={mdp} onChange={(e) => setMdp(e.target.value)} autoComplete="new-password" />
      </Champ>
      <Erreur texte={erreur} />
      {ok && <p className="text-sm text-emerald-700">Mot de passe changé.</p>}
      <Button type="submit" disabled={enCours}>
        <KeyRound className="mr-2 h-4 w-4" /> Changer le mot de passe
      </Button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Connexion et tableau de bord                                        */

function Connexion() {
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState("");
  const { enCours, erreur, agir } = useAction();
  const entrer = (e: React.FormEvent) => {
    e.preventDefault();
    agir(async () => {
      const { error } = await supabase.auth.signInWithPassword({ email, password: mdp });
      if (error) throw new Error(error.message === "Invalid login credentials" ? "Adresse ou mot de passe incorrect." : error.message);
      signalerSession();
    });
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-sand px-5">
      <form onSubmit={entrer} className="w-full max-w-sm space-y-5 rounded-3xl border border-ink/10 bg-white p-8 shadow-xl">
        <div className="text-center">
          <img src="/eco/corbeau-noir.png" alt="" className="mx-auto h-10 w-auto" />
          <h1 className="eco-title mt-4 text-3xl">Espace admin</h1>
          <p className="mt-1 text-sm text-ink/55">Kemeted &amp; Association</p>
        </div>
        <Champ label="Adresse e-mail">
          <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        </Champ>
        <Champ label="Mot de passe">
          <Input type="password" required value={mdp} onChange={(e) => setMdp(e.target.value)} autoComplete="current-password" />
        </Champ>
        <Erreur texte={erreur} />
        <Button type="submit" className="w-full" disabled={enCours}>
          {enCours && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Se connecter
        </Button>
        <Link to="/" className="block text-center text-sm text-ink/50 hover:text-ink">
          Retour au site
        </Link>
      </form>
    </div>
  );
}

type Edition =
  | { collection: "articles"; id?: string; valeur?: Article }
  | { collection: "evenements"; id?: string; valeur?: Evenement }
  | { collection: "publications"; id?: string; valeur?: Realisation };

function Tableau({ session }: { session: Session }) {
  useVersionContenu();
  const [onglet, setOnglet] = useState("articles");
  const [edition, setEdition] = useState<Edition | null>(null);

  useEffect(() => {
    rafraichirContenu();
    const surErreur = (e: ErrorEvent) => journaliser(e.message, e.error?.stack);
    const surRejet = (e: PromiseRejectionEvent) => journaliser(String(e.reason?.message ?? e.reason), e.reason?.stack);
    window.addEventListener("error", surErreur);
    window.addEventListener("unhandledrejection", surRejet);
    return () => {
      window.removeEventListener("error", surErreur);
      window.removeEventListener("unhandledrejection", surRejet);
    };
  }, []);
  // Accolades obligatoires : React appellerait la valeur renvoyée comme une fonction de nettoyage.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [edition]);

  const articles = elementsDe("articles", ORIGINAUX.articles, idDe.articles);
  const evenements = elementsDe("evenements", ORIGINAUX.evenements, idDe.evenements).sort((a, b) =>
    (b.valeur.date ?? "").localeCompare(a.valeur.date ?? ""),
  );
  const publications = elementsDe("publications", ORIGINAUX.publications, idDe.publications);
  const slugs = useMemo(
    () => ({ articles: new Set(articles.map((x) => x.id)), evenements: new Set(evenements.map((x) => x.id)) }),
    [articles, evenements],
  );

  const quitter = async () => {
    await supabase.auth.signOut();
    signalerSession();
  };

  const fermer = () => setEdition(null);
  const titres = {
    articles: ["Nouvel article", "Modifier l'article"],
    evenements: ["Nouvel événement", "Modifier l'événement"],
    publications: ["Nouvelle publication", "Modifier la publication"],
  };

  return (
    <div className="eco min-h-screen bg-sand" translate="no">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-3 sm:px-8">
          <img src="/eco/corbeau-noir.png" alt="" className="h-7 w-auto" />
          <span className="font-serif text-xl font-semibold">Admin Kemeted</span>
          <Button asChild variant="ghost" size="sm" className="ml-auto">
            <Link to="/">Voir le site</Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={quitter} title="Se déconnecter">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8 pb-32 sm:px-8">
        <FiletErreur retour={fermer}>
        {edition ? (
          <div className="rounded-3xl border border-ink/10 bg-white px-5 pt-6 sm:px-8">
            <button onClick={fermer} className="mb-4 flex items-center gap-1 text-sm text-ink/55 hover:text-ink">
              <ArrowLeft className="h-4 w-4" /> Retour à la liste
            </button>
            <h2 className="eco-title mb-6 text-3xl">
              {titres[edition.collection][edition.id ? 1 : 0]}
            </h2>
            {edition.collection === "articles" && <FormArticle depart={edition.valeur} id={edition.id} pris={slugs.articles} fermer={fermer} />}
            {edition.collection === "evenements" && <FormEvenement depart={edition.valeur} id={edition.id} pris={slugs.evenements} fermer={fermer} />}
            {edition.collection === "publications" && <FormPublication depart={edition.valeur} id={edition.id} fermer={fermer} />}
          </div>
        ) : (
          <Tabs value={onglet} onValueChange={setOnglet}>
            <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start gap-1 bg-white p-1">
              <TabsTrigger value="articles"><FileText className="mr-2 h-4 w-4" />Articles</TabsTrigger>
              <TabsTrigger value="evenements"><CalendarDays className="mr-2 h-4 w-4" />Événements</TabsTrigger>
              <TabsTrigger value="publications"><Images className="mr-2 h-4 w-4" />Publications</TabsTrigger>
              <TabsTrigger value="interface"><Paintbrush className="mr-2 h-4 w-4" />Textes et médias</TabsTrigger>
              <TabsTrigger value="compte"><KeyRound className="mr-2 h-4 w-4" />Compte</TabsTrigger>
            </TabsList>
            <TabsContent value="articles">
              <Liste
                collection="articles"
                elements={articles}
                libelleAjout="Nouvel article"
                apercu={(a) => ({ titre: a.titre, sousTitre: `${POLE_META[a.pole]?.label ?? a.pole} · ${dateLongue(a.date)}`, image: a.couverture ?? undefined })}
                ajouter={() => setEdition({ collection: "articles" })}
                modifier={(e) => setEdition({ collection: "articles", id: e.id, valeur: e.valeur })}
              />
            </TabsContent>
            <TabsContent value="evenements">
              <Liste
                collection="evenements"
                elements={evenements}
                libelleAjout="Nouvel événement"
                apercu={(e) => ({ titre: e.titre, sousTitre: `${e.quand} · ${e.ou}`, image: e.image })}
                ajouter={() => setEdition({ collection: "evenements" })}
                modifier={(e) => setEdition({ collection: "evenements", id: e.id, valeur: e.valeur })}
              />
            </TabsContent>
            <TabsContent value="publications">
              <Liste
                collection="publications"
                elements={publications}
                libelleAjout="Nouvelle publication"
                apercu={(r) => ({ titre: r.titre, sousTitre: [r.date && dateLongue(r.date), r.video && "vidéo"].filter(Boolean).join(" · "), image: r.image })}
                ajouter={() => setEdition({ collection: "publications" })}
                modifier={(e) => setEdition({ collection: "publications", id: e.id, valeur: e.valeur })}
              />
            </TabsContent>
            <TabsContent value="interface">
              <Interface />
            </TabsContent>
            <TabsContent value="compte">
              <Compte session={session} />
            </TabsContent>
          </Tabs>
        )}
        </FiletErreur>
      </main>
    </div>
  );
}

export default function Admin() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [admin, setAdmin] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    document.title = "Admin | Kemeted";
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setAdmin(undefined);
      return;
    }
    supabase.rpc("est_admin").then(({ data }) => setAdmin(data === true));
  }, [session]);

  if (session === undefined || (session && admin === undefined)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand">
        <Loader2 className="h-6 w-6 animate-spin text-ink/40" />
      </div>
    );
  }
  if (!session) return <Connexion />;
  if (!admin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-sand px-5 text-center">
        <p>Ce compte n'a pas les droits d'administration.</p>
        <Button variant="outline" onClick={() => supabase.auth.signOut()}>Se déconnecter</Button>
      </div>
    );
  }
  return <Tableau session={session} />;
}
