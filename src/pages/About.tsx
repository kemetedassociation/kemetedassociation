import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Users, Target, Award, Globe } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero section */}
        <section className="py-20 gradient-hero text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                À Propos de Kemeted & Association
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Une association humanitaire engagée pour la solidarité, l'éducation 
                et la valorisation des cultures africaines et diasporiques
              </p>
            </div>
          </div>
        </section>

        {/* Creation info */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <h2 className="text-4xl font-bold text-primary mb-6">
                  Notre Histoire
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Création</h3>
                      <p className="text-muted-foreground">
                        Kemeted & Association a été officiellement créée le <strong>14 juin 2025</strong>, 
                        marquant le début d'une aventure dédiée à la solidarité intercontinentale.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Siège Social</h3>
                      <p className="text-muted-foreground">
                        Notre siège social est situé au <strong>4 rue Xavier Marmier</strong>, 
                        un lieu symbolique qui reflète notre engagement européen.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Statut Juridique</h3>
                      <p className="text-muted-foreground">
                        Association loi 1901 reconnue d'intérêt général, avec les numéros 
                        d'identification : <strong>RNA, SIREN, JOAFE</strong> en cours d'attribution.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-luxury">
                  <div className="w-full h-full gradient-luxury flex items-center justify-center">
                    <div className="text-center text-white">
                      <Globe className="w-24 h-24 mx-auto mb-4 opacity-80" />
                      <h3 className="text-2xl font-bold">Solidarité</h3>
                      <p className="text-lg opacity-90">Afrique - Europe</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Objectives */}
        <section className="py-20 gradient-card">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Mission & Objectifs
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Notre raison d'être et les objectifs qui guident notre action quotidienne
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-card hover:shadow-hover transition-luxury">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4 text-center">
                  Solidarité Interculturelle
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Créer des ponts durables entre les communautés africaines et européennes 
                  à travers l'échange, le partage et l'entraide mutuelle.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-card hover:shadow-hover transition-luxury">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4 text-center">
                  Éducation & Formation
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Développer l'accès à l'éducation et aux formations professionnelles 
                  pour favoriser l'autonomisation et l'insertion sociale.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-card hover:shadow-hover transition-luxury">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4 text-center">
                  Valorisation Culturelle
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Promouvoir et préserver les richesses culturelles africaines 
                  tout en facilitant leur rayonnement en Europe.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-primary mb-6">
                  Informations de Contact
                </h2>
                <p className="text-xl text-muted-foreground">
                  Pour nous contacter ou en savoir plus sur nos activités
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-4">Coordonnées</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Adresse</p>
                          <p className="text-muted-foreground">4 rue Xavier Marmier</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Email</p>
                          <a 
                            href="mailto:kemeted.association@gmail.com" 
                            className="text-accent hover:underline"
                          >
                            kemeted.association@gmail.com
                          </a>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Téléphone</p>
                          <a 
                            href="tel:0758715276" 
                            className="text-accent hover:underline"
                          >
                            07 58 71 52 76
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-card rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-primary mb-6">Nos Engagements</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 gradient-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <span className="text-muted-foreground">
                        Transparence totale dans la gestion des fonds
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 gradient-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <span className="text-muted-foreground">
                        Respect des cultures et traditions
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 gradient-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <span className="text-muted-foreground">
                        Partenariats équitables et durables
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 gradient-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <span className="text-muted-foreground">
                        Impact mesurable et reporté
                      </span>
                    </li>
                  </ul>
                </div>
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