import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getArtistById } from "@/data/artists";
import { ArrowLeft, ShoppingCart } from "lucide-react";

const ArtistPage = () => {
  const { artistId } = useParams<{ artistId: string }>();
  const artist = artistId ? getArtistById(artistId) : null;

  if (!artist) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Artiste non trouvé</h1>
          <Link to="/boutique">
            <Button>Retour à la boutique</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-16">
        {/* Artist Hero */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <Button variant="outline" asChild className="mb-6">
              <Link to={`/boutique/${artist.category}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à la catégorie
              </Link>
            </Button>
            
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="aspect-square overflow-hidden rounded-lg shadow-xl">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div>
                <Badge className="mb-4" variant="secondary">
                  {artist.subcategory}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {artist.name}
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  {artist.bio}
                </p>
                
                <div className="bg-card p-6 rounded-lg border">
                  <h2 className="text-2xl font-semibold mb-4">Son Histoire</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {artist.story}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Artworks */}
        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold mb-8">
              Ses Œuvres ({artist.artworks.length})
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {artist.artworks.map((artwork) => (
                <Card key={artwork.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{artwork.title}</span>
                      {artwork.available && (
                        <Badge variant="default">Disponible</Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {artwork.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">
                        {(artwork.price / 100).toFixed(2)} €
                      </span>
                      <Button asChild>
                        <Link to={`/artwork/${artist.id}/${artwork.id}`}>
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Acheter
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ArtistPage;
