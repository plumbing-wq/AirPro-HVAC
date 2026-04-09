import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  { q: "Do you offer 24/7 emergency service?", a: "Yes, we provide round-the-clock emergency HVAC services. Our technicians are always on call to handle urgent heating and cooling issues." },
  { q: "Can you install an energy-efficient HVAC system?", a: "Absolutely! We specialize in high-efficiency systems that reduce energy consumption and lower your utility bills." },
  { q: "What brands do you install and repair?", a: "We work with all major HVAC brands including Carrier, Trane, Lennox, Rheem, Goodman, and many more." },
  { q: "Do you offer financing options?", a: "Yes, we offer flexible financing plans to make HVAC installations and major repairs more affordable." },
  { q: "How often should I schedule maintenance?", a: "We recommend at least twice a year — spring for cooling and fall for heating — to keep your system efficient." },
];

const FAQSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 gradient-section relative overflow-hidden" id="faq" ref={ref}>
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="container mx-auto relative">
        <div className="grid md:grid-cols-2 gap-16">
          <div className={`animate-in-view ${isVisible ? 'visible' : ''}`}>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3 text-foreground leading-tight">
              Frequently Asked
              <br />
              <span className="text-gradient">Questions</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Everything you need to know about our HVAC services. Can't find the answer? Reach out to our team.
            </p>
            <Button asChild className="mt-8 gradient-primary shadow-primary border-0 btn-glow rounded-xl px-6 h-12 hover:opacity-90 transition-all">
              <Link to="/contact">
                Contact Us
                <ArrowRight className="ml-2" size={16} />
              </Link>
            </Button>
          </div>
          <div className={`animate-in-view stagger-2 ${isVisible ? 'visible' : ''}`}>
            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl px-6 shadow-card border border-border/50 data-[state=open]:shadow-card-hover transition-shadow">
                  <AccordionTrigger className="text-left text-foreground font-medium hover:no-underline py-5">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
