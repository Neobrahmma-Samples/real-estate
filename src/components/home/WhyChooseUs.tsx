import { Award, Shield, Gem, Users } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized globally for architectural excellence and innovative design solutions.",
  },
  {
    icon: Shield,
    title: "Trust & Integrity",
    description: "Transparent dealings and timely delivery with zero compromises on quality.",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description: "Only the finest imported materials and fixtures from world-renowned brands.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description: "Personalized concierge service from inquiry through to post-purchase care.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="luxury-section bg-background">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose <span className="italic text-accent">Luxe Estates</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A legacy of excellence built on trust, innovation, and an unwavering 
            commitment to crafting extraordinary living spaces.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group text-center p-8 border border-border hover:border-accent transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6 relative">
                <div className="absolute inset-0 border-2 border-accent/20 rotate-45 transition-transform duration-500 group-hover:rotate-90" />
                <div className="absolute inset-2 border border-accent/40 rotate-45" />
                <feature.icon 
                  className="absolute inset-0 m-auto text-accent" 
                  size={28}
                  strokeWidth={1.5}
                />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
