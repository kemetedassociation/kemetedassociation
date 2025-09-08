import { ArrowRight, Users, Globe, Heart, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedParticles from "./AnimatedParticles";
import AnimatedBackground from "./AnimatedBackground";

const Hero = () => {
  const stats = [
    { icon: Users, label: "Membres actifs", value: "250+" },
    { icon: Globe, label: "Projets réalisés", value: "45" },
    { icon: Heart, label: "Vies impactées", value: "2,000+" },
    { icon: Award, label: "Années d'expérience", value: "Active" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background */}
      <AnimatedBackground />
      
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
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Kemeted
            <span className="block text-accent font-light">& Association</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Bâtir des ponts entre l'Afrique et l'Europe à travers la 
            <span className="text-accent font-semibold"> solidarité</span>, 
            l'<span className="text-accent font-semibold">éducation</span> et la 
            <span className="text-accent font-semibold"> valorisation culturelle</span>
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button asChild variant="hero" size="xl">
            <Link to="/actions">
              Découvrir nos actions
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild variant="donate" size="xl">
            <Link to="/don">
              <Heart className="w-5 h-5" />
              Soutenir la cause
            </Link>
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center group">
                <div className="mb-4 mx-auto w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 group-hover:border-accent/50 transition-luxury group-hover:scale-110">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mission statement */}
        <div className="mt-16 max-w-2xl mx-auto">
          <p className="text-white/70 text-lg italic">
            "Créée le 14 juin 2025, notre association œuvre pour une solidarité 
            authentique et durable entre les peuples africains et européens."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;