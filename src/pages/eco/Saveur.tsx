import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Leaf, Factory, HeartHandshake } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TLink } from "@/eco/transition";
import { LIENS } from "@/eco/ecosystem";

const JUS = [
  {
    nom: "Bouye",
    fruit: "Le fruit du baobab",
    texte:
      "Une pulpe douce et acidulée, tirée du fruit de l'arbre emblématique de l'Afrique de l'Ouest. Onctueux, désaltérant, généreux.",
    image: "/eco/saveur/bouye.webp",
    teinte: "#c8a46a",
    couleurTexte: "#9a6a1e",
  },
  {
    nom: "Ditakh",
    fruit: "Le fruit vert du Sénégal",
    texte:
      "Un fruit sauvage à la chair verte, très attendu à la saison des récoltes. Vif, végétal, unique.",
    image: "/eco/saveur/ditakh.webp",
    teinte: "#7fae3c",
    couleurTexte: "#4f7a1f",
  },
  {
    nom: "Bissap",
    fruit: "La fleur d'hibiscus",
    texte:
      "L'infusion rouge profond des fleurs d'hibiscus, servie dans toutes les fêtes. Fruité, intense, inoubliable.",
    image: "/eco/saveur/bissap.webp",
    teinte: "#a3213f",
    couleurTexte: "#a3213f",
  },
];

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const yB = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const rA = useTransform(scrollYProgress, [0, 1], [-8, -22]);
  const rB = useTransform(scrollYProgress, [0, 1], [10, 24]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-24 sm:px-10">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 600px at 72% 40%, rgba(163,33,63,0.14), transparent 60%), radial-gradient(700px 500px at 12% 85%, rgba(204,119,34,0.14), transparent 60%), #fffaf5",
        }}
      />
      <motion.img
        src="/eco/saveur/bottle-ditakh.webp"
        alt=""
        className="absolute right-[4%] top-[18%] hidden w-[22vw] max-w-[320px] rounded-[2rem] shadow-[0_30px_60px_-20px_rgba(90,15,34,0.45)] md:block"
        style={{ y: yA, rotate: rA }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      />
      <motion.img
        src="/eco/saveur/bissap.webp"
        alt=""
        className="absolute -right-[6%] top-[11%] w-[34vw] max-w-[260px] rounded-[2rem] shadow-[0_30px_60px_-20px_rgba(90,15,34,0.45)] md:right-[24%] md:top-[42%] md:w-[16vw]"
        style={{ y: yB, rotate: rB }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />
      <motion.div className="relative z-10 max-w-3xl" style={{ y: titleY, opacity: fade }}>
        <motion.div
          className="eco-kicker mb-6 !text-[#a3213f]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Pôle agroalimentaire
        </motion.div>
        <h1 className="eco-title text-[17vw] sm:text-8xl lg:text-9xl">
          {"Kemeted".split("").map((c, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {c}
            </motion.span>
          ))}
          <motion.span
            className="block italic text-[#a3213f]"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.9 }}
          >
            Saveur
          </motion.span>
        </h1>
        <motion.p
          className="mt-8 max-w-md text-lg font-light text-ink/75"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          Des fruits d'Afrique devenus boissons naturelles. Une filière juste, du producteur à votre verre.
        </motion.p>
      </motion.div>
    </section>
  );
}

