import React, { useEffect, useState } from "react";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function Leadership() {
  const { language } = useLanguage();
  const [team, setTeam] = useState([]);

  useEffect(() => {
    api.team().then(setTeam).catch(() => setTeam([]));
  }, []);

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
          {language === "en" ? "Leadership" : "टीम"}
        </Badge>
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
          {language === "en" ? "Senior-led delivery" : "सीनियर-लीड डिलीवरी"}
        </h1>
        <p className="mt-6 text-lg text-white/70 max-w-3xl">
          {language === "en"
            ? "A leadership team built around execution rigor, client stewardship, and measurable outcomes." 
            : "एक नेतृत्व टीम जो एक्ज़ीक्यूशन रिगर, क्लाइंट स्टुअर्डशिप और मापने योग्य परिणामों पर केंद्रित है।"}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <Card key={m.id} className="p-0 overflow-hidden">
              <img
                src={m.image}
                alt={language === "en" ? m.name : m.name_hi || m.name}
                className="h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <div className="font-heading text-xl tracking-tight">
                  {language === "en" ? m.name : m.name_hi || m.name}
                </div>
                <div className="mt-1 text-sm text-white/70">
                  {language === "en" ? m.position : m.position_hi || m.position}
                </div>
                <p className="mt-4 text-sm text-white/70">
                  {language === "en" ? m.bio : m.bio_hi || m.bio}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
