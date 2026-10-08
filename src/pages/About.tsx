import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Target, 
  Award, 
  Globe,
  ArrowRight,
  Heart,
  CheckCircle,
  Milestone
} from "lucide-react";

const About = () => {
  const timeline = [
    { year: "Mai 2025", event: "Assemblée générale constitutive à Besançon", status: "completed" },
    { year: "Juin 2025", event: "Déclaration en préfecture le 14 juin, publication au Journal officiel le 24 juin", status: "completed" },
    { year: "2026", event: "Lancement en ligne de Kemeted Saveur, nos jus naturels", status: "completed" },
    { year: "Sept. 2026", event: "Installation dans nos bureaux, 3 rue Granvelle", status: "completed" },
    { year: "Oct. 2026", event: "Kemeted Museum et registre numérique des œuvres", status: "current" },
    { year: "2030", event: "Plateforme panafricaine reconnue", status: "future" },
  ];

  const missions = [
    "Soutenir les populations vulnérables par l'autonomie économique",
    "Promouvoir la culture africaine dans toute sa diversité",
    "Accompagner les femmes dans l'entrepreneuriat",
    "Aider les artistes à accéder à des opportunités",
    "Développer des projets technologiques innovants",
    "Créer des ponts entre l'Europe et l'Afrique",
  ];

  const team = [
    {
      name: "Foundiougne DIAGNE",
      role: "Fondateur & Coordinateur Général",
      bio: "Passionné par le développement communautaire et l'innovation sociale, il porte la vision panafricaine de Kemeted depuis sa création."
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-16">
        {/* Hero section */}
        <section className="py-20 gradient-hero text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 african-pattern opacity-20" />
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 font-display">
                Qui Sommes-Nous ?
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/85 leading-relaxed">
                Une organisation à vocation sociale, culturelle et économique 
                connectant l'Afrique et l'Europe
              </p>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-6 font-display">
                Notre Histoire
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Une aventure dédiée à la solidarité intercontinentale
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent/30" />
                
                {timeline.map((item, index) => (
                  <div key={index} className="relative flex items-start gap-6 mb-8 last:mb-0">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                      item.status === 'completed' ? 'gradient-accent' :
                      item.status === 'current' ? 'gradient-emerald' :
                      'bg-muted'
                    }`}>
                      {item.status === 'completed' ? (
                        <CheckCircle className="w-8 h-8 text-primary-foreground" />
                      ) : item.status === 'current' ? (
                        <Milestone className="w-8 h-8 text-primary-foreground" />
                      ) : (
                        <Target className="w-8 h-8 text-muted-foreground" />
                      )}
                    </div>
                    <div className="pt-3">
                      <div className="text-2xl font-bold text-accent mb-2">{item.year}</div>
                      <p className={`text-lg ${item.status === 'future' ? 'text-muted-foreground italic' : 'text-foreground'}`}>
                        {item.event}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Creation info */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-primary mb-8 font-display">
                  Notre Identité
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Création</h3>
                      <p className="text-muted-foreground">
                        Kemeted & Association a été officiellement créée le <strong className="text-accent">14 juin 2025</strong>, 
                        marquant le début d'une aventure dédiée à la solidarité intercontinentale.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Nos bureaux</h3>
                      <p className="text-muted-foreground">
                        <strong>3 rue Granvelle, 25000 Besançon</strong><br />
                        Avec une présence active au <strong>Sénégal, Dakar</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Statut Juridique</h3>
                      <p className="text-muted-foreground">
                        Association loi 1901 reconnue d'intérêt général
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-luxury bg-gradient-to-br from-accent/10 to-emerald/10 flex items-center justify-center">
                  <img
                    src="/lovable-uploads/57aa6a09-51bc-43f8-bb0d-d9b46c40ebfa.png"
                    alt="Kemeted Association Logo"
                    className="w-2/3 h-2/3 object-contain"
                  />
                </div>
                <div className="absolute -top-8 -right-8 w-32 h-32 gradient-accent rounded-full opacity-20 animate-float-1" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 gradient-emerald rounded-full opacity-30 animate-float-2" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-display">
                Notre Mission
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Une vision ambitieuse pour un impact concret
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {missions.map((mission, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-card hover:shadow-hover transition-luxury"
                  >
                    <div className="w-8 h-8 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <p className="text-foreground leading-relaxed">{mission}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-6 font-display">
                Notre Équipe
              </h2>
              <p className="text-xl text-muted-foreground">
                Les visages derrière Kemeted
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 shadow-card text-center"
                >
                  <div className="w-24 h-24 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-12 h-12 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{member.name}</h3>
                  <div className="text-accent font-medium mb-4">{member.role}</div>
                  <p className="text-muted-foreground">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-primary mb-6 font-display">
                  Contactez-Nous
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center p-6 bg-card rounded-xl shadow-card">
                  <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary mb-2">Adresse</h3>
                  <p className="text-muted-foreground">3 rue Granvelle<br />25000 Besançon</p>
                </div>

                <div className="text-center p-6 bg-card rounded-xl shadow-card">
                  <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary mb-2">Email</h3>
                  <a href="mailto:kemeted.association@gmail.com" className="text-accent hover:underline">
                    kemeted.association@gmail.com
                  </a>
                </div>

                <div className="text-center p-6 bg-card rounded-xl shadow-card">
                  <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary mb-2">Téléphone</h3>
                  <a href="tel:0758715276" className="text-accent hover:underline">
                    07 58 71 52 76
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild variant="donate" size="lg">
                  <a href="https://buy.stripe.com/3cI4gr6hs77d9GcdJS8N201" target="_blank" rel="noopener noreferrer">
                    <Heart className="w-5 h-5" />
                    Faire un don
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">
                    Nous contacter
                    <ArrowRight className="w-5 h-5" />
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

export default About;
