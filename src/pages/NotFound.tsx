import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, House } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TLink } from "@/eco/transition";

export default function NotFound() {
  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1} className="flex min-h-[80svh] items-center px-5 pt-28 sm:px-10">
        <div className="mx-auto max-w-xl text-center">
          <motion.img
            src="/eco/corbeau-noir.png"
            alt=""
            className="mx-auto w-28"
            initial={{ rotate: -12, y: -20, opacity: 0 }}
            animate={{ rotate: [0, -8, 0], y: 0, opacity: 1 }}
            transition={{ duration: 1.2 }}
          />
          <div className="eco-kicker mb-3 mt-8">Page introuvable</div>
          <h1 className="eco-title text-5xl sm:text-6xl">Le corbeau s'est envolé.</h1>
          <p className="mt-4 text-ink/65">Cette page n'existe pas ou a changé d'adresse.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <TLink to="/" className="eco-btn-gold">
              <House className="h-4 w-4" /> Retour à l'accueil
            </TLink>
            <TLink to="/evenements" className="eco-btn-ghost">
              <CalendarDays className="h-4 w-4" /> Voir l'agenda <ArrowRight className="h-4 w-4" />
            </TLink>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
