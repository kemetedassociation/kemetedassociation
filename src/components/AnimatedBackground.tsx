import { useEffect, useState } from "react";
import businessPartnership from "@/assets/animation/business-partnership.jpg";
import economicBridge from "@/assets/animation/economic-bridge.jpg";
import innovationStartup from "@/assets/animation/innovation-startup.jpg";
import globalNetwork from "@/assets/animation/global-network.jpg";
import businessSummit from "@/assets/animation/business-summit.jpg";

const AnimatedBackground = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const images = [
    {
      src: businessPartnership,
      title: "Partenariats Entrepreneuriaux",
      description: "Connecter les entrepreneurs africains et européens"
    },
    {
      src: economicBridge,
      title: "Pont Économique",
      description: "Créer des ponts commerciaux durables"
    },
    {
      src: innovationStartup,
      title: "Innovation & Startups",
      description: "Soutenir l'écosystème entrepreneurial"
    },
    {
      src: globalNetwork,
      title: "Réseau Global",
      description: "Développer les échanges internationaux"
    },
    {
      src: businessSummit,
      title: "Coopération Économique",
      description: "Favoriser la collaboration intercontinentale"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentImage 
              ? "opacity-100 scale-100" 
              : "opacity-0 scale-105"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center animate-slow-pan"
            style={{
              backgroundImage: `url(${image.src})`,
              filter: "brightness(0.4) contrast(1.1)"
            }}
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-accent/40" />
          
          {/* Animation overlay effects */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-accent/20 rounded-full animate-float-1" />
            <div className="absolute top-3/4 right-1/3 w-24 h-24 border border-accent/30 rounded-full animate-float-2" />
            <div className="absolute bottom-1/4 left-1/2 w-40 h-40 border border-accent/15 rounded-full animate-float-3" />
          </div>
          
          {/* Content overlay */}
          <div className={`absolute bottom-20 left-8 text-white transition-all duration-700 ${
            index === currentImage 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-8"
          }`}>
            <h3 className="text-2xl font-bold mb-2 text-accent">
              {image.title}
            </h3>
            <p className="text-white/90 max-w-md">
              {image.description}
            </p>
          </div>
        </div>
      ))}
      
      {/* Progress indicators */}
      <div className="absolute bottom-8 right-8 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentImage 
                ? "bg-accent scale-125" 
                : "bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedBackground;