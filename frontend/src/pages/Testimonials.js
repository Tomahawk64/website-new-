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
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight text-[#7C8CFF]">
          {language === "en" ? "What Our Clients Says" : "हमारे क्लाइंट्स क्या कहते हैं"}
        </h1>
        <p className="mt-4 text-lg text-white/70 max-w-3xl">
          {language === "en"
            ? "Feedback from leaders who value consistency, professionalism, and outcomes." 
            : "ऐसे लीडर्स का फीडबैक जो निरंतरता, प्रोफेशनलिज़्म और परिणामों को महत्व देते हैं।"}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((t) => (
            <Card
              key={t.id}
              className="p-10 bg-white/[0.06] border border-white/10 shadow-[0_20px_80px_rgba(124,140,255,0.12)]"
            >
              <div className="flex flex-col items-center text-center">
                <div className="h-24 w-24 rounded-full ring-4 ring-[#7C8CFF] overflow-hidden bg-white/10">
                  {t.image ? (
                    <img
                      src={t.image}
                      alt={t.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        // Hide broken image and fall back to initials
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                  {/* Initials fallback (will show if img missing/hidden) */}
                  <div className="h-full w-full flex items-center justify-center font-heading text-2xl text-white/90">
                    {(t.name || "").split(" ").slice(0, 2).map((p) => p[0]).join("")}
                  </div>
                </div>

                <div className="mt-6 font-heading text-xl tracking-tight text-white">{t.name}</div>
                <div className="mt-1 text-sm text-[#7C8CFF]">
                  {t.position}
                </div>
                <div className="mt-1 text-xs text-white/60">{t.company}</div>

                <div className="mt-6 text-sm leading-relaxed text-white/75 whitespace-pre-line">
                  {language === "en" ? t.content : t.content_hi || t.content}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
