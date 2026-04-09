import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" id="home">
      <div className="absolute inset-0">
        <img src={heroBg} alt="HVAC technician" className="w-full h-full object-cover scale-105" width={1920} height={1080} />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="absolute inset-0 bg-dots opacity-30" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-primary/10 blur-[100px] animate-float" />
      <div className="absolute bottom-1/3 right-1/3 w-48 h-48 rounded-full bg-primary-glow/10 blur-[80px] animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto relative z-10 py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-primary-foreground/80 text-sm mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available 24/7 for Emergency Service
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-[1.1] animate-slide-up">
            Your Comfort
            <br />
            <span className="text-gradient">Is Our Priority</span>
          </h1>

          <p className="mt-6 text-primary-foreground/70 max-w-lg text-lg leading-relaxed animate-slide-up" style={{ animationDelay: "0.15s" }}>
            Professional heating and cooling services for homes and businesses. We're
            dedicated to keeping you comfortable year-round with expert solutions.
          </p>

          <div className="mt-10 flex gap-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild size="lg" className="btn-glow gradient-primary shadow-primary border-0 text-base px-8 h-14 rounded-xl hover:opacity-90 transition-all duration-300">
              <Link to="/book">
                Book a Service
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 h-14 rounded-xl text-base gap-2">
              <a href="#services">
                <div className="w-10 h-10 rounded-full border-2 border-primary-foreground/30 flex items-center justify-center">
                  <Play size={14} className="fill-primary-foreground ml-0.5" />
                </div>
                Watch Video
              </a>
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-4 animate-slide-up" style={{ animationDelay: "0.45s" }}>
            <div className="flex -space-x-3">
              {[
                "bg-blue-400", "bg-indigo-400", "bg-sky-400", "bg-cyan-400"
              ].map((bg, i) => (
                <div key={i} className={`w-10 h-10 rounded-full ${bg} border-2 border-primary-foreground/20 shadow-lg`} />
              ))}
            </div>
            <div>
              <p className="text-primary-foreground font-semibold text-sm">2,500+ satisfied customers</p>
              <div className="flex gap-0.5 mt-0.5">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="text-yellow-400 text-xs">★</span>
                ))}
                <span className="text-primary-foreground/60 text-xs ml-1">4.9/5 rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
