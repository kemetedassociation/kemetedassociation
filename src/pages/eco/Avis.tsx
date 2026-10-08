import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, Send, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TLink } from "@/eco/transition";
import { AVIS, SOUTIENS } from "@/eco/soutiens";
import { LIENS } from "@/eco/ecosystem";
import { cn } from "@/lib/utils";

/**
 * Les avis sont envoyés au formulaire Netlify « avis » du Kemeted Museum,
 * pour tout retrouver au même endroit. Le message est préfixé pour savoir
 * qu'il vient de ce site.
 */
async function envoyerAvis(data: Record<string, string>) {
  const body = new URLSearchParams({ "form-name": "avis", ...data }).toString();
  await fetch("https://kemeted-museum.netlify.app/", {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
}

function Polaroid({ i, prenom, montant, objet, image }: (typeof SOUTIENS)[number] & { i: number }) {
  const tilt = [-4, 3, -2, 5, -3][i % 5];
  return (
    <motion.div
      className="relative w-48 shrink-0 origin-top sm:w-56"
      initial={{ opacity: 0, y: -60, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 * i, type: "spring", stiffness: 120, damping: 12 }}
      whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
    >
      {/* Pince */}
      <div className="absolute -top-4 left-1/2 z-10 h-7 w-3 -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#c9a86a] to-[#8a6a33] shadow" />
      <div className="border border-ink/5 bg-white p-3 pb-3 shadow-[0_20px_40px_-14px_rgba(60,40,10,0.45)]">
        <img src={image} alt="" className="aspect-square w-full object-cover" />
        <div className="pt-3 text-center font-serif text-xl italic text-ink">
          {prenom}, {montant} €
        </div>
      </div>
      <div className="mt-3 text-center text-xs text-ink/55">pour {objet}</div>
    </motion.div>
  );
}

export default function Avis() {
  const [note, setNote] = useState(0);
  const [hover, setHover] = useState(0);
  const [etat, setEtat] = useState<"idle" | "envoi" | "ok" | "erreur">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("site-web")) return; // pot de miel anti-spam
    setEtat("envoi");
    try {
      await envoyerAvis({
        note: String(note || ""),
        nom: String(f.get("nom") || ""),
        email: String(f.get("email") || ""),
        message: `[kemeted-association.org] ${String(f.get("message") || "")}`,
        "accord-publication": f.get("accord") ? "oui" : "non",
      });
      setEtat("ok");
    } catch {
      setEtat("erreur");
    }
  };

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <section className="px-5 pb-10 pt-36 text-center sm:px-10">
          <div className="eco-kicker mb-5">Avis et soutiens</div>
          <h1 className="eco-title mx-auto max-w-4xl text-6xl sm:text-8xl">
            Ils font vivre <span className="eco-gold-text italic">le lien</span>
          </h1>
        </section>

        {/* Corde à linge des soutiens réels */}
        <section className="relative overflow-hidden px-5 pb-24 pt-10">
          <svg className="absolute inset-x-0 top-10 h-16 w-full" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M0 8 Q 500 70 1000 8"
              fill="none"
              stroke="rgba(26,26,26,0.3)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            />
          </svg>
          <div className="relative mx-auto flex max-w-5xl flex-wrap justify-center gap-8 pt-14">
            {SOUTIENS.map((s, i) => (
              <Polaroid key={i} i={i} {...s} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <TLink to="/don" className="eco-btn-gold">
              <Heart className="h-4 w-4" /> Rejoindre les soutiens
            </TLink>
          </div>
        </section>

        {/* Avis publiés */}
        <section className="px-5 py-20 sm:px-10">
          <div className="mx-auto max-w-6xl">
            {AVIS.length > 0 ? (
              <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {AVIS.map((a, i) => (
                  <motion.figure
                    key={i}
                    className="eco-card mb-4 break-inside-avoid p-6"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 3) * 0.1 }}
                  >
                    {a.note ? (
                      <div className="mb-3 flex gap-1">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className={cn("h-4 w-4", k < a.note! ? "fill-gold text-gold-deep" : "text-ink/20")} />
                        ))}
                      </div>
                    ) : null}
                    <blockquote className="font-serif text-xl leading-snug">« {a.texte} »</blockquote>
                    <figcaption className="mt-4 text-sm text-ink/55">
                      {a.nom}
                      {a.contexte ? `, ${a.contexte}` : ""}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            ) : (
              <p className="text-center font-serif text-2xl italic text-ink/60">
                Les premiers avis arrivent. Le vôtre peut ouvrir la marche.
              </p>
            )}
          </div>
        </section>

        {/* Formulaire */}
        <section className="px-5 pb-28 sm:px-10">
          <div className="mx-auto max-w-2xl">
            <div className="eco-card relative overflow-hidden p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {etat === "ok" ? (
                  <motion.div
                    key="ok"
                    className="py-10 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <motion.div
                      className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16 }}
                    >
                      <Check className="h-8 w-8" />
                    </motion.div>
                    <h2 className="eco-title text-4xl">Merci !</h2>
                    <p className="mt-3 text-ink/65">Votre avis nous est bien parvenu. Nous le lisons avec attention.</p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h2 className="eco-title mb-2 text-4xl sm:text-5xl">Laisser un avis</h2>
                    <p className="mb-8 text-ink/60">Une visite, un atelier, un jus, une rencontre : racontez-nous.</p>

                    <div className="mb-6 flex gap-1" onMouseLeave={() => setHover(0)}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <motion.button
                          type="button"
                          key={n}
                          onMouseEnter={() => setHover(n)}
                          onClick={() => setNote(n)}
                          whileTap={{ scale: 0.8 }}
                          animate={{ scale: (hover || note) >= n ? 1.12 : 1 }}
                          aria-label={`${n} sur 5`}
                          className="flex h-11 w-11 items-center justify-center"
                        >
                          <Star className={cn("h-8 w-8 transition-colors", (hover || note) >= n ? "fill-gold text-gold-deep" : "text-ink/25")} />
                        </motion.button>
                      ))}
                    </div>

                    <input name="site-web" className="hidden" tabIndex={-1} autoComplete="off" />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        name="nom"
                        required
                        placeholder="Prénom"
                        className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 outline-none placeholder:text-ink/40 focus:border-gold"
                      />
                      <input
                        name="email"
                        type="email"
                        placeholder="Email (facultatif)"
                        className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 outline-none placeholder:text-ink/40 focus:border-gold"
                      />
                    </div>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Votre avis"
                      className="mt-3 w-full rounded-xl border border-ink/15 bg-transparent px-4 py-3 outline-none placeholder:text-ink/40 focus:border-gold"
                    />
                    <label className="mt-4 flex min-h-[44px] cursor-pointer items-start gap-3 text-sm text-ink/65">
                      <input name="accord" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#d4af37]" />
                      J'accepte que mon avis et mon prénom soient publiés sur le site.
                    </label>
                    <button type="submit" disabled={etat === "envoi"} className="eco-btn-gold mt-6 w-full !py-4 disabled:opacity-60">
                      {etat === "envoi" ? "Envoi..." : "Envoyer mon avis"} <Send className="h-4 w-4" />
                    </button>
                    {etat === "erreur" && (
                      <p className="mt-3 text-center text-sm text-[#b8452e]">
                        L'envoi n'a pas abouti. Écrivez-nous à{" "}
                        <a className="underline" href={`mailto:${LIENS.email}`}>
                          {LIENS.email}
                        </a>
                        .
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
