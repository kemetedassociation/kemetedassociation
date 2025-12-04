import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  Heart, 
  Shield, 
  Users, 
  Target, 
  TrendingUp,
  CreditCard,
  Building,
  Gift,
  FileText,
  Lock,
  CheckCircle,
  Euro
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Don = () => {
  const { toast } = useToast();
  const [donationAmount, setDonationAmount] = useState("");
  const [donationType, setDonationType] = useState("monthly");
  const [paymentMethod, setPaymentMethod] = useState("card");
  
  const predefinedAmounts = [
    { value: "10", label: "10€", description: "Aide d'urgence" },
    { value: "25", label: "25€", description: "Formation d'une personne" },
    { value: "50", label: "50€", description: "Kit éducatif complet" },
    { value: "100", label: "100€", description: "Soutien familial mensuel" },
    { value: "250", label: "250€", description: "Micro-projet local" },
    { value: "custom", label: "Autre", description: "Montant personnalisé" }
  ];

  const impactData = [
    {
      amount: "10€",
      impact: "Fournit des repas nutritifs pour 3 enfants pendant une semaine",
      icon: Heart
    },
    {
      amount: "25€",
      impact: "Finance une session de formation professionnelle pour un adulte",
      icon: Users
    },
    {
      amount: "50€",
      impact: "Équipe une salle de classe avec du matériel éducatif",
      icon: Target
    },
    {
      amount: "100€",
      impact: "Soutient une famille en difficulté pendant un mois",
      icon: Shield
    }
  ];

  const usageBreakdown = [
    { category: "Programmes d'aide directe", percentage: 75, color: "bg-green-500" },
    { category: "Éducation et formation", percentage: 15, color: "bg-blue-500" },
    { category: "Frais administratifs", percentage: 7, color: "bg-gray-400" },
    { category: "Communication", percentage: 3, color: "bg-orange-500" }
  ];

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Merci pour votre générosité !",
      description: "Votre don nous aide à continuer notre mission. Un reçu fiscal vous sera envoyé.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero section */}
        <section className="py-20 gradient-hero text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-24 h-24 gradient-accent rounded-full flex items-center justify-center mx-auto mb-8">
                <Heart className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Faire un Don
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Votre générosité transforme des vies. Ensemble, construisons 
                un avenir plus solidaire entre l'Afrique et l'Europe.
              </p>
            </div>
          </div>
        </section>

        {/* Impact section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-6">
                L'Impact de Votre Don
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Chaque euro compte et a un impact direct sur les communautés 
                que nous servons. Découvrez comment votre générosité fait la différence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {impactData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-hover transition-luxury">
                    <CardHeader>
                      <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl text-accent">{item.amount}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.impact}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Donation form */}
        <section className="py-20 gradient-card">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Form */}
                <div>
                  <h2 className="text-4xl font-bold text-primary mb-8">
                    Effectuer un Don
                  </h2>
                  
                  <form onSubmit={handleDonationSubmit} className="space-y-8">
                    {/* Donation type */}
                    <div>
                      <Label className="text-lg font-semibold mb-4 block">Type de don</Label>
                      <RadioGroup value={donationType} onValueChange={setDonationType}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="monthly" id="monthly" />
                          <Label htmlFor="monthly">Don mensuel (plus d'impact sur le long terme)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="one-time" id="one-time" />
                          <Label htmlFor="one-time">Don ponctuel</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Amount selection */}
                    <div>
                      <Label className="text-lg font-semibold mb-4 block">Montant du don</Label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                        {predefinedAmounts.map((amount) => (
                          <Card 
                            key={amount.value}
                            className={`cursor-pointer transition-luxury hover:shadow-card ${
                              donationAmount === amount.value ? 'ring-2 ring-accent border-accent' : ''
                            }`}
                            onClick={() => setDonationAmount(amount.value)}
                          >
                            <CardContent className="p-4 text-center">
                              <div className="text-xl font-bold text-primary mb-1">
                                {amount.label}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {amount.description}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      
                      {donationAmount === "custom" && (
                        <div className="flex items-center space-x-2">
                          <Euro className="w-5 h-5 text-muted-foreground" />
                          <Input
                            type="number"
                            placeholder="Montant personnalisé"
                            className="flex-1"
                            min="1"
                          />
                        </div>
                      )}
                    </div>

                    {/* Payment method */}
                    <div>
                      <Label className="text-lg font-semibold mb-4 block">Mode de paiement</Label>
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex items-center space-x-2">
                            <CreditCard className="w-5 h-5" />
                            <span>Carte bancaire</span>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="transfer" id="transfer" />
                          <Label htmlFor="transfer" className="flex items-center space-x-2">
                            <Building className="w-5 h-5" />
                            <span>Virement bancaire</span>
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Personal info */}
                    <div className="space-y-4">
                      <Label className="text-lg font-semibold">Informations personnelles</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">Prénom *</Label>
                          <Input id="firstName" required className="mt-1" />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Nom *</Label>
                          <Input id="lastName" required className="mt-1" />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" required className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="address">Adresse (pour le reçu fiscal)</Label>
                        <Textarea id="address" className="mt-1" />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <Label htmlFor="message">Message (optionnel)</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Laissez-nous un message d'encouragement ou précisez l'usage souhaité de votre don"
                        className="mt-1"
                      />
                    </div>

                    <Button asChild variant="donate" size="xl" className="w-full">
                      <a href="https://buy.stripe.com/3cI4gr6hs77d9GcdJS8N201" target="_blank" rel="noopener noreferrer">
                        <Heart className="w-5 h-5" />
                        Finaliser le don
                      </a>
                    </Button>
                  </form>
                </div>

                {/* Sidebar info */}
                <div className="space-y-8">
                  {/* Security */}
                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <Lock className="w-6 h-6 text-green-600" />
                        <span>Paiement Sécurisé</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Cryptage SSL 256 bits</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Données protégées</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Reçu fiscal automatique</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Tax benefits */}
                  <Card className="bg-primary text-primary-foreground">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <FileText className="w-6 h-6 text-accent" />
                        <span>Avantage Fiscal</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-primary-foreground/90 mb-4">
                        Votre don à Kemeted & Association est déductible fiscalement.
                      </p>
                      <div className="bg-white/10 rounded-lg p-4">
                        <div className="text-2xl font-bold text-accent mb-2">66%</div>
                        <div className="text-sm text-primary-foreground/80">
                          de réduction d'impôt sur le revenu dans la limite de 20% du revenu imposable
                        </div>
                      </div>
                      <p className="text-sm text-primary-foreground/80 mt-4">
                        Exemple : un don de 100€ ne vous coûte réellement que 34€
                      </p>
                    </CardContent>
                  </Card>

                  {/* Fund usage */}
                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <TrendingUp className="w-6 h-6 text-accent" />
                        <span>Utilisation des Fonds</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {usageBreakdown.map((item, index) => (
                          <div key={index}>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium">{item.category}</span>
                              <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${item.color}`}
                                style={{ width: `${item.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground mt-4">
                        Nous nous engageons à une transparence totale sur l'utilisation de vos dons.
                      </p>
                    </CardContent>
                  </Card>

                  {/* Other ways to help */}
                  <Card className="bg-gradient-card">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <Gift className="w-6 h-6 text-accent" />
                        <span>Autres Façons d'Aider</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <Users className="w-5 h-5 text-accent mt-0.5" />
                        <div>
                          <h4 className="font-semibold">Bénévolat</h4>
                          <p className="text-sm text-muted-foreground">Donnez de votre temps</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Target className="w-5 h-5 text-accent mt-0.5" />
                        <div>
                          <h4 className="font-semibold">Parrainage</h4>
                          <p className="text-sm text-muted-foreground">Soutenez un projet spécifique</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <TrendingUp className="w-5 h-5 text-accent mt-0.5" />
                        <div>
                          <h4 className="font-semibold">Partenariat</h4>
                          <p className="text-sm text-muted-foreground">Collaboration entreprise</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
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

export default Don;
