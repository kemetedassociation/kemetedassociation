import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Blocks, Bot, Briefcase, ChevronRight, IdCard, MapPin, Plus, ShieldCheck, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AirlockHero, { type AirlockChapter } from "@/components/ui/airlock-spaceship-hero";
import { TLink } from "@/eco/transition";
import { cn } from "@/lib/utils";

const BLUE = "#1f6fd1";
/** Suite d'images portrait pour le téléphone (public/eco/nexus/frames, 15 images par seconde). */
const FRAMES_MOBILE = { count: 151, src: (i: number) => `/eco/nexus/frames/f${String(i + 1).padStart(3, "0")}.webp` };
const SOURCE = "Source : business plan Kemeted Nexus 2025-2028.";

/* ------------------------------------------------------------------ */
/*  Contenu (tiré du business plan Kemeted Nexus)                       */
/* ------------------------------------------------------------------ */

interface Detail {
  kicker: string;
  titre: string;
  intro?: string;
  points?: string[];
  meta?: { label: string; valeur: string }[];
  source?: string;
  cta?: { label: string; to: string };
}

const CONSTAT: { chiffre: string; texte: string; detail: Detail }[] = [
  {
    chiffre: "60 %",
    texte: "des demandeurs d'emploi peu qualifiés n'ont pas de présence numérique professionnelle",
    detail: {
      kicker: "Le constat",
      titre: "Invisibles en ligne, invisibles pour les recruteurs",
      intro:
        "Sans CV en ligne, sans profil professionnel, sans adresse email adaptée, une grande partie des personnes éloignées de l'emploi n'existent pas aux yeux des recruteurs.",
      points: [
        "Les personnes migrantes manquent d'outils pour valoriser leurs compétences dans les codes locaux.",
        "Les jeunes des quartiers prioritaires ont peu accès aux ressources numériques et entrepreneuriales.",
        "L'IA est massivement sous-utilisée par les publics fragilisés, alors qu'elle peut égaliser les chances.",
      ],
      source: SOURCE,
    },
  },
  {
    chiffre: "80 %",
    texte: "des TPE bisontines n'ont pas de site web fonctionnel ou ne savent pas le gérer",
    detail: {
      kicker: "Le constat",
      titre: "Les petites entreprises aussi restent sur le seuil",
      intro:
        "Commerçants, artisans, indépendants : beaucoup n'ont ni le temps ni les repères pour exister en ligne. C'est là que l'accompagnement TPE de Nexus intervient.",
      source: SOURCE,
      cta: { label: "Faire accompagner ma TPE", to: "/contact" },
    },
  },
  {
    chiffre: "12 000+",
    texte: "demandeurs d'emploi à Besançon, avec une fracture numérique marquée dans les quartiers prioritaires",
    detail: {
      kicker: "Le territoire",
      titre: "Besançon, capitale régionale",
      meta: [
        { label: "Habitants", valeur: "environ 116 000" },
        { label: "Taux de chômage", valeur: "environ 9,5 %" },
        { label: "Jeunes ni en emploi ni en formation", valeur: "15 à 18 %" },
        { label: "Quartiers prioritaires", valeur: "Planoise, Clairs-Soleils, Île-de-France, Battant" },
      ],
      source: SOURCE,
    },
  },
];

