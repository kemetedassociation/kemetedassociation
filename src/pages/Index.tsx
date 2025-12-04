import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValuesSection from "@/components/ValuesSection";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Target, Globe2, Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <Hero />
        
        {/* About preview section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                  Notre Mission
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Kemeted & Association œuvre depuis le 14 juin 2025 pour créer des ponts 
                  durables entre l'Afrique et l'Europe. Nous croyons en une solidarité 
                  authentique qui valorise les cultures, soutient l'éducation et 
                  accompagne le développement.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-primary">Solidarité</h3>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-3">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-primary">Action</h3>
                  </div>
                </div>
                <Button asChild variant="luxury" size="lg">
                  <Link to="/about">
                    En savoir plus
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-luxury bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <img
                    src="/lovable-uploads/57aa6a09-51bc-43f8-bb0d-d9b46c40ebfa.png"
                    alt="Kemeted Association en action"
                    className="w-3/4 h-3/4 object-contain"
                  />
                </div>
                <div className="absolute -top-8 -right-8 w-32 h-32 gradient-luxury rounded-full opacity-20 animate-float-1" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 gradient-accent rounded-full opacity-30 animate-float-2" />
              </div>
            </div>
          </div>
        </section>

        <ValuesSection />

        {/* Actions preview */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Nos Actions Concrètes
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-12">
              Découvrez comment nous transformons la solidarité en actions tangibles 
              à travers nos programmes innovants et nos partenariats stratégiques.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/15 transition-luxury">
                <Globe2 className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Relations Internationales</h3>
                <p className="text-primary-foreground/80">
                  Développement de partenariats durables entre institutions africaines et européennes
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/15 transition-luxury">
                <Users className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Kemeted Prison</h3>
                <p className="text-primary-foreground/80">
                  Programme d'accompagnement et de réinsertion pour les personnes détenues
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/15 transition-luxury">
                <Heart className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Aide Humanitaire</h3>
                <p className="text-primary-foreground/80">
                  Soutien aux populations vulnérables en Afrique et en Europe
                </p>
              </div>
            </div>

            <Button asChild variant="hero" size="xl">
              <Link to="/actions">
                Découvrir toutes nos actions
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 gradient-card">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Rejoignez Notre Mouvement
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Ensemble, construisons un avenir plus solidaire entre l'Afrique et l'Europe. 
              Votre soutien fait la différence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild variant="donate" size="xl">
                <a href="https://buy.stripe.com/3cI4gr6hs77d9GcdJS8N201" target="_blank" rel="noopener noreferrer">
                  <Heart className="w-5 h-5" />
                  Faire un don
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/contact">
                  Nous rejoindre
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
