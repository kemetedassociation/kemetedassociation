import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { subcategories, getArtistsBySubcategory } from "@/data/artists";
import { ArrowLeft, ChefHat, Shirt, Palette, Music } from "lucide-react";
import { useState } from "react";

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  const categoryConfig: Record<string, {
    title: string;
    icon: any;
    gradient: string;
    description: string;
    dataKey: string;
  }> = {
    gastronomie: {
      title: "Gastronomie",
      icon: ChefHat,
      gradient: "from-orange-500 to-red-500",
      description: "Découvrez les saveurs authentiques d'Afrique",
      dataKey: "gastronomie"
    },
    "mode-textile": {
      title: "Mode & Textile",
      icon: Shirt,
      gradient: "from-purple-500 to-pink-500",
      description: "Élégance et tradition africaine",
      dataKey: "mode"
    },
    artisanat: {
      title: "Artisanat",
      icon: Palette,
      gradient: "from-green-500 to-blue-500",
      description: "L'art africain authentique",
      dataKey: "artisanat"
    },
    culture: {
      title: "Culture",
      icon: Music,
      gradient: "from-blue-500 to-indigo-500",
      description: "La richesse culturelle africaine",
      dataKey: "culture"
    }
  };

  if (!category || !(category in categoryConfig)) {
    return <div>Catégorie non trouvée</div>;
  }

  const config = categoryConfig[category];
  const Icon = config.icon;
  const dataKey = config.dataKey;
  const subs = subcategories[dataKey as keyof typeof subcategories] || [];

  const filteredArtists = selectedSubcategory
    ? getArtistsBySubcategory(dataKey, selectedSubcategory)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-16">
        {/* Hero Section */}
        <section className={`py-20 bg-gradient-to-r ${config.gradient} text-white`}>
          <div className="container mx-auto px-4 lg:px-8">
            <Link to="/boutique">
              <Button variant="outline" className="mb-6 bg-white/10 border-white/20 text-white hover:bg-white/20">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à la boutique
              </Button>
            </Link>
            <div className="max-w-4xl">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Icon className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                {config.title}
              </h1>
              <p className="text-xl text-white/90">
                {config.description}
              </p>
            </div>
          </div>
        </section>

        {/* Subcategories */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Choisissez une catégorie
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {subs.map((sub) => (
                <Card
                  key={sub.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedSubcategory === sub.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedSubcategory(sub.id)}
                >
                  <CardHeader>
                    <div className="text-4xl mb-2">{sub.icon}</div>
                    <CardTitle>{sub.name}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Artists Section */}
        {selectedSubcategory && (
          <section className="py-16">
            <div className="container mx-auto px-4 lg:px-8">
              <h2 className="text-3xl font-bold mb-8">
                Nos Artistes - {subs.find(s => s.id === selectedSubcategory)?.name}
              </h2>
              {filteredArtists.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    Aucun artiste disponible pour le moment dans cette catégorie.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArtists.map((artist) => (
                    <Link key={artist.id} to={`/artist/${artist.id}`}>
                      <Card className="hover:shadow-xl transition-shadow">
                        <div className="aspect-square overflow-hidden rounded-t-lg">
                          <img
                            src={artist.image}
                            alt={artist.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform"
                          />
                        </div>
                        <CardHeader>
                          <CardTitle className="flex items-center justify-between">
                            {artist.name}
                            <Badge variant="secondary">
                              {artist.artworks.length} œuvre{artist.artworks.length > 1 ? "s" : ""}
                            </Badge>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground line-clamp-2">
                            {artist.bio}
                          </p>
                          <Button className="w-full mt-4" variant="outline">
                            Découvrir ses œuvres
                          </Button>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
