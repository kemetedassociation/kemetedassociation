import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Heart, 
  ChefHat, 
  Users, 
  Palette, 
  Lock, 
  Cpu,
  Handshake,
  Lightbulb,
  Target,
  BookOpen,
  Rocket,
  Globe,
  Quote
} from "lucide-react";

const Index = () => {
  const poles = [
    {
      icon: ChefHat,
      title: "KEMETED SAVEUR",
      subtitle: "Agroalimentaire & Gastronomie",
      description: "Développement agroalimentaire, circuits courts, transformation et valorisation des produits africains. Lutte contre le gaspillage et autonomie économique.",
      color: "bg-ocre",
      accent: "border-ocre",
    },
    {
      icon: Users,
      title: "KEMETED FEMME",
      subtitle: "Accompagnement Économique",
      description: "Accompagnement économique et social des femmes : formation, artisanat, recyclage, micro-entrepreneuriat, alphabétisation, coopératives.",
      color: "bg-emerald",
      accent: "border-emerald",
    },
    {
      icon: Palette,
      title: "KEMETED CULTURE",
      subtitle: "Art & Créativité",
      description: "Promotion des artistes, artisans, stylistes, musiciens : expositions, événements, marketplace, ateliers créatifs, tombola artistique.",
      color: "bg-terracotta",
      accent: "border-terracotta",
    },
    {
      icon: Lock,
      title: "KEMETED PRISON",
      subtitle: "Réinsertion & Formation",
      description: "Programme d'insertion et de formation pour personnes incarcérées : artisanat, agriculture, transformation, couture, numérique.",
      color: "bg-emerald/80",
      accent: "border-emerald",
    },
    {
      icon: Cpu,
      title: "KEMETED TECH",
      subtitle: "Innovation & Numérique",
      description: "Transformation numérique, IA, cybersécurité, outils pour artisans et artistes, solutions technologiques pour la diaspora.",
      color: "bg-primary",
      accent: "border-accent",
    },
  ];

  const values = [
    { icon: Handshake, title: "Unité", description: "Rassembler les forces" },
    { icon: Lightbulb, title: "Créativité", description: "Inventer l'avenir" },
    { icon: Heart, title: "Solidarité", description: "Soutenir les vulnérables" },
    { icon: Target, title: "Autonomie", description: "Devenir indépendant" },
    { icon: Rocket, title: "Innovation", description: "Technologie comme moteur" },
    { icon: BookOpen, title: "Transmission", description: "Éduquer et former" },
  ];

  const testimonials = [
    {
      quote: "Grâce à Kemeted Culture, j'ai pu exposer mes œuvres à Besançon et développer ma clientèle européenne. Un accompagnement exceptionnel !",
      author: "Aminata D.",
      role: "Artiste peintre, Dakar"
    },
    {
      quote: "Le programme Kemeted Femme m'a permis de lancer ma coopérative de couture. Aujourd'hui, nous employons 12 femmes dans notre village.",
      author: "Fatou S.",
      role: "Entrepreneure, Sénégal"
    },
    {
      quote: "Kemeted Tech nous a aidés à digitaliser notre commerce. Nos ventes ont triplé en 6 mois grâce à la marketplace.",
      author: "Moussa K.",
      role: "Artisan, France"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <Hero />
        
        {/* Stats section with count-up effect */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="animate-count-up" style={{ animationDelay: "0.1s" }}>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">5</div>
                <div className="text-primary-foreground/80">Pôles stratégiques</div>
              </div>
              <div className="animate-count-up" style={{ animationDelay: "0.2s" }}>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">200+</div>
                <div className="text-primary-foreground/80">Artistes accompagnés</div>
              </div>
              <div className="animate-count-up" style={{ animationDelay: "0.3s" }}>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">2</div>
                <div className="text-primary-foreground/80">Pays actifs</div>
              </div>
              <div className="animate-count-up" style={{ animationDelay: "0.4s" }}>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">100%</div>
                <div className="text-primary-foreground/80">Impact solidaire</div>
              </div>
            </div>
          </div>
        </section>

        {/* 5 Strategic Poles Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-display">
                Nos 5 Pôles Stratégiques
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Une approche globale et interconnectée pour le développement économique, 
                social et culturel des communautés africaines et diasporiques
              </p>
            </div>

            <div className="space-y-8">
              {poles.map((pole, index) => {
                const Icon = pole.icon;
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={index}
                    className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-luxury border-l-4 ${pole.accent}`}
                  >
                    <div className={`w-20 h-20 ${pole.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-10 h-10 text-primary-foreground" />
                    </div>
                    
                    <div className="flex-1 text-center lg:text-left">
                      <div className="flex flex-col lg:flex-row lg:items-center gap-2 mb-3">
                        <h3 className="text-2xl font-bold text-primary">{pole.title}</h3>
                        <span className="text-accent font-medium">— {pole.subtitle}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {pole.description}
                      </p>
                      <Button asChild variant="outline" size="sm">
                        <Link to="/actions">
                          En savoir plus
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vision Panafricaine */}
        <section className="py-20 gradient-hero text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 african-pattern opacity-20" />
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Globe className="w-16 h-16 text-accent mx-auto mb-8" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
                Une Nouvelle Dynamique <span className="text-gradient-gold">Panafricaine</span>
              </h2>
              <p className="text-xl text-primary-foreground/85 leading-relaxed mb-8">
                Kemeted & Association crée des passerelles entre innovation et traditions africaines, 
                entre Europe et Afrique, entre culture et technologie. Notre mission : élever, former, 
                équiper et connecter les communautés pour qu'elles deviennent autonomes et actrices 
                de leur propre réussite.
              </p>
              <Button asChild variant="hero" size="xl">
                <Link to="/about">
                  Notre Histoire
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Values Section - 6 pillars */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-display">
                Nos Valeurs
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Six piliers fondamentaux qui guident notre action quotidienne
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-6 bg-card rounded-xl shadow-card hover:shadow-hover transition-luxury group"
                  >
                    <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="font-bold text-primary mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-display">
                Témoignages
              </h2>
              <p className="text-xl text-muted-foreground">
                Ils ont fait confiance à Kemeted
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 shadow-card hover:shadow-hover transition-luxury relative"
                >
                  <Quote className="w-10 h-10 text-accent/30 absolute top-6 right-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-bold text-primary">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-accent relative overflow-hidden">
          <div className="absolute inset-0 african-pattern opacity-10" />
          <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-display">
              Rejoignez l'Écosystème Kemeted
            </h2>
            <p className="text-xl text-primary/80 max-w-3xl mx-auto mb-12">
              Artistes, artisans, entrepreneurs, partenaires, institutions : ensemble, 
              construisons un avenir durable, moderne et solidaire.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="xl" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <a href="https://buy.stripe.com/3cI4gr6hs77d9GcdJS8N201" target="_blank" rel="noopener noreferrer">
                  <Heart className="w-5 h-5" />
                  Faire un Don
                </a>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-primary text-primary hover:bg-primary/10">
                <Link to="/contact">
                  Devenir Partenaire
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-primary text-primary hover:bg-primary/10">
                <Link to="/contact">
                  Nous Contacter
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
