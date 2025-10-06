import { FileText, Calculator, SearchCheck, Scale, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import logoSignature from "@/assets/logo-signature.svg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Index = () => {
  const services = [
    {
      icon: Calculator,
      title: "Contabilitate",
      description: "Servicii complete de contabilitate pentru companii de toate dimensiunile. Gestionăm evidența contabilă, raportările și conformitatea fiscală cu precizie maximă.",
    },
    {
      icon: FileText,
      title: "Fiscalitate",
      description: "Consultanță fiscală de specialitate pentru optimizarea obligațiilor fiscale. Vă ajutăm să navigați în legislația fiscală complexă din România.",
    },
    {
      icon: SearchCheck,
      title: "Expertize Contabile",
      description: "Expertize contabile judiciare și extrajudiciare realizate de experți autorizați. Analize financiare detaliate și rapoarte profesionale.",
    },
    {
      icon: Scale,
      title: "Consultanță Insolvență",
      description: "Sprijin specializat în proceduri de insolvență și restructurare. Asistență completă pentru protejarea intereselor dumneavoastră financiare.",
    },
  ];

  const advantages = [
    {
      title: "Experiență Vastă",
      description: "Peste 15 ani de experiență în servicii contabile și consultanță fiscală",
    },
    {
      title: "Echipă Dedicată",
      description: "Profesioniști certificați și experți autorizați în domeniu",
    },
    {
      title: "Soluții Personalizate",
      description: "Adaptăm serviciile la nevoile specifice ale fiecărui client",
    },
    {
      title: "Tehnologie Modernă",
      description: "Utilizăm cele mai avansate sisteme de management financiar",
    },
  ];

  const testimonials = [
    {
      name: "Alexandru Popescu",
      company: "SC Tech Solutions SRL",
      text: "Fiscount ne-a ajutat să optimizăm întreaga contabilitate. Profesionalismul și dedicarea echipei sunt de neegalat. Recomand cu încredere!",
    },
    {
      name: "Maria Ionescu",
      company: "Fashion Boutique SRL",
      text: "Colaborăm de 3 ani și suntem extrem de mulțumiți. Consultanța fiscală primită ne-a economisit timp și bani. Echipă excelentă!",
    },
    {
      name: "Andrei Dumitrescu",
      company: "Construction Group SA",
      text: "Serviciile de insolvență ne-au salvat compania. Expertiza lor în restructurare financiară este impresionantă. Mulțumim!",
    },
    {
      name: "Elena Marinescu",
      company: "Green Energy SRL",
      text: "Fiscount a devenit partenerul nostru strategic în tot ce înseamnă fiscalitate și conformare. Nu putem fi mai mulțumiți!",
    },
    {
      name: "Cristian Popa",
      company: "Digital Marketing Pro",
      text: "Promptitudine, profesionalism și soluții personalizate. Exact ce căutam pentru afacerea noastră. Recomand cu drag!",
    },
    {
      name: "Daniela Georgescu",
      company: "Restaurant La Margine",
      text: "Expertiza contabilă și fiscală primită de la Fiscount ne-a permis să ne concentrăm pe dezvoltarea afacerii. Servicii impecabile!",
    },
  ];

  const servicesAnimation = useScrollAnimation();
  const aboutAnimation = useScrollAnimation();
  const advantagesAnimation = useScrollAnimation();
  const testimonialsAnimation = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary">
        {/* Animated gradient background with zoom */}
        <div className="absolute inset-0 animated-gradient hero-zoom" />
        
        {/* Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
        
        {/* Animated shapes with glow */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-float gold-glow" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float gold-glow" style={{ animationDelay: "3s" }} />
        
        <div className="container mx-auto px-6 relative z-10 flex items-center justify-center min-h-screen">
          <div className="max-w-5xl mx-auto text-center w-full">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-white animate-fade-in-up text-center">
              Expertiza Contabilă la
              <span className="block gradient-text">Cel Mai Înalt Nivel</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto animate-fade-in-up leading-relaxed text-center" style={{ animationDelay: "0.2s" }}>
              Fiscount oferă servicii complete de contabilitate, fiscalitate și consultanță pentru afacerea dumneavoastră în România.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button
                size="lg"
                className="button-glow gold-glow animate-pulse-glow bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6 shadow-[var(--shadow-gold)] transition-all duration-500 group relative overflow-hidden"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <span className="relative z-10">Solicită Consultanță</span>
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-primary-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="button-glow bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-secondary text-lg px-8 py-6 transition-all duration-500 relative group overflow-hidden"
                onClick={() => document.getElementById("servicii")?.scrollIntoView({ behavior: "smooth" })}
              >
                <span className="relative z-10">Descoperă Serviciile</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicii" className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-3xl" />
        
        <div ref={servicesAnimation.ref} className="container mx-auto px-6 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${servicesAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Serviciile Noastre
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Oferim soluții complete pentru toate nevoile dumneavoastră contabile și fiscale
            </p>
          </div>
          
          <div className={`grid md:grid-cols-2 gap-8 max-w-6xl mx-auto transition-all duration-1000 delay-300 ${servicesAnimation.isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                delay={`${index * 0.1}s`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Diagonal */}
      <section id="despre" className="relative py-24 md:py-32 bg-secondary text-secondary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-dark)]" />
        
        {/* Diagonal shape */}
        <div className={`absolute top-0 left-0 right-0 h-32 bg-background transform -skew-y-2 origin-top-left transition-all duration-1000 ${aboutAnimation.isVisible ? 'translate-x-0' : '-translate-x-full'}`} />
        
        <div ref={aboutAnimation.ref} className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className={`transition-all duration-1000 ${aboutAnimation.isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Despre Fiscount
                </h2>
                <p className="text-lg text-secondary-foreground/90 mb-6 leading-relaxed">
                  Cu o experiență solidă în domeniul contabilității și fiscalității, Fiscount s-a impus ca un partener de încredere pentru companii din România.
                </p>
                <p className="text-lg text-secondary-foreground/90 leading-relaxed">
                  Echipa noastră de specialiști certificați oferă soluții personalizate și consultanță de top pentru a asigura succesul financiar al afacerii dumneavoastră.
                </p>
                
                <div className="mt-8">
                  <img
                    src={logoSignature}
                    alt="Cristina Holicov Nemteanu"
                    className="h-12 opacity-90"
                  />
                </div>
              </div>
              
              <div className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-300 ${aboutAnimation.isVisible ? 'translate-x-0 opacity-100 rotate-0' : 'translate-x-20 opacity-0 rotate-6'}`}>
                {[
                  { number: "15+", label: "Ani Experiență" },
                  { number: "500+", label: "Clienți Activi" },
                  { number: "100%", label: "Conformitate" },
                  { number: "24/7", label: "Suport" },
                ].map((stat, index) => (
                  <div
                    key={stat.label}
                    className="bg-background/10 backdrop-blur-sm rounded-2xl p-6 text-center hover-lift border border-background/20"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm text-secondary-foreground/80">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom diagonal */}
        <div className={`absolute bottom-0 left-0 right-0 h-32 bg-background transform skew-y-2 origin-bottom-left transition-all duration-1000 ${aboutAnimation.isVisible ? 'translate-x-0' : 'translate-x-full'}`} />
      </section>

      {/* Advantages Section */}
      <section id="avantaje" className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-primary/5 blur-3xl" />
        
        <div ref={advantagesAnimation.ref} className="container mx-auto px-6 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${advantagesAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              De Ce Să Ne Alegeți?
            </h2>
          </div>
          
          <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto transition-all duration-1000 delay-200 ${advantagesAnimation.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
            {advantages.map((advantage, index) => (
              <div
                key={advantage.title}
                className="text-center hover-lift group"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center gold-glow group-hover:bg-primary/20 transition-all duration-500 animate-float">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse group-hover:scale-150 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">{advantage.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimoniale" className="py-24 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-primary-dark/30" />
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl transition-all duration-1000 ${testimonialsAnimation.isVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} />
        
        <div ref={testimonialsAnimation.ref} className="container mx-auto px-6 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${testimonialsAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ce Spun Clienții Noștri
            </h2>
            <p className="text-xl text-secondary-foreground/90 max-w-2xl mx-auto">
              Mândria noastră sunt clienții mulțumiți
            </p>
          </div>
          
          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto transition-all duration-1000 delay-300 ${testimonialsAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.name}
                {...testimonial}
                delay={`${index * 0.1}s`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-dark)]" />
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
                Hai Să Discutăm
              </h2>
              <p className="text-xl text-secondary-foreground/90 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                Suntem aici pentru a vă ajuta să vă optimizați situația financiară
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Mail,
                  title: "Email",
                  content: "contact@fiscount.ro",
                  link: "mailto:contact@fiscount.ro",
                },
                {
                  icon: Phone,
                  title: "Telefon",
                  content: "+40 XXX XXX XXX",
                  link: "tel:+40XXXXXXXXX",
                },
                {
                  icon: MapPin,
                  title: "Locație",
                  content: "București, România",
                  link: "#",
                },
              ].map((contact, index) => (
                <a
                  key={contact.title}
                  href={contact.link}
                  className="bg-background/10 backdrop-blur-sm rounded-2xl p-8 text-center hover-lift border border-background/20 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <contact.icon className="w-10 h-10 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-bold mb-2 text-lg">{contact.title}</h3>
                  <p className="text-secondary-foreground/80">{contact.content}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground/60 py-8 border-t border-background/10">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2025 Fiscount. Toate drepturile rezervate.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
