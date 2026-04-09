import { Shield, Wrench, DollarSign } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const reasons = [
  { icon: Shield, title: "Reliability & Trust", desc: "Nearly two decades of honest, reliable service our customers count on.", color: "from-blue-500 to-blue-600" },
  { icon: Wrench, title: "Quality Workmanship", desc: "Certified technicians using top-quality parts for lasting results.", color: "from-indigo-500 to-indigo-600" },
  { icon: DollarSign, title: "Transparent Pricing", desc: "No hidden fees. Upfront pricing so you know what to expect.", color: "from-sky-500 to-sky-600" },
];

const WhyChooseSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-background relative overflow-hidden" ref={ref}>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      <div className="container mx-auto relative">
        <div className={`text-center animate-in-view ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Our Advantages</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-foreground">Why Choose <span className="text-gradient">AirPro</span></h2>
          <p className="mt-4 text-muted-foreground text-lg">What sets us apart from the competition.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {reasons.map((r, i) => (
            <div key={r.title} className={`text-center group hover-lift gradient-card rounded-2xl p-8 shadow-card animate-in-view stagger-${i + 1} ${isVisible ? 'visible' : ''}`}>
              <div className={`w-16 h-16 bg-gradient-to-br ${r.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <r.icon size={28} className="text-primary-foreground" />
              </div>
              <h3 className="font-bold text-xl mt-6 text-foreground">{r.title}</h3>
              <p className="text-muted-foreground mt-3 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
