import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** En-tête commun des pages : surtitre, titre sur deux lignes (la seconde en or), introduction. */
export default function PageHero({
  kicker,
  lignes,
  intro,
  children,
  className,
}: {
  kicker: string;
  lignes: [string, string];
  intro?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden px-5 pb-12 pt-32 sm:px-10 sm:pt-36", className)}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(800px 500px at 85% 10%, rgba(212,175,55,0.13), transparent 60%)" }}
      />
      <div className="relative mx-auto max-w-6xl">
        <motion.div className="eco-kicker mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {kicker}
        </motion.div>
        <h1 className="eco-title max-w-4xl text-5xl sm:text-7xl">
          {lignes.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1">
              <motion.span
                className={cn("block", i === 1 && "eco-gold-text italic")}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        {intro && (
          <motion.p
            className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-ink/70"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            {intro}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
