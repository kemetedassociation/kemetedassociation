import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, BookOpen, Handshake, Heart, Lightbulb, Rocket, Target } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/eco/PageHero";
import { TLink } from "@/eco/transition";
import { COORDONNEES } from "@/eco/ecosystem";
import { cn } from "@/lib/utils";

const CHRONOLOGIE = [
  { date: "Mai 2025", texte: "Assemblée générale constitutive à Besançon", statut: "fait" },
  { date: "Juin 2025", texte: "Déclaration en préfecture le 14 juin, publication au Journal officiel le 24 juin", statut: "fait" },
  { date: "2026", texte: "Expositions, scène ouverte, ateliers : les premiers rendez-vous avec les Bisontins", statut: "fait" },
  { date: "2026", texte: "Lancement en ligne de Kemeted Saveur, nos jus naturels", statut: "fait" },
  { date: "Sept. 2026", texte: "Installation dans nos bureaux, 3 rue Granvelle", statut: "fait" },
  { date: "Oct. 2026", texte: "Kemeted Museum et registre numérique des œuvres", statut: "en-cours" },
  { date: "2030", texte: "Une plateforme panafricaine reconnue", statut: "vision" },
];

const MISSIONS = [
  "Soutenir les populations vulnérables par l'autonomie économique",
  "Promouvoir la culture africaine dans toute sa diversité",
  "Accompagner les femmes dans l'entrepreneuriat",
  "Aider les artistes à accéder à des opportunités",
  "Développer des projets technologiques innovants",
  "Créer des ponts entre l'Europe et l'Afrique",
];

const VALEURS = [
  { icon: Handshake, titre: "Unité", texte: "Rassembler les forces" },
  { icon: Lightbulb, titre: "Créativité", texte: "Inventer l'avenir" },
  { icon: Heart, titre: "Solidarité", texte: "Soutenir les plus fragiles" },
  { icon: Target, titre: "Autonomie", texte: "Devenir indépendant" },
  { icon: Rocket, titre: "Innovation", texte: "La technologie comme moteur" },
  { icon: BookOpen, titre: "Transmission", texte: "Éduquer et former" },
];

const EQUIPE = [
  {
    nom: "Foundiougne Diagne",
    role: "Fondateur et coordinateur général",
    bio: "Passionné par le développement communautaire et l'innovation sociale, il porte la vision panafricaine de Kemeted depuis sa création.",
  },
];

function Chronologie() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  return (
    <ol ref={ref} className="relative ml-2 space-y-8 pl-8 sm:ml-0">
      <span className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full bg-ink/10" />
      <motion.span className="absolute left-0 top-2 w-0.5 origin-top rounded-full bg-gold" style={{ scaleY: scrollYProgress, bottom: 8 }} />
      {CHRONOLOGIE.map((c, i) => (
        <motion.li
          key={c.texte}
          className="relative"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.05 * i }}
        >
          <span
            className={cn(
              "absolute -left-[39px] top-1.5 h-4 w-4 rounded-full ring-4 ring-paper",
              c.statut === "fait" && "bg-gold",
              c.statut === "en-cours" && "animate-pulse bg-gold-deep",
              c.statut === "vision" && "border-2 border-dashed border-gold bg-paper",
            )}
          />
          <div className="font-grotesk text-sm font-semibold text-gold-deep">{c.date}</div>
          <p className={cn("mt-1 text-lg", c.statut === "vision" ? "italic text-ink/50" : "text-ink/85")}>{c.texte}</p>
        </motion.li>
      ))}
    </ol>
  );
}

