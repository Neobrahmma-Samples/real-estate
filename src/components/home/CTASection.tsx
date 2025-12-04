import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, hsl(43 74% 49%) 0%, hsl(43 89% 55%) 50%, hsl(43 74% 45%) 100%)"
        }}
      />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="luxury-container relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Decorative Line */}
          <div className="w-16 h-0.5 bg-primary/30 mx-auto mb-8" />

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Ready to Find Your
            <br />
            <span className="italic">Dream Home?</span>
          </h2>

          <p className="text-primary/80 text-lg mb-10 max-w-xl mx-auto">
            Schedule a private viewing with our expert consultants and discover 
            the residence that perfectly matches your lifestyle.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="navy" size="xl">
              <Link to="/contact">
                Book a Site Visit
                <ArrowRight size={18} />
              </Link>
            </Button>
            <Button
              asChild
              size="xl"
              className="border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground font-medium tracking-wider uppercase text-xs"
            >
              <a href="tel:+1234567890">Call +1 (234) 567-890</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
