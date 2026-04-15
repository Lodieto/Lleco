import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronDown } from "lucide-react";

const services = [
  { name: "Conseil & Audit IA", href: "/conseil-audit-ia" },
  { name: "Formation IA", href: "/formation-ia" },
  { name: "Développement de solutions IA", href: "/developpement-solutions-ia" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-lleco-dark/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/10"
            : "bg-transparent"
        )}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <span className="font-display text-2xl md:text-3xl font-bold tracking-tight text-lleco-text">
              Ll<span className="text-lleco-turquoise">e</span>co
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium text-lleco-text-muted hover:text-lleco-text transition-colors"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    servicesOpen && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200",
                  servicesOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                )}
              >
                <div className="glass-card p-2 min-w-[280px] !rounded-xl">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className={cn(
                        "block px-4 py-3 rounded-lg text-sm transition-colors",
                        location === service.href
                          ? "text-lleco-turquoise bg-white/5"
                          : "text-lleco-text-muted hover:text-lleco-text hover:bg-white/5"
                      )}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/a-propos"
              className={cn(
                "text-sm font-medium transition-colors",
                location === "/a-propos"
                  ? "text-lleco-turquoise"
                  : "text-lleco-text-muted hover:text-lleco-text"
              )}
            >
              À propos
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-lleco-turquoise text-lleco-dark hover:bg-lleco-turquoise/90 transition-all duration-300 hover:shadow-[0_0_20px_rgba(125,211,192,0.3)]"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden relative z-10 p-2 text-lleco-text"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="absolute inset-0 bg-lleco-dark/95 backdrop-blur-xl" />
        <div className="relative flex flex-col items-center justify-center h-full gap-6 p-8">
          <p className="text-xs uppercase tracking-widest text-lleco-text-muted mb-2">Services</p>
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className={cn(
                "text-xl font-display font-medium transition-colors",
                location === service.href
                  ? "text-lleco-turquoise"
                  : "text-lleco-text hover:text-lleco-turquoise"
              )}
            >
              {service.name}
            </Link>
          ))}
          <div className="w-16 h-px bg-white/10 my-2" />
          <Link
            href="/a-propos"
            className={cn(
              "text-xl font-display font-medium transition-colors",
              location === "/a-propos"
                ? "text-lleco-turquoise"
                : "text-lleco-text hover:text-lleco-turquoise"
            )}
          >
            À propos
          </Link>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center px-8 py-3 rounded-lg text-base font-semibold bg-lleco-turquoise text-lleco-dark hover:bg-lleco-turquoise/90 transition-all"
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
