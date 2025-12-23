import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function BlogPost() {
  const { slug } = useParams();
  const { language } = useLanguage();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setError(null);
    api
      .blogPost(slug)
      .then(setPost)
      .catch((e) => setError(e));
  }, [slug]);

  if (error) {
    return (
      <div className="bg-[#020617]">
        <Container className="py-24">
          <Card className="p-10">
            <div className="font-heading text-2xl">
              {language === "en" ? "Post not found" : "पोस्ट नहीं मिली"}
            </div>
            <p className="mt-3 text-white/70">{error.message}</p>
            <div className="mt-6">
              <Button asChild variant="secondary" data-testid="blog-back">
                <Link to="/insights">{language === "en" ? "Back to insights" : "इनसाइट्स पर वापस"}</Link>
              </Button>
            </div>
          </Card>
        </Container>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="bg-[#020617]">
        <Container className="py-24">
          <div className="text-white/70">{language === "en" ? "Loading…" : "लोड हो रहा…"}</div>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">{post.category}</Badge>
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
          {language === "en" ? post.title : post.title_hi || post.title}
        </h1>
        <div className="mt-6 text-sm text-white/60">{post.author} • {new Date(post.created_at).toLocaleDateString()}</div>

        {post.image_url ? (
          <img
            src={post.image_url}
            alt={post.title}
            className="mt-10 rounded-lg border border-white/10 w-full max-h-[420px] object-cover"
          />
        ) : null}

        <Card className="mt-10 p-8">
          <div className="prose prose-invert max-w-none">
            <div className="text-white/80 whitespace-pre-wrap">
              {language === "en" ? post.content : post.content_hi || post.content}
            </div>
          </div>
        </Card>

        <div className="mt-10">
          <Button asChild variant="secondary" data-testid="blog-back-bottom">
            <Link to="/insights">{language === "en" ? "Back to insights" : "इनसाइट्स पर वापस"}</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
