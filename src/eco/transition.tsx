import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate, type LinkProps } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Transitions de page « selon la situation » : chaque destination a son geste.
 *  - or       : rideau doré + corbeau (navigation générale)
 *  - museum   : zoom circulaire crème depuis le point cliqué (on entre dans l'œuvre)
 *  - nexus    : bandes numériques qui se croisent (connexion)
 *  - saveur   : vague liquide couleur bissap qui monte
 *  - pole     : persiennes verticales à la couleur du pôle
 */
export type TransitionKind = "or" | "museum" | "nexus" | "saveur" | "pole";

type Phase = "idle" | "cover" | "reveal";

interface State {
  phase: Phase;
  kind: TransitionKind;
  color: string;
  x: number;
  y: number;
}

interface Ctx {
  go: (dest: string, kind?: TransitionKind, opts?: { color?: string; event?: { clientX: number; clientY: number } }) => void;
}

const TransitionCtx = createContext<Ctx>({ go: () => {} });

export const useEcoTransition = () => useContext(TransitionCtx);

const isExternal = (dest: string) => /^https?:\/\//.test(dest) || dest.startsWith("mailto:") || dest.startsWith("tel:");

const COVER = 0.6;

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [state, setState] = useState<State>({ phase: "idle", kind: "or", color: "#d4af37", x: 0.5, y: 0.5 });
  const pending = useRef<string | null>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    // Retour arrière depuis un site externe : la page peut revenir du cache avec le rideau fermé.
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) setState((s) => ({ ...s, phase: "idle" }));
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const go: Ctx["go"] = useCallback(
    (dest, kind = "or", opts) => {
      if (reduce.current) {
        if (isExternal(dest)) window.location.href = dest;
        else navigate(dest);
        return;
      }
      const x = opts?.event ? opts.event.clientX / window.innerWidth : 0.5;
      const y = opts?.event ? opts.event.clientY / window.innerHeight : 0.5;
      pending.current = dest;
      setState({ phase: "cover", kind, color: opts?.color ?? "#d4af37", x, y });
    },
    [navigate],
  );

  const onCovered = () => {
    const dest = pending.current;
    pending.current = null;
    if (!dest) return;
    if (isExternal(dest)) {
      window.location.href = dest;
      return;
    }
    navigate(dest);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => requestAnimationFrame(() => setState((s) => ({ ...s, phase: "reveal" }))));
  };

  const onRevealed = () => setState((s) => ({ ...s, phase: "idle" }));

  return (
    <TransitionCtx.Provider value={{ go }}>
      {children}
      <AnimatePresence>
        {state.phase !== "idle" && (
          <Overlay key="overlay" state={state} onCovered={onCovered} onRevealed={onRevealed} />
        )}
      </AnimatePresence>
    </TransitionCtx.Provider>
  );
}

function Overlay({ state, onCovered, onRevealed }: { state: State; onCovered: () => void; onRevealed: () => void }) {
  const { phase, kind, color, x, y } = state;
  const done = () => (phase === "cover" ? onCovered() : onRevealed());
  const ease = [0.76, 0, 0.24, 1] as const;

  if (kind === "museum") {
    const at = `${x * 100}% ${y * 100}%`;
    return (
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f6efe2]"
        initial={{ clipPath: `circle(0% at ${at})` }}
        animate={phase === "cover" ? { clipPath: `circle(150% at ${at})` } : { opacity: 0, scale: 1.08 }}
        transition={{ duration: phase === "cover" ? COVER + 0.15 : 0.7, ease }}
        onAnimationComplete={done}
      >
        <motion.span
          className="font-serif text-2xl italic text-ink/70 sm:text-3xl"
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: phase === "cover" ? 1 : 0, letterSpacing: "0.2em" }}
          transition={{ duration: 0.6 }}
        >
          Kemeted Museum
        </motion.span>
      </motion.div>
    );
  }

  if (kind === "nexus") {
    const strips = 9;
    return (
      <div className="pointer-events-auto fixed inset-0 z-[100] flex flex-col">
        {Array.from({ length: strips }).map((_, i) => (
          <motion.div
            key={i}
            className="relative flex-1 overflow-hidden"
            style={{ background: i % 2 ? "#ffffff" : "#eef4fc" }}
            initial={{ x: i % 2 ? "100%" : "-100%" }}
            animate={phase === "cover" ? { x: "0%" } : { x: i % 2 ? "-100%" : "100%" }}
            transition={{ duration: 0.5, ease, delay: i * 0.035 }}
            onAnimationComplete={i === strips - 1 ? done : undefined}
          >
            <div className="absolute inset-x-0 top-0 h-px bg-[#1f6fd1]/25" />
          </motion.div>
        ))}
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-grotesk text-xs tracking-[0.5em] text-[#1f6fd1]"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "cover" ? 1 : 0 }}
          transition={{ duration: 0.3, delay: phase === "cover" ? 0.3 : 0 }}
        >
          CONNEXION
        </motion.div>
      </div>
    );
  }

  if (kind === "saveur") {
    return (
      <motion.div
        className="fixed inset-x-0 z-[100] h-[130vh]"
        style={{ background: "linear-gradient(180deg, #a3213f 0%, #5a0f22 60%, #2a0610 100%)" }}
        initial={{ top: "100vh", borderTopLeftRadius: "50% 18%", borderTopRightRadius: "50% 18%" }}
        animate={
          phase === "cover"
            ? { top: "-15vh", borderTopLeftRadius: "50% 0%", borderTopRightRadius: "50% 0%" }
            : { top: "-140vh" }
        }
        transition={{ duration: phase === "cover" ? COVER + 0.1 : 0.7, ease }}
        onAnimationComplete={done}
      />
    );
  }

  if (kind === "pole") {
    const cols = 7;
    return (
      <div className="fixed inset-0 z-[100] flex">
        {Array.from({ length: cols }).map((_, i) => (
          <motion.div
            key={i}
            className="h-full flex-1"
            style={{ background: i % 2 ? color : "#faf6ef", originY: phase === "cover" ? 1 : 0 }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: phase === "cover" ? 1 : 0 }}
            transition={{ duration: 0.45, ease, delay: i * 0.04 }}
            onAnimationComplete={i === cols - 1 ? done : undefined}
          />
        ))}
      </div>
    );
  }

  // « or » : rideau doré avec le corbeau
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "linear-gradient(160deg, #e8cf7a, #d4af37 45%, #9c7c1c)" }}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      animate={phase === "cover" ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: COVER, ease }}
      onAnimationComplete={done}
    >
      <motion.img
        src="/eco/corbeau-noir.png"
        alt=""
        className="w-24 sm:w-28"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: phase === "cover" ? 1 : 0, y: phase === "cover" ? 0 : -20 }}
        transition={{ duration: 0.4, delay: phase === "cover" ? 0.2 : 0 }}
      />
    </motion.div>
  );
}

type TLinkProps = Omit<LinkProps, "to"> & {
  to: string;
  kind?: TransitionKind;
  color?: string;
};

/** Lien interne ou externe qui joue la transition adaptée avant de partir. */
export function TLink({ to, kind = "or", color, onClick, children, ...rest }: TLinkProps) {
  const { go } = useEcoTransition();
  const handle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(to, kind, { color, event: e });
  };
  if (isExternal(to)) {
    return (
      <a href={to} onClick={handle} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
