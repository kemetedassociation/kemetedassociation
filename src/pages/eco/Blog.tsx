import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { ARTICLES, type Article } from "@/eco/blog";
import { useVersionContenu } from "@/admin/donnees";
import { POLE_META, dateLongue } from "@/eco/poles-meta";
import { cn } from "@/lib/utils";

/** Couverture d'un article : la photo, ou à défaut une composition typographique. */
export function Couverture({ a, className }: { a: Article; className?: string }) {
  const m = POLE_META[a.pole];
  if (a.couverture)
    return (
      <img
        src={a.couverture}
        alt=""
        className={cn("h-full w-full object-cover transition-transform duration-700 group-hover:scale-105", className)}
      />
    );
  return (
    <div
      className={cn("flex h-full w-full items-end p-6 transition-transform duration-700 group-hover:scale-105", className)}
      style={{ background: `linear-gradient(140deg, ${m.couleur}, #1a1a1a)` }}
    >
      <img src="/eco/corbeau-noir.png" alt="" className="absolute right-6 top-6 w-16 opacity-40 invert" />
      <span className="font-serif text-2xl italic text-white/90">{m.label}</span>
    </div>
  );
}

function Carte({ a, grande = false }: { a: Article; grande?: boolean }) {
  const m = POLE_META[a.pole];
  return (
    <TLink
      to={`/blog/${a.slug}`}
      className={cn("eco-card group flex h-full flex-col overflow-hidden", grande && "md:grid md:grid-cols-[1.25fr_1fr]")}
    >
      <div className={cn("relative overflow-hidden", grande ? "aspect-[16/10] md:aspect-auto md:min-h-[420px]" : "aspect-[16/10]")}>
        <Couverture a={a} />
        <span
          className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-grotesk text-[11px] font-semibold backdrop-blur"
          style={{ color: m.couleur }}
        >
          {m.label}
        </span>
      </div>
      <div className={cn("flex flex-1 flex-col p-6", grande && "md:justify-center md:p-10")}>
        <div className="flex items-center gap-3 text-xs text-ink/50">
          <span>{dateLongue(a.date)}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {a.lecture} min
          </span>
        </div>
        <h3 className={cn("eco-title mt-3 leading-tight", grande ? "text-4xl sm:text-5xl" : "text-2xl")}>{a.titre}</h3>
        <p className={cn("mt-3 text-sm text-ink/65", grande ? "line-clamp-4 sm:text-base" : "line-clamp-3")}>{a.resume}</p>
        <span className="mt-auto flex items-center gap-1 pt-5 font-grotesk text-sm font-semibold text-gold-deep">
          Lire l'article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </TLink>
  );
}

export default function Blog() {
  const [filtre, setFiltre] = useState<Article["pole"] | "tous">("tous");
  const version = useVersionContenu();
  const poles = useMemo(() => [...new Set(ARTICLES.map((a) => a.pole))], [version]);
  const liste = filtre === "tous" ? ARTICLES : ARTICLES.filter((a) => a.pole === filtre);
  const [une, ...reste] = liste;

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <section className="px-5 pb-10 pt-36 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-5">Le blog</div>
            <h1 className="eco-title max-w-4xl text-5xl sm:text-7xl">
              Histoires, savoirs et <span className="eco-gold-text italic">coulisses</span> de Kemeted.
            </h1>
            <LayoutGroup>
              <div className="chips-scroll mt-10 flex flex-wrap gap-2">
                {(["tous", ...poles] as const).map((p) => {
                  const on = filtre === p;
                  return (
                    <button
                      key={p}
                      onClick={() => setFiltre(p)}
                      className={cn(
                        "relative rounded-full border px-4 py-2 font-grotesk text-sm transition-colors",
                        on ? "border-ink text-paper" : "border-ink/15 text-ink/70 hover:border-ink/40",
                      )}
                    >
                      {on && (
                        <motion.span
                          layoutId="filtre-blog"
                          className="absolute inset-0 rounded-full bg-ink"
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      )}
                      <span className="relative">{p === "tous" ? "Tous les articles" : POLE_META[p].label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <AnimatePresence mode="popLayout">
              {une && (
                <motion.div
                  key={une.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="mb-6"
                >
                  <Carte a={une} grande />
                </motion.div>
              )}
            </AnimatePresence>
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {reste.map((a, i) => (
                  <motion.div
                    key={a.slug}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ delay: Math.min(i, 6) * 0.05 }}
                  >
                    <Carte a={a} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <section className="bg-sand px-5 py-20 sm:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
            <h2 className="eco-title text-4xl sm:text-5xl">Recevez les prochains articles et nos événements.</h2>
            <Newsletter />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
