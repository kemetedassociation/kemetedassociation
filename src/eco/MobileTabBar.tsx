import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowUpRight, CalendarDays, Heart, House, Images, LayoutGrid } from "lucide-react";
import { TLink } from "./transition";
import { BRANCHES, POLES, SITES_KEMETED } from "./ecosystem";
import { cn } from "@/lib/utils";
import { useBloqueDefilement } from "./useBloqueDefilement";

/**
 * Navigation mobile façon application : barre d'onglets en bas de l'écran
 * (zone du pouce), cachée quand on descend, rendue quand on remonte, et un
 * panneau « Écosystème » qui glisse depuis le bas.
 */

const LIENS_SECONDAIRES = [
  { label: "À propos", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Avis", to: "/avis" },
  { label: "Projets", to: "/projects" },
  { label: "Boutique", to: "/boutique" },
  { label: "Contact", to: "/contact" },
];

function PanneauEcosysteme({ ouvert, fermer }: { ouvert: boolean; fermer: () => void }) {
  useEffect(() => {
    if (!ouvert) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && fermer();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ouvert, fermer]);
  useBloqueDefilement(ouvert);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 110 || info.velocity.y > 600) fermer();
  };

  return (
    <AnimatePresence>
      {ouvert && (
        <>
          <motion.div
            className="fixed inset-0 z-[75] bg-ink/40 backdrop-blur-[2px] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={fermer}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Écosystème Kemeted"
            className="fixed inset-x-0 bottom-0 z-[76] max-h-[88svh] overflow-y-auto rounded-t-[28px] bg-paper text-ink shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.4)] lg:hidden"
            style={{ paddingBottom: "calc(20px + var(--safe-bottom))" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={onDragEnd}
          >
            <div className="sticky top-0 z-10 flex justify-center bg-paper pb-2 pt-3">
              <span className="h-1.5 w-12 rounded-full bg-ink/15" aria-hidden />
            </div>
            <div className="px-5">
              <div className="eco-kicker mb-3">Écosystème</div>
              <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 chips-scroll">
                {BRANCHES.map((b) => (
                  <TLink
                    key={b.slug}
                    to={b.to}
                    kind={b.transition}
                    onClick={fermer}
                    className="relative block aspect-[3/4] w-40 shrink-0 snap-start overflow-hidden rounded-2xl"
                  >
                    <img src={b.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-3 text-white">
                      <span className="block font-serif text-lg font-semibold leading-tight">{b.nom}</span>
                      <span className="block text-[12px] text-white/80">{b.accroche}</span>
                    </span>
                  </TLink>
                ))}
              </div>

              <div className="eco-kicker mb-3 mt-6">Les pôles</div>
              <div className="grid grid-cols-2 gap-2">
                {POLES.map((p) => (
                  <TLink
                    key={p.slug}
                    to={`/pole/${p.slug}`}
                    kind="pole"
                    color={p.couleur}
                    onClick={fermer}
                    className="flex min-h-[56px] items-center gap-2.5 rounded-2xl border border-ink/10 px-3.5 text-[15px] active:bg-sand"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.couleur }} />
                    {p.nom.replace("Kemeted ", "")}
                  </TLink>
                ))}
              </div>

              <div className="eco-kicker mb-3 mt-6">Nos sites</div>
              <div className="space-y-2">
                {SITES_KEMETED.map((site) => (
                  <a key={site.url} href={site.url} className="flex min-h-[60px] items-center gap-3 rounded-2xl border border-ink/10 p-2 pr-4 active:bg-sand">
                    <img src={site.image} alt="" className="h-11 w-11 shrink-0 rounded-xl object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold">{site.nom}</span>
                      <span className="block truncate text-xs text-ink/55">{site.texte}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30" />
                  </a>
                ))}
              </div>

              <div className="mt-6 divide-y divide-ink/[0.07] rounded-2xl border border-ink/10">
                {LIENS_SECONDAIRES.map((l) => (
                  <TLink key={l.to} to={l.to} onClick={fermer} className="flex min-h-[52px] items-center justify-between px-4 text-[15px] active:bg-sand">
                    {l.label}
                    <ArrowUpRight className="h-4 w-4 text-ink/30" />
                  </TLink>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function MobileTabBar() {
  const location = useLocation();
  const [visible, setVisible] = useState(true);
  const [verrou, setVerrou] = useState(false);
  const [panneau, setPanneau] = useState(false);
  const dernierY = useRef(0);

  // Cachée en descendant, rendue en remontant ou en bas de page
  useEffect(() => {
    dernierY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const bas = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (Math.abs(y - dernierY.current) < 6) return;
      setVisible(y < dernierY.current || y < 80 || bas);
      dernierY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pages qui figent le défilement (vidéo Nexus, fenêtres) : la barre s'efface
  useEffect(() => {
    const verifier = () => setVerrou(document.body.style.position === "fixed");
    const obs = new MutationObserver(verifier);
    obs.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    // le verrou a pu être posé avant que la barre ne commence à observer
    verifier();
    const raf = requestAnimationFrame(() => requestAnimationFrame(verifier));
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [location.pathname]);

  useEffect(() => {
    setPanneau(false);
    setVisible(true);
  }, [location.pathname]);

  if (location.pathname.startsWith("/admin")) return null;

  const actif = (to: string) => (to === "/" ? location.pathname === "/" : location.pathname.startsWith(to));
  const montre = visible && (!verrou || panneau);

  const Onglet = ({ to, label, icon: Icon }: { to: string; label: string; icon: typeof House }) => {
    const on = actif(to);
    return (
      <TLink
        to={to}
        aria-current={on ? "page" : undefined}
        className={cn("relative flex h-full flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium", on ? "text-ink" : "text-ink/50")}
      >
        {on && <motion.span layoutId="onglet-actif" className="absolute top-1.5 h-1 w-6 rounded-full bg-gold" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
        <Icon className="h-[22px] w-[22px]" strokeWidth={on ? 2.2 : 1.8} />
        {label}
      </TLink>
    );
  };

  return (
    <>
      <motion.nav
        aria-label="Navigation principale"
        className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink/[0.07] bg-paper/90 backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "var(--safe-bottom)" }}
        initial={false}
        animate={{ y: montre ? 0 : "calc(100% + 40px)" }}
        transition={{ type: "spring", stiffness: 420, damping: 40 }}
      >
        <div className="mx-auto flex h-16 max-w-md items-stretch px-2 font-grotesk">
          <Onglet to="/" label="Accueil" icon={House} />
          <button
            type="button"
            onClick={() => setPanneau(true)}
            aria-expanded={panneau}
            className={cn("relative flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium", panneau ? "text-ink" : "text-ink/50")}
          >
            <LayoutGrid className="h-[22px] w-[22px]" strokeWidth={1.8} />
            Écosystème
          </button>
          <div className="flex flex-1 items-start justify-center">
            <TLink
              to="/don"
              aria-label="Faire un don"
              className="-mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_24px_-8px_rgba(156,124,28,0.7)] ring-4 ring-paper active:scale-95"
            >
              <Heart className="h-6 w-6" />
            </TLink>
          </div>
          <Onglet to="/evenements" label="Agenda" icon={CalendarDays} />
          <Onglet to="/realisations" label="Réalisations" icon={Images} />
        </div>
      </motion.nav>
      <PanneauEcosysteme ouvert={panneau} fermer={() => setPanneau(false)} />
    </>
  );
}
