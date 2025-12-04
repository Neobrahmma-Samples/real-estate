import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alexandra Sterling",
    role: "Business Executive",
    quote: "Luxe Estates exceeded every expectation. The attention to detail in our penthouse is unparalleled. This is truly a home that matches our lifestyle.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Michael Chen",
    role: "Tech Entrepreneur",
    quote: "From the first meeting to receiving the keys, the experience was seamless. The quality of construction and design is world-class.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Sarah Williams",
    role: "Interior Designer",
    quote: "As a designer, I appreciate true craftsmanship. Luxe Estates delivers homes that are architectural masterpieces.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
];

export function Testimonials() {
  return (
    <section className="luxury-section bg-secondary">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Client <span className="italic text-accent">Testimonials</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from homeowners who have experienced the Luxe Estates difference.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-background p-8 relative animate-fade-up group hover:shadow-xl transition-shadow duration-500"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <Quote 
                className="absolute top-6 right-6 text-accent/20 group-hover:text-accent/40 transition-colors" 
                size={48}
                strokeWidth={1}
              />

              {/* Quote Text */}
              <p className="text-foreground/80 italic leading-relaxed mb-8 relative z-10">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent/30"
                />
                <div>
                  <h4 className="font-serif font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-accent/0 group-hover:bg-accent transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
