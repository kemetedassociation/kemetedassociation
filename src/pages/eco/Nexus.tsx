import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Bot, Blocks, Briefcase, IdCard } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AirlockHero from "@/components/ui/airlock-spaceship-hero";
import { TLink } from "@/eco/transition";

const ICE = "#1f6fd1";

const MODULES = [
  {
    icon: Bot,
    code: "01",
    titre: "Intelligence artificielle",
    texte: "Comprendre et utiliser les assistants IA au quotidien : écrire, chercher, organiser, créer.",
  },
  {
    icon: Blocks,
    code: "02",
    titre: "No-code",
    texte: "Construire un site, un formulaire ou une petite application sans écrire une ligne de code.",
  },
  {
    icon: IdCard,
    code: "03",
    titre: "Portfolio numérique",
    texte: "Une présence professionnelle en ligne pour montrer ce que l'on sait faire et se faire recruter.",
  },
  {
    icon: Briefcase,
    code: "04",
    titre: "Accompagnement TPE",
    texte: "Aider les petites entreprises locales à passer au numérique, avec des outils simples et utiles.",
  },
];

const PUBLICS = ["Demandeurs d'emploi", "Personnes migrantes", "Jeunes éloignés de l'emploi", "TPE et PME locales"];

/** Texte qui se tape comme dans un terminal quand il entre à l'écran. */
function Typed({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [inView, text]);
  return (
    <span ref={ref} className={className}>
      {text.slice(0, n)}
      <span className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] animate-pulse bg-current" />
    </span>
  );
}

export default function Nexus() {
  return (
    <div className="eco min-h-screen" style={{ background: "#ffffff" }}>
      <Header />
      <main>
        <AirlockHero
          theme="ice"
          title={
            <>
              KEMETED
              <br />
              NEXUS
            </>
          }
          tagline={
            <>
              Le numérique pour tous.
              <span className="mt-3 block text-[0.55em] font-normal opacity-75">
                Former, connecter, faire réussir.
              </span>
            </>
          }
          scrollHint="DÉFILER"
          skipLabel="Passer l'intro"
          scrubDistance={2600}
          holdDistance={800}
        />

        {/* Mission */}
        <section className="relative overflow-hidden px-5 py-28 sm:px-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(#1f6fd1 1px, transparent 1px), linear-gradient(90deg, #1f6fd1 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
            }}
          />
          <div className="relative mx-auto max-w-5xl">
            <div className="mb-6 font-grotesk text-xs tracking-[0.3em]" style={{ color: ICE }}>
              <Typed text="> PROGRAMME D'INCLUSION NUMÉRIQUE ET ENTREPRENEURIALE" />
            </div>
            <motion.h2
              className="font-grotesk text-4xl font-semibold leading-tight tracking-tight sm:text-6xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Former celles et ceux que le numérique a laissés de côté, pour qu'ils en deviennent{" "}
              <span style={{ color: ICE }}>les acteurs</span>.
            </motion.h2>
            <motion.p
              className="mt-8 max-w-2xl text-lg text-ink/70"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Kemeted Nexus est né à Besançon. Il forme aux outils modernes (intelligence artificielle, no-code,
              portfolio en ligne) pour favoriser l'insertion professionnelle et l'autonomie entrepreneuriale.
            </motion.p>
          </div>
        </section>

        {/* Modules */}
        <section className="px-5 pb-28 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
            {MODULES.map((m, i) => (
              <motion.div
                key={m.code}
                className="group relative overflow-hidden rounded-2xl border border-[#1f6fd1]/12 bg-white p-7 shadow-[0_14px_36px_-18px_rgba(31,111,209,0.35)] transition-shadow hover:shadow-[0_20px_44px_-16px_rgba(31,111,209,0.45)]"
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: (i % 2) * 0.12, duration: 0.7 }}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1f6fd1]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="mb-8 flex items-center justify-between">
                  <m.icon className="h-8 w-8" style={{ color: ICE }} />
                  <span className="font-grotesk text-sm text-ink/30">{m.code}</span>
                </div>
                <h3 className="font-grotesk text-2xl font-semibold">{m.titre}</h3>
                <p className="mt-3 text-ink/65">{m.texte}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Publics + territoire */}
        <section className="border-y border-[#1f6fd1]/10 bg-[#f4f8fe] px-5 py-24 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
            <div>
              <div className="mb-4 font-grotesk text-xs tracking-[0.3em]" style={{ color: ICE }}>
                POUR QUI
              </div>
              <ul className="space-y-3">
                {PUBLICS.map((p, i) => (
                  <motion.li
                    key={p}
                    className="flex items-center gap-4 border-b border-ink/10 pb-3 font-grotesk text-2xl"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: ICE }} />
                    {p}
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-4 font-grotesk text-xs tracking-[0.3em]" style={{ color: ICE }}>
                OÙ
              </div>
              <p className="font-grotesk text-2xl leading-snug">
                Besançon et son agglomération, avec une attention particulière aux quartiers de Planoise,
                Clairs-Soleils, Île-de-France et Battant.
              </p>
              <p className="mt-6 text-ink/60">
                Un programme pensé sur trois ans, en partenariat avec les acteurs locaux de l'emploi et de la formation.
              </p>
            </div>
          </div>
        </section>

        {/* Preuve par l'exemple */}
        <section className="px-5 py-28 sm:px-10">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-4 font-grotesk text-xs tracking-[0.3em]" style={{ color: ICE }}>
              LA PREUVE PAR L'EXEMPLE
            </div>
            <h2 className="font-grotesk text-4xl font-semibold tracking-tight sm:text-5xl">
              Tous les sites de l'écosystème sont conçus chez Kemeted.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-ink/65">
              Boutique en ligne, musée numérique, passeport NFC des œuvres : ce que nous enseignons, nous le
              construisons d'abord pour nous-mêmes.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <TLink to="/contact" className="eco-btn-gold">
                Rejoindre le programme <ArrowRight className="h-4 w-4" />
              </TLink>
              <TLink to="/pole/education" kind="pole" color="#cc7722" className="eco-btn-ghost">
                Voir le pôle Éducation
              </TLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
