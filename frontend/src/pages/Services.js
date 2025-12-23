import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function Services() {
  const { language } = useLanguage();
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.services().then(setServices).catch(() => setServices([]));
  }, []);

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
            {language === "en" ? "Services" : "सेवाएं"}
          </Badge>
          <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
            {language === "en" ? "What we deliver" : "हम क्या डिलीवर करते हैं"}
          </h1>
          <p className="mt-6 text-lg text-white/70">
            {language === "en"
              ? "Modular engagements with senior governance and measurable outcomes." 
              : "सीनियर गवर्नेंस और मापने योग्य परिणामों के साथ मॉड्यूलर एंगेजमेंट्स।"}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Card key={s.id} className="p-8">
              <div className="font-heading text-2xl tracking-tight">
                {language === "en" ? s.title : s.title_hi || s.title}
              </div>
              <p className="mt-3 text-white/70">{language === "en" ? s.description : s.description_hi || s.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(s.features || []).slice(0, 4).map((f) => (
                  <Badge key={f}>{f}</Badge>
                ))}
              </div>
              <div className="mt-8">
                <Button asChild variant="secondary" data-testid={`services-learn-${s.id}`}>
                  <Link to={`/services/${s.id}`}>{language === "en" ? "View service" : "सेवा देखें"}</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
