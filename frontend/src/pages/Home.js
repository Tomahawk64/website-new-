import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

const HERO_BG =
  "https://images.pexels.com/photos/4957793/pexels-photo-4957793.jpeg";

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
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(2,6,23,.75),rgba(2,6,23,.85)), url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container className="py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50 text-[#E2E8F0]">
              {language === "en" ? "Enterprise Consulting" : "एंटरप्राइज कंसल्टिंग"}
            </Badge>
            <h1 className="mt-6 font-heading tracking-tight text-4xl md:text-6xl leading-[1.05]">
              {language === "en"
                ? "Transforming businesses. Empowering growth."
                : "व्यवसायों का परिवर्तन। विकास का सशक्तिकरण।"}
            </h1>
            <p className="mt-6 text-lg text-white/80 max-w-2xl">
              {language === "en"
                ? "Premium consulting across recruitment, management, retail solutions, virtual contact centers, and business transformation — built for outcomes." 
                : "भर्ती, प्रबंधन, रिटेल समाधान, वर्चुअल कॉन्टैक्ट सेंटर और बिजनेस ट्रांसफॉर्मेशन में प्रीमियम परामर्श — परिणाम केंद्रित।"}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild data-testid="home-primary-cta">
                <Link to="/contact">{language === "en" ? "Request a consultation" : "कंसल्टेशन रिक्वेस्ट"}</Link>
              </Button>
              <Button asChild variant="secondary" data-testid="home-secondary-cta">
                <Link to="/services">{language === "en" ? "Explore services" : "सेवाएं देखें"}</Link>
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="bg-[#020617]">
        <Container className="py-24 md:py-32">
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
