import { useEffect, useState } from "react";
import { Heart, Star, Globe, Leaf, Users, BookOpen, Briefcase, ChefHat, Music } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  delay: number;
  icon: React.ReactNode;
}

interface AnimatedParticlesProps {
  category?: "solidarity" | "culture" | "innovation" | "sustainability" | "social" | "education" | "business" | "cuisine" | "events";
  count?: number;
  className?: string;
}

const getIconsByCategory = (category: string) => {
  const iconMap = {
    solidarity: [Heart, Users, Globe],
    culture: [Star, Music, Globe],
    innovation: [Star, Globe, Briefcase],
    sustainability: [Leaf, Globe, Star],
    social: [Users, Heart, Globe],
    education: [BookOpen, Star, Users],
    business: [Briefcase, Star, Globe],
    cuisine: [ChefHat, Leaf, Heart],
    events: [Music, Star, Users],
  };
  
  return iconMap[category as keyof typeof iconMap] || [Heart, Star, Globe];
};

const AnimatedParticles = ({ category = "solidarity", count = 6, className = "" }: AnimatedParticlesProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const icons = getIconsByCategory(category);
    const newParticles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const IconComponent = icons[Math.floor(Math.random() * icons.length)];
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 15,
        icon: <IconComponent className="w-4 h-4 text-accent/30" />,
      });
    }

    setParticles(newParticles);
  }, [category, count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-particle-drift opacity-40"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
          }}
        >
          {particle.icon}
        </div>
      ))}
    </div>
  );
};

export default AnimatedParticles;