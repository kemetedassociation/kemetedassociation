import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Shield, 
  ChefHat, 
  Music, 
  Users, 
  Calendar, 
  MapPin, 
  Target,
  TrendingUp,
  Heart,
  Globe,
  ArrowRight
} from "lucide-react";

const Projects = () => {
  const currentProjects = [
    {
      id: 1,
      title: "Kemeted Prison",
      description: "Programme d'accompagnement et de réinsertion pour les personnes détenues, avec formation professionnelle et soutien psychologique.",
      icon: Shield,
      status: "En cours",
      progress: 65,
      budget: "150,000€",
      beneficiaries: "150+",
      location: "France & Partenaires Africains",
      startDate: "Janvier 2025",
      details: [
        "Formation professionnelle adaptée",
        "Soutien psychologique individuel",
        "Ateliers de développement personnel",
        "Accompagnement à la réinsertion",
        "Partenariats avec le milieu carcéral"
      ],
      impact: "Réduction de 40% du taux de récidive"
    },
    {
      id: 2,
      title: "Saveurs Kemeted",
      description: "Promotion de la cuisine africaine bio et création d'une chaîne de valeur équitable du producteur au consommateur.",
      icon: ChefHat,
      status: "Lancement",
      progress: 30,
      budget: "80,000€",
      beneficiaries: "50+",
      location: "Afrique de l'Ouest & Europe",
      startDate: "Mars 2025",
      details: [
        "Partenariats avec producteurs bio",
        "Ateliers culinaires traditionnels",
        "Certification équitable",
        "Points de vente en Europe",
        "Formation des chef.fe.s"
      ],
      impact: "Revenus augmentés de 60% pour les producteurs"
    },
    {
      id: 3,
      title: "Forum Interculturel",
      description: "Série de forums et séminaires pour le dialogue entre communautés africaines et européennes.",
      icon: Music,
      status: "Planification",
      progress: 20,
      budget: "45,000€",
      beneficiaries: "1,000+",
      location: "Plusieurs villes européennes",
      startDate: "Juin 2025",
      details: [
        "Conférences thématiques",
        "Ateliers participatifs",
        "Spectacles culturels",
        "Expositions artistiques",
        "Tables rondes diplomatiques"
      ],
      impact: "Renforcement du dialogue interculturel"
    }
  ];

  const upcomingProjects = [
    {
      title: "Écoles Partenaires",
      description: "Jumelage d'écoles africaines et européennes pour des échanges éducatifs",
      icon: Target,
      timeline: "Septembre 2025"
    },
    {
      title: "Entrepreneuriat Féminin",
      description: "Programme de soutien aux femmes entrepreneures africaines",
      icon: TrendingUp,
      timeline: "Octobre 2025"
    },
    {
      title: "Festival Kemeted",
      description: "Grand festival annuel célébrant la diversité culturelle",
      icon: Music,
      timeline: "Décembre 2025"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours": return "bg-green-500";
      case "Lancement": return "bg-blue-500";
      case "Planification": return "bg-orange-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-16">
        {/* Hero section */}
        <section className="py-20 gradient-hero text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Nos Projets
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Des initiatives concrètes qui transforment la solidarité en impact 
                mesurable pour les communautés africaines et européennes
              </p>
            </div>
          </div>
        </section>

        {/* Impact overview */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">3</div>
                <div className="text-muted-foreground">Projets actifs</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">1,200+</div>
                <div className="text-muted-foreground">Bénéficiaires</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">8</div>
                <div className="text-muted-foreground">Pays impliqués</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">275K€</div>
                <div className="text-muted-foreground">Budget total</div>
              </div>
            </div>
          </div>
        </section>

        {/* Current projects */}
        <section className="py-20 gradient-card">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Projets en Cours
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Découvrez nos initiatives actuelles et leur impact concret 
                sur les communautés que nous servons
              </p>
            </div>

            <div className="space-y-12">
              {currentProjects.map((project) => {
                const Icon = project.icon;
                return (
                  <div
                    key={project.id}
                    className="bg-white rounded-2xl p-8 shadow-card hover:shadow-hover transition-luxury"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Main info */}
                      <div className="lg:col-span-2">
                        <div className="flex items-start space-x-6 mb-6">
                          <div className="w-16 h-16 gradient-accent rounded-xl flex items-center justify-center flex-shrink-0">
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-3">
                              <h3 className="text-2xl font-bold text-primary">
                                {project.title}
                              </h3>
                              <Badge className={`${getStatusColor(project.status)} text-white`}>
                                {project.status}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                              {project.description}
                            </p>
                            
                            {/* Progress */}
                            <div className="mb-4">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-primary">Progression</span>
                                <span className="text-sm text-muted-foreground">{project.progress}%</span>
                              </div>
                              <Progress value={project.progress} className="h-2" />
                            </div>
                          </div>
                        </div>

                        {/* Project details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-primary mb-3">Composantes du projet :</h4>
                            <ul className="space-y-2">
                              {project.details.map((detail, index) => (
                                <li key={index} className="flex items-start space-x-2">
                                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                                  <span className="text-muted-foreground text-sm">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-primary mb-3">Impact attendu :</h4>
                            <p className="text-accent font-medium">{project.impact}</p>
                          </div>
                        </div>
                      </div>

                      {/* Stats sidebar */}
                      <div className="bg-gradient-card rounded-xl p-6">
                        <h4 className="font-bold text-primary mb-6">Informations clés</h4>
                        
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <Calendar className="w-5 h-5 text-accent" />
                            <div>
                              <p className="text-sm text-muted-foreground">Début</p>
                              <p className="font-semibold">{project.startDate}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <MapPin className="w-5 h-5 text-accent" />
                            <div>
                              <p className="text-sm text-muted-foreground">Localisation</p>
                              <p className="font-semibold">{project.location}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Users className="w-5 h-5 text-accent" />
                            <div>
                              <p className="text-sm text-muted-foreground">Bénéficiaires</p>
                              <p className="font-semibold">{project.beneficiaries}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <TrendingUp className="w-5 h-5 text-accent" />
                            <div>
                              <p className="text-sm text-muted-foreground">Budget</p>
                              <p className="font-semibold">{project.budget}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Upcoming projects */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Projets à Venir
              </h2>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                Les prochaines initiatives qui élargiront notre impact 
                et renforceront notre mission de solidarité
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {upcomingProjects.map((project, index) => {
                const Icon = project.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/15 transition-luxury text-center"
                  >
                    <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">
                      {project.title}
                    </h3>
                    
                    <p className="text-primary-foreground/80 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="text-accent font-semibold">
                      Lancement : {project.timeline}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <p className="text-primary-foreground/80 mb-8 text-lg">
                Vous souhaitez contribuer à ces projets ou proposer une collaboration ?
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button asChild variant="hero" size="xl">
                  <Link to="/contact">
                    Nous contacter
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="donate" size="xl">
                  <Link to="/don">
                    <Heart className="w-5 h-5" />
                    Soutenir nos projets
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;