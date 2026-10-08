import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, ChevronDown, Clock, Instagram, MapPin, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PolaroidLineCarousel from "@/components/ui/polaroid-line-carousel";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { LIENS } from "@/eco/ecosystem";
import { EVENEMENTS, REALISATIONS, type Realisation } from "@/eco/realisations";
import { dateLongue } from "@/eco/poles-meta";
import { cn } from "@/lib/utils";

function Lightbox({ r, onClose }: { r: Realisation | null; onClose: () => void }) {
  useEffect(() => {
    if (!r) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [r, onClose]);

  return (
    <AnimatePresence>
      {r && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={r.titre}
        >
          <motion.div
            className="relative grid max-h-[92svh] w-full max-w-4xl overflow-hidden rounded-3xl bg-paper shadow-2xl md:grid-cols-[1.1fr_1fr]"
            initial={{ scale: 0.92, y: 30, rotate: -2 }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex max-h-[60svh] items-center justify-center bg-ink md:max-h-[92svh]">
              {r.video ? (
                <video src={r.video} poster={r.image} controls autoPlay playsInline className="max-h-[60svh] w-full object-contain md:max-h-[92svh]" />
              ) : (
                <img src={r.image} alt={r.titre} className="max-h-[60svh] w-full object-contain md:max-h-[92svh]" />
              )}
            </div>
            <div className="flex flex-col overflow-y-auto p-7">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper hover:bg-ink hover:text-paper"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="eco-kicker mb-3">{r.source === "instagram" ? "Sur Instagram" : "Réalisation"}</div>
              <h3 className="eco-title text-4xl">{r.titre}</h3>
              {r.date && <div className="mt-2 text-sm text-ink/50">{dateLongue(r.date)}</div>}
              <p className="mt-5 leading-relaxed text-ink/75">{r.legende}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {r.lien &&
                  (r.lien.startsWith("http") ? (
                    <a href={r.lien} target="_blank" rel="noopener noreferrer" className="eco-btn-ghost">
                      <Instagram className="h-4 w-4" /> Voir sur Instagram
                    </a>
                  ) : (
                    <TLink to={r.lien} className="eco-btn-ghost">
                      En savoir plus <ArrowUpRight className="h-4 w-4" />
                    </TLink>
                  ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const STATUT = {
  recurrent: { label: "Chaque semaine", cls: "bg-[#2e9a5a]/10 text-[#2e9a5a]" },
  "a-venir": { label: "À venir", cls: "bg-gold/15 text-gold-deep" },
  "en-preparation": { label: "En préparation", cls: "bg-[#cc7722]/10 text-[#a85f15]" },
};

function CarteEvenement({ e, i }: { e: (typeof EVENEMENTS)[number]; i: number }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <motion.div
      className="eco-card overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      layout
    >
      <div className="p-6 sm:p-7">
        <span className={cn("inline-block rounded-full px-3 py-1 font-grotesk text-xs font-semibold", STATUT[e.statut].cls)}>
          {STATUT[e.statut].label}
        </span>
        <h3 className="eco-title mt-4 text-3xl">{e.titre}</h3>
        <div className="mt-4 space-y-2 text-sm text-ink/70">
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" /> {e.quand}
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" /> {e.ou}
          </div>
        </div>
        <p className="mt-4 text-ink/70">{e.texte}</p>
        {e.programme && (
          <button
            onClick={() => setOuvert((v) => !v)}
            className="mt-5 flex items-center gap-2 font-grotesk text-sm font-semibold text-ink hover:text-gold-deep"
            aria-expanded={ouvert}
          >
            Le déroulé <ChevronDown className={cn("h-4 w-4 transition-transform", ouvert && "rotate-180")} />
          </button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {ouvert && e.programme && (
          <motion.ol
            className="border-t border-ink/[0.06] bg-sand px-6 py-5 sm:px-7"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {e.programme.map((p, k) => (
              <motion.li
                key={p.heure}
                className="relative flex gap-4 py-2 pl-5"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: k * 0.05 }}
              >
                <span className="absolute left-0 top-[0.85rem] h-2 w-2 rounded-full bg-gold" />
                <span className="w-16 shrink-0 font-grotesk text-sm font-semibold text-gold-deep">{p.heure}</span>
                <span className="text-sm text-ink/80">{p.titre}</span>
              </motion.li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Realisations() {
  const [ouverte, setOuverte] = useState<Realisation | null>(null);

  return (
    <div className="eco min-h-screen">
      <Header />
      <main>
        <section className="px-5 pb-6 pt-36 text-center sm:px-10">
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
            Vidéos, lancements, œuvres et moments partagés. Tirez la corde, cliquez sur un tirage pour le voir en
            grand.
          </p>
          <a href={LIENS.instagram} target="_blank" rel="noopener noreferrer" className="eco-btn-ghost mt-7">
            <Instagram className="h-4 w-4" /> {LIENS.instagramPseudo}
          </a>
        </section>

        <PolaroidLineCarousel
          height="clamp(540px, 74svh, 760px)"
          cardWidth={290}
          autoplay={5500}
          background="transparent"
          string="#b39c78"
          ariaLabel="Nos réalisations"
          slides={REALISATIONS.map((r) => ({
            image: r.image,
            video: r.video,
            title: r.titre,
            caption: r.date ? `${dateLongue(r.date)}. ${r.legende}` : r.legende,
          }))}
          onOpen={(i) => setOuverte(REALISATIONS[i])}
        />

        {/* Événements */}
        <section className="bg-sand px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="eco-kicker mb-4">Nos événements</div>
                <h2 className="eco-title max-w-2xl text-5xl sm:text-6xl">Venez créer avec nous.</h2>
              </div>
              <p className="max-w-sm text-ink/60">
                Les dates précises sont annoncées sur Instagram et dans la newsletter. Inscrivez-vous pour ne rien
                manquer.
              </p>
            </div>
            <div className="grid items-start gap-5 md:grid-cols-3">
              {EVENEMENTS.map((e, i) => (
                <CarteEvenement key={e.titre} e={e} i={i} />
              ))}
            </div>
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
              <p className="mb-5 text-ink/65">
                Ateliers, expositions, tombola solidaire, lancements : recevez les dates en avant-première.
              </p>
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
      <Lightbox r={ouverte} onClose={() => setOuverte(null)} />
    </div>
  );
}
