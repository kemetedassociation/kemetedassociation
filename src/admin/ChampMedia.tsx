import { useRef, useState } from "react";
import { ImageUp, Loader2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { envoyerMedia } from "./supabase";

export const estVideo = (url: string) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url);

/** Aperçu, envoi d'un fichier depuis l'ordinateur ou le téléphone, ou adresse collée. */
export default function ChampMedia({
  valeur,
  onChange,
  accepte = "image",
  vide = "Aucun média",
  base = "",
}: {
  valeur: string;
  onChange: (url: string) => void;
  accepte?: "image" | "video" | "tout";
  vide?: string;
  /** Site des adresses relatives (/oeuvres/…), pour l'aperçu d'un média d'un autre site Kemeted. */
  base?: string;
}) {
  const fichier = useRef<HTMLInputElement>(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");

  const choisir = async (f?: File) => {
    if (!f) return;
    setEnvoi(true);
    setErreur("");
    try {
      onChange(await envoyerMedia(f));
    } catch (e) {
      setErreur((e as Error).message);
    } finally {
      setEnvoi(false);
      if (fichier.current) fichier.current.value = "";
    }
  };

  const types = { image: "image/*", video: "video/*", tout: "image/*,video/*" }[accepte];

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-ink/10 bg-sand text-center text-xs text-ink/40">
          {!valeur ? (
            vide
          ) : estVideo(valeur) ? (
            <video src={valeur.startsWith("/") ? base + valeur : valeur} className="h-full w-full object-cover" muted playsInline />
          ) : (
            <img src={valeur.startsWith("/") ? base + valeur : valeur} alt="" className="h-full w-full object-cover" />
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <button
            type="button"
            onClick={() => fichier.current?.click()}
            disabled={envoi}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm font-medium hover:border-ink/30 disabled:opacity-60"
          >
            {envoi ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageUp className="h-4 w-4" />}
            {envoi ? "Envoi en cours…" : accepte === "video" ? "Choisir une vidéo" : accepte === "tout" ? "Choisir une photo ou une vidéo" : "Choisir une photo"}
          </button>
          <div className="flex gap-1">
            <Input value={valeur} onChange={(e) => onChange(e.target.value)} placeholder="ou collez une adresse" className="h-8 text-xs" />
            {valeur && (
              <button type="button" onClick={() => onChange("")} className="rounded-md px-2 text-ink/40 hover:text-ink" aria-label="Retirer">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
      {erreur && <p className="text-sm text-red-600">{erreur}</p>}
      <input ref={fichier} type="file" accept={types} hidden onChange={(e) => choisir(e.target.files?.[0])} />
    </div>
  );
}
