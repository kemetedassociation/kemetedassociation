import { useEffect } from "react";

/**
 * Bloque le défilement de la page derrière une fenêtre ouverte, y compris sur
 * iPhone (où overflow:hidden sur html ne suffit pas). La position est restaurée
 * à la fermeture. Sans effet si le défilement est déjà figé par autre chose.
 */
export function useBloqueDefilement(actif: boolean) {
  useEffect(() => {
    if (!actif) return;
    const b = document.body.style;
    if (b.position === "fixed") return;
    const y = window.scrollY;
    const avant = { position: b.position, top: b.top, left: b.left, right: b.right, width: b.width };
    b.position = "fixed";
    b.top = `-${y}px`;
    b.left = "0";
    b.right = "0";
    b.width = "100%";
    return () => {
      Object.assign(b, avant);
      window.scrollTo(0, y);
    };
  }, [actif]);
}
