import { ArrowUpRight } from "lucide-react";
import ctaBg from "@/assets/cta-bg.jpg";

const FooterSection = () => {
  return (
    <>
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={ctaBg} alt="HVAC professional" className="w-full h-full object-cover" loading="lazy" width={1920} height={800} />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-footer" />
      </div>
      <footer className="bg-footer text-footer-foreground pt-16 pb-8" id="contact">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <h3 className="font-bold text-xl text-primary-foreground flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground text-sm font-black">A</div>
                AirPro HVAC
              </h3>
              <p className="text-sm mt-4 text-footer-foreground/60 leading-relaxed">
                Professional climate solutions for your home and business. Serving the community since 2005.
              </p>
            </div>
            {[
              { title: "Services", items: ["AC Installation", "Heating Systems", "Maintenance Plans", "Emergency Repair"] },
              { title: "Company", items: ["About Us", "Our Team", "FAQ", "Careers"] },
              { title: "Contact", items: ["(555) 123-4567", "info@airprohvac.com", "123 Climate Ave", "Springfield, IL 62701"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold text-sm text-primary-foreground mb-4 uppercase tracking-wider">{col.title}</h4>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li key={item} className="text-sm text-footer-foreground/60 hover:text-footer-foreground transition-colors cursor-pointer flex items-center gap-1 group">
                      {item}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-footer-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between text-sm text-footer-foreground/40">
            <p>© 2025 AirPro HVAC. All rights reserved.</p>
            <div className="flex gap-6 mt-2 md:mt-0">
              <span className="hover:text-footer-foreground/70 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-footer-foreground/70 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterSection;
