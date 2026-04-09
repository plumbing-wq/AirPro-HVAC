import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import howItWorksImg from "@/assets/how-it-works.jpg";

const steps = [
  { num: "01", title: "Schedule a Call", desc: "Contact us to discuss your HVAC needs and schedule a convenient appointment." },
  { num: "02", title: "On-Site Diagnosis", desc: "Our technician performs a thorough assessment of your system." },
  { num: "03", title: "Expert Repair or Install", desc: "We complete the work efficiently using premium parts and proven techniques." },
  { num: "04", title: "Quality Guarantee", desc: "Enjoy peace of mind with our satisfaction guarantee on all services." },
];

const HowItWorksSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 gradient-section relative overflow-hidden" id="how-it-works" ref={ref}>
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="container mx-auto relative">
        <div className={`text-center animate-in-view ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Our Process</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-foreground">How It Works</h2>
          <p className="mt-4 text-muted-foreground text-lg">Simple steps to get your HVAC system running perfectly.</p>
        </div>

        <div className={`mt-14 max-w-4xl mx-auto relative rounded-3xl overflow-hidden shadow-elevated animate-in-view stagger-1 ${isVisible ? 'visible' : ''}`}>
          <img src={howItWorksImg} alt="HVAC technician working" className="w-full h-72 md:h-96 object-cover" loading="lazy" width={1200} height={600} />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
          {steps.map((s, i) => (
            <div key={s.title} className={`group animate-in-view stagger-${i + 1} ${isVisible ? 'visible' : ''}`}>
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-primary group-hover:scale-110 transition-transform duration-300">
                <span className="text-primary-foreground font-bold text-sm">{s.num}</span>
              </div>
              <h3 className="font-bold text-lg mt-4 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
