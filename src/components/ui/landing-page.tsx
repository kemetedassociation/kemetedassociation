import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Globe from "@/components/ui/globe";
import { cn } from "@/lib/utils";

export interface ScrollGlobeSection {
  id: string;
  badge?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center" | "right";
  /** Contenu libre sous la description (cartes, visuels, boutons). */
  children?: React.ReactNode;
}

interface ScrollGlobeProps {
  sections: ScrollGlobeSection[];
  globeConfig?: {
    positions: { top: string; left: string; scale: number; opacity?: number }[];
  };
  className?: string;
}

const defaultGlobeConfig = {
  positions: [
    { top: "55%", left: "72%", scale: 1.4 },
    { top: "25%", left: "50%", scale: 0.9 },
    { top: "15%", left: "90%", scale: 2 },
    { top: "50%", left: "50%", scale: 1.8, opacity: 0.4 },
  ],
};

const parsePercent = (str: string): number => parseFloat(str.replace("%", ""));

/**
 * Accueil défilant : la planète change de place et d'échelle à chaque section,
 * avec une barre de progression en haut et une navigation par points à droite.
 */
export function ScrollGlobe({ sections, globeConfig = defaultGlobeConfig, className }: ScrollGlobeProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [globeSize, setGlobeSize] = useState(300);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const rafId = useRef<number>();

  const positions = useMemo(
    () =>
      globeConfig.positions.map((p) => ({
        top: parsePercent(p.top),
        left: parsePercent(p.left),
        scale: p.scale,
        opacity: p.opacity ?? 0.95,
      })),
    [globeConfig.positions],
  );

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setGlobeSize(w < 640 ? 210 : w < 1024 ? 260 : 300);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const update = useCallback(() => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0);

    const center = window.innerHeight / 2;
    let best = 0;
    let min = Infinity;
    sectionRefs.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - center);
      if (d < min) {
        min = d;
        best = i;
      }
    });
    setActiveSection(best);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId.current = requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [update]);

  const pos = positions[Math.min(activeSection, positions.length - 1)];
  // Sur mobile la planète reste en haut, en fond, pour ne jamais gêner la lecture.
  const left = isMobile ? (activeSection === 0 ? 50 : 82) : pos.left;
  const top = isMobile ? (activeSection === 0 ? 30 : 14) : pos.top;
  const scale = isMobile ? (activeSection === 0 ? 1 : 0.55) : pos.scale;
  const opacity = isMobile ? (activeSection === 0 ? 0.95 : 0.35) : pos.opacity;

  return (
    <div className={cn("relative w-full overflow-x-clip", className)}>
      {/* Barre de progression */}
      <div className="fixed left-0 top-0 z-[55] h-0.5 w-full bg-ink/10">
        <div
          className="h-full origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
          style={{ transform: `scaleX(${scrollProgress})`, transition: "transform 0.15s ease-out" }}
        />
      </div>

      {/* Navigation par points */}
      <nav className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 sm:flex lg:right-8" aria-label="Sections">
        <div className="space-y-4 lg:space-y-5">
          {sections.map((s, i) => (
            <div key={s.id} className="group relative">
              <div
                className={cn(
                  "absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-ink/10 bg-paper/90 px-3 py-1 font-grotesk text-[11px] uppercase tracking-[0.2em] text-ink shadow-sm backdrop-blur-md",
                  activeSection === i ? "animate-fadeOut" : "opacity-0 group-hover:opacity-100",
                )}
                key={activeSection === i ? `on-${i}` : `off-${i}`}
              >
                {s.badge}
              </div>
              <button
                onClick={() => sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className={cn(
                  "relative block h-2.5 w-2.5 rounded-full border transition-all duration-300 hover:scale-125",
                  activeSection === i
                    ? "border-gold bg-gold shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                    : "border-ink/40 bg-transparent hover:border-gold/70",
                )}
                aria-label={`Aller à : ${s.badge ?? `section ${i + 1}`}`}
              />
            </div>
          ))}
        </div>
      </nav>

      {/* Planète (sur téléphone, elle est posée dans le héros, voir plus bas) */}
      <div
        className="pointer-events-none fixed left-0 top-0 z-10 hidden will-change-transform md:block"
        style={{
          transform: `translate3d(${left}vw, ${top}vh, 0) translate3d(-50%, -50%, 0) scale(${scale})`,
          opacity,
          transition:
            "transform 1400ms cubic-bezier(0.23,1,0.32,1), opacity 900ms ease",
        }}
      >
        <Globe size={globeSize} />
      </div>

      {sections.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          ref={(el) => (sectionRefs.current[i] = el)}
          className={cn(
            "relative z-20 flex min-h-[100svh] w-full flex-col justify-center px-5 py-24 sm:pl-8 sm:pr-16 lg:pl-16 lg:pr-28",
            s.align === "center" && "items-center text-center",
            s.align === "right" && "items-end text-right",
            (!s.align || s.align === "left") && "items-start text-left",
            i === 0 && isMobile && "pt-24",
          )}
        >
          {i === 0 && isMobile && (
            <div className="mb-6 flex w-full justify-center pt-12" aria-hidden>
              <Globe size={190} />
            </div>
          )}
          <motion.div
            className={cn("w-full", s.align === "center" ? "max-w-4xl" : "max-w-2xl xl:max-w-3xl")}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {s.badge && <div className="eco-kicker mb-5">{i === 0 ? "Kemeted & Association" : s.badge}</div>}
            <h2
              className={cn(
                "eco-title mb-6",
                i === 0 ? "text-[13vw] sm:text-7xl lg:text-8xl xl:text-9xl" : "text-5xl sm:text-6xl lg:text-7xl",
              )}
            >
              {s.title}
              {s.subtitle && (
                <span className="mt-3 block font-serif text-[0.38em] font-medium italic leading-tight text-ink/70">
                  {s.subtitle}
                </span>
              )}
            </h2>
            {s.description && (
              <div
                className={cn(
                  "mb-9 text-base font-light leading-relaxed text-ink/70 sm:text-lg",
                  s.align === "center" && "mx-auto max-w-2xl",
                )}
              >
                {s.description}
              </div>
            )}
            {s.children}
          </motion.div>
        </section>
      ))}
    </div>
  );
}

export default ScrollGlobe;