function Gamme() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((JUS.length - 1) / JUS.length) * 100}%`]);
  const bg = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["#fbf3e6", "#f1f6e8", "#fbecef"],
  );

  return (
    <section ref={ref} className="relative" style={{ height: `${JUS.length * 100}vh` }}>
      <motion.div className="sticky top-0 h-[100svh] overflow-hidden" style={{ backgroundColor: bg }}>
        <div className="absolute left-5 top-24 z-10 sm:left-10">
          <div className="eco-kicker !text-ink/50">La gamme</div>
        </div>
        <motion.div className="flex h-full w-max" style={{ x }}>
          {JUS.map((j, i) => (
            <div key={j.nom} className="flex h-full w-screen shrink-0 items-center justify-center px-5 pt-16 sm:px-12">
              <div className="grid w-full max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-16">
                <div className="relative mx-auto aspect-[2/3] w-[58vw] max-w-[380px] md:w-full">
                  <div
                    className="absolute -inset-8 rounded-full opacity-25 blur-3xl"
                    style={{ background: j.teinte }}
                  />
                  <img src={j.image} alt={`Jus ${j.nom} Kemeted`} className="relative h-full w-full rounded-[2rem] object-cover shadow-[0_30px_60px_-20px_rgba(60,40,10,0.45)]" />
                </div>
                <div>
                  <div className="font-grotesk text-sm text-ink/40">0{i + 1} / 0{JUS.length}</div>
                  <h2 className="eco-title mt-2 text-6xl sm:text-8xl" style={{ color: j.couleurTexte }}>
                    {j.nom}
                  </h2>
                  <div className="mt-2 font-serif text-2xl italic text-ink/80">{j.fruit}</div>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">{j.texte}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

const ETAPES = [
  { icon: Leaf, titre: "Les producteurs", texte: "Des fruits cueillis en Afrique de l'Ouest, achetés à un prix juste." },
  { icon: Factory, titre: "La transformation", texte: "Des recettes simples, sans détour, qui respectent le fruit." },
  { icon: HeartHandshake, titre: "L'association", texte: "Les bénéfices financent les autres pôles de Kemeted." },
];

function Filiere() {
  return (
    <section className="relative px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="eco-kicker mb-4">Du fruit au lien</div>
        <h2 className="eco-title mb-16 max-w-3xl text-5xl sm:text-6xl">
          Chaque bouteille <span className="italic text-[#a3213f]">fait vivre</span> une chaîne entière.
        </h2>
        <div className="relative grid gap-6 md:grid-cols-3">
          <motion.div
            className="absolute left-0 right-0 top-10 hidden h-px origin-left bg-gradient-to-r from-[#c8a46a] via-[#7fae3c] to-[#a3213f] md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {ETAPES.map((e, i) => (
            <motion.div
              key={e.titre}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.3 + i * 0.25, duration: 0.7 }}
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#a3213f]/15 bg-white shadow-[0_10px_30px_-12px_rgba(163,33,63,0.35)]">
                <e.icon className="h-8 w-8 text-[#a3213f]" />
              </div>
              <h3 className="font-serif text-3xl font-semibold">{e.titre}</h3>
              <p className="mt-3 text-ink/65">{e.texte}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Boutique() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [64, 28]);

  return (
    <section ref={ref} className="px-3 pb-28 sm:px-8">
      <motion.div
        className="relative mx-auto flex min-h-[80svh] max-w-7xl items-end overflow-hidden"
        style={{ scale, borderRadius: radius }}
      >
        <img src="/eco/saveur/trinquer.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a0610]/90 via-[#2a0610]/40 to-transparent" />
        <div className="relative p-8 text-white sm:p-14">
          <div className="eco-kicker mb-4 !text-[#f6c2b0]">La boutique en ligne</div>
          <h2 className="eco-title max-w-2xl text-5xl sm:text-7xl">Goûtez l'Afrique, soutenez le lien.</h2>
          <p className="mt-5 max-w-lg text-white/85">
            Coffrets, bouteilles, offres pour les professionnels : toute la gamme vous attend sur le site Kemeted
            Saveur.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TLink to={LIENS.saveur} kind="saveur" className="eco-btn-gold">
              Commander sur Kemeted Saveur <ArrowUpRight className="h-4 w-4" />
            </TLink>
            <TLink to="/pole/reinsertion" kind="pole" color="#4d6a85" className="eco-btn border border-white/40 text-white hover:bg-white hover:text-ink">
              Le lien avec Kemeted Prison
            </TLink>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function Saveur() {
  return (
    <div className="eco min-h-screen" style={{ background: "#fffaf5" }}>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <Gamme />
        <Filiere />
        <Boutique />
      </main>
      <Footer />
    </div>
  );
}
