import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/eco/PageHero";
import { COORDONNEES, LIENS } from "@/eco/ecosystem";
import { envoyerFormulaire } from "@/eco/formulaires";
import { cn } from "@/lib/utils";

const MOTIFS = ["Partenariat", "Bénévolat", "Don ou financement", "Proposition de projet", "Événement", "Presse ou média", "Autre"];

const champ =
  "w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3.5 text-[15px] outline-none transition-colors placeholder:text-ink/40 focus:border-gold";

export default function Contact() {
  const [motif, setMotif] = useState(MOTIFS[0]);
  const [etat, setEtat] = useState<"idle" | "envoi" | "ok" | "erreur">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("site-web")) return;
    setEtat("envoi");
    const ok = await envoyerFormulaire("contact", {
      nom: String(f.get("nom") || ""),
      email: String(f.get("email") || ""),
      telephone: String(f.get("telephone") || ""),
      motif,
      message: String(f.get("message") || ""),
    });
    setEtat(ok ? "ok" : "erreur");
  };

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <PageHero
          kicker="Contact"
          lignes={["Parlons", "ensemble."]}
          intro="Partenariat, bénévolat, projet, événement ou simple question : écrivez-nous, nous répondons sous 24 h ouvrées."
        >
          <div className="mt-8 grid grid-cols-3 gap-2 sm:max-w-lg">
            {[
              { href: `tel:${LIENS.telephone}`, icon: Phone, label: "Appeler" },
              { href: `mailto:${LIENS.email}`, icon: Mail, label: "Écrire" },
              { href: COORDONNEES.carte, icon: MapPin, label: "Itinéraire", ext: true },
            ].map((a, i) => (
              <motion.a
                key={a.label}
                href={a.href}
                {...(a.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="eco-card flex min-h-[76px] flex-col items-center justify-center gap-1.5 text-sm font-medium active:scale-95"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
              >
                <a.icon className="h-5 w-5 text-gold-deep" />
                {a.label}
              </motion.a>
            ))}
          </div>
        </PageHero>

        <section className="px-5 pb-20 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Formulaire */}
            <div className="eco-card relative overflow-hidden p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {etat === "ok" ? (
                  <motion.div key="ok" className="py-12 text-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                    <motion.div
                      className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16 }}
                    >
                      <Check className="h-8 w-8" />
                    </motion.div>
                    <h2 className="eco-title text-4xl">Message envoyé !</h2>
                    <p className="mt-3 text-ink/65">Merci, nous vous répondons sous 24 h ouvrées.</p>
                    <button onClick={() => setEtat("idle")} className="eco-btn-ghost mt-8">
                      Envoyer un autre message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                    <h2 className="eco-title text-4xl">Écrivez-nous</h2>
                    <input name="site-web" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

                    <fieldset>
                      <legend className="mb-2 text-sm font-medium text-ink/70">Votre demande concerne</legend>
                      <div className="chips-scroll flex flex-wrap gap-2">
                        {MOTIFS.map((m) => (
                          <button
                            type="button"
                            key={m}
                            onClick={() => setMotif(m)}
                            aria-pressed={motif === m}
                            className={cn(
                              "min-h-[40px] rounded-full border px-4 text-sm transition-colors",
                              motif === m ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink/75",
                            )}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-ink/70">Nom complet</span>
                        <input name="nom" required autoComplete="name" placeholder="Votre nom et prénom" className={champ} />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-ink/70">Email</span>
                        <input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="vous@exemple.fr" className={champ} />
                      </label>
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ink/70">Téléphone (facultatif)</span>
                      <input name="telephone" type="tel" autoComplete="tel" inputMode="tel" placeholder="06 00 00 00 00" className={champ} />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ink/70">Message</span>
                      <textarea name="message" required rows={6} placeholder="Décrivez votre demande" className={cn(champ, "resize-y")} />
                    </label>
                    <button type="submit" disabled={etat === "envoi"} className="eco-btn-gold w-full !py-4 text-base disabled:opacity-60">
                      {etat === "envoi" ? "Envoi..." : "Envoyer le message"} <Send className="h-4 w-4" />
                    </button>
                    {etat === "erreur" && (
                      <p className="text-center text-sm text-[#b8452e]">
                        L'envoi n'a pas abouti. Écrivez-nous directement à{" "}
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

            {/* Infos pratiques */}
            <div className="space-y-4">
              <div className="eco-card overflow-hidden">
                <iframe
                  title={`Kemeted & Association, ${COORDONNEES.rue}, Besançon`}
                  src="https://www.google.com/maps?q=3%20rue%20Granvelle%2C%2025000%20Besan%C3%A7on&output=embed"
                  className="aspect-[4/3] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex items-start gap-3 p-5 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  <span>
                    <span className="font-semibold">Nos bureaux</span>
                    <br />
                    {COORDONNEES.rue}, {COORDONNEES.ville}
                  </span>
                </div>
              </div>
              <div className="eco-card p-5">
                <div className="mb-3 flex items-center gap-2 font-semibold">
                  <Clock className="h-4 w-4 text-gold-deep" /> Disponibilités
                </div>
                <dl className="space-y-2 text-sm">
                  {[
                    ["Lundi au vendredi", "9 h à 18 h"],
                    ["Week-end", "Sur rendez-vous"],
                    ["Réponse par email", "Sous 24 h ouvrées"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-ink/60">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <a href={LIENS.instagram} target="_blank" rel="noopener noreferrer" className="eco-card flex min-h-[64px] items-center gap-3 p-5 text-sm">
                <Instagram className="h-5 w-5 text-gold-deep" />
                <span>
                  <span className="font-semibold">Toute notre actualité</span>
                  <br />
                  {LIENS.instagramPseudo}
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
