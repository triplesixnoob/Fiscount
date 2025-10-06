import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import logoMain from "@/assets/logo-main.svg";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <img
          src={logoMain}
          alt="Fiscount Logo"
          className="h-10 md:h-12 cursor-pointer transition-transform hover:scale-105"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />
        
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("servicii")}
            className={`${scrolled ? 'text-foreground' : 'text-white'} hover:text-primary transition-colors font-medium`}
          >
            Servicii
          </button>
          <button
            onClick={() => scrollToSection("despre")}
            className={`${scrolled ? 'text-foreground' : 'text-white'} hover:text-primary transition-colors font-medium`}
          >
            Despre Noi
          </button>
          <button
            onClick={() => scrollToSection("avantaje")}
            className={`${scrolled ? 'text-foreground' : 'text-white'} hover:text-primary transition-colors font-medium`}
          >
            Avantaje
          </button>
          <button
            onClick={() => scrollToSection("testimoniale")}
            className={`${scrolled ? 'text-foreground' : 'text-white'} hover:text-primary transition-colors font-medium`}
          >
            Testimoniale
          </button>
          <Button
            onClick={() => scrollToSection("contact")}
            className={`${scrolled ? 'bg-primary hover:bg-primary-dark' : 'bg-primary hover:bg-primary-glow'} text-white shadow-lg transition-all duration-500`}
          >
            Contact
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