export default function About() {
  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <PageHero
          kicker="À propos"
          lignes={["Qui sommes", "nous ?"]}
          intro="Une association à vocation sociale, culturelle et économique qui relie l'Afrique et l'Europe, née à Besançon en 2025."
        />

        {/* Le nom */}
        <section className="px-5 py-16 sm:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              className="relative mx-auto aspect-square w-56 sm:w-72"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <div className="absolute inset-0 rounded-full bg-sand" />
              <img src="/eco/corbeau-noir.png" alt="Le corbeau, emblème de Kemeted" className="absolute inset-[18%] h-[64%] w-[64%] object-contain" />
            </motion.div>
            <div>
              <div className="eco-kicker mb-4">Pourquoi « Kemeted »</div>
              <h2 className="eco-title text-4xl sm:text-5xl">Kemet, la terre noire.</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/75">
                Notre nom est inspiré de « Kemet », l'ancien nom de l'Égypte antique, qui signifie « la terre noire ». Un hommage à la
                richesse civilisationnelle du continent africain, et une promesse : celle d'un pont vivant entre l'Afrique et
                l'Europe, entre les savoirs anciens et les outils d'aujourd'hui.
              </p>
              <p className="mt-4 font-serif text-2xl italic text-ink/80">Révéler, Relier, Réparer.</p>
            </div>
          </div>
        </section>

        {/* Histoire */}
        <section className="bg-sand px-5 py-20 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="eco-kicker mb-4">Notre histoire</div>
              <h2 className="eco-title text-4xl sm:text-5xl">Une aventure qui ne fait que commencer.</h2>
            </div>
            <Chronologie />
          </div>
        </section>

        {/* Missions */}
        <section className="px-5 py-20 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-4">Nos missions</div>
            <h2 className="eco-title mb-10 max-w-3xl text-4xl sm:text-5xl">Ce qui nous fait avancer chaque jour.</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {MISSIONS.map((m, i) => (
                <motion.div
                  key={m}
                  className="eco-card flex items-start gap-4 p-5"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.08 }}
                >
                  <span className="font-grotesk text-2xl font-semibold text-gold-deep">0{i + 1}</span>
                  <span className="pt-1 text-ink/80">{m}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Valeurs */}
        <section className="bg-sand px-5 py-20 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-4">Nos valeurs</div>
            <h2 className="eco-title mb-10 text-4xl sm:text-5xl">Six piliers.</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {VALEURS.map((v, i) => (
                <motion.div
                  key={v.titre}
                  className="eco-card flex flex-col items-center p-5 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15">
                    <v.icon className="h-6 w-6 text-gold-deep" />
                  </span>
                  <span className="font-serif text-xl font-semibold">{v.titre}</span>
                  <span className="mt-1 text-sm text-ink/60">{v.texte}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Équipe et identité */}
        <section className="px-5 py-20 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
            <div>
              <div className="eco-kicker mb-4">L'équipe</div>
              {EQUIPE.map((m) => (
                <div key={m.nom} className="eco-card p-6">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink font-serif text-2xl text-paper">
                    {m.nom.split(" ").map((x) => x[0]).join("")}
                  </div>
                  <div className="eco-title text-3xl">{m.nom}</div>
                  <div className="mt-1 font-grotesk text-sm text-gold-deep">{m.role}</div>
                  <p className="mt-3 text-ink/70">{m.bio}</p>
                </div>
              ))}
            </div>
            <div>
              <div className="eco-kicker mb-4">Notre identité</div>
              <dl className="eco-card divide-y divide-ink/[0.07] px-6">
                {[
                  ["Forme", "Association loi 1901, membre de l'économie sociale et solidaire"],
                  ["Création", `Déclarée le ${COORDONNEES.creation} en préfecture du Doubs`],
                  ["Bureaux", `${COORDONNEES.rue}, ${COORDONNEES.ville}`],
                  ["Siège social", COORDONNEES.siege],
                  ["SIREN", COORDONNEES.siren],
                  ["RNA", COORDONNEES.rna],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[110px_1fr] gap-3 py-3.5 text-sm">
                    <dt className="text-ink/50">{k}</dt>
                    <dd className="text-ink/85">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-8 text-paper sm:flex-row sm:items-center sm:p-12">
            <h2 className="eco-title max-w-xl text-4xl">Envie de construire avec nous ?</h2>
            <div className="flex flex-wrap gap-2">
              <TLink to="/contact" className="eco-btn-gold">
                Nous écrire <ArrowRight className="h-4 w-4" />
              </TLink>
              <TLink to="/don" className="eco-btn border border-paper/30 text-paper hover:bg-paper hover:text-ink">
                <Heart className="h-4 w-4" /> Faire un don
              </TLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
