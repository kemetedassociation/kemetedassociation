import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, Send } from "lucide-react";
import { inscrireNewsletter, type ResultatInscription } from "./inscription";
import { cn } from "@/lib/utils";

/** Formulaire d'inscription à la newsletter, en version large ou compacte (pied de page). */
export default function Newsletter({ compact = false, className }: { compact?: boolean; className?: string }) {
  const [email, setEmail] = useState("");
  const [etat, setEtat] = useState<"idle" | "envoi" | ResultatInscription>("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setEtat("envoi");
    setEtat(await inscrireNewsletter(email));
  };

  const fini = etat === "ok" || etat === "deja";

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait">
        {fini ? (
          <motion.div
            key="ok"
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-ink"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <Check className="h-5 w-5" />
            </motion.span>
            <p className="text-sm text-ink/75">
              {etat === "ok"
                ? "C'est noté ! Vous recevrez nos prochains événements et actualités."
                : "Cette adresse est déjà inscrite, merci de votre fidélité."}
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -8 }}>
            <div
              className={cn(
                "flex items-center gap-2 rounded-full border border-ink/15 bg-paper p-1.5 pl-4 transition-colors focus-within:border-gold",
                !compact && "shadow-[0_14px_30px_-18px_rgba(60,40,10,0.4)]",
              )}
            >
              <Mail className="h-4 w-4 shrink-0 text-ink/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                aria-label="Votre adresse email"
                className="min-h-[44px] min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink/40"
              />
              <button type="submit" disabled={etat === "envoi"} className="eco-btn-gold min-h-[44px] shrink-0 !px-4 !py-2 disabled:opacity-60">
                <span className={cn(compact && "sr-only sm:not-sr-only")}>{etat === "envoi" ? "Envoi..." : "S'inscrire"}</span>
                <Send className="h-4 w-4" />
              </button>
            </div>
            {etat === "erreur" ? (
              <p className="mt-2 text-xs text-[#b8452e]">L'inscription n'a pas abouti, réessayez dans un instant.</p>
            ) : (
              <p className="mt-2 text-xs text-ink/45">Un email de temps en temps, désinscription en un clic.</p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
