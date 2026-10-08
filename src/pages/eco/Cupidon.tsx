import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Gift, Heart, MapPin, Music, Shirt, Ticket, Users, UtensilsCrossed } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { CUPIDON } from "@/eco/cupidon";
import { cn } from "@/lib/utils";

const ROSE = "#c2185b";
const ROSE_PALE = "#fff4f7";

function CoeursFlottants({ n = 18 }: { n?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: n }).map((_, k) => (
        <motion.span
          key={k}
          className="absolute"
          style={{ left: `${(k * 53) % 100}%`, bottom: -40, fontSize: 14 + ((k * 11) % 26), color: k % 3 ? "rgba(194,24,91,0.18)" : "rgba(212,175,55,0.28)" }}
          animate={{ y: [0, -900], x: [0, (k % 2 ? 30 : -30), 0], rotate: [0, k % 2 ? 20 : -20] }}
          transition={{ duration: 10 + (k % 6) * 2, repeat: Infinity, delay: k * 0.7, ease: "linear" }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}

function CompteARebours() {
  const cible = new Date(CUPIDON.debut).getTime();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const ms = Math.max(0, cible - now);
  const parts = [
    { v: Math.floor(ms / 86_400_000), l: "jours" },
    { v: Math.floor((ms / 3_600_000) % 24), l: "heures" },
    { v: Math.floor((ms / 60_000) % 60), l: "minutes" },
    { v: Math.floor((ms / 1000) % 60), l: "secondes" },
  ];
  return (
    <div className="flex gap-2 sm:gap-3">
      {parts.map((p) => (
        <div key={p.l} className="w-16 rounded-2xl border border-[#c2185b]/15 bg-white/80 py-3 text-center backdrop-blur sm:w-20">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={p.v}
              className="font-grotesk text-2xl font-semibold tabular-nums sm:text-3xl"
              style={{ color: ROSE }}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {String(p.v).padStart(2, "0")}
            </motion.div>
          </AnimatePresence>
          <div className="mt-0.5 text-[10px] uppercase tracking-wider text-ink/50 sm:text-xs">{p.l}</div>
        </div>
      ))}
    </div>
  );
}

function Bracelets() {
  const [actif, setActif] = useState(0);
  const b = CUPIDON.bracelets[actif];
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div className="relative flex h-72 items-center justify-center">
        {CUPIDON.bracelets.map((br, i) => (
          <motion.button
            key={br.nom}
            onClick={() => setActif(i)}
            className="absolute h-40 w-40 rounded-full sm:h-48 sm:w-48"
            style={{ border: `14px solid ${br.couleur}`, boxShadow: "0 18px 30px -12px rgba(0,0,0,0.25), inset 0 0 0 2px rgba(255,255,255,0.35)" }}
            animate={{
              x: (i - 1) * (actif === i ? 0 : 70),
              y: actif === i ? -10 : 20,
              scale: actif === i ? 1.08 : 0.82,
              rotateX: actif === i ? 55 : 68,
              zIndex: actif === i ? 3 : 1,
              opacity: actif === i ? 1 : 0.75,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            aria-label={`Bracelet ${br.nom} : ${br.sens}`}
          />
        ))}
      </div>
      <div>
        <div className="mb-5 flex gap-2">
          {CUPIDON.bracelets.map((br, i) => (
            <button
              key={br.nom}
              onClick={() => setActif(i)}
              className={cn("flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 font-grotesk text-sm transition-colors", actif === i ? "border-ink bg-ink text-paper" : "border-ink/15")}
            >
              <span className="h-3 w-3 rounded-full" style={{ background: br.couleur }} /> {br.nom}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={b.nom} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}>
            <div className="eco-title text-5xl" style={{ color: b.couleur }}>
              {b.sens}
            </div>
            <p className="mt-3 text-lg text-ink/70">{b.detail}</p>
          </motion.div>
        </AnimatePresence>
        <p className="mt-6 text-sm text-ink/55">
          À l'arrivée, chacun reçoit un badge avec son prénom (sans nom de famille) et le bracelet de son choix. Pas de malentendu,
          que des bonnes rencontres.
        </p>
      </div>
    </div>
  );
}

function Programme() {
  const [jour, setJour] = useState<"samedi" | "dimanche">("samedi");
  return (
    <div>
      <div className="mb-8 inline-flex rounded-full border border-ink/10 bg-paper p-1">
        {(["samedi", "dimanche"] as const).map((j) => (
          <button key={j} onClick={() => setJour(j)} className={cn("relative min-h-[44px] rounded-full px-4 py-2 font-grotesk text-sm sm:px-5", jour === j ? "text-white" : "text-ink/70")}>
            {jour === j && <motion.span layoutId="jour-cupidon" className="absolute inset-0 rounded-full" style={{ background: ROSE }} transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">{j === "samedi" ? "Samedi 13 février" : "Dimanche 14 février"}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ol key={jour} className="relative space-y-3 border-l-2 border-[#c2185b]/20 pl-6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          {(jour === "samedi" ? CUPIDON.samedi : CUPIDON.dimanche).map((etape, i) => (
            <motion.li
              key={etape.titre}
              className="relative rounded-2xl bg-white p-4 shadow-[0_10px_24px_-16px_rgba(194,24,91,0.45)]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <span className="absolute -left-[33px] top-5 flex h-4 w-4 items-center justify-center rounded-full bg-white ring-2" style={{ ["--tw-ring-color" as string]: ROSE }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: ROSE }} />
              </span>
              <div className="flex flex-wrap items-baseline gap-x-3">
                {"heure" in etape && <span className="font-grotesk text-sm font-semibold" style={{ color: ROSE }}>{(etape as { heure: string }).heure}</span>}
                <span className="font-serif text-2xl font-semibold">{etape.titre}</span>
              </div>
              <p className="mt-1 text-sm text-ink/65">{etape.texte}</p>
            </motion.li>
          ))}
        </motion.ol>
      </AnimatePresence>
    </div>
  );
}

const TAMPONS = ["Sénégal", "Maroc", "Bénin", "France", "Côte d'Ivoire", "Japon", "Cap-Vert", "Brésil"];

function Passeport() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <motion.div
        className="relative mx-auto aspect-[3/4] w-full max-w-sm rounded-3xl p-6 text-white shadow-2xl"
        style={{ background: "linear-gradient(150deg, #6d0f35, #c2185b 70%, #e05a86)" }}
        initial={{ rotate: -6, opacity: 0, y: 40 }}
        whileInView={{ rotate: -3, opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between">
          <span className="font-grotesk text-[11px] uppercase tracking-[0.3em] text-white/70">Passeport des cultures</span>
          <img src="/eco/corbeau-noir.png" alt="" className="h-7 w-auto invert" />
        </div>
        <div className="mt-2 font-serif text-2xl italic">Kemeted à la recherche de Cupidon</div>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {TAMPONS.map((t, i) => (
            <motion.div
              key={t}
              className="flex aspect-square items-center justify-center rounded-full border-2 border-dashed border-white/70 p-1 text-center font-grotesk text-[10px] font-semibold uppercase leading-tight"
              initial={{ scale: 2.2, opacity: 0, rotate: -25 }}
              whileInView={{ scale: 1, opacity: 1, rotate: (i % 2 ? 1 : -1) * (6 + i * 2) }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: 0.5 + i * 0.18, type: "spring", stiffness: 300, damping: 16 }}
            >
              {t}
            </motion.div>
          ))}
          <div className="flex aspect-square items-center justify-center rounded-full border-2 border-dashed border-white/30 text-xl text-white/40">?</div>
        </div>
      </motion.div>
      <div>
        <h3 className="eco-title text-4xl sm:text-5xl">Le Passeport des cultures</h3>
        <p className="mt-4 text-lg text-ink/70">
          À l'entrée, chaque participant reçoit un passeport. À chaque rencontre, stand culinaire, danse, jeu ou atelier, il obtient un
          tampon représentant un pays ou une culture.
        </p>
        <p className="mt-4 text-ink/70">
          Passeport rempli : vous participez automatiquement au grand tirage au sort. On ne vient plus seulement pour un speed dating,
          on vit une vraie expérience autour de la diversité.
        </p>
      </div>
    </div>
  );
}

function CarteDefi({ texte, i }: { texte: string; i: number }) {
  const [retournee, setRetournee] = useState(false);
  return (
    <button onClick={() => setRetournee((v) => !v)} className="aspect-[3/4] w-full [perspective:900px]" aria-label={`Défi ${i + 1}`}>
      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" animate={{ rotateY: retournee ? 180 : 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl text-white [backface-visibility:hidden]" style={{ background: `linear-gradient(150deg, ${ROSE}, #6d0f35)` }}>
          <Heart className="h-8 w-8 fill-white/90" />
          <span className="mt-3 font-grotesk text-xs uppercase tracking-[0.25em]">Défi {i + 1}</span>
          <span className="mt-1 text-[11px] text-white/70">Touchez pour retourner</span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#c2185b]/20 bg-white p-4 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-serif text-xl leading-snug">{texte}</span>
        </div>
      </motion.div>
    </button>
  );
}

export default function Cupidon() {
  return (
    <div className="eco min-h-screen" style={{ background: ROSE_PALE }}>
      <Header />
      <main id="contenu" tabIndex={-1}>
        {/* Héros */}
        <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-10">
          <div className="absolute inset-0" style={{ background: "radial-gradient(900px 600px at 80% 20%, rgba(194,24,91,0.16), transparent 60%), radial-gradient(700px 500px at 0% 100%, rgba(212,175,55,0.14), transparent 60%)" }} />
          <CoeursFlottants />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <TLink to="/evenements" className="mb-4 inline-flex min-h-[44px] items-center gap-2 text-sm text-ink/60 hover:text-[#c2185b]">
                <ArrowLeft className="h-4 w-4" /> Tous les événements
              </TLink>
              <div className="font-grotesk text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ROSE }}>
                {CUPIDON.sousTitre}
              </div>
              <h1 className="eco-title mt-4 text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
                <motion.span className="block" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                  Kemeted
                </motion.span>
                <motion.span className="block italic" style={{ color: ROSE }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.8 }}>
                  à la recherche de Cupidon
                </motion.span>
              </h1>
              <motion.p className="mt-6 max-w-xl font-serif text-2xl italic text-ink/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                {CUPIDON.slogan}
              </motion.p>
              <div className="mt-6 flex flex-wrap gap-2 text-sm">
                <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                  <CalendarDays className="h-4 w-4" style={{ color: ROSE }} /> Samedi 13 et dimanche 14 février 2027
                </span>
                <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                  <MapPin className="h-4 w-4" style={{ color: ROSE }} /> Salle Battant, Besançon
                </span>
              </div>
              <div className="mt-8">
                <CompteARebours />
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#billetterie" className="eco-btn text-white shadow-lg" style={{ background: ROSE }}>
                  <Ticket className="h-4 w-4" /> Billetterie
                </a>
                <a href="#prevenu" className="eco-btn-ghost">
                  Être prévenu de l'ouverture
                </a>
              </div>
            </div>
            <motion.div className="relative mx-auto w-64 sm:w-80" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 1 }}>
              <motion.div
                className="absolute -top-6 right-6 text-6xl"
                style={{ color: ROSE }}
                animate={{ scale: [1, 1.18, 1, 1.12, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.6 }}
              >
                ♥
              </motion.div>
              <motion.img src="/eco/corbeau-noir.png" alt="Le corbeau de Kemeted, à la recherche de Cupidon" className="w-full" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
            </motion.div>
          </div>
        </section>

        {/* Concept */}
        <section className="bg-white px-5 py-24 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <div>
              <div className="eco-kicker mb-4 !text-[#c2185b]">Le concept</div>
              <h2 className="eco-title text-5xl">Le festival des rencontres interculturelles de Besançon.</h2>
              <p className="mt-6 text-lg text-ink/70">
                Pas un speed dating classique : un week-end de rencontres, d'insertion sociale et de diversité. On peut venir pour
                l'amour, pour l'amitié, pour son réseau, ou simplement pour passer une belle soirée.
              </p>
            </div>
            <ul className="space-y-3 self-center">
              {CUPIDON.objectifs.map((o, i) => (
                <motion.li
                  key={o}
                  className="flex items-center gap-4 rounded-2xl p-4"
                  style={{ background: ROSE_PALE }}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Heart className="h-5 w-5 shrink-0 fill-current" style={{ color: ROSE }} />
                  <span className="text-ink/80">{o}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bracelets */}
        <section className="px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-4 !text-[#c2185b]">Un bracelet, une intention</div>
            <h2 className="eco-title mb-12 text-5xl">Choisissez votre couleur.</h2>
            <Bracelets />
          </div>
        </section>

        {/* Programme */}
        <section className="bg-white px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="eco-kicker mb-4 !text-[#c2185b]">Le programme</div>
            <h2 className="eco-title mb-10 text-5xl">Deux jours, deux ambiances.</h2>
            <Programme />
          </div>
        </section>

        {/* Passeport */}
        <section className="px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <Passeport />
          </div>
        </section>

        {/* Défis */}
        <section className="bg-white px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-4 !text-[#c2185b]">La carte de défis</div>
            <h2 className="eco-title text-5xl">Même les timides vont jouer.</h2>
            <p className="mt-4 max-w-2xl text-ink/65">Chaque défi réussi rapporte des points. En fin de soirée, les meilleurs scores remportent des cadeaux culturels.</p>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {CUPIDON.defis.map((d, i) => (
                <CarteDefi key={d} texte={d} i={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Animations, tombola */}
        <section className="overflow-hidden py-16" style={{ background: ROSE }}>
          <div className="flex w-max gap-10" style={{ animation: "eco-marquee 40s linear infinite" }}>
            {[...CUPIDON.animations, ...CUPIDON.animations].map((a, i) => (
              <span key={i} className="flex items-center gap-10 font-serif text-3xl italic text-white sm:text-4xl">
                {a} <span className="text-gold-soft">♥</span>
              </span>
            ))}
          </div>
        </section>

        <section className="px-5 py-24 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {[
              { icon: Gift, titre: "La grande tombola", items: CUPIDON.lots, note: "Des lots à forte valeur culturelle." },
              { icon: UtensilsCrossed, titre: "Restauration", items: CUPIDON.restauration.plats, note: "Cuisine d'Afrique de l'Ouest, vendue sur place." },
              { icon: Music, titre: "Buvette", items: CUPIDON.restauration.boissons, note: "Avec les jus Kemeted Saveur." },
            ].map((c, i) => (
              <motion.div
                key={c.titre}
                className="eco-card p-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <c.icon className="h-8 w-8" style={{ color: ROSE }} />
                <h3 className="eco-title mt-5 text-3xl">{c.titre}</h3>
                <p className="mt-1 text-sm text-ink/55">{c.note}</p>
                <ul className="mt-5 space-y-2">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-ink/80">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: ROSE }} /> {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="mx-auto mt-6 flex max-w-6xl items-start gap-4 rounded-3xl bg-white p-7"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Shirt className="mt-1 h-7 w-7 shrink-0 text-gold-deep" />
            <div>
              <div className="eco-title text-3xl">Dress code</div>
              <p className="mt-1 text-ink/70">{CUPIDON.dressCode}</p>
            </div>
          </motion.div>
        </section>

        {/* Billetterie */}
        <section id="billetterie" className="scroll-mt-24 bg-white px-5 py-24 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-4 !text-[#c2185b]">Billetterie</div>
            <h2 className="eco-title text-5xl">Réservez votre place.</h2>
            <p className="mt-4 max-w-2xl text-ink/65">
              La billetterie ouvrira bientôt en ligne. Tarifs prévus, susceptibles d'évoluer d'ici l'ouverture. Restauration et
              boissons vendues sur place.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CUPIDON.tarifs.map((t, i) => (
                <motion.div
                  key={t.nom}
                  className={cn("relative rounded-3xl p-6", t.vedette ? "text-white shadow-xl" : "border border-ink/10 bg-paper")}
                  style={t.vedette ? { background: `linear-gradient(150deg, ${ROSE}, #6d0f35)` } : undefined}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  {t.vedette && <span className="absolute right-4 top-4 rounded-full bg-white/20 px-2 py-0.5 text-[11px]">Le plus choisi</span>}
                  <div className={cn("font-grotesk text-sm", t.vedette ? "text-white/80" : "text-ink/60")}>{t.nom}</div>
                  <div className="mt-2 font-grotesk text-5xl font-semibold">{t.prix}</div>
                  <div className={cn("mt-2 text-sm", t.vedette ? "text-white/80" : "text-ink/60")}>{t.detail}</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-start gap-3 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between" style={{ background: ROSE_PALE }}>
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6" style={{ color: ROSE }} />
                <span className="text-ink/75">
                  Salle Battant, {CUPIDON.capacite} places : les préventes partiront vite.
                </span>
              </div>
              <span className="eco-btn cursor-not-allowed border border-[#c2185b]/30 bg-white text-[#c2185b]" aria-disabled="true">
                <Ticket className="h-4 w-4" /> Ouverture prochaine
              </span>
            </div>
          </div>
        </section>

        {/* Prévenu + infos pratiques */}
        <section id="prevenu" className="scroll-mt-24 px-5 py-24 sm:px-10">
          <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-2">
            <div>
              <h2 className="eco-title text-5xl">
                Soyez prévenu <span className="italic" style={{ color: ROSE }}>en premier.</span>
              </h2>
              <p className="mt-4 text-ink/65">Inscrivez-vous : vous recevrez le lien de la billetterie dès son ouverture.</p>
              <Newsletter className="mt-6" />
            </div>
            <div className="eco-card overflow-hidden">
              <iframe
                title="Salle Battant, 48 rue Battant, Besançon"
                src="https://www.google.com/maps?q=48%20rue%20Battant%2C%2025000%20Besan%C3%A7on&output=embed"
                className="aspect-video w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-5 text-sm text-ink/70">
                <div className="font-semibold text-ink">{CUPIDON.lieu}</div>
                Samedi dès 17 h, dimanche en version familiale.
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
