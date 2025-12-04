import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Award, Users, Building, Target } from "lucide-react";
import heroImage from "@/assets/hero-villa.jpg";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We pursue perfection in every detail, from design to delivery.",
  },
  {
    icon: Users,
    title: "Integrity",
    description: "Transparency and honesty are the foundations of our relationships.",
  },
  {
    icon: Building,
    title: "Innovation",
    description: "Pioneering new standards in luxury real estate development.",
  },
  {
    icon: Target,
    title: "Commitment",
    description: "Dedicated to exceeding expectations at every stage.",
  },
];

const team = [
  {
    name: "James Harrison",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Victoria Chen",
    role: "Chief Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Robert Mitchell",
    role: "Director of Sales",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
  },
];

const About = () => {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="absolute inset-0 flex items-center">
          <div className="luxury-container">
            <div className="max-w-3xl">
              <div className="gold-line mb-6" />
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                About <span className="italic text-accent">Luxe Estates</span>
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                For over 15 years, we've been crafting exceptional living spaces 
                that set new standards in luxury real estate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="luxury-section bg-background">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="gold-line mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Founded in 2009, Luxe Estates emerged from a vision to transform 
                the luxury real estate landscape. What began as a boutique 
                development firm has grown into one of the most respected names 
                in premium property development.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our journey has been defined by an unwavering commitment to 
                excellence, innovative design thinking, and a deep understanding 
                of what discerning homeowners truly desire. Each project we 
                undertake is a testament to our passion for creating spaces 
                that inspire and endure.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, with over 20 landmark developments and thousands of 
                satisfied homeowners, we continue to push boundaries and 
                redefine what luxury living means.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-secondary" />
              <div className="absolute -bottom-8 -left-8 w-3/4 aspect-[4/3] border-8 border-background shadow-2xl overflow-hidden">
                <img
                  src={heroImage}
                  alt="Luxe Estates development"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="luxury-section bg-secondary">
        <div className="luxury-container">
          <div className="text-center mb-16">
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our <span className="italic text-accent">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center p-8 bg-background animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-6 border-2 border-accent flex items-center justify-center">
                  <value.icon className="text-accent" size={28} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="luxury-section bg-background">
        <div className="luxury-container">
          <div className="text-center mb-16">
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Leadership <span className="italic text-accent">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Meet the visionaries behind Luxe Estates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="group text-center animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative aspect-[4/5] mb-6 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-accent text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;
