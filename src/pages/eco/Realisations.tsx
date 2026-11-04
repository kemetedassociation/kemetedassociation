import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Clock, Instagram, MapPin, Sparkles, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PolaroidLineCarousel from "@/components/ui/polaroid-line-carousel";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { LIENS } from "@/eco/ecosystem";
import { REALISATIONS, type Realisation } from "@/eco/realisations";
import { evenementsAVenir, evenementsPasses, type Evenement } from "@/eco/evenements";
import { dateLongue } from "@/eco/poles-meta";
import { cn } from "@/lib/utils";
import { useVersionContenu } from "@/admin/donnees";
import { useBloqueDefilement } from "@/eco/useBloqueDefilement";

/* ------------------------------------------------------------------ */
/*  Agrandissement d'un tirage (vidéo avec le son, ou galerie photo)    */
/* ------------------------------------------------------------------ */
function Lightbox({ r, onClose }: { r: Realisation | null; onClose: () => void }) {
  const [vue, setVue] = useState(0);
  const images = r?.galerie ?? (r ? [r.image] : []);
  useBloqueDefilement(!!r);
  // Sur écran tactile, le clic qui suit le lâcher du doigt tombe sur le fond qui
  // vient d'apparaître : on l'ignore pour ne pas refermer aussitôt.
  const ouvertA = useRef(0);
  useEffect(() => {
    if (r) ouvertA.current = performance.now();
  }, [r]);
  const fermerDepuisFond = () => {
    if (performance.now() - ouvertA.current > 450) onClose();
  };

  useEffect(() => {
    setVue(0);
    if (!r) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setVue((v) => Math.min(v + 1, images.length - 1));
      if (e.key === "ArrowLeft") setVue((v) => Math.max(v - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [r, onClose, images.length]);

  return (
    <AnimatePresence>
      {r && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/70 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={fermerDepuisFond}
          role="dialog"
          aria-modal="true"
          aria-label={r.titre}
        >
          {/* Fermer : hors de la carte, pour ne jamais tomber sur les commandes de la vidéo */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="fixed right-3 z-[92] flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink shadow-lg active:scale-95 sm:right-6"
            style={{ top: "calc(12px + var(--safe-top))" }}
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
          <motion.div
            className="relative flex max-h-[calc(100svh-72px-var(--safe-top))] w-full max-w-5xl flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-2xl sm:max-h-[90svh] sm:rounded-3xl md:grid md:grid-cols-[1.2fr_1fr]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex shrink-0 items-center justify-center bg-ink md:max-h-[90svh]">
              {r.video ? (
                <video src={r.video} poster={r.image} controls autoPlay playsInline className="max-h-[46svh] w-full object-contain md:max-h-[90svh]" />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={images[vue]}
                    src={images[vue]}
                    alt={r.titre}
                    className="max-h-[46svh] w-full object-contain md:max-h-[90svh]"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                  />
                </AnimatePresence>
              )}
              {images.length > 1 && !r.video && (
                <>
                  <button
                    onClick={() => setVue((v) => Math.max(v - 1, 0))}
                    disabled={vue === 0}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink disabled:opacity-30"
                    aria-label="Image précédente"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setVue((v) => Math.min(v + 1, images.length - 1))}
                    disabled={vue === images.length - 1}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink disabled:opacity-30"
                    aria-label="Image suivante"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setVue(i)}
                        className={cn("h-1.5 rounded-full transition-all", i === vue ? "w-6 bg-white" : "w-1.5 bg-white/50")}
                        aria-label={`Image ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            <div
              className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-6 sm:p-7 md:max-h-[90svh]"
              style={{ paddingBottom: "calc(24px + var(--safe-bottom))" }}
            >
              <div className="eco-kicker mb-3">{r.source === "instagram" ? "Sur Instagram" : "Réalisation"}</div>
              <h3 className="eco-title text-3xl sm:text-4xl">{r.titre}</h3>
              {r.date && <div className="mt-2 text-sm text-ink/50">{dateLongue(r.date)}</div>}
              <p className="mt-5 whitespace-pre-line leading-relaxed text-ink/75">{r.legende}</p>
              {r.lien && (
                <div className="mt-auto pt-8">
                  {r.lien.startsWith("http") ? (
                    <a href={r.lien} target="_blank" rel="noopener noreferrer" className="eco-btn-ghost">
                      <Instagram className="h-4 w-4" /> Voir sur Instagram
                    </a>
                  ) : (
                    <TLink to={r.lien} className="eco-btn-ghost">
                      En savoir plus <ArrowUpRight className="h-4 w-4" />
                    </TLink>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Agenda                                                              */
/* ------------------------------------------------------------------ */
function ProchainEvenement({ e }: { e: Evenement }) {
  return (
    <motion.div
      className="eco-card grid overflow-hidden md:grid-cols-[0.9fr_1.1fr]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {e.image && (
        <div className="relative overflow-hidden bg-ink">
          <motion.img
            src={e.image}
            alt={`Affiche ${e.titre}`}
            className="h-full max-h-[620px] w-full object-cover"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      )}
      <div className="flex flex-col p-7 sm:p-10">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-gold/15 px-3 py-1 font-grotesk text-xs font-semibold text-gold-deep">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-deep" /> Prochain événement
        </span>
        <h3 className="eco-title mt-5 text-5xl sm:text-6xl">{e.titre}</h3>
        <p className="mt-2 font-serif text-2xl italic text-ink/70">{e.quand}</p>
        <div className="mt-6 space-y-2">
          {e.horaires?.map((h) => (
            <div key={h.jour} className="flex items-center justify-between rounded-xl bg-sand px-4 py-3 text-sm">
              <span className="font-semibold">{h.jour}</span>
              <span className="flex items-center gap-1.5 text-ink/70">
                <Clock className="h-4 w-4 text-gold-deep" /> {h.heures}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-start gap-2 text-sm text-ink/70">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" /> {e.ou}
        </div>
        <p className="mt-5 text-ink/75">{e.texte}</p>
        {e.programme && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {e.programme.map((p, i) => (
              <motion.li
                key={p}
                className="flex items-start gap-2 text-sm text-ink/80"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" /> {p}
              </motion.li>
            ))}
          </ul>
        )}
        <div className="mt-8 flex flex-wrap gap-2">
          {e.page && (
            <TLink to={e.page} className="eco-btn-gold">
              Découvrir l'événement <ArrowUpRight className="h-4 w-4" />
            </TLink>
          )}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.ou)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="eco-btn-gold"
          >
            <MapPin className="h-4 w-4" /> Y aller
          </a>
          <a href={LIENS.instagram} target="_blank" rel="noopener noreferrer" className="eco-btn-ghost">
            <Instagram className="h-4 w-4" /> Suivre l'événement
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function Frise({ evenements }: { evenements: Evenement[] }) {
  return (
    <ol className="relative mt-10 space-y-4 border-l border-ink/10 pl-6 sm:pl-8">
      {evenements.map((e, i) => (
        <motion.li
          key={e.slug}
          className="relative"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: Math.min(i, 4) * 0.06 }}
        >
          <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-gold bg-paper sm:-left-[39px]" />
          <div className="eco-card flex items-center gap-4 p-3 pr-5 transition-transform hover:-translate-y-0.5">
            {e.image ? (
              <img src={e.image} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24" loading="lazy" />
            ) : (
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-sand sm:h-24 sm:w-24">
                <CalendarDays className="h-6 w-6 text-gold-deep" />
              </span>
            )}
            <div className="min-w-0">
              <div className="font-grotesk text-xs font-semibold uppercase tracking-[0.15em] text-gold-deep">{e.quand}</div>
              <div className="eco-title mt-1 text-2xl">{e.titre}</div>
              <p className="mt-1 line-clamp-2 text-sm text-ink/60">{e.texte}</p>
              <div className="mt-1 flex items-center gap-1 text-xs text-ink/45">
                <MapPin className="h-3 w-3" /> {e.ou}
              </div>
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */

const FILTRES = [
  { id: "tout", label: "Tout" },
  { id: "videos", label: "Vidéos" },
  { id: "photos", label: "Photos" },
] as const;

export default function Realisations() {
  const [ouverte, setOuverte] = useState<Realisation | null>(null);
  const [filtre, setFiltre] = useState<(typeof FILTRES)[number]["id"]>("tout");
  const fermer = useCallback(() => setOuverte(null), []);
  const version = useVersionContenu();

  const liste = useMemo(
    () =>
      REALISATIONS.filter((r) => (filtre === "videos" ? !!r.video : filtre === "photos" ? !r.video : true)),
    [filtre, version],
  );
  const aVenir = evenementsAVenir().slice(0, 1);
  const passes = evenementsPasses().slice(0, 4);

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <section className="px-5 pb-4 pt-36 text-center sm:px-10">
          <motion.div className="eco-kicker mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            Nos réalisations
          </motion.div>
          <h1 className="eco-title mx-auto max-w-4xl text-5xl sm:text-7xl">
            {["Ce que nous avons", "construit ensemble."].map((l, i) => (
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
          <p className="mx-auto mt-6 max-w-xl text-ink/65">
            {REALISATIONS.length} moments, vidéos et publications. Tirez la corde, cliquez sur le tirage du milieu pour le
            voir en grand.
          </p>
          <LayoutGroup>
            <div className="mt-7 inline-flex gap-1 rounded-full border border-ink/10 bg-paper p-1">
              {FILTRES.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFiltre(f.id)}
                  className={cn("relative min-h-[44px] rounded-full px-5 py-2 font-grotesk text-sm", filtre === f.id ? "text-paper" : "text-ink/70")}
                >
                  {filtre === f.id && (
                    <motion.span layoutId="filtre-real" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </section>

        <PolaroidLineCarousel
          key={filtre}
          height="clamp(540px, 74svh, 760px)"
          cardWidth={290}
          autoplay={5500}
          background="transparent"
          string="#b39c78"
          ariaLabel="Nos réalisations"
          slides={liste.map((r) => ({
            image: r.image,
            video: r.video,
            title: r.titre,
            caption: r.date ? `${dateLongue(r.date)}. ${r.legende}` : r.legende,
          }))}
          onOpen={(i) => setOuverte(liste[i])}
        />

        {/* Agenda */}
        <section className="bg-sand px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="eco-kicker mb-4">Nos événements</div>
                <h2 className="eco-title max-w-2xl text-5xl sm:text-6xl">Venez vivre Kemeted.</h2>
              </div>
              <p className="max-w-sm text-ink/60">
                Expositions, ateliers, scènes ouvertes : presque toujours gratuits, toujours ouverts à tous.
              </p>
            </div>

            <div className="space-y-6">
              {aVenir.map((e) => (
                <ProchainEvenement key={e.slug} e={e} />
              ))}
            </div>

            <div className="mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h3 className="eco-title text-4xl">Ils ont eu lieu</h3>
              <TLink to="/evenements" className="eco-btn-ghost">
                <CalendarDays className="h-4 w-4" /> Tout l'agenda depuis janvier 2026
              </TLink>
            </div>
            <Frise evenements={passes} />
          </div>
        </section>

        {/* Newsletter */}
        <section className="relative overflow-hidden px-5 py-24 sm:px-10">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(700px 400px at 80% 50%, rgba(212,175,55,0.14), transparent 60%)" }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
            <div>
              <CalendarDays className="mb-5 h-10 w-10 text-gold-deep" />
              <h2 className="eco-title text-5xl sm:text-6xl">
                Nos prochains événements, <span className="eco-gold-text italic">dans votre boîte mail.</span>
              </h2>
            </div>
            <div>
              <p className="mb-5 text-ink/65">Ateliers, expositions, tombola solidaire, lancements : recevez les dates en avant-première.</p>
              <Newsletter />
            </div>
          </div>
        </section>

        {/* Instagram */}
        <section className="px-5 pb-28 sm:px-10">
          <a
            href={LIENS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl p-10 text-white sm:flex-row sm:p-14"
            style={{ background: "linear-gradient(120deg, #1a1a1a 0%, #3a2a1a 55%, #94730f 120%)" }}
          >
            <div>
              <div className="font-grotesk text-xs uppercase tracking-[0.3em] text-gold-soft">Toute notre actualité</div>
              <div className="eco-title mt-3 text-4xl sm:text-5xl">Suivez-nous sur Instagram</div>
            </div>
            <span className="eco-btn bg-white text-ink transition-transform group-hover:scale-105">
              <Instagram className="h-4 w-4" /> {LIENS.instagramPseudo}
            </span>
          </a>
        </section>
      </main>
      <Footer />
      <Lightbox r={ouverte} onClose={fermer} />
    </div>
  );
}
