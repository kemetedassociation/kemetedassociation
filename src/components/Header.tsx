import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Heart, Menu, X } from "lucide-react";
import { TLink } from "@/eco/transition";
import { BRANCHES, POLES } from "@/eco/ecosystem";
import { cn } from "@/lib/utils";

const NAV = [
  { name: "À propos", href: "/about" },
  { name: "Événements", href: "/evenements" },
  { name: "Réalisations", href: "/realisations" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [eco, setEco] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setEco(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? location.pathname === "/" : location.pathname.startsWith(href));

  return (
    <>
      <header className="fixed inset-x-0 z-50 flex justify-center px-3" style={{ top: "calc(10px + var(--safe-top))" }}>
        <div
          className={cn(
            "relative flex h-14 w-full max-w-6xl items-center justify-between rounded-full border px-3 pl-4 transition-all duration-500 sm:px-4 sm:pl-5",
            scrolled || eco
              ? "border-ink/10 bg-paper/85 shadow-[0_18px_40px_-22px_rgba(60,40,10,0.45)] backdrop-blur-xl"
              : "border-ink/[0.06] bg-paper/70 backdrop-blur-md",
          )}
          onMouseLeave={() => setEco(false)}
        >
          <TLink to="/" kind="or" className="flex min-h-[44px] min-w-[44px] shrink-0 items-center" aria-label="Accueil Kemeted & Association">
            <img src="/eco/logo-noir.png" alt="Kemeted & Association" className="h-9 w-auto sm:h-10" />
          </TLink>

          <nav className="hidden items-center gap-1 font-grotesk text-[13px] font-medium text-ink/75 lg:flex">
            <button
              className={cn(
                "flex items-center gap-1 rounded-full px-4 py-2 transition-colors hover:text-gold-deep",
                eco && "text-gold-deep",
              )}
              onMouseEnter={() => setEco(true)}
              onClick={() => setEco((v) => !v)}
              aria-expanded={eco}
            >
              Écosystème
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", eco && "rotate-180")} />
            </button>
            {NAV.map((item) => (
              <TLink
                key={item.href}
                to={item.href}
                className={cn(
                  "rounded-full px-4 py-2 transition-colors hover:text-gold-deep",
                  isActive(item.href) && "text-gold-deep",
                )}
                onMouseEnter={() => setEco(false)}
              >
                {item.name}
              </TLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <TLink to="/don" className="eco-btn-gold hidden !px-4 !py-2 text-[13px] lg:inline-flex">
              <Heart className="h-4 w-4" />
              Faire un don
            </TLink>
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink active:bg-ink/5 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu" aria-expanded={open}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Méga-menu écosystème */}
          <AnimatePresence>
            {eco && (
              <motion.div
                className="absolute left-0 right-0 top-[calc(100%+10px)] hidden overflow-hidden rounded-3xl border border-ink/10 bg-paper p-5 text-ink shadow-[0_30px_60px_-25px_rgba(60,40,10,0.45)] lg:block"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-[1.6fr_1fr] gap-5">
                  <div className="grid grid-cols-3 gap-3">
                    {BRANCHES.map((b, i) => (
                      <motion.div
                        key={b.slug}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * i }}
                      >
                        <TLink
                          to={b.to}
                          kind={b.transition}
                          className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
                        >
                          <img
                            src={b.image}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                            <div className="font-serif text-xl font-semibold">{b.nom}</div>
                            <div className="mt-1 text-xs text-white/80">{b.accroche}</div>
                          </div>
                          <ArrowUpRight className="absolute right-3 top-3 h-5 w-5 text-white/0 transition-colors group-hover:text-gold" />
                        </TLink>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex flex-col">
                    <div className="eco-kicker mb-3">Les pôles</div>
                    {POLES.map((p, i) => (
                      <motion.div
                        key={p.slug}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + 0.05 * i }}
                      >
                        <TLink
                          to={`/pole/${p.slug}`}
                          kind="pole"
                          color={p.couleur}
                          className="group flex items-center justify-between border-b border-ink/10 py-3"
                        >
                          <span className="flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full" style={{ background: p.couleur }} />
                            <span className="font-serif text-lg">{p.nom}</span>
                          </span>
                          <span className="text-xs text-ink/50 transition-colors group-hover:text-gold-deep">
                            {p.accroche}
                          </span>
                        </TLink>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] overflow-y-auto bg-paper text-ink lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between px-6" style={{ paddingTop: "calc(20px + var(--safe-top))" }}>
              <img src="/eco/logo-noir.png" alt="Kemeted & Association" className="h-10 w-auto" />
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-6 pt-8" style={{ paddingBottom: "calc(40px + var(--safe-bottom))" }}>
              <div className="eco-kicker mb-4">Écosystème</div>
              <div className="space-y-1">
                {BRANCHES.map((b, i) => (
                  <motion.div
                    key={b.slug}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06 }}
                  >
                    <TLink to={b.to} kind={b.transition} className="flex items-center gap-4 py-2">
                      <img src={b.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                      <span>
                        <span className="block font-serif text-3xl">{b.nom}</span>
                        <span className="text-xs text-ink/60">{b.accroche}</span>
                      </span>
                    </TLink>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                {POLES.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.05 }}
                  >
                    <TLink
                      to={`/pole/${p.slug}`}
                      kind="pole"
                      color={p.couleur}
                      className="flex items-center gap-2 rounded-xl border border-ink/10 px-3 py-3 text-sm"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: p.couleur }} />
                      {p.nom.replace("Kemeted ", "")}
                    </TLink>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 space-y-1 border-t border-ink/10 pt-6">
                {[{ name: "Accueil", href: "/" }, ...NAV, { name: "Projets", href: "/projects" }, { name: "Avis", href: "/avis" }, { name: "Boutique", href: "/boutique" }].map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.04 }}
                  >
                    <TLink to={item.href} className="block py-2 font-grotesk text-lg text-ink/85">
                      {item.name}
                    </TLink>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
