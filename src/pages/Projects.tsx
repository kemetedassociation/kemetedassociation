import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/eco/PageHero";
import { TLink, type TransitionKind } from "@/eco/transition";
import { cn } from "@/lib/utils";

type Statut = "en-ligne" | "en-cours" | "a-venir" | "en-preparation";

const STATUTS: Record<Statut, { label: string; cls: string }> = {
  "en-ligne": { label: "En ligne", cls: "bg-[#2e9a5a]/12 text-[#2e9a5a]" },
  "en-cours": { label: "En construction", cls: "bg-[#1f6fd1]/10 text-[#1f6fd1]" },
  "a-venir": { label: "À venir", cls: "bg-[#c2185b]/10 text-[#c2185b]" },
  "en-preparation": { label: "En préparation", cls: "bg-[#cc7722]/12 text-[#a85f15]" },
};

const PROJETS: {
  titre: string;
  statut: Statut;
  texte: string;
  points: string[];
  image?: string;
  to: string;
  kind?: TransitionKind;
  couleur?: string;
}[] = [
  {
    titre: "Kemeted Saveur",
    statut: "en-ligne",
    texte: "Nos jus de bouye, de ditakh et de bissap, vendus en ligne. Chaque bouteille fait vivre une filière et finance l'association.",
    points: ["Boutique en ligne et paiement sécurisé", "Coffret découverte en série limitée", "Offre pour les professionnels"],
    image: "/eco/saveur/gamme.webp",
    to: "/saveur",
    kind: "saveur",
  },
  {
    titre: "Kemeted Museum et registre des œuvres",
    statut: "en-ligne",
    texte: "Un musée en ligne pour raconter les œuvres et leurs artistes, et un passeport numérique qui prouve leur authenticité.",
    points: ["Une page par œuvre, avec son histoire", "Puce NFC et certificat signé", "« Danse du Ciel » de Claudine Dan, première œuvre enregistrée"],
    image: "/eco/museum/danse-du-ciel.webp",
    to: "/museum",
    kind: "museum",
  },
  {
    titre: "Kemeted Nexus",
    statut: "en-cours",
    texte: "Un programme d'inclusion numérique à Besançon : intelligence artificielle, no-code et portfolio en ligne pour les personnes éloignées de l'emploi.",
    points: ["Trois niveaux : inclusion, autonomie, développement", "Quatre modules de formation", "Accompagnement des TPE"],
    image: "/eco/nexus/poster.jpg",
    to: "/nexus",
    kind: "nexus",
  },
  {
    titre: "Kemeted à la recherche de Cupidon",
    statut: "a-venir",
    texte: "Le festival des rencontres interculturelles de Besançon, les 13 et 14 février 2027, Salle Battant.",
    points: ["Speed dating et jeux", "Tombola culturelle", "Cuisine du monde et soirée afro"],
    to: "/evenements/kemeted-a-la-recherche-de-cupidon",
    kind: "pole",
    couleur: "#c2185b",
  },
  {
    titre: "Les Couleurs de la Solidarité",
    statut: "en-preparation",
    texte: "Une tombola artistique solidaire : dix tableaux originaux, vingt participants par tableau, un tirage au sort public.",
    points: ["Au profit des femmes artisanes et agricultrices", "Des artistes partenaires mis en lumière"],
    to: "/evenements",
  },
  {
    titre: "Kemeted Prison",
    statut: "en-cours",
    texte: "Un programme d'insertion et de formation pour les personnes incarcérées, pour que la sortie soit un nouveau départ.",
    points: ["Artisanat, agriculture, couture, numérique", "Partenariats avec des entreprises du territoire"],
    to: "/pole/reinsertion",
    kind: "pole",
    couleur: "#4d6a85",
  },
];

export default function Projects() {
  const [filtre, setFiltre] = useState<Statut | "tous">("tous");
  const liste = PROJETS.filter((p) => filtre === "tous" || p.statut === filtre);

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <PageHero
          kicker="Nos projets"
          lignes={["Des idées", "devenues concrètes."]}
          intro="Ce qui est déjà en ligne, ce qui se construit, ce qui arrive : l'état réel de chaque projet de l'association."
        >
          <LayoutGroup>
            <div className="chips-scroll mt-8 flex flex-wrap gap-2">
              {(["tous", "en-ligne", "en-cours", "a-venir", "en-preparation"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFiltre(f)}
                  className={cn("relative min-h-[44px] rounded-full border px-4 text-sm", filtre === f ? "border-ink text-paper" : "border-ink/15 text-ink/70")}
                >
                  {filtre === f && <motion.span layoutId="filtre-projets" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <span className="relative">{f === "tous" ? "Tous" : STATUTS[f].label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </PageHero>

        <section className="px-5 pb-24 sm:px-10">
          <motion.div layout className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {liste.map((p, i) => (
                <motion.div
                  key={p.titre}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: Math.min(i, 4) * 0.05 }}
                >
                  <TLink to={p.to} kind={p.kind ?? "or"} color={p.couleur} className="eco-card group flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      {p.image ? (
                        <img src={p.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                      ) : (
                        <div
                          className="flex h-full w-full items-end p-6"
                          style={{ background: `linear-gradient(140deg, ${p.couleur ?? "#cc7722"}, #1a1a1a)` }}
                        >
                          <img src="/eco/corbeau-noir.png" alt="" className="absolute right-6 top-6 w-14 opacity-40 invert" />
                          <span className="font-serif text-3xl italic text-white/90">{p.titre}</span>
                        </div>
                      )}
                      <span className={cn("absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-grotesk text-xs font-semibold", STATUTS[p.statut].cls)}>
                        {STATUTS[p.statut].label}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="eco-title text-3xl">{p.titre}</h2>
                      <p className="mt-3 text-ink/70">{p.texte}</p>
                      <ul className="mt-4 space-y-1.5">
                        {p.points.map((x) => (
                          <li key={x} className="flex items-start gap-2 text-sm text-ink/75">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" /> {x}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto inline-flex items-center gap-1 pt-6 font-grotesk text-sm font-semibold text-gold-deep">
                        Découvrir <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </TLink>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
