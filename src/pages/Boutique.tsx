import { motion } from "framer-motion";
import { ArrowUpRight, Brush, GlassWater, Heart, Ticket } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/eco/PageHero";
import Newsletter from "@/eco/Newsletter";
import { TLink, type TransitionKind } from "@/eco/transition";
import { LIENS } from "@/eco/ecosystem";
import { cn } from "@/lib/utils";

const OFFRES: {
  icon: typeof Heart;
  titre: string;
  texte: string;
  cta: string;
  to: string;
  kind?: TransitionKind;
  color?: string;
  image?: string;
  dispo: boolean;
}[] = [
  {
    icon: GlassWater,
    titre: "Les jus Kemeted Saveur",
    texte: "Bouye, ditakh, bissap et le coffret découverte, livrés chez vous.",
    cta: "Commander",
    to: LIENS.saveur,
    kind: "saveur",
    image: "/eco/saveur/trinquer.webp",
    dispo: true,
  },
  {
    icon: Brush,
    titre: "Soutenir une œuvre",
    texte: "Chaque œuvre du Kemeted Museum peut être soutenue, et chaque don revient à son projet.",
    cta: "Voir les œuvres",
    to: LIENS.museum,
    kind: "museum",
    image: "/eco/museum/danse-du-ciel.webp",
    dispo: true,
  },
  {
    icon: Ticket,
    titre: "Billetterie des événements",
    texte: "Les places pour « Kemeted à la recherche de Cupidon » ouvriront bientôt.",
    cta: "Découvrir l'événement",
    to: "/evenements/kemeted-a-la-recherche-de-cupidon",
    kind: "pole",
    color: "#c2185b",
    dispo: false,
  },
];

export default function Boutique() {
  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <PageHero
          kicker="Boutique"
          lignes={["Acheter,", "c'est soutenir."]}
          intro="Chaque achat fait vivre une filière, un artiste ou un événement, et finance les actions de l'association."
        />

        <section className="px-5 pb-16 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {OFFRES.map((o, i) => (
              <motion.div
                key={o.titre}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TLink to={o.to} kind={o.kind ?? "or"} color={o.color} className="eco-card group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {o.image ? (
                      <img src={o.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center" style={{ background: "radial-gradient(circle at 30% 30%, #ff8fab, #c2185b 55%, #6d0f35)" }}>
                        <Heart className="h-14 w-14 fill-white/90 text-white/90" />
                      </div>
                    )}
                    <span
                      className={cn(
                        "absolute left-4 top-4 rounded-full px-3 py-1 font-grotesk text-xs font-semibold",
                        o.dispo ? "bg-white/95 text-[#2e9a5a]" : "bg-white/95 text-[#c2185b]",
                      )}
                    >
                      {o.dispo ? "Disponible" : "Bientôt"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <o.icon className="h-6 w-6 text-gold-deep" />
                    <h2 className="eco-title mt-3 text-3xl">{o.titre}</h2>
                    <p className="mt-2 text-ink/70">{o.texte}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-6 font-grotesk text-sm font-semibold text-gold-deep">
                      {o.cta} <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </TLink>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="bg-sand px-5 py-20 sm:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
            <div>
              <div className="eco-kicker mb-4">Bientôt</div>
              <h2 className="eco-title text-4xl sm:text-5xl">Artisanat, wax, créations de nos artistes.</h2>
              <p className="mt-4 text-ink/65">Une boutique de créations est en préparation. Inscrivez-vous pour être prévenu de son ouverture.</p>
            </div>
            <Newsletter />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
