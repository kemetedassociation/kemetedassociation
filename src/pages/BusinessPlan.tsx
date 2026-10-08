import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/eco/PageHero";

// claude.site interdit l'affichage dans un cadre : le document s'ouvre dans un nouvel onglet.
const URL_PLAN = "https://claude.site/public/artifacts/bbbfffb7-d113-4bbd-9331-6b3761872ccd/embed";

export default function BusinessPlan() {
  return (
    <div className="eco min-h-screen">
      <Header />
      <main id="contenu" tabIndex={-1}>
        <PageHero kicker="Business plan" lignes={["Notre plan", "de développement."]} intro="Le budget prévisionnel et le plan de financement de Kemeted Culture." />
        <section className="px-5 pb-24 sm:px-10">
          <motion.a
            href={URL_PLAN}
            target="_blank"
            rel="noopener noreferrer"
            className="eco-card group mx-auto flex max-w-3xl flex-col items-start gap-6 p-7 sm:flex-row sm:items-center sm:p-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gold/15">
              <FileText className="h-8 w-8 text-gold-deep" />
            </span>
            <span className="flex-1">
              <span className="eco-title block text-3xl">Budget prévisionnel, version 2</span>
              <span className="mt-1 block text-ink/65">Charges, produits, sources de financement et objectifs de l'année 2.</span>
            </span>
            <span className="eco-btn-gold shrink-0">
              Ouvrir le document <ArrowUpRight className="h-4 w-4" />
            </span>
          </motion.a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
