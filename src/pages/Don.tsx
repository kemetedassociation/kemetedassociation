import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, HandHelping, Handshake, Lock, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TLink } from "@/eco/transition";
import { LIENS } from "@/eco/ecosystem";
import { SOUTIENS } from "@/eco/soutiens";
import { cn } from "@/lib/utils";

const MONTANTS = [
  { v: 10, impact: "des repas nutritifs pour 3 enfants pendant une semaine" },
  { v: 25, impact: "une session de formation professionnelle pour un adulte" },
  { v: 50, impact: "du matériel éducatif pour équiper une salle de classe" },
  { v: 100, impact: "le soutien d'une famille en difficulté pendant un mois" },
  { v: 250, impact: "le lancement d'un micro-projet local" },
];

const USAGE = [
  { label: "Programmes d'aide directe", pct: 75, color: "#d4af37" },
  { label: "Éducation et formation", pct: 15, color: "#cc7722" },
  { label: "Frais administratifs", pct: 7, color: "#8a8178" },
  { label: "Communication", pct: 3, color: "#d0583f" },
];

function AnimatedNumber({ value, suffix = " €" }: { value: number; suffix?: string }) {
  const mv = useMotionValue(value);
  const rounded = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
    return c.stop;
  }, [value, mv]);
  return <motion.span>{rounded}</motion.span>;
}

export default function Don() {
  const [montant, setMontant] = useState(25);
  const [libre, setLibre] = useState("");
  const value = libre ? Math.max(0, Number(libre) || 0) : montant;
  const impact =
    [...MONTANTS].reverse().find((m) => value >= m.v)?.impact ?? "un coup de pouce immédiat là où c'est le plus urgent";

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        {/* Héros + sélecteur */}
        <section className="relative overflow-hidden px-5 pb-24 pt-32 sm:px-10">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(800px 500px at 75% 30%, rgba(212,175,55,0.14), transparent 60%), radial-gradient(700px 500px at 0% 100%, rgba(204,119,34,0.08), transparent 60%)" }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <motion.div className="eco-kicker mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                Faire un don
              </motion.div>
              <h1 className="eco-title text-6xl sm:text-7xl lg:text-8xl">
                {["Chaque don", "tisse le lien."].map((l, i) => (
                  <span key={l} className="block overflow-hidden">
                    <motion.span
                      className={cn("block", i === 1 && "eco-gold-text italic")}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p
                className="mt-7 max-w-md text-lg font-light text-ink/70"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Votre soutien finance directement nos actions de solidarité, d'éducation et de valorisation des
                cultures africaines, entre l'Afrique et l'Europe.
              </motion.p>
            </div>

            <motion.div
              className="eco-card p-6 sm:p-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 font-grotesk text-sm text-ink/60">Choisissez un montant</div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {MONTANTS.map((m) => {
                  const on = !libre && montant === m.v;
                  return (
                    <button
                      key={m.v}
                      onClick={() => {
                        setLibre("");
                        setMontant(m.v);
                      }}
                      className={cn(
                        "relative rounded-xl border py-3 font-grotesk text-sm font-semibold transition-colors",
                        on ? "border-gold text-ink" : "border-ink/15 bg-paper text-ink hover:border-ink/40",
                      )}
                    >
                      {on && (
                        <motion.span
                          layoutId="don-pill"
                          className="absolute inset-0 rounded-xl bg-gold"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{m.v} €</span>
                    </button>
                  );
                })}
                <input
                  inputMode="numeric"
                  placeholder="Autre"
                  value={libre}
                  onChange={(e) => setLibre(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
                  className={cn(
                    "col-span-3 rounded-xl border bg-transparent px-3 py-3 text-center font-grotesk text-sm font-semibold text-ink outline-none placeholder:text-ink/40 sm:col-span-1",
                    libre ? "border-gold" : "border-ink/15 focus:border-ink/40",
                  )}
                  aria-label="Montant libre en euros"
                />
              </div>

              <div className="mt-8 rounded-2xl bg-sand p-6">
                <div className="eco-title text-6xl text-gold-deep sm:text-7xl">
                  <AnimatedNumber value={value} />
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={impact}
                    className="mt-3 min-h-[3rem] text-ink/80"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    Pour financer {impact}.
                  </motion.p>
                </AnimatePresence>
                <div className="mt-4 flex items-baseline justify-between border-t border-ink/10 pt-4 text-sm">
                  <span className="text-ink/60">Coût réel après réduction d'impôt (66 %)</span>
                  <span className="font-grotesk text-lg font-semibold text-ink">
                    <AnimatedNumber value={value * 0.34} />
                  </span>
                </div>
              </div>

              <a
                href={LIENS.stripeDon}
                target="_blank"
                rel="noopener noreferrer"
                className="eco-btn-gold mt-6 w-full !py-4 text-base"
              >
                Donner {value > 0 ? `${value} €` : ""} <ArrowUpRight className="h-5 w-5" />
              </a>
              <p className="mt-3 flex items-center justify-center gap-2 text-xs text-ink/50">
                <Lock className="h-3.5 w-3.5" /> Paiement sécurisé par Stripe, vous y confirmez le montant.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Utilisation des fonds */}
        <section className="px-5 py-24 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <div className="eco-kicker mb-4">Transparence</div>
              <h2 className="eco-title text-5xl sm:text-6xl">Où va votre argent.</h2>
              <p className="mt-6 max-w-md text-ink/65">
                La réduction d'impôt s'applique dans la limite de 20 % du revenu imposable. Un reçu fiscal vous est
                adressé pour chaque don.
              </p>
            </div>
            <div className="space-y-6">
              {USAGE.map((u, i) => (
                <div key={u.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{u.label}</span>
                    <span className="font-grotesk text-ink/60">{u.pct} %</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-ink/10">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: u.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${u.pct}%` }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ delay: i * 0.12, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ils ont donné */}
        {SOUTIENS.length > 0 && (
          <section className="px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 flex items-end justify-between gap-4">
                <h2 className="eco-title text-4xl sm:text-5xl">Ils ont déjà donné</h2>
                <TLink to="/avis" className="hidden items-center gap-2 text-sm text-gold-deep hover:underline sm:flex">
                  Tous les soutiens <ArrowRight className="h-4 w-4" />
                </TLink>
              </div>
              <div className="flex flex-wrap gap-3">
                {SOUTIENS.map((s, i) => (
                  <motion.div
                    key={i}
                    className="eco-card flex items-center gap-4 py-3 pl-3 pr-5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <img src={s.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <div>
                      <div className="font-semibold">
                        {s.prenom} <span className="text-gold-deep">{s.montant} €</span>
                      </div>
                      <div className="text-xs text-ink/55">pour {s.objet}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Autres façons d'aider */}
        <section className="px-5 pb-28 pt-10 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            {[
              { icon: Users, t: "Bénévolat", d: "Donnez de votre temps et de vos compétences." },
              { icon: HandHelping, t: "Parrainage", d: "Soutenez un projet ou une œuvre en particulier." },
              { icon: Handshake, t: "Partenariat", d: "Entreprises et institutions : construisons ensemble." },
            ].map((x, i) => (
              <motion.div
                key={x.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TLink to="/contact" className="eco-card group block h-full p-7 transition-colors hover:border-gold/40">
                  <x.icon className="mb-5 h-7 w-7 text-gold-deep" />
                  <div className="font-serif text-2xl font-semibold">{x.t}</div>
                  <p className="mt-2 text-ink/65">{x.d}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-gold-deep">
                    Nous écrire <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </TLink>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
