import { Link } from "react-router-dom";
import { MapPin, Bed, Bath, Square } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    id: "pinnacle-tower",
    name: "The Pinnacle Tower",
    location: "Financial District, NYC",
    priceFrom: "$2.5M",
    image: project1,
    status: "Ready to Move",
    beds: "3-5",
    baths: "2-4",
    sqft: "2,500 - 5,000",
    description: "Ultra-luxury penthouses with panoramic city views and world-class amenities.",
  },
  {
    id: "azure-beach",
    name: "Azure Beach Villas",
    location: "Miami Beach, FL",
    priceFrom: "$4.2M",
    image: project2,
    status: "Under Construction",
    beds: "4-6",
    baths: "3-5",
    sqft: "4,000 - 8,000",
    description: "Beachfront living redefined with private pools and direct ocean access.",
  },
  {
    id: "metropolitan-heights",
    name: "Metropolitan Heights",
    location: "Downtown Manhattan",
    priceFrom: "$3.8M",
    image: project3,
    status: "New Launch",
    beds: "2-4",
    baths: "2-3",
    sqft: "1,800 - 4,200",
    description: "Contemporary urban living in the heart of Manhattan's most prestigious address.",
  },
  {
    id: "coastal-retreat",
    name: "Coastal Retreat",
    location: "Malibu, CA",
    priceFrom: "$6.5M",
    image: project2,
    status: "Coming Soon",
    beds: "5-7",
    baths: "4-6",
    sqft: "6,000 - 10,000",
    description: "Exclusive oceanfront estates with sustainable luxury design.",
  },
  {
    id: "sky-residences",
    name: "Sky Residences",
    location: "Chicago, IL",
    priceFrom: "$1.8M",
    image: project1,
    status: "Ready to Move",
    beds: "2-4",
    baths: "2-3",
    sqft: "1,500 - 3,500",
    description: "Elevated living in Chicago's most iconic new tower.",
  },
  {
    id: "garden-estates",
    name: "Garden Estates",
    location: "Beverly Hills, CA",
    priceFrom: "$8.2M",
    image: project3,
    status: "New Launch",
    beds: "6-8",
    baths: "5-7",
    sqft: "8,000 - 15,000",
    description: "Palatial homes with sprawling gardens in the heart of Beverly Hills.",
  },
];

const statusColors: Record<string, string> = {
  "Ready to Move": "bg-green-600",
  "Under Construction": "bg-accent",
  "New Launch": "bg-primary",
  "Coming Soon": "bg-muted-foreground",
};

const Projects = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-primary pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="luxury-container">
          <div className="max-w-3xl">
            <div className="gold-line mb-6" />
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Our <span className="italic text-accent">Projects</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl">
              Discover our portfolio of exceptional properties, each designed to 
              deliver an unparalleled living experience.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="luxury-section bg-background">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <article className="luxury-card flex flex-col md:flex-row overflow-hidden">
                  {/* Image */}
                  <div className="relative w-full md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className={`absolute top-4 left-4 ${statusColors[project.status]} text-primary-foreground text-xs font-semibold px-3 py-1.5 uppercase tracking-wider`}>
                      {project.status}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {project.name}
                      </h2>
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <MapPin size={14} />
                        <span className="text-sm">{project.location}</span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-6">
                        {project.description}
                      </p>

                      {/* Specs */}
                      <div className="flex gap-6 text-sm text-muted-foreground mb-6">
                        <div className="flex items-center gap-2">
                          <Bed size={16} className="text-accent" />
                          <span>{project.beds} Beds</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bath size={16} className="text-accent" />
                          <span>{project.baths} Baths</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Square size={16} className="text-accent" />
                          <span>{project.sqft} sqft</span>
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                          Starting from
                        </p>
                        <p className="font-serif text-2xl font-bold text-accent">
                          {project.priceFrom}
                        </p>
                      </div>
                      <span className="text-sm text-accent font-medium group-hover:underline">
                        View Details →
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-20">
        <div className="luxury-container text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Our team can help you discover exclusive properties that match your unique requirements.
          </p>
          <Button asChild variant="gold" size="xl">
            <Link to="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Projects;
