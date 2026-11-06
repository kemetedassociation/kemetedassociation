/* Onglets du tableau de bord pour les autres sites Kemeted : les œuvres du
 * Museum (kemeted-association.fr), et les liens vers le mode édition du Museum
 * et de Saveur et vers l'admin du Registre. */

import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Loader2, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { enregistrer } from "@/admin/supabase";
import { lignesDe, useVersionContenu } from "@/admin/donnees";
import { slugLibre } from "@/admin/formats";
import ChampMedia from "@/admin/ChampMedia";
import { Champ, Erreur, Liste, Pied, annoncer, elementsDe, estMasque, useAction, verifier } from "./briques";

export const MUSEUM = "https://kemeted-association.fr";
export const SAVEUR = "https://kemetedassociation.github.io/kemeted-pop-soda/project/";
export const REGISTRE_ADMIN = "https://kemetedassociation.github.io/kemeted-art-registry/admin/";

/** Même forme que src/data/oeuvres.ts du Museum. */
type Categorie = "masque" | "peinture" | "photo" | "sculpture";
export interface Oeuvre {
  id: number;
  cat: Categorie;
  img: string;
  title: string;
  artist: string;
  year: string;
  story: string;
  artistName: string;
  artistTitle: string;
  artistStory: string;
  donTxt: string;
  slug: string;
  technique?: string;
  dimensions?: string;
  artistPhoto?: string;
  vues?: { src: string; legende: string }[];
  nouveau?: boolean;
}

const CATEGORIES: Record<Categorie, string> = { masque: "Masque", peinture: "Peinture", photo: "Photographie", sculpture: "Sculpture" };

/** Adresse complète d'une image du Museum (les œuvres du code ont des chemins relatifs). */
const absolue = (src?: string) => (src?.startsWith("/") ? MUSEUM + src : src);

