import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  company: string;
  text: string;
  delay?: string;
}

const TestimonialCard = ({ name, company, text, delay = "0s" }: TestimonialCardProps) => {
  return (
    <div
      className="group relative bg-card rounded-[1.5rem] p-8 hover-lift border border-border hover:border-primary transition-all duration-500 animate-fade-in-up overflow-hidden"
      style={{ animationDelay: delay }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--gradient-primary)] opacity-0 rounded-full blur-2xl group-hover:opacity-20 transition-all duration-500" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="relative z-10">
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-5 h-5 fill-primary text-primary transition-all duration-300 group-hover:scale-110 gold-glow"
              style={{ transitionDelay: `${i * 50}ms` }}
            />
          ))}
        </div>
        
        <p className="text-lg text-muted-foreground leading-relaxed mb-6 italic">
          "{text}"
        </p>
        
        <div className="border-t border-border pt-4">
          <p className="font-bold text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
