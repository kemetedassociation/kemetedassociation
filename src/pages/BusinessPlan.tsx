import Header from "@/components/Header";
import Footer from "@/components/Footer";

const BusinessPlan = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">
            Business Plan
          </h1>
          
          <div className="w-full max-w-6xl mx-auto rounded-lg overflow-hidden shadow-luxury">
            <iframe 
              src="https://claude.site/public/artifacts/bbbfffb7-d113-4bbd-9331-6b3761872ccd/embed" 
              title="Business Plan Kemeted" 
              width="100%" 
              height="800" 
              frameBorder="0" 
              allow="clipboard-write" 
              allowFullScreen
              className="bg-white"
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BusinessPlan;
