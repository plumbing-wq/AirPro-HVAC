import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto">
        <div className={`relative gradient-primary rounded-3xl p-12 md:p-16 text-center overflow-hidden shadow-elevated animate-in-view ${isVisible ? 'visible' : ''}`}>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-foreground/5 rounded-full blur-[60px]" />
          <div className="absolute inset-0 bg-dots opacity-10" />

          <div className="relative z-10">
            <span className="text-primary-foreground/60 text-sm font-semibold uppercase tracking-widest">Get Started Today</span>
            <h2 className="text-3xl md:text-5xl font-black text-primary-foreground mt-4 leading-tight">
              Ready to Stay Comfortable
              <br />
              Year-Round?
            </h2>
            <p className="mt-6 text-primary-foreground/70 max-w-2xl mx-auto text-lg">
              Whether you need a new installation, emergency repair, or routine maintenance, our certified technicians are here to help.
            </p>
            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-14 rounded-xl px-8 text-base font-semibold shadow-lg">
                <Link to="/book">
                  Book a Service
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-primary-foreground border-2 border-primary-foreground/20 hover:bg-primary-foreground/10 h-14 rounded-xl px-8 text-base gap-2">
                <a href="tel:+15551234567">
                  <Phone size={18} />
                  (555) 123-4567
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
