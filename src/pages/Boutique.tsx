import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  ShoppingBag, 
  Package, 
  Heart, 
  Star,
  Truck,
  Shield,
  Globe,
  Mail,
  ChefHat,
  Shirt,
  Palette,
  Music
} from "lucide-react";

const Boutique = () => {
  const categories = [
    {
      icon: ChefHat,
      title: "Gastronomie",
      description: "Épices, thés et produits culinaires africains bio",
      color: "from-orange-500 to-red-500",
      items: "15+ produits"
    },
    {
      icon: Shirt,
      title: "Mode & Textile",
      description: "Vêtements et accessoires traditionnels africains",
      color: "from-purple-500 to-pink-500",
      items: "25+ articles"
    },
    {
      icon: Palette,
      title: "Artisanat",
      description: "Objets d'art et décoration authentiques",
      color: "from-green-500 to-blue-500",
      items: "30+ créations"
    },
    {
      icon: Music,
      title: "Culture",
      description: "Livres, musiques et supports éducatifs",
      color: "from-blue-500 to-indigo-500",
      items: "20+ supports"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Commerce Équitable",
      description: "Tous nos produits respectent les principes du commerce équitable"
    },
    {
      icon: Globe,
      title: "Direct Producteurs",
      description: "Achat direct auprès des artisans et producteurs africains"
    },
    {
      icon: Truck,
      title: "Livraison Europe",
      description: "Expédition rapide et sécurisée dans toute l'Europe"
    },
    {
      icon: Heart,
      title: "Impact Social",
      description: "Chaque achat soutient nos programmes de solidarité"
    }
  ];

  const comingSoonProducts = [
    {
      name: "Épices Kemeted Bio",
      description: "Mélange d'épices traditionnelles certifiées bio",
      price: "À partir de 12€",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Tissu Wax Premium",
      description: "Tissus africains authentiques pour créateurs",
      price: "À partir de 25€",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Sculpture Artisanale",
      description: "Œuvres d'art africaines sculptées à la main",
      price: "À partir de 45€",
      image: "/api/placeholder/300/300"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-16">
        {/* Hero section */}
        <section className="py-20 gradient-hero text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-24 h-24 gradient-accent rounded-full flex items-center justify-center mx-auto mb-8">
                <ShoppingBag className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Boutique Kemeted
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
                Découvrez l'authenticité africaine à travers notre sélection 
                de produits artisanaux et gastronomiques équitables
              </p>
              <Badge className="bg-accent text-white text-lg px-6 py-2">
                Ouverture prochaine - Printemps 2025
              </Badge>
            </div>
          </div>
        </section>

        {/* Categories preview */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Nos Catégories
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Une sélection soigneuse de produits authentiques qui célèbrent 
                la richesse culturelle africaine tout en soutenant les communautés locales
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.map((category, index) => {
                const Icon = category.icon;
                const categorySlug = category.title.toLowerCase().replace(' & ', '-').replace(/ /g, '-');
                return (
                  <Link key={index} to={`/boutique/${categorySlug}`}>
                    <Card className="hover:shadow-hover transition-luxury hover-card-3d cursor-pointer h-full">
                      <CardHeader className="text-center">
                        <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <CardTitle className="text-xl">{category.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {category.description}
                        </p>
                        <Badge variant="outline" className="text-accent border-accent mb-4">
                          {category.items}
                        </Badge>
                        <Button className="w-full" variant="default">
                          Découvrir
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 gradient-card">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-6">
                Nos Engagements
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Plus qu'une boutique, un engagement pour un commerce 
                responsable et solidaire
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Coming soon products */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-6">
                Aperçu de nos Produits
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Un avant-goût de ce qui vous attend dans notre boutique
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {comingSoonProducts.map((product, index) => (
                <Card key={index} className="hover:shadow-hover transition-luxury">
                  <div className="aspect-square bg-gradient-card rounded-t-lg flex items-center justify-center">
                    <div className="text-center">
                      <Package className="w-16 h-16 text-accent mx-auto mb-4" />
                      <p className="text-muted-foreground">Image à venir</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-accent">
                        {product.price}
                      </span>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter signup */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-20 h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-8">
                <Mail className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-4xl font-bold mb-6">
                Soyez les Premiers Informés
              </h2>
              
              <p className="text-xl text-primary-foreground/90 mb-12 leading-relaxed">
                Inscrivez-vous à notre newsletter pour être alerté du lancement 
                de la boutique et bénéficier d'offres exclusives
              </p>

              <div className="max-w-md mx-auto mb-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="flex-1 px-4 py-3 rounded-lg text-primary border border-white/20 bg-white/10 placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <Button variant="donate" size="lg">
                    S'inscrire
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button asChild variant="hero" size="lg">
                  <Link to="/contact">
                    Nous contacter
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                  <Link to="/about">
                    En savoir plus
                  </Link>
                </Button>
              </div>

              <p className="text-primary-foreground/70 text-sm mt-8">
                * Lancement prévu printemps 2025. Restez connectés !
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Boutique;