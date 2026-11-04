import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CLE_SESSION } from "./config";

// Chargés seulement pour un admin connecté : les visiteurs ne téléchargent rien de plus.
const EditionSite = lazy(() => import("./EditionSite"));

const sessionPresente = () => {
  try {
    return !!localStorage.getItem(CLE_SESSION);
  } catch {
    return false;
  }
};

/** Barre d'administration sur les pages du site (pas sur le tableau de bord). */
export default function OutilsAdmin() {
  const { pathname } = useLocation();
  const [connecte, setConnecte] = useState(sessionPresente);

  useEffect(() => {
    const maj = () => setConnecte(sessionPresente());
    window.addEventListener("kemeted-session", maj);
    window.addEventListener("storage", maj);
    return () => {
      window.removeEventListener("kemeted-session", maj);
      window.removeEventListener("storage", maj);
    };
  }, []);

  if (!connecte || pathname.startsWith("/admin")) return null;
  return (
    <Suspense fallback={null}>
      <EditionSite />
    </Suspense>
  );
}
