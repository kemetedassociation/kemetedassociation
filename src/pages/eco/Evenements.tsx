import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock, Heart, MapPin, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { CATEGORIES, EVENEMENTS, estPasse, evenementsAVenir, joursAvant, type Evenement } from "@/eco/evenements";
import { cn } from "@/lib/utils";
import { useVersionContenu } from "@/admin/donnees";

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MOIS_COURT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

/** Mois de janvier 2026 jusqu'au mois du dernier événement daté. */
function moisDeLEcheancier() {
  const dernier = EVENEMENTS.filter((e) => e.dateFixe !== false)
    .map((e) => e.fin ?? e.date)
    .sort()
    .pop()!;
  const [ay, am] = dernier.split("-").map(Number);
  const liste: { cle: string; annee: number; mois: number }[] = [];
  for (let y = 2026, m = 1; y < ay || (y === ay && m <= am); m === 12 ? (y++, (m = 1)) : m++) {
    liste.push({ cle: `${y}-${String(m).padStart(2, "0")}`, annee: y, mois: m });
  }
  return liste;
}

function jourDe(e: Evenement) {
  return Number(e.date.slice(8, 10));
}

/* ------------------------------------------------------------------ */

function CarteVedette({ e, i }: { e: Evenement; i: number }) {
  const cupidon = e.slug === "kemeted-a-la-recherche-de-cupidon";
  const j = joursAvant(e);
  const contenu = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        {e.image ? (
          <img src={e.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden" style={{ background: "radial-gradient(circle at 30% 30%, #ff8fab, #c2185b 55%, #6d0f35)" }}>
            {Array.from({ length: 14 }).map((_, k) => (
              <motion.span
                key={k}
                className="absolute text-white/70"
                style={{ left: `${(k * 37) % 100}%`, fontSize: 12 + ((k * 7) % 22) }}
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: "-120%", opacity: [0, 1, 0] }}
                transition={{ duration: 6 + (k % 5), repeat: Infinity, delay: k * 0.45, ease: "easeOut" }}
              >
                ♥
              </motion.span>
            ))}
            <div className="relative px-6 text-center text-white">
              <Heart className="mx-auto mb-3 h-10 w-10 fill-white" />
              <div className="font-serif text-3xl italic leading-tight sm:text-4xl">à la recherche de Cupidon</div>
            </div>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-grotesk text-xs font-semibold text-ink">
          {j === 0 ? "Aujourd'hui" : `Dans ${j} jour${j > 1 ? "s" : ""}`}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="font-grotesk text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: CATEGORIES[e.categorie].couleur }}>
          {CATEGORIES[e.categorie].label}
        </span>
        <h3 className="eco-title mt-2 text-4xl">{e.titre}</h3>
        <p className="mt-1 font-serif text-xl italic text-ink/65">{e.quand}</p>
        <div className="mt-3 flex items-start gap-2 text-sm text-ink/60">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" /> {e.ou}
        </div>
        <p className="mt-4 text-ink/75">{e.texte}</p>
        <span className={cn("mt-auto inline-flex items-center gap-2 pt-6 font-grotesk text-sm font-semibold", cupidon ? "text-[#c2185b]" : "text-gold-deep")}>
          {e.page ? "Découvrir l'événement" : "Voir dans l'agenda"} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </>
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {e.page ? (
        <TLink to={e.page} kind={cupidon ? "pole" : "or"} color="#c2185b" className="eco-card group flex h-full flex-col overflow-hidden">
          {contenu}
        </TLink>
      ) : (
        <a href={`#${e.slug}`} className="eco-card group flex h-full flex-col overflow-hidden">
          {contenu}
        </a>
      )}
    </motion.div>
  );
}

function LigneEvenement({ e }: { e: Evenement }) {
  const passe = estPasse(e);
  const cat = CATEGORIES[e.categorie];
  return (
    <motion.article
      id={e.slug}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className={cn("eco-card grid scroll-mt-32 gap-5 overflow-hidden p-4 sm:grid-cols-[auto_1fr] sm:p-5", passe && "opacity-80")}
    >
      <div className="flex gap-4 sm:w-56">
        <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-2xl py-3 text-white" style={{ background: cat.couleur }}>
          <span className="font-grotesk text-3xl font-bold leading-none">{e.dateFixe === false ? "?" : jourDe(e)}</span>
          <span className="mt-1 font-grotesk text-[11px] uppercase tracking-wider">{e.dateFixe === false ? "à fixer" : MOIS_COURT[Number(e.date.slice(5, 7)) - 1]}</span>
        </div>
        {e.image && <img src={e.image} alt="" className="h-24 w-full rounded-2xl object-cover sm:w-36" loading="lazy" />}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-0.5 font-grotesk text-[11px] font-semibold" style={{ background: `${cat.couleur}18`, color: cat.couleur }}>
            {cat.label}
          </span>
          {e.gratuit && <span className="rounded-full bg-[#2e9a5a]/10 px-2.5 py-0.5 font-grotesk text-[11px] font-semibold text-[#2e9a5a]">Entrée gratuite</span>}
          {passe ? (
            <span className="rounded-full bg-ink/5 px-2.5 py-0.5 font-grotesk text-[11px] text-ink/50">Passé</span>
          ) : (
            <span className="rounded-full bg-gold/15 px-2.5 py-0.5 font-grotesk text-[11px] font-semibold text-gold-deep">À venir</span>
          )}
        </div>
        <h3 className="eco-title mt-2 text-3xl">{e.titre}</h3>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/60">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-gold-deep" /> {e.quand}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-gold-deep" /> {e.ou}
          </span>
        </div>
        <p className="mt-3 text-ink/75">{e.texte}</p>
        {e.horaires && (
          <div className="mt-3 flex flex-wrap gap-2">
            {e.horaires.map((h) => (
              <span key={h.jour} className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs text-ink/70">
                <Clock className="h-3.5 w-3.5 text-gold-deep" /> {h.jour} : {h.heures}
              </span>
            ))}
          </div>
        )}
        {e.programme && (
          <ul className="mt-3 grid gap-1 sm:grid-cols-2">
            {e.programme.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-ink/70">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" /> {p}
              </li>
            ))}
          </ul>
        )}
        {e.page && (
          <TLink to={e.page} kind="pole" color="#c2185b" className="eco-btn-gold mt-4 !py-2">
            Découvrir l'événement <ArrowUpRight className="h-4 w-4" />
          </TLink>
        )}
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */

export default function Evenements() {
  const [filtre, setFiltre] = useState<Evenement["categorie"] | "tous">("tous");
  const version = useVersionContenu();
  const mois = useMemo(moisDeLEcheancier, [version]);
  const maintenant = new Date();
  const cleAujourdhui = `${maintenant.getFullYear()}-${String(maintenant.getMonth() + 1).padStart(2, "0")}`;
  const aVenir = evenementsAVenir();
  const dates = EVENEMENTS.filter((e) => e.dateFixe !== false);
  const aFixer = EVENEMENTS.filter((e) => e.dateFixe === false);
  const visibles = dates.filter((e) => filtre === "tous" || e.categorie === filtre);
  const categoriesPresentes = [...new Set(EVENEMENTS.map((e) => e.categorie))];

  // Position du repère « aujourd'hui » sur la frise
  const iMois = mois.findIndex((m) => m.cle === cleAujourdhui);
  const fraction = iMois < 0 ? 1 : (iMois + (maintenant.getDate() - 1) / 31) / mois.length;

  const allerAuMois = (cle: string) => document.getElementById(`mois-${cle}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        {/* Héros */}
        <section className="px-5 pb-10 pt-36 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <motion.div className="eco-kicker mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Événements
            </motion.div>
            <h1 className="eco-title max-w-4xl text-5xl sm:text-7xl">
              {["L'agenda", "de Kemeted."].map((l, i) => (
                <span key={l} className="block overflow-hidden">
                  <motion.span
                    className={cn("block", i === 1 && "eco-gold-text italic")}
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.1 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
            </h1>
            <div className="mt-8 grid max-w-3xl grid-cols-3 gap-3">
              {[
                { v: dates.filter((e) => estPasse(e)).length, l: "événements depuis janvier 2026" },
                { v: aVenir.length, l: "à venir" },
                { v: aVenir[0] ? joursAvant(aVenir[0]) : "-", l: aVenir[0] ? `jours avant ${aVenir[0].titre}` : "prochain événement" },
              ].map((k, i) => (
                <motion.div
                  key={k.l}
                  className="eco-card p-4 sm:p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                >
                  <div className="font-grotesk text-3xl font-semibold text-gold-deep sm:text-4xl">{k.v}</div>
                  <div className="mt-1 text-xs leading-snug text-ink/60 sm:text-sm">{k.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Frise de l'échéancier */}
        <section className="px-5 pb-16 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-card overflow-x-auto p-5 sm:p-7">
              <div className="relative min-w-[760px]">
                <div className="absolute left-0 right-0 top-[42px] h-1 rounded-full bg-ink/[0.07]" />
                <motion.div
                  className="absolute left-0 top-[42px] h-1 rounded-full bg-gradient-to-r from-gold-deep to-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${fraction * 100}%` }}
                  transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="absolute top-[22px] z-10 -translate-x-1/2"
                  initial={{ left: 0, opacity: 0 }}
                  animate={{ left: `${fraction * 100}%`, opacity: 1 }}
                  transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="whitespace-nowrap rounded-full bg-ink px-2 py-0.5 font-grotesk text-[10px] font-semibold uppercase tracking-wider text-paper">
                    Aujourd'hui
                  </div>
                </motion.div>
                <div className="grid" style={{ gridTemplateColumns: `repeat(${mois.length}, minmax(0, 1fr))` }}>
                  {mois.map((m) => {
                    const ev = visibles.filter((e) => e.date.startsWith(m.cle));
                    return (
                      <button key={m.cle} onClick={() => allerAuMois(m.cle)} className="group flex flex-col items-center pt-12 text-center">
                        <div className="flex h-7 items-start justify-center gap-1">
                          {ev.map((e) => (
                            <motion.span
                              key={e.slug}
                              className="h-3 w-3 rounded-full ring-2 ring-paper"
                              style={{ background: CATEGORIES[e.categorie].couleur }}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.6 }}
                              title={e.titre}
                            />
                          ))}
                        </div>
                        <span className={cn("font-grotesk text-xs capitalize", m.cle === cleAujourdhui ? "font-semibold text-ink" : "text-ink/50 group-hover:text-ink")}>
                          {MOIS_COURT[m.mois - 1]}
                        </span>
                        <span className="font-grotesk text-[10px] text-ink/35">{m.annee}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* À ne pas manquer */}
        {aVenir.length > 0 && (
          <section className="bg-sand px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="eco-kicker mb-4">À ne pas manquer</div>
              <h2 className="eco-title mb-10 text-5xl">Les prochains rendez-vous</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {aVenir.slice(0, 2).map((e, i) => (
                  <CarteVedette key={e.slug} e={e} i={i} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Échéancier détaillé */}
        <section className="px-5 py-20 sm:px-10">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="eco-kicker mb-4">L'échéancier</div>
                <h2 className="eco-title text-5xl">Mois par mois</h2>
              </div>
              <LayoutGroup>
                <div className="chips-scroll flex flex-wrap gap-1.5">
                  {(["tous", ...categoriesPresentes] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setFiltre(c)}
                      className={cn("relative rounded-full border px-3.5 py-1.5 font-grotesk text-xs sm:text-xs", filtre === c ? "border-ink text-paper" : "border-ink/15 text-ink/70")}
                    >
                      {filtre === c && <motion.span layoutId="filtre-ev" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                      <span className="relative">{c === "tous" ? "Tous" : CATEGORIES[c].label}</span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
            </div>

            <div className="space-y-10">
              {mois.map((m) => {
                const ev = visibles.filter((e) => e.date.startsWith(m.cle));
                const estCourant = m.cle === cleAujourdhui;
                return (
                  <div key={m.cle} id={`mois-${m.cle}`} className="scroll-mt-28">
                    <div className="mb-4 flex items-center gap-4">
                      <h3 className="eco-title text-3xl capitalize">
                        {MOIS[m.mois - 1]} <span className="text-ink/35">{m.annee}</span>
                      </h3>
                      <span className="h-px flex-1 bg-ink/10" />
                      {estCourant && (
                        <span className="rounded-full bg-ink px-3 py-1 font-grotesk text-[11px] font-semibold uppercase tracking-wider text-paper">
                          Nous sommes ici
                        </span>
                      )}
                    </div>
                    <AnimatePresence mode="popLayout">
                      {ev.length ? (
                        <div className="space-y-4">
                          {ev.map((e) => (
                            <LigneEvenement key={e.slug} e={e} />
                          ))}
                        </div>
                      ) : (
                        <motion.p layout className="pl-1 text-sm italic text-ink/40">
                          Pas d'événement public ce mois-ci.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {aFixer.length > 0 && (filtre === "tous" || aFixer.some((e) => e.categorie === filtre)) && (
                <div>
                  <div className="mb-4 flex items-center gap-4">
                    <h3 className="eco-title text-3xl">Date à venir</h3>
                    <span className="h-px flex-1 bg-ink/10" />
                  </div>
                  <div className="space-y-4">
                    {aFixer.filter((e) => filtre === "tous" || e.categorie === filtre).map((e) => (
                      <LigneEvenement key={e.slug} e={e} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="bg-sand px-5 py-20 sm:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
            <h2 className="eco-title text-4xl sm:text-5xl">Recevez les dates en avant-première.</h2>
            <Newsletter />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
