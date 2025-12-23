import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const links = useMemo(
    () => [
      { to: "/about", label: language === "en" ? "About" : "परिचय" },
      { to: "/services", label: language === "en" ? "Services" : "सेवाएं" },
      { to: "/leadership", label: language === "en" ? "Leadership" : "टीम" },
      { to: "/testimonials", label: language === "en" ? "Testimonials" : "प्रशंसापत्र" },
      { to: "/case-studies", label: language === "en" ? "Case Studies" : "केस स्टडी" },
      { to: "/careers", label: language === "en" ? "Careers" : "करियर" },
      { to: "/insights", label: language === "en" ? "Insights" : "इनसाइट्स" },
      { to: "/contact", label: language === "en" ? "Contact" : "संपर्क" },
    ],
    [language]
  );

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: "loading", message: "" });

    try {
      await api.subscribeNewsletter({ email, language });
      setEmail("");
      setStatus({ type: "success", message: language === "en" ? "Subscribed." : "सब्सक्राइब हो गया।" });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Failed" });
    }
  }

  return (
    <footer className="border-t border-white/5 bg-[#020617]">
      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div>
            <div className="font-heading text-lg tracking-tight">Reddington Global Consultancy Pvt. Ltd.</div>
            <p className="mt-3 text-white/70 max-w-md">
              {language === "en"
                ? "Enterprise-grade consulting across recruitment, operations, retail solutions, contact centers, and business transformation."
                : "भर्ती, संचालन, रिटेल समाधान, कॉन्टैक्ट सेंटर और बिजनेस ट्रांसफॉर्मेशन में एंटरप्राइज-ग्रेड परामर्श।"}
            </p>
          </div>

          <div>
            <div className="text-sm font-medium text-white/90">{language === "en" ? "Explore" : "एक्सप्लोर"}</div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-sm px-2 py-1"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-medium text-white/90">{language === "en" ? "Newsletter" : "न्यूज़लेटर"}</div>
            <p className="mt-2 text-sm text-white/70">
              {language === "en" ? "Monthly insights, no spam." : "मासिक इनसाइट्स, बिना स्पैम।"}
            </p>
            <form className="mt-4 flex gap-2" onSubmit={onSubmit}>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === "en" ? "you@company.com" : "you@company.com"}
                data-testid="newsletter-email"
                required
              />
              <Button type="submit" data-testid="newsletter-submit" disabled={status.type === "loading"}>
                {status.type === "loading" ? (language === "en" ? "Joining…" : "जुड़ रहे…") : language === "en" ? "Join" : "जॉइन"}
              </Button>
            </form>
            {status.type !== "idle" ? (
              <p className={"mt-2 text-sm " + (status.type === "error" ? "text-red-300" : "text-white/70")}>
                {status.message}
              </p>
            ) : null}
            <p className="mt-10 text-xs text-white/50">© {new Date().getFullYear()} Reddington Global Consultancy Pvt. Ltd.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
