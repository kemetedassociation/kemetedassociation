import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const quickLinks = [
    { name: "Accueil", href: "/" },
    { name: "À Propos", href: "/about" },
    { name: "Actions", href: "/actions" },
    { name: "Projets", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const legalLinks = [
    { name: "Mentions légales", href: "/contact" },
    { name: "Politique de confidentialité", href: "/contact" },
    { name: "CGU", href: "/contact" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Organization info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="/lovable-uploads/57aa6a09-51bc-43f8-bb0d-d9b46c40ebfa.png" 
                alt="Kemeted & Association Logo" 
                className="h-16 w-auto brightness-0 invert"
              />
            </div>
            
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              Association humanitaire créée le 14 juin 2025, œuvrant pour la solidarité, 
              l'éducation et la valorisation des cultures africaines et diasporiques.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-accent" />
                <a href="mailto:kemeted.association@gmail.com" className="hover:text-accent transition-smooth">
                  kemeted.association@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-accent" />
                <a href="tel:0758715276" className="hover:text-accent transition-smooth">
                  07 58 71 52 76
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-accent" />
                <span>4 rue Xavier Marmier</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Liens rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-smooth"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-primary-foreground/80 mb-4 text-sm">
              Restez informé de nos actions et événements
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Votre email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button variant="donate" size="sm" className="w-full">
                S'abonner
              </Button>
            </div>
          </div>
        </div>

        {/* Social links and bottom section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Social links */}
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <span className="text-sm text-primary-foreground/70">Suivez-nous :</span>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:scale-110 transition-luxury"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            {/* Legal links */}
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 md:gap-6">
              <Link
                to="/business-plan"
                className="flex items-center gap-2 text-sm bg-accent/20 hover:bg-accent px-3 py-1.5 rounded-full text-accent hover:text-primary-foreground transition-luxury font-medium"
              >
                <FileText className="w-4 h-4" />
                Business Plan
              </Link>
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-smooth"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center mt-8 pt-8 border-t border-primary-foreground/20">
            <p className="text-sm text-primary-foreground/70">
              © 2025 Kemeted & Association. Tous droits réservés. | 
              <span className="text-accent"> Association humanitaire</span> engagée pour la solidarité Afrique-Europe
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;