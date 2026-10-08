import { useRef } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TLink } from "@/eco/transition";
import { POLES, poleParSlug, type Pole } from "@/eco/ecosystem";

/* ------------------------------------------------------------------ */
/*  En-tête commun : le nom du pôle se dévoile ligne par ligne          */
/* ------------------------------------------------------------------ */
function PoleHero({ pole }: { pole: Pole }) {
  return (
    <section className="relative flex min-h-[86svh] items-end overflow-hidden px-5 pb-20 pt-32 sm:px-10">
      <motion.div
        className="absolute -right-[20vw] -top-[20vw] h-[70vw] w-[70vw] rounded-full blur-3xl"
        style={{ background: pole.couleur }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.18, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          className="eco-kicker mb-6"
          style={{ color: pole.couleur }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {pole.accroche}
        </motion.div>
        <h1 className="eco-title text-[15vw] sm:text-8xl lg:text-[9rem]">
          {pole.nom.split(" ").map((w, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className={i === 1 ? "block italic" : "block"}
                style={i === 1 ? { color: pole.couleur } : undefined}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.25 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-8 max-w-xl text-lg font-light leading-relaxed text-ink/75"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          {pole.intro}
        </motion.p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Culture : cartes qui s'empilent                                     */
/* ------------------------------------------------------------------ */
function PileCard({
  i,
  total,
  pole,
  progress,
}: {
  i: number;
  total: number;
  pole: Pole;
  progress: MotionValue<number>;
}) {
  const p = pole.piliers[i];
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.04]);
  const images = ["masque_africain.jpg", "laila_mains.jpg", "alachadio_scene1.jpg", "sculpture_musicien.jpg", "danse-du-ciel.webp"];
  return (
    <div className="sticky flex h-[80svh] items-center justify-center" style={{ top: `calc(12vh + ${i * 22}px)` }}>
      <motion.div
        className="relative grid h-[62svh] w-full max-w-5xl origin-top overflow-hidden rounded-3xl border border-ink/10 md:grid-cols-[1.1fr_1fr]"
        style={{ scale, background: i % 2 ? "#fbf6ef" : "#f5ece0", boxShadow: "0 24px 50px -24px rgba(60,40,10,0.35)" }}
      >
        <div className="flex flex-col justify-between p-8 sm:p-12">
          <span className="font-grotesk text-sm text-ink/40">
            0{i + 1} / 0{total}
          </span>
          <div>
            <h3 className="eco-title text-5xl sm:text-6xl">{p.titre}</h3>
            <p className="mt-5 max-w-sm text-ink/70">{p.texte}</p>
          </div>
          <span className="h-1 w-16 rounded-full" style={{ background: pole.couleur }} />
        </div>
        <div className="relative hidden md:block">
          <img src={`/eco/museum/${images[i % images.length]}`} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fbf6ef] to-transparent" />
        </div>
      </motion.div>
    </div>
  );
}

function Pile({ pole }: { pole: Pole }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section ref={ref} className="relative px-4 pb-[10vh] sm:px-8">
      {pole.piliers.map((_, i) => (
        <PileCard key={i} i={i} total={pole.piliers.length} pole={pole} progress={scrollYProgress} />
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Femme : manifeste qui s'allume mot à mot                            */
/* ------------------------------------------------------------------ */
const MANIFESTE =
  "Quand une femme apprend, elle transmet. Quand elle gagne sa vie, toute une famille avance. Quand elles s'unissent, un village change. Nous sommes là pour chaque étape : apprendre, créer, vendre, s'organiser.";

function Word({ w, range, progress }: { w: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span className="mr-[0.25em] inline-block" style={{ opacity }}>
      {w}
    </motion.span>
  );
}

function Manifeste({ pole }: { pole: Pole }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = MANIFESTE.split(" ");
  return (
    <>
      <section ref={ref} className="px-5 py-24 sm:px-10">
        <p className="eco-title mx-auto max-w-5xl text-4xl leading-[1.15] sm:text-6xl">
          {words.map((w, i) => (
            <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </section>
      <section className="overflow-hidden py-10">
        <div className="flex w-max gap-3" style={{ animation: "eco-marquee 30s linear infinite" }}>
          {[...pole.piliers, ...pole.piliers, ...pole.piliers, ...pole.piliers].map((p, i) => (
            <span
              key={i}
              className="rounded-full border px-6 py-3 font-serif text-2xl italic"
              style={{ borderColor: `${pole.couleur}55`, color: i % 2 ? pole.couleur : undefined }}
            >
              {p.titre}
            </span>
          ))}
        </div>
      </section>
      <section className="px-5 py-20 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pole.piliers.map((p, i) => (
            <motion.div
              key={p.titre}
              className="eco-card group p-7"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              <div
                className="mb-5 flex h-11 w-11 items-center justify-center rounded-full font-grotesk text-sm text-white"
                style={{ background: pole.couleur }}
              >
                {i + 1}
              </div>
              <h3 className="font-serif text-2xl font-semibold">{p.titre}</h3>
              <p className="mt-2 text-ink/65">{p.texte}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Éducation : un chemin qui se trace au fil du défilement             */
/* ------------------------------------------------------------------ */
function Chemin({ pole }: { pole: Pole }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const n = pole.piliers.length;
  return (
    <section ref={ref} className="relative mx-auto max-w-5xl px-5 py-24 sm:px-10">
      <svg
        className="pointer-events-none absolute left-7 top-0 h-full w-12 -translate-x-1/2 sm:left-1/2 sm:w-24"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M50 0 C 90 120, 10 250, 50 370 S 90 620, 50 740 S 10 900, 50 1000" fill="none" stroke="rgba(26,26,26,0.08)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <motion.path
          d="M50 0 C 90 120, 10 250, 50 370 S 90 620, 50 740 S 10 900, 50 1000"
          fill="none"
          stroke={pole.couleur}
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <div className="relative space-y-24 sm:space-y-32">
        {pole.piliers.map((p, i) => (
          <motion.div
            key={p.titre}
            className={`relative pl-12 sm:w-[calc(50%-2.5rem)] sm:pl-0 ${i % 2 ? "sm:ml-auto sm:text-left" : "sm:text-right"}`}
            initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className={`absolute left-5 top-3 h-4 w-4 rounded-full ring-4 ring-paper ${i % 2 ? "sm:-left-[3rem]" : "sm:left-auto sm:-right-[3rem]"}`}
              style={{ background: pole.couleur }}
            />
            <div className="font-grotesk text-xs tracking-[0.3em] text-ink/40">ÉTAPE {i + 1}/{n}</div>
            <h3 className="eco-title mt-2 text-3xl sm:text-5xl">{p.titre}</h3>
            <p className="mt-3 text-sm text-ink/65 sm:text-base">{p.texte}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Prison : les barreaux s'écartent, la lumière passe                 */
/* ------------------------------------------------------------------ */
function Barreaux({ pole }: { pole: Pole }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bars = 9;
  const light = useTransform(scrollYProgress, [0.1, 0.7], [0, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0.45, 0.8], [0.9, 1]);
  // De l'ombre à la lumière : la scène passe du noir au blanc chaud de la charte.
  const scene = useTransform(scrollYProgress, [0.12, 0.62], ["#1d1f24", "#fffaf2"]);

  return (
    <>
      <section ref={ref} className="relative h-[260vh]">
        <motion.div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden" style={{ background: scene }}>
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: light,
              background: `radial-gradient(ellipse 60% 70% at 50% 50%, ${pole.couleur}30, transparent 70%), radial-gradient(circle at 50% 50%, rgba(255,236,190,0.6), transparent 45%)`,
            }}
          />
          <motion.div className="relative z-10 px-6 text-center" style={{ opacity: textOpacity, scale: textScale }}>
            <h2 className="eco-title text-5xl sm:text-8xl">
              La sortie,
              <span className="block italic" style={{ color: pole.couleur }}>
                un nouveau départ.
              </span>
            </h2>
          </motion.div>
          <div className="absolute inset-0 z-20 flex justify-between px-[2vw]">
            {Array.from({ length: bars }).map((_, i) => (
              <Bar key={i} i={i} bars={bars} progress={scrollYProgress} />
            ))}
          </div>
          <div className="absolute inset-x-0 top-[14%] z-20 h-3 bg-gradient-to-b from-[#3a4250] to-[#1c2129]" />
          <div className="absolute inset-x-0 bottom-[14%] z-20 h-3 bg-gradient-to-b from-[#3a4250] to-[#1c2129]" />
        </motion.div>
      </section>
      <section className="px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-5xl divide-y divide-ink/10 border-y border-ink/10">
          {pole.piliers.map((p, i) => (
            <motion.div
              key={p.titre}
              className="group grid items-baseline gap-2 py-8 sm:grid-cols-[80px_1fr_1.4fr]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-grotesk text-sm text-ink/40">0{i + 1}</span>
              <h3 className="font-serif text-3xl font-semibold transition-colors group-hover:text-[var(--c)]" style={{ ["--c" as string]: pole.couleur }}>
                {p.titre}
              </h3>
              <p className="text-ink/65">{p.texte}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function Bar({ i, bars, progress }: { i: number; bars: number; progress: MotionValue<number> }) {
  const center = (bars - 1) / 2;
  const dir = i < center ? -1 : i > center ? 1 : 0;
  const dist = Math.abs(i - center);
  const x = useTransform(progress, [0.05, 0.6], ["0vw", `${dir * (20 + dist * 9)}vw`]);
  const opacity = useTransform(progress, [0.4, 0.75], [1, i === center ? 0 : 0.25]);
  return (
    <motion.div
      className="h-full w-[1.6vw] min-w-[8px] rounded-full bg-gradient-to-r from-[#1c2129] via-[#5a6576] to-[#1c2129] shadow-[0_0_24px_rgba(0,0,0,0.45)]"
      style={{ x, opacity }}
    />
  );
}

/* ------------------------------------------------------------------ */

export default function PolePage() {
  const { slug } = useParams();
  const pole = poleParSlug(slug);
  if (!pole) return <Navigate to="/" replace />;

  const autres = POLES.filter((p) => p.slug !== pole.slug);

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1} key={pole.slug}>
        <PoleHero pole={pole} />
        {pole.style === "pile" && <Pile pole={pole} />}
        {pole.style === "manifeste" && <Manifeste pole={pole} />}
        {pole.style === "chemin" && <Chemin pole={pole} />}
        {pole.style === "barreaux" && <Barreaux pole={pole} />}

        {/* Agir */}
        <section className="px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl rounded-3xl border border-ink/10 p-8 sm:p-14" style={{ background: `linear-gradient(135deg, ${pole.couleur}22, transparent 60%)` }}>
            <h2 className="eco-title max-w-2xl text-4xl sm:text-6xl">Agir avec {pole.nom}</h2>
            <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
              <TLink to="/don" className="eco-btn-gold">
                <Heart className="h-4 w-4" /> Soutenir ce pôle
              </TLink>
              <TLink to="/contact" className="eco-btn-ghost">
                Proposer un partenariat <ArrowRight className="h-4 w-4" />
              </TLink>
              {pole.liens?.map((l) => (
                <TLink key={l.label} to={l.to ?? l.href!} kind={l.transition ?? "or"} className="eco-btn-ghost">
                  {l.label} {l.href && <ArrowUpRight className="h-4 w-4" />}
                </TLink>
              ))}
            </div>
          </div>
        </section>

        {/* Pôles voisins */}
        <section className="px-5 pb-28 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-6">Les autres pôles</div>
            <div className="grid gap-3 sm:grid-cols-3">
              {autres.map((p) => (
                <TLink
                  key={p.slug}
                  to={`/pole/${p.slug}`}
                  kind="pole"
                  color={p.couleur}
                  className="group flex items-center justify-between rounded-2xl border border-ink/10 p-5 transition-colors hover:border-ink/30"
                >
                  <span className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.couleur }} />
                    <span className="font-serif text-2xl">{p.nom}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink/30 transition-all group-hover:rotate-45 group-hover:text-gold-deep" />
                </TLink>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
