import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: string;
}

const ServiceCard = ({ icon: Icon, title, description, delay = "0s" }: ServiceCardProps) => {
  return (
    <div
      className="group relative bg-card rounded-[1.5rem] p-8 hover-lift border border-border hover:border-primary transition-all duration-500 animate-fade-in-up overflow-hidden"
      style={{ animationDelay: delay }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--gradient-primary)] opacity-0 rounded-full blur-3xl group-hover:opacity-20 transition-all duration-500" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="relative z-10">
        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500 gold-glow">
          <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
        </div>
        
        <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300 relative">
          {title}
          <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--gradient-primary)] group-hover:w-full transition-all duration-500" />
        </h3>
        
        <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;
