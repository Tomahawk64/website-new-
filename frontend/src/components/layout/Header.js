import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const navItems = [
  { to: "/", label: { en: "Home", hi: "होम" } },
  { to: "/about", label: { en: "About", hi: "परिचय" } },
  { to: "/services", label: { en: "Services", hi: "सेवाएं" } },
  { to: "/leadership", label: { en: "Leadership", hi: "टीम" } },
  { to: "/testimonials", label: { en: "Testimonials", hi: "प्रशंसापत्र" } },
  { to: "/insights", label: { en: "Insights", hi: "इनसाइट्स" } },
  { to: "/careers", label: { en: "Careers", hi: "करियर" } },
  { to: "/contact", label: { en: "Contact", hi: "संपर्क" } },
];

export default function Header() {
  const { language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0A1930]/75 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,.25)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="px-6 md:px-12 lg:px-24">
        <div className="relative h-16 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Go to home">
            <div className="h-9 w-9 rounded-sm bg-[#D4AF37] text-[#0A1930] flex items-center justify-center font-bold">
              R
            </div>
            <div className="leading-tight">
              <div className="font-heading text-sm md:text-base tracking-tight">Reddington</div>
              <div className="text-xs text-white/60 -mt-0.5">Global Consultancy</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-2 rounded-sm text-sm transition-colors",
                    isActive ? "text-white bg-white/5" : "text-white/70 hover:text-white hover:bg-white/5"
                  )
                }
              >
                {item.label[language]}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              onClick={toggleLanguage}
              data-testid="language-toggle"
              aria-label="Toggle language"
            >
              {language === "en" ? "EN" : "हिं"}
            </Button>
            <Button asChild variant="secondary" data-testid="header-cta">
              <Link to="/contact">{language === "en" ? "Get in touch" : "संपर्क करें"}</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
