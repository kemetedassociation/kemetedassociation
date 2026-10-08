import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ShieldCheck, HandHeart, Nfc } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TLink } from "@/eco/transition";
import { LIENS } from "@/eco/ecosystem";

const CREAM = "#f1e6cd";

/** Œuvres accrochées autour du tableau central (positions en % de l'écran). */
const MUR = [
  { f: "masque_africain.jpg", x: 14, y: 30, w: 11 },
  { f: "alachadio_scene1.jpg", x: 17, y: 72, w: 9 },
  { f: "laila_mains.jpg", x: 84, y: 28, w: 10 },
  { f: "sculpture_musicien.jpg", x: 86, y: 70, w: 9 },
  { f: "arbre_bleu.jpg", x: 31, y: 84, w: 7 },
  { f: "kabylie_femme.jpg", x: 69, y: 85, w: 7 },
  { f: "henne_dos_femme.jpg", x: 5, y: 52, w: 6 },
  { f: "arbre_colore.jpg", x: 95, y: 49, w: 6 },
];

function ZoomWall() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scale = useTransform(scrollYProgress, [0, 0.75], [1, 6.5]);
  const wallOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.12], [0, -40]);
  const frameBorder = useTransform(scrollYProgress, [0.3, 0.6], [12, 0]);
  const darken = useTransform(scrollYProgress, [0.6, 0.85], [0, 0.55]);
  const outroOpacity = useTransform(scrollYProgress, [0.78, 0.92], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.78, 0.92], [40, 0]);

  return (
    <section ref={ref} className="relative h-[360vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "#f5f0e8" }}>
        {/* Lumière de cimaise */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 50% 45%, rgba(255,255,255,0.95), transparent 70%), linear-gradient(180deg, #f7f2ea, #ece3d4)",
          }}
        />

        <motion.div className="absolute inset-0" style={{ scale, transformOrigin: "50% 50%" }}>
          {MUR.map((o) => (
            <motion.div
              key={o.f}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${o.x}%`, top: `${o.y}%`, width: `${o.w}vw`, opacity: wallOpacity }}
            >
              <div className="aspect-[3/4] w-full border-[6px] border-[#3a2a1a] bg-[#3a2a1a] shadow-[0_18px_30px_-8px_rgba(60,40,10,0.45)]">
                <img src={`/eco/museum/${o.f}`} alt="" className="h-full w-full object-cover" />
              </div>
            </motion.div>
          ))}

          {/* Tableau central : Danse du Ciel, Claudine Dan */}
          <motion.div
            className="absolute left-1/2 top-1/2 aspect-[7/5] w-[70vw] -translate-x-1/2 -translate-y-1/2 sm:w-[32vw]"
            style={{
              borderWidth: frameBorder,
              borderColor: "#c9a86a",
              borderStyle: "solid",
              boxShadow: "0 40px 70px -20px rgba(60,40,10,0.55)",
            }}
          >
            <img
              src="/eco/museum/danse-du-ciel.webp"
              alt="Danse du Ciel, Claudine Dan"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>

        <motion.div className="absolute inset-0 bg-black" style={{ opacity: darken }} />

        {/* Intro */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[11%] z-10 px-5 text-center"
          style={{ opacity: introOpacity, y: introY }}
        >
          <div className="eco-kicker mb-3">Kemeted Museum</div>
          <h1 className="eco-title text-5xl text-ink sm:text-7xl">
            Approchez-vous.
          </h1>
          <p className="mt-3 font-serif text-xl italic text-ink/60">Chaque œuvre a une histoire.</p>
        </motion.div>
        <motion.div
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-grotesk text-[11px] tracking-[0.4em] text-ink/60"
          style={{ opacity: introOpacity }}
        >
          DÉFILER POUR ENTRER
        </motion.div>

        {/* Sortie : on est dans l'œuvre */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center"
          style={{ opacity: outroOpacity, y: outroY }}
        >
          <div className="eco-kicker mb-4 !text-white/85">Danse du Ciel, Claudine Dan</div>
          <h2 className="eco-title max-w-4xl text-5xl sm:text-7xl lg:text-8xl" style={{ color: CREAM }}>
            Entrez dans le Kemeted Museum
          </h2>
          <TLink to={LIENS.museum} kind="museum" className="eco-btn mt-10 bg-white text-ink hover:bg-gold">
            Visiter le musée <ArrowUpRight className="h-4 w-4" />
          </TLink>
        </motion.div>
      </div>
    </section>
  );
}

const ATOUTS = [
  {
    icon: HandHeart,
    titre: "Soutenir une œuvre",
    texte: "Chaque pièce a sa page et son histoire. Un don la soutient directement, ainsi que son artiste.",
  },
  {
    icon: Nfc,
    titre: "Passeport numérique",
    texte: "Une puce NFC et un certificat signé prouvent l'authenticité de l'œuvre, même hors ligne.",
  },
  {
    icon: ShieldCheck,
    titre: "Mémoires vivantes",
    texte: "Masques, peintures, sculptures, photographies : des récits transmis, pas seulement des objets.",
  },
];

export default function Museum() {
  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <ZoomWall />

        <section className="px-5 py-28 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <h2 className="eco-title mb-14 max-w-3xl text-5xl sm:text-6xl">
              Un musée qui <span className="italic text-gold-deep">relie</span> les œuvres à ceux qui les font vivre.
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {ATOUTS.map((a, i) => (
                <motion.div
                  key={a.titre}
                  className="eco-card p-7"
                  initial={{ opacity: 0, y: 30, rotateX: 20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.7 }}
                  style={{ transformPerspective: 800 }}
                >
                  <a.icon className="mb-6 h-8 w-8 text-gold-deep" />
                  <h3 className="font-serif text-2xl font-semibold">{a.titre}</h3>
                  <p className="mt-3 text-ink/65">{a.texte}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bandeau d'œuvres */}
        <section className="overflow-hidden pb-28">
          <div className="flex w-max gap-4" style={{ animation: "eco-marquee 50s linear infinite" }}>
            {[...MUR, ...MUR].map((o, i) => (
              <div key={i} className="aspect-[3/4] w-40 shrink-0 overflow-hidden rounded-lg border-[6px] border-white shadow-[0_14px_30px_-12px_rgba(60,40,10,0.45)] sm:w-52">
                <img src={`/eco/museum/${o.f}`} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col items-center justify-center gap-3 px-5 sm:flex-row">
            <TLink to={LIENS.museum} kind="museum" className="eco-btn-gold">
              Voir toutes les œuvres <ArrowUpRight className="h-4 w-4" />
            </TLink>
            <TLink to="/pole/culture" kind="pole" color="#d0583f" className="eco-btn-ghost">
              Le pôle Culture
            </TLink>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
