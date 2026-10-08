import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Globe, Heart, Shield, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/eco/PageHero";
import { TLink } from "@/eco/transition";
import { POLES } from "@/eco/ecosystem";
import { cn } from "@/lib/utils";

const TRONC = [
  { icon: Heart, titre: "Solidarité", texte: "Tisser des liens durables entre les peuples, fondés sur l'entraide et le respect." },
  { icon: BookOpen, titre: "Éducation", texte: "Ouvrir l'accès au savoir et aux compétences, pour l'autonomie de chacun." },
  { icon: Globe, titre: "Valorisation", texte: "Célébrer les cultures africaines et les transmettre aux générations futures." },
];

const BRANCHES = [
  {
    icon: Users,
    titre: "Solidarité et inclusion",
    texte: "Accompagner les personnes en difficulté et favoriser leur insertion.",
    liens: [
      { label: "Kemeted Prison", to: "/pole/reinsertion", couleur: "#4d6a85" },
      { label: "Kemeted Femme", to: "/pole/femme", couleur: "#2e9a5a" },
    ],
  },
  {
    icon: Globe,
    titre: "Culture et patrimoine",
    texte: "Expositions, jeux traditionnels, projections, cuisine : faire vivre les cultures africaines à Besançon.",
    liens: [
      { label: "Kemeted Culture", to: "/pole/culture", couleur: "#d0583f" },
      { label: "L'agenda", to: "/evenements" },
    ],
  },
  {
    icon: BookOpen,
    titre: "Éducation et formation",
    texte: "Des ateliers, des formations et du mentorat, de la découverte jusqu'au métier.",
    liens: [
      { label: "Kemeted Éducation", to: "/pole/education", couleur: "#cc7722" },
      { label: "Kemeted Nexus", to: "/nexus" },
    ],
  },
  {
    icon: Shield,
    titre: "Relations Afrique-Europe",
    texte: "Construire des partenariats durables entre associations, écoles et entreprises des deux continents.",
    liens: [{ label: "Devenir partenaire", to: "/contact" }],
  },
];

function Arbre() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.5"] });
  return (
    <div ref={ref} className="relative mx-auto max-w-5xl">
      {/* le tronc qui pousse */}
      <span className="absolute bottom-0 left-5 top-0 w-1 rounded-full bg-ink/[0.06] md:left-1/2 md:-translate-x-1/2" />
      <motion.span
        className="absolute left-5 top-0 w-1 origin-top rounded-full bg-gradient-to-b from-[#8a5a2b] to-gold md:left-1/2 md:-translate-x-1/2"
        style={{ scaleY: scrollYProgress, bottom: 0 }}
      />
      <div className="space-y-10">
        {BRANCHES.map((b, i) => (
          <motion.div
            key={b.titre}
            className={cn("relative pl-14 md:w-1/2 md:pl-0", i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12")}
            initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className={cn(
                "absolute top-7 h-0.5 w-8 bg-gold/60",
                "left-6 md:left-auto",
                i % 2 ? "md:-left-0 md:w-12" : "md:-right-0 md:w-12",
              )}
            />
            <div className="eco-card p-6">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15">
                <b.icon className="h-6 w-6 text-gold-deep" />
              </span>
              <h3 className="eco-title text-3xl">{b.titre}</h3>
              <p className="mt-2 text-ink/70">{b.texte}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {b.liens.map((l) => (
                  <TLink
                    key={l.label}
                    to={l.to}
                    kind={l.couleur ? "pole" : "or"}
                    color={l.couleur}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-ink/12 px-4 text-sm hover:border-ink"
                  >
                    {l.couleur && <span className="h-2 w-2 rounded-full" style={{ background: l.couleur }} />}
                    {l.label} <ArrowUpRight className="h-3.5 w-3.5 text-ink/40" />
                  </TLink>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Actions() {
  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <PageHero
          kicker="Nos actions"
          lignes={["Un arbre,", "des branches."]}
          intro="Au cœur, trois convictions. De ce tronc partent nos branches d'action, et de chacune nos pôles et nos projets."
        />

        <section className="px-5 pb-16 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3">
            {TRONC.map((t, i) => (
              <motion.div
                key={t.titre}
                className="eco-card p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <t.icon className="h-7 w-7 text-gold-deep" />
                <h2 className="eco-title mt-4 text-3xl">{t.titre}</h2>
                <p className="mt-2 text-ink/70">{t.texte}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="bg-sand px-5 py-20 sm:px-10">
          <div className="mx-auto mb-12 max-w-5xl">
            <div className="eco-kicker mb-4">Nos branches</div>
            <h2 className="eco-title text-4xl sm:text-5xl">Quatre domaines, une même mission.</h2>
          </div>
          <Arbre />
        </section>

        <section className="px-5 py-20 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-4">Les pôles</div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {POLES.map((p) => (
                <TLink key={p.slug} to={`/pole/${p.slug}`} kind="pole" color={p.couleur} className="eco-card group flex min-h-[88px] items-center justify-between p-5">
                  <span className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ background: p.couleur }} />
                    <span className="font-serif text-2xl">{p.nom.replace("Kemeted ", "")}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink/30 transition-transform group-hover:rotate-45" />
                </TLink>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              <TLink to="/projects" className="eco-btn-gold">
                Voir nos projets <ArrowRight className="h-4 w-4" />
              </TLink>
              <TLink to="/don" className="eco-btn-ghost">
                <Heart className="h-4 w-4" /> Soutenir nos actions
              </TLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
