const milestones = [
  {
    year: "2009",
    title: "Foundation",
    description: "Luxe Estates was founded with a vision to redefine luxury real estate.",
  },
  {
    year: "2012",
    title: "First Landmark",
    description: "Completed our first signature tower, The Grand Residences.",
  },
  {
    year: "2016",
    title: "International Expansion",
    description: "Extended operations to Miami and Los Angeles markets.",
  },
  {
    year: "2020",
    title: "Design Excellence Award",
    description: "Recognized for outstanding architectural innovation.",
  },
  {
    year: "2024",
    title: "20+ Masterpieces",
    description: "Celebrating over 20 completed luxury developments.",
  },
];

export function OurLegacy() {
  return (
    <section className="luxury-section bg-primary text-primary-foreground overflow-hidden">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="w-16 h-0.5 bg-accent mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="italic text-accent">Legacy</span>
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            A journey of passion, precision, and the relentless pursuit of excellence 
            in luxury real estate development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-accent/30 hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`relative md:flex items-center animate-fade-up ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className="bg-navy-light/50 p-6 md:p-8 border border-primary-foreground/10 hover:border-accent/50 transition-colors">
                    <span className="font-serif text-3xl md:text-4xl font-bold text-accent block mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="font-serif text-xl font-semibold mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-primary-foreground/70 text-sm">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-primary hidden md:block" />

                {/* Spacer */}
                <div className="md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
