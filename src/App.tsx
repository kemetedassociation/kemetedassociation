import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { updatePageSEO, pageSEOData } from "@/utils/seo";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Actions from "./pages/Actions";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Boutique from "./pages/Boutique";
import CategoryPage from "./pages/CategoryPage";
import ArtistPage from "./pages/ArtistPage";
import ArtworkPage from "./pages/ArtworkPage";
import Don from "./pages/Don";
import NotFound from "./pages/NotFound";
import BusinessPlan from "./pages/BusinessPlan";
import Saveur from "./pages/eco/Saveur";
import Nexus from "./pages/eco/Nexus";
import Museum from "./pages/eco/Museum";
import PolePage from "./pages/eco/PolePage";
import Avis from "./pages/eco/Avis";
import Realisations from "./pages/eco/Realisations";
import Blog from "./pages/eco/Blog";
import ArticleBlog from "./pages/eco/ArticleBlog";
import Evenements from "./pages/eco/Evenements";
import Cupidon from "./pages/eco/Cupidon";
import { TransitionProvider } from "./eco/transition";
import MobileTabBar from "./eco/MobileTabBar";
import { MotionConfig } from "framer-motion";

const queryClient = new QueryClient();

// Component to handle SEO updates based on route
const SEOUpdater = () => {
  const location = useLocation();
  
  useEffect(() => {
    const seoData = pageSEOData[location.pathname];
    if (seoData) {
      updatePageSEO(seoData);
    }
  }, [location.pathname]);
  
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <TransitionProvider>
        <MotionConfig reducedMotion="user">
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <ScrollToTop />
        <SEOUpdater />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/actions" element={<Actions />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/boutique" element={<Boutique />} />
          <Route path="/boutique/:category" element={<CategoryPage />} />
          <Route path="/artist/:artistId" element={<ArtistPage />} />
          <Route path="/artwork/:artistId/:artworkId" element={<ArtworkPage />} />
          <Route path="/don" element={<Don />} />
          <Route path="/business-plan" element={<BusinessPlan />} />
          <Route path="/saveur" element={<Saveur />} />
          <Route path="/nexus" element={<Nexus />} />
          <Route path="/museum" element={<Museum />} />
          <Route path="/pole/:slug" element={<PolePage />} />
          <Route path="/avis" element={<Avis />} />
          <Route path="/realisations" element={<Realisations />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<ArticleBlog />} />
          <Route path="/evenements" element={<Evenements />} />
          <Route path="/evenements/kemeted-a-la-recherche-de-cupidon" element={<Cupidon />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <MobileTabBar />
        </MotionConfig>
        </TransitionProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
