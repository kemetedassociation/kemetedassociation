import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedParticles from "@/components/AnimatedParticles";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  TreePine, 
  Users, 
  Globe, 
  BookOpen, 
  Briefcase,
  Heart,
  Music,
  ChefHat,
  Shield,
  ArrowRight,
  Target
} from "lucide-react";

const Actions = () => {
  const branches = [
    {
      icon: Users,
      title: "Solidarité & Inclusion",
      description: "Accompagnement des personnes en difficulté et programmes d'inclusion sociale",
      projects: ["Kemeted Prison", "Aide aux personnes vulnérables", "Insertion sociale"],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Globe,
      title: "Culture & Patrimoine",
      description: "Préservation et valorisation des cultures africaines et diasporiques",
      projects: ["Sports traditionnels", "Cuisine bio africaine", "Festivals culturels"],
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: BookOpen,
      title: "Éducation & Formation",
      description: "Développement de l'accès à l'éducation et aux formations professionnelles",
      projects: ["Ateliers éducatifs", "Formations secondaires", "Programmes de mentorat"],
      color: "from-green-500 to-green-600",
    },
    {
      icon: Shield,
      title: "Relations Internationales",
      description: "Création de partenariats durables entre l'Afrique et l'Europe",
      projects: ["Jumelages interculturels", "Partenariats ONG", "Échanges diplomatiques"],
      color: "from-orange-500 to-orange-600",
    },
  ];

  const concreteProjects = [
    {
      title: "Kemeted Prison",
      description: "Programme d'accompagnement et de réinsertion pour les personnes détenues, incluant formation professionnelle et soutien psychologique.",
      icon: Shield,
      status: "En cours",
      impact: "150+ personnes accompagnées",
    },
    {
      title: "Saveurs Kemeted",
      description: "Promotion de la cuisine africaine bio et des produits équitables, création d'une chaîne de valeur respectueuse.",
      icon: ChefHat,
      status: "Lancement prévu",
      impact: "50+ producteurs partenaires",
    },
    {
      title: "Forum & Séminaires",
      description: "Organisation d'événements de dialogue interculturel et de partage d'expériences entre communautés.",
      icon: Music,
      status: "Programmé",
      impact: "1000+ participants attendus",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-16">
        {/* Hero section */}
        <section className="py-20 gradient-hero text-white relative overflow-hidden">
          <AnimatedParticles category="solidarity" count={10} />
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Nos Actions Détaillées
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
                Une approche structurée en branches thématiques pour une solidarité 
                concrète et durable entre l'Afrique et l'Europe
              </p>
              
              {/* Tree metaphor intro */}
              <div className="flex items-center justify-center space-x-4 text-accent">
                <TreePine className="w-8 h-8" />
                <span className="text-lg">Structure en arbre de nos actions</span>
                <TreePine className="w-8 h-8" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission centrale - Tronc */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <div className="w-24 h-24 gradient-luxury rounded-full flex items-center justify-center mx-auto mb-8">
                <TreePine className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-primary mb-6">
                Mission Centrale - Le Tronc
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Au cœur de notre action : la <strong>solidarité</strong>, l'<strong>éducation</strong> 
                et la <strong>valorisation culturelle</strong>. Ces trois piliers forment le tronc 
                solide qui nourrit toutes nos branches d'activités.
              </p>
            </div>

            {/* Central mission pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              <div className="text-center">
                <div className="w-20 h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Solidarité</h3>
                <p className="text-muted-foreground">
                  Tisser des liens authentiques et durables entre les peuples, 
                  basés sur l'entraide et le respect mutuel.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Éducation</h3>
                <p className="text-muted-foreground">
                  Favoriser l'accès au savoir et aux compétences pour 
                  l'autonomisation et le développement personnel.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Valorisation</h3>
                <p className="text-muted-foreground">
                  Célébrer et préserver les richesses culturelles africaines 
                  pour les transmettre aux générations futures.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Branches principales */}
        <section className="py-20 gradient-card">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Nos Branches d'Action
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Quatre domaines d'intervention complémentaires qui découlent 
                de notre mission centrale et couvrent tous les aspects de notre engagement
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {branches.map((branch, index) => {
                const Icon = branch.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 shadow-card hover:shadow-hover transition-luxury hover-card-3d relative overflow-hidden"
                  >
                    <AnimatedParticles 
                      category={index === 0 ? "social" : index === 1 ? "culture" : index === 2 ? "education" : "solidarity"} 
                      count={3} 
                    />
                    
                    <div className="flex items-start space-x-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${branch.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-primary mb-3">
                          {branch.title}
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {branch.description}
                        </p>
                        
                        <div className="space-y-2">
                          <h4 className="font-semibold text-primary mb-3">Projets clés :</h4>
                          {branch.projects.map((project, projectIndex) => (
                            <div key={projectIndex} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-accent rounded-full" />
                              <span className="text-muted-foreground">{project}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projets concrets */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Projets Concrets
              </h2>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                Des initiatives tangibles qui transforment nos valeurs en actions 
                mesurables et impactantes sur le terrain
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {concreteProjects.map((project, index) => {
                const Icon = project.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/15 transition-luxury"
                  >
                    <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 text-center">
                      {project.title}
                    </h3>
                    
                    <p className="text-primary-foreground/80 mb-6 text-center leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-primary-foreground/70">Statut :</span>
                        <span className="text-accent font-semibold">{project.status}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-primary-foreground/70">Impact :</span>
                        <span className="text-primary-foreground font-semibold">{project.impact}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vision long terme */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-24 h-24 gradient-luxury rounded-full flex items-center justify-center mx-auto mb-8">
                <Target className="w-12 h-12 text-white" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Vision Long Terme
              </h2>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Devenir l'acteur pivot des relations Europe-Afrique, reconnu pour 
                son expertise, sa légitimité et son impact durable sur les communautés.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-card rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-primary mb-4">Objectifs 2030</h3>
                  <ul className="space-y-3 text-left">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">1000+ bénéficiaires directs annuels</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">50+ partenariats stratégiques</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">Présence dans 10 pays</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gradient-card rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-primary mb-4">Impact Recherché</h3>
                  <ul className="space-y-3 text-left">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">Transformation sociale mesurable</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">Modèle de solidarité reproductible</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">Leadership reconnu dans le secteur</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button asChild variant="luxury" size="xl">
                  <Link to="/projects">
                    Voir nos projets
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="donate" size="xl">
                  <Link to="/don">
                    <Heart className="w-5 h-5" />
                    Soutenir nos actions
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

export default Actions;