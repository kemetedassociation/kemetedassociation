import { Heart, Globe, BookOpen, Leaf, Users, Briefcase, ChefHat, Music, Lightbulb } from "lucide-react";
import AnimatedParticles from "./AnimatedParticles";
import solidarityImg from "@/assets/solidarity.jpg";
import cultureImg from "@/assets/culture.jpg";
import innovationImg from "@/assets/innovation.jpg";
import durabilityImg from "@/assets/durability.jpg";
import aideSocialeImg from "@/assets/aide-sociale.jpg";
import formationImg from "@/assets/formation.jpg";
import entrepreneuriatImg from "@/assets/entrepreneuriat.jpg";
import cuisineImg from "@/assets/cuisine.jpg";
import evenementsImg from "@/assets/evenements.jpg";

const ValuesSection = () => {
  const values = [
    {
      icon: Heart,
      title: "Solidarité",
      description: "Tisser des liens durables entre l'Afrique et l'Europe",
      image: solidarityImg,
      category: "solidarity" as const,
    },
    {
      icon: Globe,
      title: "Culture",
      description: "Valoriser et préserver les richesses culturelles africaines",
      image: cultureImg,
      category: "culture" as const,
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Soutenir l'innovation et l'entrepreneuriat",
      image: innovationImg,
      category: "innovation" as const,
    },
    {
      icon: Leaf,
      title: "Durabilité",
      description: "Promouvoir un développement respectueux de l'environnement",
      image: durabilityImg,
      category: "sustainability" as const,
    },
    {
      icon: Users,
      title: "Aide Sociale",
      description: "Accompagner les personnes en situation de vulnérabilité",
      image: aideSocialeImg,
      category: "social" as const,
    },
    {
      icon: BookOpen,
      title: "Formation",
      description: "Offrir des opportunités d'apprentissage et de développement",
      image: formationImg,
      category: "education" as const,
    },
    {
      icon: Briefcase,
      title: "Entrepreneuriat",
      description: "Encourager l'esprit d'entreprise et l'autonomisation",
      image: entrepreneuriatImg,
      category: "business" as const,
    },
    {
      icon: ChefHat,
      title: "Cuisine",
      description: "Promouvoir la gastronomie africaine et les produits bio",
      image: cuisineImg,
      category: "cuisine" as const,
    },
    {
      icon: Music,
      title: "Événements",
      description: "Organiser des rencontres culturelles et festives",
      image: evenementsImg,
      category: "events" as const,
    },
  ];

  return (
    <section className="py-20 bg-gradient-card relative overflow-hidden">
      <AnimatedParticles category="culture" count={12} />
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Nos Valeurs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Neuf piliers fondamentaux qui guident notre action quotidienne 
            pour bâtir un monde plus solidaire et inclusif
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-card hover:shadow-hover transition-luxury hover-card-3d bg-white border border-border/50"
              >
                <AnimatedParticles category={value.category} count={3} />
                
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={value.image}
                    alt={value.title}
                    className="w-full h-full object-cover transition-luxury group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-card group-hover:bg-accent group-hover:text-white transition-luxury">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-smooth">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>

                {/* Hover effect border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/30 rounded-xl transition-luxury pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;