/** Les œuvres écrites dans le code du Museum, publiées par son build dans /oeuvres.json. */
function useOeuvresDuCode() {
  const [oeuvres, setOeuvres] = useState<Oeuvre[] | null>(null);
  const [erreur, setErreur] = useState("");
  useEffect(() => {
    fetch(`${MUSEUM}/oeuvres.json`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Museum ${r.status}`))))
      .then(setOeuvres)
      .catch(() => {
        setErreur("Impossible de lire la collection du Museum pour l'instant. Les œuvres ajoutées ici restent modifiables.");
        setOeuvres([]);
      });
  }, []);
  return { oeuvres, erreur };
}

function Bloc({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-5 rounded-2xl border border-ink/10 p-4 sm:p-5">
      <legend className="px-2 font-serif text-xl font-semibold">{titre}</legend>
      {children}
    </fieldset>
  );
}

function FormOeuvre({
  depart,
  slug,
  toutes,
  fermer,
}: {
  depart?: Oeuvre;
  slug?: string;
  toutes: Oeuvre[];
  fermer: () => void;
}) {
  const [o, setO] = useState<Oeuvre>(
    depart ?? {
      id: Math.max(0, ...toutes.map((x) => x.id ?? 0)) + 1,
      cat: "peinture",
      img: "",
      title: "",
      artist: "",
      year: String(new Date().getFullYear()),
      story: "",
      artistName: "",
      artistTitle: "",
      artistStory: "",
      donTxt: "",
      slug: "",
    },
  );
  const [vues, setVues] = useState(depart?.vues ?? []);
  const { enCours, erreur, agir } = useAction();
  const maj = (p: Partial<Oeuvre>) => setO((x) => ({ ...x, ...p }));

  const envoyer = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const cle = slug ?? slugLibre(o.title, new Set(toutes.map((x) => x.slug)));
    const v = vues.filter((x) => x.src);
    const fini: Oeuvre = {
      ...o,
      slug: cle,
      artist: o.artist.trim() || o.artistName,
      technique: o.technique || undefined,
      dimensions: o.dimensions || undefined,
      artistPhoto: o.artistPhoto || undefined,
      vues: v.length ? v : undefined,
      nouveau: o.nouveau || undefined,
    };
    const ok = await agir(async () => {
      verifier([
        [!!o.title.trim(), "le titre"],
        [!!o.img, "la photo de l'œuvre"],
        [!!o.artistName.trim(), "le nom de l'artiste"],
        [!!o.story.trim(), "l'histoire de l'œuvre"],
      ]);
      // Une seule « Nouvelle œuvre » mise en avant sur l'accueil du Museum.
      if (fini.nouveau) {
        for (const x of toutes) {
          if (x.slug === cle || !x.nouveau) continue;
          const data = lignesDe("oeuvres").find((l) => l.id === x.slug)?.data ?? {};
          await enregistrer("oeuvres", x.slug, { ...data, nouveau: false }, estMasque("oeuvres", x.slug));
        }
      }
      return enregistrer("oeuvres", cle, JSON.parse(JSON.stringify(fini)), estMasque("oeuvres", cle));
    });
    if (ok) {
      annoncer(slug ? "Œuvre enregistrée" : "Œuvre ajoutée au Museum", `${MUSEUM}/oeuvre/${cle}`);
      fermer();
    }
  };

  return (
    <form onSubmit={envoyer} noValidate className="space-y-6">
      <Bloc titre="L'œuvre">
        <Champ label="Titre">
          <Input required value={o.title} onChange={(e) => maj({ title: e.target.value })} />
        </Champ>
        <Champ label="Photo de l'œuvre">
          <ChampMedia valeur={o.img} onChange={(v) => maj({ img: v })} base={MUSEUM} />
        </Champ>
        <div className="grid gap-5 sm:grid-cols-3">
          <Champ label="Catégorie">
            <Select value={o.cat} onValueChange={(v) => maj({ cat: v as Categorie })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(CATEGORIES).map(([k, l]) => (
                  <SelectItem key={k} value={k}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Champ>
          <Champ label="Année ou époque" aide="« 2026 », « XXe siècle »…">
            <Input value={o.year} onChange={(e) => maj({ year: e.target.value })} />
          </Champ>
          <Champ label="Technique" aide="Facultatif : « Acrylique sur toile ».">
            <Input value={o.technique ?? ""} onChange={(e) => maj({ technique: e.target.value })} />
          </Champ>
        </div>
        <Champ label="Dimensions" aide="Facultatif : « 70 × 50 cm ».">
          <Input value={o.dimensions ?? ""} onChange={(e) => maj({ dimensions: e.target.value })} />
        </Champ>
        <Champ label="L'histoire de l'œuvre" aide="Ce que l'œuvre raconte, comment elle est née. Affiché sur sa page.">
          <Textarea required rows={8} value={o.story} onChange={(e) => maj({ story: e.target.value })} />
        </Champ>
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Autres vues</Label>
          <p className="text-xs text-ink/50">Facultatif : dos de la toile, détail, atelier…</p>
          {vues.map((v, i) => (
            <div key={i} className="space-y-2 rounded-xl bg-sand/60 p-3">
              <ChampMedia
                valeur={v.src}
                base={MUSEUM}
                onChange={(src) => setVues((l) => l.map((x, j) => (j === i ? { ...x, src } : x)))}
              />
              <div className="flex gap-2">
                <Input
                  value={v.legende}
                  placeholder="Légende"
                  onChange={(e) => setVues((l) => l.map((x, j) => (j === i ? { ...x, legende: e.target.value } : x)))}
                />
                <Button type="button" variant="ghost" size="icon" title="Retirer" onClick={() => setVues((l) => l.filter((_, j) => j !== i))}>
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => setVues((l) => [...l, { src: "", legende: "" }])}>
            <Plus className="mr-2 h-4 w-4" /> Ajouter une vue
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <Switch checked={!!o.nouveau} onCheckedChange={(v) => maj({ nouveau: v })} id="nouveau" />
          <Label htmlFor="nouveau">Mettre en avant sur l'accueil (« Nouvelle œuvre »)</Label>
        </div>
      </Bloc>

      <Bloc titre="L'artiste">
        <div className="grid gap-5 sm:grid-cols-2">
          <Champ label="Nom de l'artiste" aide="Ou de la tradition, pour une œuvre anonyme.">
            <Input required value={o.artistName} onChange={(e) => maj({ artistName: e.target.value })} />
          </Champ>
          <Champ label="Artiste et origine" aide="Ligne sous le titre : « Claudine Dan, Bénin / France ».">
            <Input value={o.artist} onChange={(e) => maj({ artist: e.target.value })} />
          </Champ>
        </div>
        <Champ label="Présentation courte" aide="« Peintre franco-béninoise, née à Cotonou en 1968 ».">
          <Input value={o.artistTitle} onChange={(e) => maj({ artistTitle: e.target.value })} />
        </Champ>
        <Champ label="L'histoire de l'artiste">
          <Textarea rows={6} value={o.artistStory} onChange={(e) => maj({ artistStory: e.target.value })} />
        </Champ>
        <Champ label="Portrait de l'artiste" aide="Facultatif.">
          <ChampMedia valeur={o.artistPhoto ?? ""} onChange={(v) => maj({ artistPhoto: v })} base={MUSEUM} vide="Pas de portrait" />
        </Champ>
      </Bloc>

      <Bloc titre="Le don">
        <Champ label="À quoi sert un don pour cette œuvre" aide="Affiché à côté des boutons de don.">
          <Textarea rows={3} value={o.donTxt} onChange={(e) => maj({ donTxt: e.target.value })} />
        </Champ>
      </Bloc>

      <Pied enCours={enCours} annuler={fermer} nouveau={!slug} erreur={erreur} />
    </form>
  );
}

export function OngletMuseum() {
  useVersionContenu();
  const { oeuvres, erreur } = useOeuvresDuCode();
  const [edition, setEdition] = useState<{ slug?: string; valeur?: Oeuvre } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [edition]);

  if (!oeuvres) {
    return (
      <div className="flex justify-center p-10">
        <Loader2 className="h-6 w-6 animate-spin text-ink/40" />
      </div>
    );
  }

  // Ajoutées depuis l'admin : en fin de collection, comme sur le Museum.
  const items = elementsDe("oeuvres", oeuvres, (o) => o.slug);
  const ordonnes = [...items.filter((x) => x.duCode), ...items.filter((x) => !x.duCode)];

  if (edition) {
    return (
      <div className="rounded-3xl border border-ink/10 bg-white px-5 pt-6 sm:px-8">
        <button onClick={() => setEdition(null)} className="mb-4 flex items-center gap-1 text-sm text-ink/55 hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Retour aux œuvres
        </button>
        <h2 className="eco-title mb-6 text-3xl">{edition.slug ? "Modifier l'œuvre" : "Nouvelle œuvre"}</h2>
        <FormOeuvre depart={edition.valeur} slug={edition.slug} toutes={items.map((x) => x.valeur)} fermer={() => setEdition(null)} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink/10 bg-white p-4 text-sm">
        <span className="text-ink/65">
          Les œuvres de <strong>kemeted-association.fr</strong>. Pour les textes et photos des autres parties du Museum, utilisez le mode
          édition.
        </span>
        <Button asChild variant="outline" size="sm" className="ml-auto">
          <a href={`${MUSEUM}/?edition`} target="_blank" rel="noreferrer">
            Museum en mode édition <ArrowUpRight className="ml-1 h-4 w-4" />
          </a>
        </Button>
      </div>
      <Erreur texte={erreur} />
      <Liste
        collection="oeuvres"
        elements={ordonnes}
        libelleAjout="Nouvelle œuvre"
        apercu={(o) => ({ titre: o.title, sousTitre: [o.artistName, CATEGORIES[o.cat], o.year].filter(Boolean).join(" · "), image: absolue(o.img) })}
        ajouter={() => setEdition({})}
        modifier={(e) => setEdition({ slug: e.id, valeur: e.valeur })}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Saveur et Registre                                                  */

function Carte({ titre, texte, children }: { titre: string; texte: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-5">
      <h3 className="font-serif text-2xl font-semibold">{titre}</h3>
      <div className="mt-2 space-y-2 text-sm text-ink/65">{texte}</div>
      <div className="mt-4 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function OngletAutresSites() {
  return (
    <div className="grid gap-4">
      <Carte
        titre="Kemeted Saveur"
        texte={
          <>
            <p>Changez les textes et les photos de la boutique : descriptions des jus, accroches, visuels. Ouvrez le site en mode édition,
              connectez-vous (une fois), puis touchez l'élément à modifier.</p>
            <p>
              Les <strong>prix</strong> ne se changent pas ici : ils sont aussi enregistrés côté paiement Stripe, pour que le client paie
              toujours le prix affiché. Pour un changement de prix, demandez-le.
            </p>
          </>
        }
      >
        <Button asChild>
          <a href={`${SAVEUR}?edition`} target="_blank" rel="noreferrer">
            Saveur en mode édition <ArrowUpRight className="ml-1 h-4 w-4" />
          </a>
        </Button>
      </Carte>
      <Carte
        titre="Kemeted Museum"
        texte={<p>Les œuvres se gèrent dans l'onglet Museum. Pour le reste du site (accueil, textes, photos), passez par le mode édition.</p>}
      >
        <Button asChild variant="outline">
          <a href={`${MUSEUM}/?edition`} target="_blank" rel="noreferrer">
            Museum en mode édition <ArrowUpRight className="ml-1 h-4 w-4" />
          </a>
        </Button>
      </Carte>
      <Carte
        titre="Registre des œuvres"
        texte={<p>Passeports numériques, puces NFC et certificats : le Registre a son propre espace d'administration.</p>}
      >
        <Button asChild variant="outline">
          <a href={REGISTRE_ADMIN} target="_blank" rel="noreferrer">
            Ouvrir l'admin du Registre <ArrowUpRight className="ml-1 h-4 w-4" />
          </a>
        </Button>
      </Carte>
    </div>
  );
}
