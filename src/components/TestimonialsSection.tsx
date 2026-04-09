import { Star, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  { name: "James R.", role: "Homeowner", text: "AirPro replaced our whole HVAC system in one day. The team was professional, clean, and incredibly efficient. Our energy bills have dropped significantly.", rating: 5 },
  { name: "Linda M.", role: "Business Owner", text: "I've used AirPro for all my HVAC needs since 2018. They're always on time, fair with pricing, and their technicians really know their stuff.", rating: 5 },
  { name: "Carlos G.", role: "Property Manager", text: "When our AC broke down in the middle of a heatwave, AirPro came to the rescue within hours. They diagnosed the issue quickly and had us cool again by evening.", rating: 5 },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-background relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      <div className="container mx-auto relative">
        <div className={`text-center animate-in-view ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-foreground">What Our Clients <span className="text-gradient">Say</span></h2>
          <p className="mt-4 text-muted-foreground text-lg">Don't take our word for it — hear from our satisfied customers.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`group gradient-card rounded-2xl p-8 shadow-card hover-lift relative overflow-hidden animate-in-view stagger-${i + 1} ${isVisible ? 'visible' : ''}`}>
              <Quote className="absolute top-6 right-6 text-primary/10" size={40} />
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mt-5 leading-relaxed">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-border">
                <div className="w-11 h-11 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
