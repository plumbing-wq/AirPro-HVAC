import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import serviceAc from "@/assets/service-ac.jpg";
import serviceHeating from "@/assets/service-heating.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";
import serviceEmergency from "@/assets/service-emergency.jpg";
import serviceDuct from "@/assets/service-duct.jpg";
import serviceInspection from "@/assets/service-inspection.jpg";

const services = [
  { title: "AC Installation", desc: "Expert installation of high-efficiency air conditioning systems for optimal comfort.", img: serviceAc },
  { title: "Heating Systems", desc: "Comprehensive heating solutions including furnace and boiler installation.", img: serviceHeating },
  { title: "Maintenance Plans", desc: "Regular maintenance programs to keep your system at peak efficiency.", img: serviceMaintenance },
  { title: "Emergency Repair", desc: "24/7 emergency repair services to restore your comfort fast.", img: serviceEmergency },
  { title: "Duct Cleaning", desc: "Professional air duct cleaning for better air quality and performance.", img: serviceDuct },
  { title: "System Inspections", desc: "Thorough inspections to catch issues before they become costly.", img: serviceInspection },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 gradient-section relative overflow-hidden" id="services">
      <div className="absolute inset-0 bg-dots opacity-40" />
      <div className="container mx-auto relative" ref={ref}>
        <div className={`text-center animate-in-view ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-foreground">Our Services</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            From installation to maintenance, comprehensive HVAC solutions tailored to your needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group bg-card rounded-2xl overflow-hidden shadow-card hover-lift cursor-pointer animate-in-view stagger-${i + 1} ${isVisible ? 'visible' : ''}`}
            >
              <div className="h-52 overflow-hidden relative">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full gradient-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 shadow-primary">
                  <ArrowUpRight className="text-primary-foreground" size={18} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{s.title}</h3>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 animate-in-view stagger-6 ${isVisible ? 'visible' : ''}`}>
          <Button asChild className="gradient-primary shadow-primary border-0 btn-glow rounded-xl px-8 h-12 hover:opacity-90 transition-all">
            <Link to="/book">
              View All Services
              <ArrowUpRight className="ml-2" size={16} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
