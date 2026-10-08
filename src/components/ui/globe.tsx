import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlobeProps {
  /** Diamètre de la planète en pixels. */
  size?: number;
  /** Affiche le corbeau Kemeted posé sur la planète. */
  crow?: boolean;
  className?: string;
}

const STARS = [
  { l: -18, t: 12, d: 3 },
  { l: -32, t: 58, d: 2 },
  { l: 118, t: 30, d: 4 },
  { l: 80, t: 112, d: 3 },
  { l: 12, t: 106, d: 1.5 },
  { l: 104, t: -14, d: 4 },
  { l: 128, t: 74, d: 2 },
  { l: -10, t: 92, d: 2.5 },
];

/**
 * Planète en CSS : une texture équirectangulaire qui défile derrière un masque
 * rond donne la rotation. Le côté nuit reçoit les lumières des villes, teintées
 * d'or. Le corbeau est posé au sommet, hors du masque, pour garder sa silhouette
 * intacte : la Terre tourne sous ses pattes.
 */
const Globe: React.FC<GlobeProps> = ({ size = 300, crow = true, className }) => {
  const reduce = useReducedMotion();
  const crowW = size * 0.44;
  const spin = reduce ? "none" : "eco-spin-earth 60s linear infinite";

  return (
    <div
      className={cn("relative", className)}
      style={{ width: size, height: size, ["--globe-size" as string]: `${size}px` }}
    >
      {/* Halo atmosphérique */}
      <div
        className="absolute -inset-[14%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(120,180,255,0.0) 52%, rgba(120,180,255,0.20) 60%, rgba(212,175,55,0.08) 66%, transparent 72%)",
        }}
      />

      {/* Sphère */}
      <div
        className="absolute inset-0 overflow-hidden rounded-full"
        style={{
          boxShadow:
            "0 0 60px rgba(120,180,255,0.18), inset -2px 0 6px rgba(195,244,255,0.5), inset 0 0 2px rgba(255,255,255,0.4)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/eco/earth-day.jpg')",
            backgroundSize: "auto 100%",
            backgroundRepeat: "repeat-x",
            animation: spin,
          }}
        />
        {/* Lumières des villes sur la face nocturne, en or */}
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            backgroundImage: "url('/eco/earth-night.jpg')",
            backgroundSize: "auto 100%",
            backgroundRepeat: "repeat-x",
            animation: spin,
            filter: "sepia(1) saturate(3.5) hue-rotate(-12deg) brightness(1.6)",
            WebkitMaskImage: "radial-gradient(circle at 28% 26%, transparent 34%, #000 62%)",
            maskImage: "radial-gradient(circle at 28% 26%, transparent 34%, #000 62%)",
          }}
        />
        {/* Ombre du terminateur, lumière venant du haut à gauche */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 28% 26%, rgba(255,255,255,0.10) 0%, transparent 32%, rgba(3,5,10,0.62) 56%, rgba(3,5,10,0.94) 80%)",
          }}
        />
        {/* Liseré lumineux */}
        <div
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: "inset 10px 8px 24px rgba(195,244,255,0.28), inset -30px -20px 50px rgba(0,0,0,0.6)" }}
        />
      </div>

      {/* Étoiles */}
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute h-[3px] w-[3px] rounded-full bg-white"
          style={{
            left: `${s.l}%`,
            top: `${s.t}%`,
            animation: reduce ? undefined : `eco-twinkle ${s.d}s ease-in-out ${i * 0.3}s infinite`,
            opacity: 0.6,
          }}
        />
      ))}

      {crow && (
        <motion.div
          className="absolute left-1/2"
          style={{ width: crowW, bottom: "100%", marginLeft: -crowW * 0.42, marginBottom: -size * 0.012 }}
          initial={reduce ? false : { opacity: 0, x: size * 0.9, y: -size * 0.7, rotate: -14, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ombre portée des pattes sur la planète */}
          <div
            className="absolute rounded-[50%]"
            style={{
              left: "22%",
              width: "40%",
              bottom: -size * 0.01,
              height: size * 0.03,
              background: "radial-gradient(ellipse, rgba(0,0,0,0.55), transparent 70%)",
            }}
          />
          <img
            src="/eco/corbeau-noir.png"
            alt="Le corbeau de Kemeted posé sur la planète"
            className="relative block w-full select-none"
            draggable={false}
            style={{
              filter:
                "drop-shadow(-1px -1px 0 rgba(232,207,122,0.55)) drop-shadow(0 0 10px rgba(212,175,55,0.25))",
            }}
          />
        </motion.div>
      )}
    </div>
  );
};

export default Globe;
