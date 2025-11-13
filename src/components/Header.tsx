import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Accueil", href: "/" },
    { name: "À Propos", href: "/about" },
    { name: "Actions", href: "/actions" },
    { name: "Projets", href: "/projects" },
    { name: "Contact", href: "/contact" },
    { name: "Boutique", href: "/boutique" },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-smooth">
            <img 
              src="/lovable-uploads/57aa6a09-51bc-43f8-bb0d-d9b46c40ebfa.png" 
              alt="Kemeted & Association Logo" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-smooth hover:text-accent relative ${
                  isActive(item.href) 
                    ? "text-accent" 
                    : "text-foreground"
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 gradient-accent rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Donation Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button asChild variant="donate" size="sm" className="hidden sm:flex">
              <a href="https://buy.stripe.com/3cI4gr6hs77d9GcdJS8N201" target="_blank" rel="noopener noreferrer">
                <Heart className="w-4 h-4" />
                Faire un don
              </a>
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground hover:text-accent transition-smooth"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
            <nav className="py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-4 py-2 text-sm font-medium transition-smooth hover:bg-accent/10 hover:text-accent ${
                    isActive(item.href) 
                      ? "text-accent bg-accent/5" 
                      : "text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-4 pt-2">
                <Button asChild variant="donate" size="sm" className="w-full">
                  <a href="https://buy.stripe.com/3cI4gr6hs77d9GcdJS8N201" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)}>
                    <Heart className="w-4 h-4" />
                    Faire un don
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;