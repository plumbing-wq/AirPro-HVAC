import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, User, LogOut, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const links = ["About", "Services", "How It Works", "FAQ", "Contact"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-nav shadow-elevated py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-nav-foreground flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground text-sm font-black">A</div>
          <span>Air<span className="text-gradient">Pro</span> HVAC</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="px-4 py-2 text-sm text-nav-foreground/70 hover:text-nav-foreground rounded-lg hover:bg-nav-foreground/5 transition-all duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              {isAdmin && (
                <Link to="/admin">
                  <Button variant="ghost" size="sm" className="text-nav-foreground/70 hover:text-nav-foreground hover:bg-nav-foreground/5">
                    <Shield size={16} className="mr-1" /> Admin
                  </Button>
                </Link>
              )}
              <Button variant="ghost" size="sm" onClick={signOut} className="text-nav-foreground/70 hover:text-nav-foreground hover:bg-nav-foreground/5">
                <LogOut size={16} className="mr-1" /> Sign Out
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-nav-foreground/70 hover:text-nav-foreground hover:bg-nav-foreground/5">
                <User size={16} className="mr-1" /> Sign In
              </Button>
            </Link>
          )}
          <Link to="/book">
            <Button className="btn-glow gradient-primary shadow-primary border-0 hover:opacity-90 transition-all duration-300" size="sm">
              Book Now
            </Button>
          </Link>
        </div>

        <button className="md:hidden text-nav-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden glass-nav border-t border-nav-foreground/10 pb-4 animate-fade-in">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="block px-6 py-3 text-nav-foreground/80 hover:text-nav-foreground hover:bg-nav-foreground/5 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
          {user ? (
            <>
              {isAdmin && (
                <Link to="/admin" className="block px-6 py-3 text-nav-foreground/80 hover:text-nav-foreground" onClick={() => setIsOpen(false)}>
                  Admin Dashboard
                </Link>
              )}
              <button onClick={() => { signOut(); setIsOpen(false); }} className="block w-full text-left px-6 py-3 text-nav-foreground/80 hover:text-nav-foreground">
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/auth" className="block px-6 py-3 text-nav-foreground/80 hover:text-nav-foreground" onClick={() => setIsOpen(false)}>
              Sign In
            </Link>
          )}
          <div className="px-6 pt-2">
            <Link to="/book" onClick={() => setIsOpen(false)}>
              <Button size="sm" className="w-full gradient-primary border-0">Book Now</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
