import React, { useEffect, useState } from "react";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function Testimonials() {
  const { language } = useLanguage();
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.testimonials().then(setItems).catch(() => setItems([]));
  }, []);

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
          {language === "en" ? "Testimonials" : "प्रशंसापत्र"}
        </Badge>
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
          {language === "en" ? "Proof of delivery" : "डिलीवरी का प्रमाण"}
        </h1>
        <p className="mt-6 text-lg text-white/70 max-w-3xl">
          {language === "en"
            ? "Selected feedback from leaders who value execution quality." 
            : "एक्ज़ीक्यूशन क्वालिटी को महत्व देने वाले लीडर्स से चयनित फीडबैक।"}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t) => (
            <Card key={t.id} className="p-8">
              <div className="text-white/85">“{language === "en" ? t.content : t.content_hi || t.content}”</div>
              <div className="mt-6 text-sm">
                <div className="text-white">{t.name}</div>
                <div className="text-white/60">{t.position}, {t.company}</div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
