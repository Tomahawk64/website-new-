import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

const OFFICE_IMG =
  "https://images.pexels.com/photos/8728559/pexels-photo-8728559.jpeg";

export default function About() {
  const { language } = useLanguage();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    api.companyInfo().then(setInfo).catch(() => {});
  }, []);

  return (
    <div>
      <section className="bg-[#020617]">
        <Container className="py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
              {language === "en" ? "About" : "परिचय"}
            </Badge>
            <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
              {language === "en"
                ? "A consultancy built for enterprise execution"
                : "एंटरप्राइज एक्ज़ीक्यूशन के लिए बनी कंसल्टेंसी"}
            </h1>
            <p className="mt-6 text-lg text-white/70">
              {language === "en"
                ? "We combine strategic clarity with operational delivery. Our teams partner with clients to create measurable improvements across people, process, and performance."
                : "हम रणनीतिक स्पष्टता और ऑपरेशनल डिलीवरी को जोड़ते हैं। हमारी टीम क्लाइंट्स के साथ मिलकर लोगों, प्रक्रियाओं और प्रदर्शन में मापने योग्य सुधार करती है।"}
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="overflow-hidden p-0">
              <div
                className="h-72 bg-cover bg-center"
                style={{ backgroundImage: `linear-gradient(rgba(2,6,23,.35),rgba(2,6,23,.65)), url(${OFFICE_IMG})` }}
                role="img"
                aria-label={language === "en" ? "Office" : "ऑफिस"}
              />
              <div className="p-8">
                <div className="font-heading text-2xl tracking-tight">
                  {language === "en" ? "Global presence, local depth" : "वैश्विक उपस्थिति, स्थानीय समझ"}
                </div>
                <p className="mt-3 text-white/70">
                  {language === "en"
                    ? "Operations across India and the USA, supporting clients with context-aware execution and senior oversight."
                    : "भारत और USA में संचालन, संदर्भ-आधारित एक्ज़ीक्यूशन और सीनियर ओवरसाइट के साथ।"}
                </p>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-6">
              <Card className="p-8">
                <div className="text-sm text-white/60">{language === "en" ? "Founded" : "स्थापना"}</div>
                <div className="mt-2 font-heading text-3xl tracking-tight">{info?.founded || 2010}</div>
                <p className="mt-3 text-white/70">
                  {language === "en"
                    ? "A track record of delivery across recruitment, consulting, and transformation." 
                    : "भर्ती, कंसल्टिंग और ट्रांसफॉर्मेशन में डिलीवरी का रिकॉर्ड।"}
                </p>
              </Card>
              <Card className="p-8">
                <div className="text-sm text-white/60">{language === "en" ? "Scale" : "स्केल"}</div>
                <div className="mt-2 font-heading text-3xl tracking-tight">
                  {info?.employees || "500+"}
                </div>
                <p className="mt-3 text-white/70">
                  {language === "en"
                    ? "A senior-led team and scalable execution bench." 
                    : "सीनियर-लीड टीम और स्केलेबल एक्ज़ीक्यूशन।"}
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
