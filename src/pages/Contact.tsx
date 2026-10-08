import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Users, 
  Heart,
  MessageSquare,
  Send
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    type: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      type: ""
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "kemeted.association@gmail.com",
      link: "mailto:kemeted.association@gmail.com",
      description: "Pour toute demande d'information"
    },
    {
      icon: Phone,
      title: "Téléphone",
      value: "07 58 71 52 76",
      link: "tel:0758715276",
      description: "Du lundi au vendredi, 9h-18h"
    },
    {
      icon: MapPin,
      title: "Adresse",
      value: "Le iOiO, 3 rue Granvelle",
      link: "https://www.google.com/maps/search/?api=1&query=3+rue+Granvelle+25000+Besan%C3%A7on",
      description: "25000 Besançon, bureaux de l'association"
    },
    {
      icon: Clock,
      title: "Disponibilité",
      value: "Lun-Ven 9h-18h",
      link: "#",
      description: "Réponse sous 24h ouvrées"
    }
  ];

  const contactReasons = [
    { value: "partnership", label: "Partenariat" },
    { value: "volunteer", label: "Bénévolat" },
    { value: "donation", label: "Don / Financement" },
    { value: "project", label: "Proposition de projet" },
    { value: "press", label: "Presse / Média" },
    { value: "info", label: "Demande d'information" },
    { value: "other", label: "Autre" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero section */}
        <section className="py-20 gradient-hero text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Contactez-Nous
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Ensemble, construisons un avenir plus solidaire. 
                Partagez vos idées, vos questions et vos projets avec nous.
              </p>
            </div>
          </div>
        </section>

        {/* Contact information */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-hover transition-luxury">
                    <CardHeader>
                      <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{info.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {info.link !== "#" ? (
                        <a 
                          href={info.link}
                          className="text-accent hover:underline font-semibold block mb-2"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="font-semibold text-primary mb-2">{info.value}</p>
                      )}
                      <p className="text-muted-foreground text-sm">{info.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact form and map */}
        <section className="py-20 gradient-card">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact form */}
              <div>
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-primary mb-4">
                    Écrivez-nous
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Que vous souhaitiez devenir partenaire, bénévole, ou simplement 
                    en savoir plus sur nos actions, nous serions ravis de vous entendre.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                        className="mt-1"
                        placeholder="Votre nom et prénom"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                        className="mt-1"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className="mt-1"
                        placeholder="07 XX XX XX XX"
                      />
                    </div>
                    <div>
                      <Label htmlFor="type">Motif du contact *</Label>
                      <Select value={formData.type} onValueChange={(value) => handleChange("type", value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Sélectionnez un motif" />
                        </SelectTrigger>
                        <SelectContent>
                          {contactReasons.map((reason) => (
                            <SelectItem key={reason.value} value={reason.value}>
                              {reason.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">Sujet *</Label>
                    <Input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      required
                      className="mt-1"
                      placeholder="Résumé de votre demande"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                      className="mt-1 min-h-[120px]"
                      placeholder="Décrivez votre demande en détail..."
                    />
                  </div>

                  <Button type="submit" variant="luxury" size="lg" className="w-full">
                    <Send className="w-5 h-5" />
                    Envoyer le message
                  </Button>
                </form>
              </div>

              {/* Additional info and call-to-actions */}
              <div className="space-y-8">
                {/* Quick contact */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <MessageSquare className="w-6 h-6 text-accent" />
                      <span>Contact rapide</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Urgence ou question rapide ?</h4>
                      <p className="text-muted-foreground mb-4">
                        Appelez-nous directement pour une réponse immédiate.
                      </p>
                      <Button asChild variant="outline" size="sm">
                        <a href="tel:0758715276">
                          <Phone className="w-4 h-4" />
                          07 58 71 52 76
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Join us */}
                <Card className="bg-primary text-primary-foreground">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <Users className="w-6 h-6 text-accent" />
                      <span>Rejoignez-nous</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-primary-foreground/90">
                      Devenez acteur du changement ! Découvrez nos opportunités 
                      de bénévolat et de partenariat.
                    </p>
                    <div className="flex flex-col space-y-3">
                      <Button asChild variant="hero" size="sm">
                        <a href="#volunteer">
                          <Users className="w-4 h-4" />
                          Devenir bénévole
                        </a>
                      </Button>
                      <Button asChild variant="donate" size="sm">
                        <a href="/don">
                          <Heart className="w-4 h-4" />
                          Faire un don
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Office hours */}
                <Card className="bg-gradient-card">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <Clock className="w-6 h-6 text-accent" />
                      <span>Horaires d'ouverture</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Lundi - Vendredi</span>
                        <span className="font-semibold">9h00 - 18h00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Weekend</span>
                        <span className="font-semibold">Sur rendez-vous</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Réponse email</span>
                        <span className="font-semibold">Sous 24h</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Location placeholder */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <MapPin className="w-6 h-6 text-accent" />
                      <span>Notre localisation</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video overflow-hidden rounded-lg">
                      <iframe
                        title="Kemeted & Association, Le iOiO, 3 rue Granvelle, Besançon"
                        src="https://www.google.com/maps?q=3%20rue%20Granvelle%2C%2025000%20Besan%C3%A7on&output=embed"
                        className="h-full w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Le iOiO, 3 rue Granvelle, 25000 Besançon
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;