import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { getArtistById, getArtworkById } from "@/data/artists";
import { ArrowLeft, ShoppingCart, Truck, Shield, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ArtworkPage = () => {
  const { artistId, artworkId } = useParams<{ artistId: string; artworkId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const artist = artistId ? getArtistById(artistId) : null;
  const artwork = artistId && artworkId ? getArtworkById(artistId, artworkId) : null;

  const [quantity] = useState(1);

  const handlePurchase = async () => {
    if (!artwork) return;

    setLoading(true);
    
    try {
      // TODO: Intégrer Stripe Checkout
      // Pour l'instant, simulation
      toast({
        title: "Redirection vers le paiement...",
        description: "Vous allez être redirigé vers la page de paiement sécurisé Stripe.",
      });
      
      // Simulation de redirection Stripe
      setTimeout(() => {
        toast({
          title: "Fonctionnalité en cours de développement",
          description: "L'intégration Stripe sera bientôt disponible.",
        });
        setLoading(false);
      }, 2000);
      
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la préparation du paiement.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  if (!artist || !artwork) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Œuvre non trouvée</h1>
          <Button asChild>
            <Link to="/boutique">Retour à la boutique</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const totalPrice = (artwork.price * quantity) / 100;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main id="contenu" tabIndex={-1} className="pt-16">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <Button variant="outline" asChild className="mb-6">
            <Link to={`/artist/${artistId}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux œuvres de {artist.name}
            </Link>
          </Button>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Image */}
            <div>
              <div className="aspect-square overflow-hidden rounded-lg shadow-2xl mb-4">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Features */}
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-4">
                    <Truck className="h-6 w-6 text-primary mb-2" />
                    <p className="text-xs text-center text-muted-foreground">
                      Livraison Europe
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-4">
                    <Shield className="h-6 w-6 text-primary mb-2" />
                    <p className="text-xs text-center text-muted-foreground">
                      Paiement sécurisé
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-4">
                    <Heart className="h-6 w-6 text-primary mb-2" />
                    <p className="text-xs text-center text-muted-foreground">
                      Commerce équitable
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Purchase Info */}
            <div>
              <Badge className="mb-4" variant="secondary">
                {artist.subcategory}
              </Badge>
              <h1 className="text-4xl font-bold mb-2">
                {artwork.title}
              </h1>
              <Link 
                to={`/artist/${artistId}`}
                className="text-lg text-primary hover:underline mb-4 inline-block"
              >
                Par {artist.name}
              </Link>

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-5xl font-bold text-primary">
                  {(artwork.price / 100).toFixed(2)} €
                </span>
                {artwork.available ? (
                  <Badge variant="default">Disponible</Badge>
                ) : (
                  <Badge variant="secondary">Épuisé</Badge>
                )}
              </div>

              <Separator className="my-6" />

              <div className="space-y-4 mb-6">
                <h3 className="font-semibold text-lg">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {artwork.description}
                </p>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4 mb-6">
                <h3 className="font-semibold text-lg">À propos de l'artiste</h3>
                <p className="text-muted-foreground">
                  {artist.bio}
                </p>
                <Button variant="outline" asChild>
                  <Link to={`/artist/${artistId}`}>
                    Voir toutes ses œuvres
                  </Link>
                </Button>
              </div>

              <Separator className="my-6" />

              {/* Purchase Form */}
              <Card className="bg-muted/50">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-lg">
                      <span className="font-semibold">Total</span>
                      <span className="text-2xl font-bold text-primary">
                        {totalPrice.toFixed(2)} €
                      </span>
                    </div>
                    
                    <Button 
                      size="lg" 
                      className="w-full"
                      disabled={!artwork.available || loading}
                      onClick={handlePurchase}
                    >
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      {loading ? "Chargement..." : "Procéder au paiement"}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Paiement sécurisé par Stripe. Votre achat soutient directement l'artiste
                      et nos actions humanitaires.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Impact Message */}
              <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                <h4 className="font-semibold mb-2 flex items-center">
                  <Heart className="h-4 w-4 mr-2 text-accent" />
                  Impact de votre achat
                </h4>
                <p className="text-sm text-muted-foreground">
                  75% du prix revient directement à l'artiste. Les 25% restants financent
                  nos programmes de solidarité et de formation en Afrique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ArtworkPage;
