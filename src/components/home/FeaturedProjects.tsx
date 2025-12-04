import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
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
  },
  {
    id: "azure-beach",
    name: "Azure Beach Villas",
    location: "Miami Beach, FL",
    priceFrom: "$4.2M",
    image: project2,
    status: "Under Construction",
  },
  {
    id: "metropolitan-heights",
    name: "Metropolitan Heights",
    location: "Downtown Manhattan",
    priceFrom: "$3.8M",
    image: project3,
    status: "New Launch",
  },
];

export function FeaturedProjects() {
  return (
    <section className="luxury-section bg-secondary pt-32 md:pt-40">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured <span className="italic text-accent">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of exceptional properties designed for those 
            who appreciate the finest in luxury living.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group luxury-card animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1.5 uppercase tracking-wider">
                    {project.status}
                  </span>
                </div>

                {/* Price Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-primary-foreground/80 text-sm mb-1">Starting from</p>
                  <p className="font-serif text-2xl font-bold text-primary-foreground">
                    {project.priceFrom}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin size={14} />
                  <span className="text-sm">{project.location}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 md:mt-16">
          <Button asChild variant="navy-outline" size="xl">
            <Link to="/projects">
              View All Projects
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
