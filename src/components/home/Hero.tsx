import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-villa.jpg";

const stats = [
  { value: "20+", label: "Completed Projects" },
  { value: "10", label: "Ongoing Projects" },
  { value: "15", label: "Years of Excellence" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
      </div>

      {/* Gold Line Accents */}
      <div className="absolute top-1/4 left-8 md:left-16 hidden md:block">
        <div className="w-0.5 h-24 bg-accent/60" />
      </div>
      <div className="absolute bottom-1/4 right-8 md:right-16 hidden md:block">
        <div className="w-0.5 h-24 bg-accent/60" />
      </div>

      {/* Content */}
      <div className="relative luxury-container w-full pt-32 pb-40 md:pt-40 md:pb-48">
        <div className="max-w-3xl">
          {/* Decorative Line */}
          <div className="gold-line mb-8 animate-fade-up" />

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-up animation-delay-100">
            Experience
            <br />
            <span className="italic text-accent">Luxury</span> Living
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-10 animate-fade-up animation-delay-200">
            Premium homes crafted with precision and elegance. 
            Discover residences that redefine extraordinary living.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-300">
            <Button asChild variant="hero-primary" size="xl">
              <Link to="/projects">Explore Projects</Link>
            </Button>
            <Button asChild variant="hero-secondary" size="xl">
              <Link to="/contact">Book Site Visit</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Stats Panel */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 z-10">
        <div className="luxury-container">
          <div className="bg-background shadow-2xl p-8 md:p-10 max-w-4xl mx-auto">
            <div className="grid grid-cols-3 gap-8 md:gap-12">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${400 + index * 100}ms` }}
                >
                  <div className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
