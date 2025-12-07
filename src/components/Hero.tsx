import { ArrowRight, Users, Globe, Heart, Award, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedParticles from "./AnimatedParticles";
import AnimatedBackground from "./AnimatedBackground";

const Hero = () => {
  const stats = [
    { icon: Sparkles, label: "Pôles stratégiques", value: "5" },
    { icon: Users, label: "Artistes accompagnés", value: "200+" },
    { icon: Globe, label: "Pays", value: "2" },
    { icon: Heart, label: "Impact solidaire", value: "100%" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background */}
      <AnimatedBackground />
      
      {/* African pattern overlay */}
      <div className="absolute inset-0 african-pattern opacity-30" />
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-accent/30 rounded-full animate-float-1" />
        <div className="absolute top-40 right-32 w-24 h-24 border border-accent/20 rounded-full animate-float-2" />
        <div className="absolute bottom-32 left-1/3 w-40 h-40 border border-accent/25 rounded-full animate-float-3" />
      </div>

      <AnimatedParticles category="solidarity" count={8} />

      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center mt-8">
        {/* Main heading */}
        <div className="mb-8 animate-image-reveal">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight font-display">
            Unir les Talents.
            <span className="block text-gradient-gold">Transformer l'Avenir.</span>
            <span className="block text-primary-foreground/90 text-4xl md:text-5xl mt-2">Élever les Communautés.</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/85 max-w-4xl mx-auto leading-relaxed">
            <span className="text-accent font-semibold">Kemeted & Association</span> : Plateforme panafricaine 
            d'innovation, de solidarité et de culture reliant l'Afrique et l'Europe
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button asChild variant="hero" size="xl">
            <Link to="/actions">
              Découvrir nos pôles
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="xl" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
            <Link to="/contact">
              Devenir partenaire
              <Users className="w-5 h-5" />
            </Link>
          </Button>
        </div>

        {/* Statistics with count-up animation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className="text-center group animate-count-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="mb-4 mx-auto w-16 h-16 bg-primary-foreground/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-primary-foreground/20 group-hover:border-accent/50 transition-luxury group-hover:scale-110">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/75 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Vision statement */}
        <div className="mt-16 max-w-3xl mx-auto">
          <p className="text-primary-foreground/70 text-lg italic border-l-4 border-accent pl-6 text-left">
            "Kemeted crée des passerelles entre innovation et traditions africaines, 
            entre Europe et Afrique, entre culture et technologie. Notre mission : 
            élever, former, équiper et connecter les communautés."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
