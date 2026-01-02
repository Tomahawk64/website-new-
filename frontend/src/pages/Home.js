import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

import heroBg from "@/bgimage.png";

export default function Home() {
  const { language } = useLanguage();
  const [stats, setStats] = useState(null);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([api.stats(), api.services(), api.testimonials()])
      .then(([s, svcs, t]) => {
        if (cancelled) return;
        setStats(s);
        setServices(svcs);
        setTestimonials(t);
      })
      .catch(() => {
        // ignore; show graceful fallbacks
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden">
        {/* Background image layer (with brightness boost) */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(1.18) contrast(1.05)",
            transform: "scale(1.02)",
          }}
          aria-hidden="true"
        />
        {/* Overlay for readability (lighter than before) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(2,6,23,.42), rgba(2,6,23,.72))",
          }}
          aria-hidden="true"
        />

        <Container className="pt-24 md:pt-32 pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative z-10 max-w-4xl"
          >
            <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50 text-[#E2E8F0]">
              {language === "en" ? "Reddington Global Consultancy" : "रेडिंगटन ग्लोबल कंसल्टेंसी"}
            </Badge>

            <h1 className="mt-6 font-heading tracking-tight text-5xl md:text-7xl leading-[1.02]">
              {language === "en" ? "Global Consultancy" : "ग्लोबल कंसल्टेंसी"}
              <br />
              <span className="text-white/95">
                {language === "en" ? "Excellence" : "उत्कृष्टता"}
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-3xl">
              {language === "en"
                ? "Empowering Enterprises with Tailored Solutions for Recruitment, Management, Retail, and Contact Centers"
                : "भर्ती, प्रबंधन, रिटेल और कॉन्टैक्ट सेंटर के लिए कस्टमाइज़्ड समाधानों के साथ उद्यमों को सशक्त बनाना"}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="secondary" data-testid="home-primary-cta">
                <Link to="/contact">{language === "en" ? "Get Started" : "शुरू करें"}</Link>
              </Button>
              <Button asChild variant="ghost" data-testid="home-secondary-cta" className="border border-white/15 bg-black/10 hover:bg-white/5">
                <Link to="/services">{language === "en" ? "Explore" : "देखें"}</Link>
              </Button>
            </div>
          </motion.div>

          <div className="relative z-10 mt-16 md:mt-20">
            <div className="text-center">
              <h2 className="font-heading text-3xl md:text-4xl tracking-tight">
                {language === "en" ? "Our Expertise" : "हमारी विशेषज्ञता"}
              </h2>
              <p className="mt-2 text-white/70">
                {language === "en"
                  ? "Driving Business Success Across Industries"
                  : "विभिन्न उद्योगों में बिजनेस सफलता"}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: language === "en" ? "Recruitment Solutions" : "भर्ती समाधान",
                  bullets:
                    language === "en"
                      ? ["Executive Search", "Bulk Hiring", "RPO Services", "Talent Analytics"]
                      : ["एक्जीक्यूटिव सर्च", "बल्क हायरिंग", "RPO सेवाएं", "टैलेंट एनालिटिक्स"],
                },
                {
                  title: language === "en" ? "Management Consultancy" : "मैनेजमेंट कंसल्टेंसी",
                  bullets:
                    language === "en"
                      ? ["Strategy Development", "Operational Excellence", "Change Management", "Performance Optimization"]
                      : ["रणनीति विकास", "ऑपरेशनल एक्सीलेंस", "चेंज मैनेजमेंट", "परफॉर्मेंस ऑप्टिमाइज़ेशन"],
                },
                {
                  title: language === "en" ? "Retail Requirement Solutions" : "रिटेल समाधान",
                  bullets:
                    language === "en"
                      ? ["Inventory Management", "Supply Chain", "Store Operations", "Customer Experience"]
                      : ["इन्वेंटरी मैनेजमेंट", "सप्लाई चेन", "स्टोर ऑपरेशंस", "कस्टमर एक्सपीरियंस"],
                },
                {
                  title: language === "en" ? "Virtual Contact Center" : "वर्चुअल कॉन्टैक्ट सेंटर",
                  bullets:
                    language === "en"
                      ? ["24/7 Support", "Multi-channel", "Quality Assurance", "Analytics"]
                      : ["24/7 सपोर्ट", "मल्टी-चैनल", "क्वालिटी एश्योरेंस", "एनालिटिक्स"],
                },
              ].map((card) => (
                <Card key={card.title} className="p-6 bg-black/35 border border-white/10 backdrop-blur-md">
                  <div className="font-heading text-lg tracking-tight">{card.title}</div>
                  <ul className="mt-4 space-y-2 text-sm text-white/75">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-[3px] h-2 w-2 rounded-full bg-[#D4AF37]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Button asChild variant="ghost" className="border border-[#D4AF37]/30 bg-[#0A1930]/20 hover:bg-[#0A1930]/35">
                      <Link to="/services">{language === "en" ? "Learn More" : "और जानें"}</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#020617]">
        <Container className="py-20 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                k: "clients_served",
                label: language === "en" ? "Clients served" : "क्लाइंट्स",
                fallback: 200,
              },
              {
                k: "projects_completed",
                label: language === "en" ? "Projects completed" : "प्रोजेक्ट्स",
                fallback: 500,
              },
              {
                k: "satisfaction_rate",
                label: language === "en" ? "Satisfaction" : "संतुष्टि",
                fallback: 98,
                suffix: "%",
              },
            ].map((item) => (
              <Card key={item.k} className="p-8">
                <div className="text-4xl font-heading tracking-tight">
                  {(stats && stats[item.k]) || item.fallback}
                  {item.suffix || ""}
                </div>
                <div className="mt-2 text-sm text-white/70">{item.label}</div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#020617]">
        <Container className="pb-24 md:pb-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="font-heading text-3xl tracking-tight">
                {language === "en" ? "Services engineered for outcomes" : "परिणामों के लिए सेवाएं"}
              </h2>
              <p className="mt-3 text-white/70 max-w-2xl">
                {language === "en"
                  ? "Specialized teams, measurable delivery, and senior governance — across the lifecycle." 
                  : "विशेषज्ञ टीम, मापने योग्य डिलीवरी और सीनियर गवर्नेंस — पूरी यात्रा में।"}
              </p>
            </div>
            <Button asChild variant="ghost" className="hidden md:inline-flex" data-testid="home-services-link">
              <Link to="/services">{language === "en" ? "View all" : "सभी देखें"} →</Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-6">
            {services.slice(0, 5).map((s, idx) => (
              <Card
                key={s.id}
                className={
                  "p-8 " +
                  (idx === 0
                    ? "md:col-span-8 lg:col-span-7"
                    : "md:col-span-4 lg:col-span-5")
                }
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm text-white/60">{language === "en" ? "Service" : "सेवा"}</div>
                    <div className="mt-2 font-heading text-2xl tracking-tight">{language === "en" ? s.title : s.title_hi || s.title}</div>
                  </div>
                  <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">{language === "en" ? "Premium" : "प्रीमियम"}</Badge>
                </div>
                <p className="mt-4 text-white/70">{language === "en" ? s.description : s.description_hi || s.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {(s.features || []).slice(0, 4).map((f) => (
                    <Badge key={f}>{f}</Badge>
                  ))}
                </div>
                <div className="mt-8">
                  <Button asChild variant="secondary" data-testid={`home-service-${s.id}`}>
                    <Link to={`/services/${s.id}`}>{language === "en" ? "Learn more" : "और जानें"}</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#020617]">
        <Container className="pb-24 md:pb-32">
          <h2 className="font-heading text-3xl tracking-tight">
            {language === "en" ? "Trusted by leaders" : "लीडर्स का भरोसा"}
          </h2>
          <p className="mt-3 text-white/70 max-w-2xl">
            {language === "en" ? "Client outcomes that compound." : "क्लाइंट परिणाम जो बढ़ते जाते हैं।"}
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <Card key={t.id} className="p-8">
                <div className="text-white/80">“{language === "en" ? t.content : t.content_hi || t.content}”</div>
                <div className="mt-6 text-sm">
                  <div className="text-white">{t.name}</div>
                  <div className="text-white/60">{t.position}, {t.company}</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10">
            <Button asChild variant="secondary" data-testid="home-testimonials-link">
              <Link to="/testimonials">{language === "en" ? "View testimonials" : "प्रशंसापत्र देखें"}</Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
