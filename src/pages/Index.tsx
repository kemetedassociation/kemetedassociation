import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Heart, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ScrollGlobe, type ScrollGlobeSection } from "@/components/ui/landing-page";
import { TLink } from "@/eco/transition";
import { LIENS, POLES } from "@/eco/ecosystem";
import { evenementsAVenir } from "@/eco/evenements";
import { useVersionContenu } from "@/admin/donnees";

const MARQUEE = ["Saveur", "Nexus", "Museum", "Culture", "Femme", "Éducation", "Prison", "Solidarité", "Afrique", "Europe"];

const Index = () => {
  useVersionContenu();
  const PROCHAIN_EVENEMENT = evenementsAVenir()[0];
  const sections: ScrollGlobeSection[] = [
    {
      id: "accueil",
      badge: "Accueil",
      title: <span className="eco-gold-text">Kemeted</span>,
      subtitle: "L'alliance des cultures, la puissance du lien.",
      description: (
        <p>
          Une association, tout un écosystème. De la saveur au numérique, de l'art à la réinsertion, nous relions
          l'Afrique et l'Europe par des projets concrets, et nous construisons nous-mêmes les outils qui les font
          vivre.
        </p>
      ),
      children: (
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#saveur" className="eco-btn-gold">
            Explorer l'écosystème <ArrowDown className="h-4 w-4" />
          </a>
          <TLink to="/don" className="eco-btn-ghost">
            <Heart className="h-4 w-4" /> Faire un don
          </TLink>
        </div>
      ),
    },
    {
      id: "saveur",
      badge: "Saveur",
      title: "Kemeted Saveur",
      subtitle: "La saveur d'Afrique en bouteille.",
      description: (
        <p>
          Bouye, ditakh, bissap : des fruits d'Afrique transformés en jus naturels. Chaque bouteille fait vivre une
          filière et finance l'association.
        </p>
      ),
      children: (
        <div>
          <div className="group mb-9 flex h-44 items-end sm:h-56">
            {[
              { src: "/eco/saveur/bouye.webp", r: -8, x: 0 },
              { src: "/eco/saveur/ditakh.webp", r: 0, x: -24 },
              { src: "/eco/saveur/bissap.webp", r: 8, x: -48 },
            ].map((b, i) => (
              <motion.img
                key={b.src}
                src={b.src}
                alt=""
                className="h-full w-28 rounded-2xl object-cover shadow-[0_18px_40px_-14px_rgba(60,40,10,0.5)] ring-1 ring-ink/5 transition-transform duration-500 sm:w-36"
                style={{ rotate: b.r, x: b.x, zIndex: i }}
                whileHover={{ y: -14, rotate: 0, scale: 1.05, zIndex: 10 }}
              />
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TLink to="/saveur" kind="saveur" className="eco-btn-gold">
              Découvrir Kemeted Saveur <ArrowRight className="h-4 w-4" />
            </TLink>
            <TLink to={LIENS.saveur} kind="saveur" className="eco-btn-ghost">
              La boutique <ArrowUpRight className="h-4 w-4" />
            </TLink>
          </div>
        </div>
      ),
    },
    {
      id: "nexus",
      badge: "Nexus",
      align: "right",
      title: "Kemeted Nexus",
      subtitle: "Le numérique pour tous.",
      description: (
        <p>
          Intelligence artificielle, no-code, portfolio en ligne : un programme d'inclusion numérique à Besançon pour
          celles et ceux qui sont éloignés de l'emploi. Et la preuve par l'exemple : chaque site de l'écosystème
          Kemeted est conçu et développé par nos soins.
        </p>
      ),
      children: (
        <div className="flex flex-col items-end gap-6">
          <div className="flex flex-wrap justify-end gap-2 font-grotesk text-xs">
            {["IA", "No-code", "Portfolio", "Accompagnement TPE"].map((t) => (
              <span key={t} className="rounded-full border border-[#1f6fd1]/25 bg-[#1f6fd1]/[0.06] px-3 py-1.5 text-[#1f6fd1]">
                {t}
              </span>
            ))}
          </div>
          <TLink to="/nexus" kind="nexus" className="eco-btn-gold">
            Entrer dans Nexus <ArrowRight className="h-4 w-4" />
          </TLink>
        </div>
      ),
    },
    {
      id: "museum",
      badge: "Museum",
      title: "Kemeted Museum",
      subtitle: "Gardien des arts et des mémoires vivantes.",
      description: (
        <p>
          Masques, peintures, sculptures et photographies, avec leurs histoires et leurs artistes. Chaque œuvre peut
          être soutenue, et chaque don leur revient.
        </p>
      ),
      children: (
        <div>
          <div className="mb-9 flex gap-3">
            {["danse-du-ciel.webp", "masque_africain.jpg", "laila_mains.jpg", "alachadio_scene1.jpg"].map((f, i) => (
              <motion.div
                key={f}
                className="aspect-[3/4] w-20 overflow-hidden rounded-lg border-[3px] border-white shadow-[0_12px_30px_-10px_rgba(60,40,10,0.45)] sm:w-24"
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: [-3, 2, -2, 3][i] }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.7 }}
              >
                <img src={`/eco/museum/${f}`} alt="" className="h-full w-full object-cover" />
              </motion.div>
            ))}
          </div>
          <TLink to="/museum" kind="museum" className="eco-btn-gold">
            Entrer au musée <ArrowRight className="h-4 w-4" />
          </TLink>
        </div>
      ),
    },
    {
      id: "poles",
      badge: "Pôles",
      align: "center",
      title: "Nos pôles d'action",
      description: <p>Quatre terrains, une même conviction : l'autonomie se construit ensemble.</p>,
      children: (
        <div className="grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {POLES.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i, duration: 0.6 }}
            >
              <TLink
                to={`/pole/${p.slug}`}
                kind="pole"
                color={p.couleur}
                className="eco-card group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink/25"
              >
                <span
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
                  style={{ background: p.couleur }}
                />
                <span className="mb-4 h-1 w-10 rounded-full" style={{ background: p.couleur }} />
                <span className="font-serif text-3xl font-semibold">{p.nom}</span>
                <span className="mt-1 font-grotesk text-xs uppercase tracking-[0.2em] text-ink/50">{p.accroche}</span>
                <span className="mt-4 line-clamp-2 text-sm text-ink/65">{p.intro}</span>
                <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-ink/30 transition-all group-hover:rotate-45 group-hover:text-gold-deep" />
              </TLink>
            </motion.div>
          ))}
        </div>
      ),
    },
    {
      id: "soutenir",
      badge: "Soutenir",
      align: "center",
      title: (
        <>
          Faites partie <span className="eco-gold-text italic">du lien</span>
        </>
      ),
      description: (
        <p>
          Un don, un avis, un partage : chaque geste compte et nous aide à faire grandir l'écosystème. Les dons à
          l'association ouvrent droit à une réduction d'impôt.
        </p>
      ),
      children: (
        <div className="flex flex-col items-center gap-6">
          {PROCHAIN_EVENEMENT && (
            <TLink
              to={PROCHAIN_EVENEMENT.page ?? "/evenements"}
              className="eco-card group flex w-full max-w-xl items-center gap-4 p-3 pr-5 text-left transition-transform hover:-translate-y-1"
            >
              {PROCHAIN_EVENEMENT.image && (
                <img src={PROCHAIN_EVENEMENT.image} alt="" className="h-20 w-16 shrink-0 rounded-xl object-cover" />
              )}
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 font-grotesk text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-deep" /> Prochain événement
                </span>
                <span className="eco-title mt-1 block text-2xl">{PROCHAIN_EVENEMENT.titre}</span>
                <span className="block truncate text-sm text-ink/60">
                  {PROCHAIN_EVENEMENT.quand}, {PROCHAIN_EVENEMENT.ou}
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/40 transition-all group-hover:rotate-45 group-hover:text-gold-deep" />
            </TLink>
          )}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <TLink to="/don" className="eco-btn-gold">
            <Heart className="h-4 w-4" /> Faire un don
          </TLink>
          <TLink to="/avis" className="eco-btn-ghost">
            <MessageCircle className="h-4 w-4" /> Lire et laisser un avis
          </TLink>
          <TLink to="/contact" className="eco-btn-ghost">
            Devenir partenaire
          </TLink>
        </div>
        </div>
      ),
    },
  ];

  return (
    <div className="eco eco-grain min-h-screen">
      <Header />
      {/* Fond étoilé discret */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(1100px 650px at 85% 15%, rgba(212,175,55,0.13), transparent 60%), radial-gradient(900px 600px at 5% 95%, rgba(204,119,34,0.09), transparent 60%), #ffffff",
        }}
      />
      <main id="contenu" tabIndex={-1} className="relative">
        <ScrollGlobe
          sections={sections}
          globeConfig={{
            positions: [
              { top: "54%", left: "72%", scale: 1.55 },
              { top: "30%", left: "80%", scale: 0.85 },
              { top: "52%", left: "22%", scale: 1.25 },
              { top: "68%", left: "86%", scale: 1.7, opacity: 0.9 },
              { top: "82%", left: "6%", scale: 0.75, opacity: 0.5 },
              { top: "74%", left: "86%", scale: 0.85, opacity: 1 },
            ],
          }}
        />
        {/* Bandeau défilant des branches */}
        <div className="relative z-20 overflow-hidden border-y border-ink/10 bg-sand py-5">
          <div className="flex w-max" style={{ animation: "eco-marquee 40s linear infinite" }}>
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="mx-8 flex items-center gap-8 font-serif text-3xl italic text-ink/50 sm:text-4xl">
                {m}
                <img src="/eco/corbeau-noir.png" alt="" className="h-6 w-auto opacity-70" />
              </span>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
