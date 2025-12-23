import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function Blog() {
  const { language } = useLanguage();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.blogPosts().then(setPosts).catch(() => setPosts([]));
  }, []);

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
          {language === "en" ? "Insights" : "इनसाइट्स"}
        </Badge>
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
          {language === "en" ? "Research-backed perspectives" : "रिसर्च-आधारित दृष्टिकोण"}
        </h1>
        <p className="mt-6 text-lg text-white/70 max-w-3xl">
          {language === "en"
            ? "Short, actionable insights from our teams." 
            : "हमारी टीम से संक्षिप्त, उपयोगी इनसाइट्स।"}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Card key={p.slug} className="p-0 overflow-hidden">
              <img src={p.image_url} alt={p.title} className="h-44 w-full object-cover" loading="lazy" />
              <div className="p-6">
                <div className="text-xs text-white/60">{p.category}</div>
                <div className="mt-2 font-heading text-xl tracking-tight">
                  {language === "en" ? p.title : p.title_hi || p.title}
                </div>
                <p className="mt-3 text-sm text-white/70">
                  {language === "en" ? p.excerpt : p.excerpt_hi || p.excerpt}
                </p>
                <div className="mt-6">
                  <Button asChild variant="secondary" data-testid={`blog-read-${p.slug}`}>
                    <Link to={`/insights/${p.slug}`}>{language === "en" ? "Read" : "पढ़ें"}</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
