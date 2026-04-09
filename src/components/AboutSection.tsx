import aboutImg from "@/assets/about-img.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="about">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      <div className="container mx-auto relative" ref={ref}>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className={`animate-in-view ${isVisible ? 'visible' : ''}`}>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3 text-foreground leading-tight">
              Reliable Climate
              <br />
              <span className="text-gradient">Solutions Since 2005</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              AirPro is your trusted partner for premium climate control solutions. With over two decades
              of experience, we deliver exceptional heating, cooling, and ventilation services.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="gradient-card rounded-2xl p-6 shadow-card hover-lift">
                <p className="text-4xl font-black text-gradient">2,500+</p>
                <p className="text-muted-foreground text-sm mt-2">systems installed and serviced</p>
              </div>
              <div className="gradient-card rounded-2xl p-6 shadow-card hover-lift">
                <p className="text-4xl font-black text-gradient">98%</p>
                <p className="text-muted-foreground text-sm mt-2">customer satisfaction rate</p>
              </div>
            </div>
          </div>
          <div className={`relative animate-in-view stagger-2 ${isVisible ? 'visible' : ''}`}>
            <div className="absolute -inset-4 gradient-primary rounded-3xl opacity-10 blur-2xl" />
            <img src={aboutImg} alt="HVAC technician at work" className="relative rounded-2xl w-full object-cover shadow-elevated" loading="lazy" width={800} height={600} />
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-5 shadow-elevated">
              <p className="text-3xl font-black text-foreground">19+</p>
              <p className="text-muted-foreground text-sm">Years of Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