const NIVEAUX: { num: string; nom: string; format: string; detail: Detail }[] = [
  {
    num: "1",
    nom: "Inclusion",
    format: "Ateliers de 3 à 6 h, gratuits",
    detail: {
      kicker: "Niveau 1",
      titre: "Inclusion",
      meta: [
        { label: "Pour qui", valeur: "Demandeurs d'emploi, personnes migrantes, jeunes sans emploi ni formation" },
        { label: "Format", valeur: "Ateliers de 3 h à 6 h, accessibles gratuitement" },
        { label: "Contenu", valeur: "Bases numériques, IA de base, création d'un portfolio" },
        { label: "Objectif", valeur: "Insertion professionnelle" },
      ],
      cta: { label: "M'inscrire à un atelier", to: "/contact" },
    },
  },
  {
    num: "2",
    nom: "Autonomie",
    format: "Formation de 20 h sur 4 à 6 semaines",
    detail: {
      kicker: "Niveau 2",
      titre: "Autonomie",
      meta: [
        { label: "Pour qui", valeur: "Participants ayant suivi le niveau 1 ou ayant déjà les bases" },
        { label: "Format", valeur: "Formation de 20 h sur 4 à 6 semaines" },
        { label: "Contenu", valeur: "Création de site web, outils de gestion, marketing" },
        { label: "Objectif", valeur: "Valoriser ses compétences, accéder à l'emploi" },
      ],
      cta: { label: "Rejoindre la formation", to: "/contact" },
    },
  },
  {
    num: "3",
    nom: "Développement",
    format: "Accompagnement individuel de 10 à 20 h",
    detail: {
      kicker: "Niveau 3",
      titre: "Développement",
      meta: [
        { label: "Pour qui", valeur: "TPE, entrepreneurs, porteurs de projet" },
        { label: "Format", valeur: "Accompagnement individuel de 10 à 20 h" },
        { label: "Contenu", valeur: "No-code avancé, stratégie numérique, gestion" },
        { label: "Objectif", valeur: "Autonomie numérique et croissance" },
      ],
      cta: { label: "Être accompagné", to: "/contact" },
    },
  },
];

const MODULES: { icon: typeof Bot; nom: string; duree: string; x: string; y: string; detail: Detail }[] = [
  {
    icon: ShieldCheck,
    nom: "Bases et sécurité",
    duree: "6 h",
    x: "24%",
    y: "34%",
    detail: {
      kicker: "Module 1, 6 h",
      titre: "Bases numériques et sécurité",
      points: [
        "Utiliser les outils collaboratifs (Google Workspace, Notion)",
        "Cybersécurité de base : mots de passe, hameçonnage, données personnelles",
        "Chercher efficacement sur internet",
        "Créer et gérer une adresse email professionnelle",
      ],
    },
  },
  {
    icon: Bot,
    nom: "IA pratique",
    duree: "6 h",
    x: "76%",
    y: "34%",
    detail: {
      kicker: "Module 2, 6 h",
      titre: "Intelligence artificielle pratique",
      points: [
        "Comprendre ce qu'est l'IA et ses limites",
        "Utiliser un assistant IA pour rédiger, synthétiser, traduire",
        "Produire des contenus professionnels : lettre de motivation, devis, fiche produit",
        "Automatiser des tâches répétitives avec des outils no-code",
      ],
    },
  },
  {
    icon: IdCard,
    nom: "Portfolio et CV",
    duree: "8 h",
    x: "24%",
    y: "70%",
    detail: {
      kicker: "Module 3, 8 h",
      titre: "Portfolio et CV numérique",
      points: [
        "Créer un site personnel avec des outils no-code (Wix, Notion, Carrd)",
        "Structurer et mettre en valeur ses compétences",
        "Optimiser son profil LinkedIn",
        "Préparer un dossier de compétences pour les recruteurs",
      ],
    },
  },
  {
    icon: Blocks,
    nom: "Outils de gestion",
    duree: "6 h",
    x: "76%",
    y: "70%",
    detail: {
      kicker: "Module 4, 6 h",
      titre: "Outils de gestion",
      points: [
        "Tableurs et budget prévisionnel (Google Sheets)",
        "Organisation de projet (Trello, Notion)",
        "Factures et devis simples avec des outils gratuits",
        "Introduction à la comptabilité associative et indépendante",
      ],
    },
  },
];

const PUBLICS = ["Demandeurs d'emploi", "Personnes migrantes", "Jeunes éloignés de l'emploi", "TPE et PME locales"];

