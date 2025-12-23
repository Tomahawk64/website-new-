import React, { useEffect, useState } from "react";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import { apiFetch } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function CaseStudies() {
  const { language } = useLanguage();
  const [items, setItems] = useState([]);

  useEffect(() => {
    apiFetch("/api/case-studies")
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
          {language === "en" ? "Case Studies" : "केस स्टडी"}
        </Badge>
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
          {language === "en" ? "Outcomes that compound" : "परिणाम जो बढ़ते जाते हैं"}
        </h1>
        <p className="mt-6 text-lg text-white/70 max-w-3xl">
          {language === "en"
            ? "A snapshot of delivery patterns and measurable improvements." 
            : "डिलीवरी पैटर्न और मापने योग्य सुधारों की झलक।"}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((cs) => (
            <Card key={cs.id} className="p-8">
              <div className="text-xs text-white/60">{cs.industry}</div>
              <div className="mt-2 font-heading text-2xl tracking-tight">{cs.title}</div>
              <p className="mt-3 text-sm text-white/70">{cs.summary}</p>
              <div className="mt-6 text-sm text-white/70 space-y-1">
                {(cs.outcomes || []).map((o) => (
                  <div key={o}>{o}</div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
