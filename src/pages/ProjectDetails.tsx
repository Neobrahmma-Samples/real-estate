import { useParams, Link } from "react-router-dom";
import { MapPin, Bed, Bath, Square, Car, Trees, Waves, Dumbbell, Shield, Wine, LucideIcon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projectsData: Record<string, {
  name: string;
  location: string;
  priceFrom: string;
  image: string;
  status: string;
  description: string;
  longDescription: string;
  beds: string;
  baths: string;
  sqft: string;
  amenities: { icon: LucideIcon; name: string }[];
  gallery: string[];
}> = {
  "pinnacle-tower": {
    name: "The Pinnacle Tower",
    location: "Financial District, NYC",
    priceFrom: "$2.5M",
    image: project1,
    status: "Ready to Move",
    beds: "3-5",
    baths: "2-4",
    sqft: "2,500 - 5,000",
    description: "Ultra-luxury penthouses with panoramic city views and world-class amenities.",
    longDescription: "Rising majestically in the heart of NYC's Financial District, The Pinnacle Tower represents the pinnacle of urban luxury living. Each residence has been meticulously designed to offer breathtaking 360-degree views of the Manhattan skyline, featuring floor-to-ceiling windows, premium finishes, and smart home technology throughout. The building offers an unparalleled suite of amenities including a rooftop infinity pool, private wine cellars, and 24/7 concierge services.",
    amenities: [
      { icon: Car, name: "Valet Parking" },
      { icon: Waves, name: "Infinity Pool" },
      { icon: Dumbbell, name: "Private Gym" },
      { icon: Shield, name: "24/7 Security" },
      { icon: Wine, name: "Wine Cellar" },
      { icon: Trees, name: "Sky Garden" },
    ],
    gallery: [project1, project2, project3],
  },
  "azure-beach": {
    name: "Azure Beach Villas",
    location: "Miami Beach, FL",
    priceFrom: "$4.2M",
    image: project2,
    status: "Under Construction",
    beds: "4-6",
    baths: "3-5",
    sqft: "4,000 - 8,000",
    description: "Beachfront living redefined with private pools and direct ocean access.",
    longDescription: "Azure Beach Villas epitomizes the essence of coastal luxury. Nestled along Miami Beach's most pristine shoreline, these exclusive residences offer direct access to powder-white sands and crystal-clear waters. Each villa features a private infinity pool, expansive outdoor living spaces, and interiors crafted with the finest materials. Wake up to sunrise over the Atlantic and unwind to spectacular sunset views from your private terrace.",
    amenities: [
      { icon: Waves, name: "Private Beach" },
      { icon: Car, name: "Private Garage" },
      { icon: Dumbbell, name: "Beach Club" },
      { icon: Trees, name: "Tropical Gardens" },
      { icon: Shield, name: "Gated Community" },
      { icon: Wine, name: "Private Chef" },
    ],
    gallery: [project2, project1, project3],
  },
  "metropolitan-heights": {
    name: "Metropolitan Heights",
    location: "Downtown Manhattan",
    priceFrom: "$3.8M",
    image: project3,
    status: "New Launch",
    beds: "2-4",
    baths: "2-3",
    sqft: "1,800 - 4,200",
    description: "Contemporary urban living in the heart of Manhattan's most prestigious address.",
    longDescription: "Metropolitan Heights stands as a testament to modern architectural excellence in the heart of Downtown Manhattan. This landmark development offers a curated selection of residences that blend sophisticated design with cutting-edge technology. Each home features custom Italian kitchens, spa-inspired bathrooms, and private terraces with iconic city views. Residents enjoy access to a private rooftop observatory, screening room, and members-only lounge.",
    amenities: [
      { icon: Car, name: "Underground Parking" },
      { icon: Dumbbell, name: "Fitness Center" },
      { icon: Trees, name: "Rooftop Terrace" },
      { icon: Shield, name: "Doorman" },
      { icon: Wine, name: "Private Lounge" },
      { icon: Waves, name: "Spa" },
    ],
    gallery: [project3, project1, project2],
  },
};

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData[id || ""] || projectsData["pinnacle-tower"];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 pb-12 md:pb-16">
          <div className="luxury-container">
            <div className="w-16 h-0.5 bg-accent mb-6" />
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4">
              {project.name}
            </h1>
            <div className="flex items-center gap-2 text-primary-foreground/80 mb-6">
              <MapPin size={18} />
              <span className="text-lg">{project.location}</span>
            </div>
            <span className="bg-accent text-accent-foreground text-sm font-semibold px-4 py-2 uppercase tracking-wider">
              {project.status}
            </span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 md:py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
                Project Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {project.longDescription}
              </p>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-6 p-6 bg-secondary mb-12">
                <div className="text-center">
                  <Bed className="mx-auto text-accent mb-2" size={28} />
                  <p className="font-serif text-xl font-bold text-foreground">{project.beds}</p>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                </div>
                <div className="text-center">
                  <Bath className="mx-auto text-accent mb-2" size={28} />
                  <p className="font-serif text-xl font-bold text-foreground">{project.baths}</p>
                  <p className="text-sm text-muted-foreground">Bathrooms</p>
                </div>
                <div className="text-center">
                  <Square className="mx-auto text-accent mb-2" size={28} />
                  <p className="font-serif text-xl font-bold text-foreground">{project.sqft}</p>
                  <p className="text-sm text-muted-foreground">Square Feet</p>
                </div>
              </div>

              {/* Amenities */}
              <h3 className="font-serif text-xl font-bold text-foreground mb-6">
                Premium Amenities
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {project.amenities.map((amenity) => (
                  <div
                    key={amenity.name}
                    className="flex items-center gap-3 p-4 border border-border hover:border-accent transition-colors"
                  >
                    <amenity.icon className="text-accent shrink-0" size={24} />
                    <span className="text-sm font-medium text-foreground">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-secondary p-8">
                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
                  Starting from
                </p>
                <p className="font-serif text-4xl font-bold text-accent mb-6">
                  {project.priceFrom}
                </p>

                <div className="space-y-4">
                  <Button asChild variant="gold" size="xl" className="w-full">
                    <Link to="/contact">Schedule a Visit</Link>
                  </Button>
                  <Button asChild variant="navy-outline" size="xl" className="w-full">
                    <a href="tel:+1234567890">Call Now</a>
                  </Button>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="font-serif font-semibold text-foreground mb-4">
                    Interested in this property?
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Our specialists are ready to assist you with personalized information and exclusive offers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.gallery.map((img, index) => (
              <div
                key={index}
                className="aspect-[4/3] overflow-hidden"
              >
                <img
                  src={img}
                  alt={`${project.name} gallery ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ProjectDetails;