const OFFRE_TPE: Detail = {
  kicker: "Accompagnement TPE",
  titre: "Pour les entreprises du territoire",
  intro: "En complément des ateliers gratuits, Kemeted Nexus accompagne les petites entreprises.",
  meta: [
    { label: "Audit numérique", valeur: "2 h : état des lieux de la présence en ligne, besoins, recommandations" },
    { label: "Site web no-code", valeur: "Un site vitrine fonctionnel, avec la formation pour le gérer seul" },
    { label: "Formation sur mesure", valeur: "Une demi-journée sur les outils choisis par l'entreprise" },
    { label: "Outils de gestion", valeur: "Tableaux de bord et automatisations simples" },
    { label: "Pack autonomie", valeur: "20 h : site, outils et formation de l'équipe" },
  ],
  cta: { label: "Demander un audit", to: "/contact" },
};

/* ------------------------------------------------------------------ */
/*  Éléments d'interface posés sur la vidéo                             */
/* ------------------------------------------------------------------ */

const glass = "rounded-3xl border border-white/15 bg-[#04090f]/60 text-white shadow-2xl backdrop-blur-xl";

function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mb-3 flex items-center gap-2 font-grotesk text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8cc2ff]",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8cc2ff]" />
      {children}
    </div>
  );
}

function Hotspot({ m, onOpen }: { m: (typeof MODULES)[number]; onOpen: () => void }) {
  const droite = parseFloat(m.x) > 50;
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group absolute hidden -translate-y-1/2 items-center gap-3 sm:flex",
        droite ? "-translate-x-full flex-row-reverse" : "",
      )}
      style={{ left: m.x, top: m.y }}
    >
      <span className="relative flex h-12 w-12 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#8cc2ff]/40" />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-[#04090f]/70 backdrop-blur-md transition-transform group-hover:scale-110">
          <m.icon className="h-5 w-5 text-white" />
        </span>
      </span>
      <span className="rounded-full border border-white/20 bg-[#04090f]/70 px-4 py-2 font-grotesk text-sm text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#04090f]">
        {m.nom} <span className="opacity-50">{m.duree}</span>
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Panneau de détail                                                   */
/* ------------------------------------------------------------------ */

function DetailPanel({ detail, onClose }: { detail: Detail | null; onClose: () => void }) {
  useEffect(() => {
    if (!detail) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detail, onClose]);

  return (
    <AnimatePresence>
      {detail && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-[#04090f]/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={detail.titre}
            className="fixed bottom-0 right-0 top-0 z-[81] flex w-full max-w-md flex-col overflow-y-auto bg-paper text-ink shadow-2xl sm:bottom-3 sm:right-3 sm:top-3 sm:rounded-3xl"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <div className="flex items-center justify-between px-7 pt-7">
              <span className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: BLUE }}>
                {detail.kicker}
              </span>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 hover:bg-ink hover:text-paper"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 px-7 pb-8 pt-4">
              <h3 className="font-grotesk text-3xl font-semibold leading-tight tracking-tight">{detail.titre}</h3>
              {detail.intro && <p className="mt-4 text-ink/70">{detail.intro}</p>}
              {detail.points && (
                <ul className="mt-6 space-y-3">
                  {detail.points.map((p, i) => (
                    <motion.li
                      key={p}
                      className="flex gap-3 text-ink/80"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.06 }}
                    >
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0" style={{ color: BLUE }} />
                      {p}
                    </motion.li>
                  ))}
                </ul>
              )}
              {detail.meta && (
                <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                  {detail.meta.map((m, i) => (
                    <motion.div
                      key={m.label}
                      className="py-3"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                    >
                      <dt className="font-grotesk text-xs uppercase tracking-[0.15em] text-ink/45">{m.label}</dt>
                      <dd className="mt-1 text-ink/85">{m.valeur}</dd>
                    </motion.div>
                  ))}
                </dl>
              )}
              {detail.source && <p className="mt-6 text-xs text-ink/45">{detail.source}</p>}
            </div>
            {detail.cta && (
              <div className="border-t border-ink/10 p-6">
                <TLink to={detail.cta.to} className="eco-btn-gold w-full">
                  {detail.cta.label} <ArrowRight className="h-4 w-4" />
                </TLink>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */

export default function Nexus() {
  const [detail, setDetail] = useState<Detail | null>(null);

  const chapters: AirlockChapter[] = [
    {
      id: "constat",
      label: "Le constat",
      from: 0.1,
      to: 0.32,
      align: "left",
      content: (
        <div className={cn(glass, "p-6 sm:p-7")}>
          <Kicker>Porte 01 / Le constat</Kicker>
          <h2 className="font-grotesk text-2xl font-semibold leading-tight sm:text-3xl">
            Le numérique avance. Beaucoup restent sur le seuil.
          </h2>
          <div className="mt-5 space-y-2">
            {CONSTAT.map((c) => (
              <button
                key={c.chiffre}
                type="button"
                onClick={() => setDetail(c.detail)}
                className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <span className="w-[6.5rem] shrink-0 whitespace-nowrap font-grotesk text-2xl font-bold text-[#8cc2ff]">{c.chiffre}</span>
                <span className="text-xs leading-snug text-white/75 sm:text-sm">{c.texte}</span>
                <Plus className="ml-auto h-4 w-4 shrink-0 text-white/40 transition-transform group-hover:rotate-90 group-hover:text-white" />
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "parcours",
      label: "Le parcours",
      from: 0.34,
      to: 0.53,
      align: "right",
      content: (
        <div className={cn(glass, "p-6 sm:p-7")}>
          <Kicker>Le couloir / Le parcours</Kicker>
          <h2 className="font-grotesk text-2xl font-semibold leading-tight sm:text-3xl">
            Trois niveaux, une progression à son rythme.
          </h2>
          <div className="relative mt-6 space-y-3 pl-6">
            <span className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-[#8cc2ff] to-transparent" />
            {NIVEAUX.map((n) => (
              <button
                key={n.num}
                type="button"
                onClick={() => setDetail(n.detail)}
                className="group relative flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <span className="absolute -left-[22px] h-3 w-3 rounded-full border-2 border-[#8cc2ff] bg-[#04090f]" />
                <span className="font-grotesk text-sm text-white/40">0{n.num}</span>
                <span>
                  <span className="block font-grotesk text-lg font-semibold">{n.nom}</span>
                  <span className="text-xs text-white/60">{n.format}</span>
                </span>
                <ChevronRight className="ml-auto h-5 w-5 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "modules",
      label: "Les modules",
      from: 0.55,
      to: 0.74,
      align: "full",
      content: (
        <div className="relative h-full w-full">
          <div className="absolute inset-x-0 top-[19%] px-5 text-center sm:top-[12%]">
            <Kicker className="justify-center">Porte 02 / Les modules</Kicker>
            <h2 className="font-grotesk text-2xl font-semibold text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)] sm:text-4xl">
              Quatre modules pour franchir le cap.
            </h2>
            <p className="mt-2 text-sm text-white/75 drop-shadow">Touchez un point pour voir le contenu.</p>
          </div>
          {MODULES.map((m) => (
            <Hotspot key={m.nom} m={m} onOpen={() => setDetail(m.detail)} />
          ))}
          {/* Sur mobile : liste */}
          <div className="absolute inset-x-4 bottom-24 grid grid-cols-2 gap-2 sm:hidden">
            {MODULES.map((m) => (
              <button
                key={m.nom}
                type="button"
                onClick={() => setDetail(m.detail)}
                className={cn(glass, "flex items-center gap-2 rounded-2xl p-3 text-left text-sm")}
              >
                <m.icon className="h-4 w-4 shrink-0 text-[#8cc2ff]" />
                {m.nom}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "dehors",
      label: "Pour qui",
      from: 0.76,
      to: 0.9,
      align: "left",
      content: (
        <div className={cn(glass, "p-6 sm:p-7")}>
          <Kicker>Dehors / Pour qui, où</Kicker>
          <h2 className="font-grotesk text-2xl font-semibold leading-tight sm:text-3xl">
            Pour celles et ceux qui veulent sortir et avancer.
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {PUBLICS.map((p) => (
              <span key={p} className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/85">
                {p}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-3 text-sm text-white/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8cc2ff]" />
            Besançon et son agglomération, avec une attention particulière à Planoise, Clairs-Soleils, Île-de-France et
            Battant.
          </div>
          <button
            type="button"
            onClick={() => setDetail(OFFRE_TPE)}
            className="group mt-5 flex w-full items-center gap-3 rounded-2xl bg-white p-4 text-left text-[#04090f] transition-transform hover:-translate-y-0.5"
          >
            <Briefcase className="h-5 w-5" style={{ color: BLUE }} />
            <span>
              <span className="block font-grotesk font-semibold">Vous êtes une TPE ?</span>
              <span className="text-xs text-[#04090f]/60">Découvrir l'accompagnement</span>
            </span>
            <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <AirlockHero
          theme="ice"
          videoSrcMobile="/eco/nexus/airlock-mobile.mp4"
          framesMobile={FRAMES_MOBILE}
          chapters={chapters}
          paused={!!detail}
          titleOut={0.09}
          taglineFrom={0.91}
          scrubDistance={6400}
          holdDistance={900}
          title={
            <>
              KEMETED
              <br />
              NEXUS
            </>
          }
          tagline={
            <div className="px-2">
              Le numérique pour tous.
              <span className="mt-3 block text-[0.5em] font-normal opacity-80">Former, connecter, faire réussir.</span>
              <span className="mt-8 flex flex-col items-center justify-center gap-3 text-base sm:flex-row">
                <TLink to="/contact" className="eco-btn-gold">
                  Rejoindre un atelier <ArrowRight className="h-4 w-4" />
                </TLink>
                <button
                  type="button"
                  onClick={() => setDetail(OFFRE_TPE)}
                  className="eco-btn border border-white/40 text-white hover:bg-white hover:text-[#04090f]"
                >
                  Accompagner ma TPE
                </button>
                <TLink
                  to="/contact"
                  className="eco-btn border border-white/40 text-white hover:bg-white hover:text-[#04090f]"
                >
                  Devenir partenaire
                </TLink>
              </span>
            </div>
          }
          scrollHint="DÉFILER POUR ENTRER"
          skipLabel="Passer l'intro"
        />

        {/* Objectifs */}
        <section className="px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-4 font-grotesk text-xs font-semibold tracking-[0.3em]" style={{ color: BLUE }}>
              LES OBJECTIFS
            </div>
            <h2 className="max-w-3xl font-grotesk text-4xl font-semibold tracking-tight sm:text-5xl">
              Commencer petit, grandir solidement.
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { v: "40", l: "personnes formées visées la première année" },
                { v: "80", l: "personnes formées visées la deuxième année" },
                { v: "15", l: "TPE accompagnées visées la deuxième année" },
                { v: "3 ans", l: "pour construire un programme durable" },
              ].map((k, i) => (
                <motion.div
                  key={k.l}
                  className="eco-card p-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="font-grotesk text-5xl font-semibold" style={{ color: BLUE }}>
                    {k.v}
                  </div>
                  <p className="mt-3 text-sm text-ink/65">{k.l}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Preuve par l'exemple */}
        <section className="bg-[#f4f8fe] px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-4 font-grotesk text-xs font-semibold tracking-[0.3em]" style={{ color: BLUE }}>
              LA PREUVE PAR L'EXEMPLE
            </div>
            <h2 className="font-grotesk text-4xl font-semibold tracking-tight sm:text-5xl">
              Tous les sites de l'écosystème sont conçus chez Kemeted.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-ink/65">
              Boutique en ligne, musée numérique, passeport NFC des œuvres : ce que nous enseignons, nous le construisons
              d'abord pour nous-mêmes.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <TLink to="/contact" className="eco-btn-gold">
                Rejoindre le programme <ArrowRight className="h-4 w-4" />
              </TLink>
              <TLink to="/pole/education" kind="pole" color="#cc7722" className="eco-btn-ghost">
                Voir le pôle Éducation <ArrowUpRight className="h-4 w-4" />
              </TLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <DetailPanel detail={detail} onClose={() => setDetail(null)} />
    </div>
  );
}
