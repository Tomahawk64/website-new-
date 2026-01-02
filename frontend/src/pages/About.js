import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

const HERO_BG =
  "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg";

function SectionHeader({ eyebrow, title, subtitle, align = "left" }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {eyebrow ? (
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">{eyebrow}</Badge>
      ) : null}
      <h2
        className={
          "mt-5 font-heading tracking-tight " +
          (align === "center" ? "text-3xl md:text-4xl" : "text-3xl md:text-4xl")
        }
      >
        {title}
      </h2>
      {subtitle ? <p className="mt-3 text-white/70 max-w-3xl mx-auto">{subtitle}</p> : null}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="mt-5 space-y-2 text-sm text-white/75">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2">
          <span className="mt-[7px] h-2 w-2 rounded-full bg-[#D4AF37]" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  const { language } = useLanguage();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    api.companyInfo().then(setInfo).catch(() => {});
  }, []);

  const content = useMemo(() => {
    // Note: Hindi copy is intentionally compact (we can expand later if needed).
    if (language !== "en") {
      return {
        hero: {
          eyebrow: "About Us",
          title: "Innovation & Excellence",
          subtitle:
            "कटिंग-एज टेक्नोलॉजी और ह्यूमन-सेंट्रिक समाधानों के साथ बेहतर कस्टमर एक्सपीरियंस — ताकि बिज़नेस ग्रोथ तेज़ हो।",
          primaryCta: "Our Values",
          secondaryCta: "Meet Leadership",
        },
        who: {
          eyebrow: "Who We Are",
          title: "Reddington Global",
          subtitle:
            "हम क्लाइंट्स की रोज़मर्रा की चुनौतियों को सरल, स्केलेबल और प्रभावी समाधानों में बदलते हैं — recruitment, operations और customer experience में।",
          bullets: [
            "Client-first problem solving",
            "Operational excellence with measurable outcomes",
            "Process + people + technology approach",
          ],
        },
        mission: {
          title: "Our Mission",
          body:
            "उद्योग में मौजूद अवसरों को पहचानकर और ज्ञात जोखिमों को कम करके, हम ग्राहकों को ठोस और टिकाऊ लाभ दिलाने के लिए काम करते हैं।",
        },
        vision: {
          title: "Our Vision",
          body:
            "प्रोसेस के हर स्टेज पर स्मार्ट ऑटोमेशन और रणनीतिक पार्टनरशिप के जरिए क्लाइंट्स के पूरे lifecycle को सरल बनाना।",
        },
        values: {
          title: "Core Values",
          items: [
            { title: "Responsive", desc: "तेज़, स्पष्ट और जिम्मेदार एक्ज़ीक्यूशन।" },
            { title: "Innovation", desc: "नए विचार, प्रैक्टिकल और स्केलेबल इम्प्लीमेंटेशन।" },
            { title: "Integrity", desc: "हर निर्णय में ईमानदारी और पारदर्शिता।" },
            { title: "Loyalty", desc: "लॉन्ग-टर्म पार्टनरशिप और भरोसा।" },
            { title: "Respect", desc: "लोगों, समय और कमिटमेंट का सम्मान।" },
          ],
        },
        whyChoose: {
          title: "Why Choose Reddington Global",
          subtitle:
            "हम रणनीति को ऑपरेशंस में बदलते हैं—टाइमलाइन, क्वालिटी और जवाबदेही के साथ।",
          cards: [
            {
              title: "Our Facts",
              body: "एक अनुभवी टीम जो निरंतर सुधार और मापने योग्य परिणामों पर केंद्रित है।",
            },
            {
              title: "Our Specification",
              body: "हर क्लाइंट के लिए सही विशेषज्ञ—विशेषकर सख़्त recruitment और delivery जरूरतों के लिए।",
            },
            {
              title: "Our Values & Beliefs",
              body: "24/7 पारदर्शी कम्युनिकेशन और भरोसेमंद सपोर्ट।",
            },
            {
              title: "Our Connections",
              body: "‘Right approach’ से काम—अव्यवस्था मैनेज करने के बजाय सिस्टम बनाना।",
            },
          ],
        },
        leadership: {
          eyebrow: "Leadership",
          title: "Meet Our Leadership",
          subtitle:
            "हमारी लीडरशिप टीम अनुभव, डिलीवरी रिगर और क्लाइंट स्टुअर्डशिप के साथ आपके बिज़नेस को आगे बढ़ाने पर केंद्रित है।",
          members: [
            {
              name: "Leader Name",
              role: "Founder & Chief Human Resources Officer",
              note: "(Image placeholder)",
            },
            {
              name: "Leader Name",
              role: "Co-Founder & Chief Executive Officer",
              note: "(Image placeholder)",
            },
          ],
        },
      };
    }

    return {
      hero: {
        eyebrow: "About Us",
        title: "Innovation & Excellence",
        subtitle:
          "Redefining customer experience through cutting-edge technology and human-centric solutions that drive business success.",
        primaryCta: "Our Values",
        secondaryCta: "Meet Leadership",
      },
      who: {
        eyebrow: "Who We Are?",
        title: "Reddington Global",
        subtitle:
          "Reddington Global is built on solving everyday problems for our clients across recruitment, operations, and customer experience — with practical execution and senior oversight.",
        bullets: [
          "Outcome-first consulting, not slideware",
          "Delivery discipline backed by clear governance",
          "People + process + technology working together",
        ],
      },
      mission: {
        title: "Our Mission",
        body:
          "We improve client outcomes by strengthening core competencies and passing measurable benefits to customers — while removing known risks and acting on opportunities across the value chain.",
      },
      vision: {
        title: "Our Vision",
        body:
          "To automate and simplify the customer lifecycle by becoming a strategic partner that deploys the right technology at every stage — without adding complexity, and always with the right governance.",
      },
      values: {
        title: "Core Values",
        items: [
          { title: "Responsive", desc: "We move fast, communicate clearly, and deliver reliably." },
          { title: "Innovation", desc: "We design modern solutions that work in the real world." },
          { title: "Integrity", desc: "We do the right thing — even when it is hard." },
          { title: "Loyalty", desc: "We build long-term partnerships, not one-off projects." },
          { title: "Respect", desc: "We respect people, time, and commitments." },
        ],
      },
      whyChoose: {
        title: "Why Choose Reddington Global",
        subtitle:
          "A senior-led team that turns strategy into execution — with transparency, quality, and accountability.",
        cards: [
          {
            title: "Our Facts",
            body: "A delivery-focused team that continuously improves and measures outcomes.",
          },
          {
            title: "Our Specification",
            body: "Specialists matched to your needs — particularly for strict recruitment and execution timelines.",
          },
          {
            title: "Our Values & Beliefs",
            body: "Transparent communication and accessibility to clients when it matters most.",
          },
          {
            title: "Our Connections",
            body: "We start with the right approach — building systems rather than managing chaos.",
          },
        ],
      },
      leadership: {
        eyebrow: "Leadership",
        title: "Meet Our Leadership",
        subtitle:
          "Experienced leaders with enterprise exposure across consulting, execution, and business development — committed to client value creation.",
        members: [
          {
            name: "Leader Name",
            role: "Founder & Chief Human Resources Officer",
            note: "(Image placeholder)",
          },
          {
            name: "Leader Name",
            role: "Co-Founder & Chief Executive Officer",
            note: "(Image placeholder)",
          },
        ],
      },
    };
  }, [language]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${HERO_BG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(1.05) contrast(1.08)",
            transform: "scale(1.02)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(2,6,23,.55), rgba(2,6,23,.86))",
          }}
          aria-hidden="true"
        />

        <Container className="pt-24 md:pt-32 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative z-10 max-w-4xl"
          >
            <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50 text-[#E2E8F0]">
              {content.hero.eyebrow}
            </Badge>
            <h1 className="mt-6 font-heading tracking-tight text-5xl md:text-7xl leading-[1.02]">
              {content.hero.title}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-3xl">
              {content.hero.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <a href="#values">{content.hero.primaryCta}</a>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="border border-white/15 bg-black/10 hover:bg-white/5"
              >
                <a href="#leadership">{content.hero.secondaryCta}</a>
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Who we are + highlights */}
      <section className="bg-[#020617]">
        <Container className="py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Card className="lg:col-span-7 p-10">
              <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">{content.who.eyebrow}</Badge>
              <h2 className="mt-5 font-heading text-3xl md:text-4xl tracking-tight">
                {content.who.title}
              </h2>
              <p className="mt-4 text-white/70">{content.who.subtitle}</p>
              <BulletList items={content.who.bullets} />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="secondary">
                  <Link to="/services">{language === "en" ? "Explore Services" : "सेवाएं देखें"}</Link>
                </Button>
                <Button asChild variant="ghost" className="border border-white/10 bg-white/5 hover:bg-white/8">
                  <Link to="/contact">{language === "en" ? "Talk to us" : "संपर्क करें"}</Link>
                </Button>
              </div>
            </Card>

            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              <Card className="p-8">
                <div className="text-sm text-white/60">{language === "en" ? "Founded" : "स्थापना"}</div>
                <div className="mt-2 font-heading text-3xl tracking-tight">{info?.founded || 2010}</div>
                <p className="mt-3 text-white/70">
                  {language === "en"
                    ? "A delivery-focused track record across recruitment, consulting, and transformation."
                    : "भर्ती, कंसल्टिंग और ट्रांसफॉर्मेशन में डिलीवरी का रिकॉर्ड।"}
                </p>
              </Card>
              <Card className="p-8">
                <div className="text-sm text-white/60">{language === "en" ? "Scale" : "स्केल"}</div>
                <div className="mt-2 font-heading text-3xl tracking-tight">{info?.employees || "500+"}</div>
                <p className="mt-3 text-white/70">
                  {language === "en"
                    ? "A senior-led team and scalable execution bench."
                    : "सीनियर-लीड टीम और स्केलेबल एक्ज़ीक्यूशन।"}
                </p>
              </Card>
              <Card className="p-8">
                <div className="text-sm text-white/60">{language === "en" ? "Coverage" : "कवरेज"}</div>
                <div className="mt-2 font-heading text-3xl tracking-tight">{language === "en" ? "India + USA" : "भारत + USA"}</div>
                <p className="mt-3 text-white/70">
                  {language === "en"
                    ? "Context-aware execution with global standards and local depth."
                    : "वैश्विक मानक और लोकल समझ के साथ एक्ज़ीक्यूशन।"}
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission / Vision */}
      <section className="bg-[#020617]">
        <Container className="pb-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-10">
              <div className="font-heading text-2xl md:text-3xl tracking-tight">{content.mission.title}</div>
              <p className="mt-4 text-white/70">{content.mission.body}</p>
            </Card>
            <Card className="p-10">
              <div className="font-heading text-2xl md:text-3xl tracking-tight">{content.vision.title}</div>
              <p className="mt-4 text-white/70">{content.vision.body}</p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section id="values" className="bg-[#020617]">
        <Container className="pb-24 md:pb-32">
          <SectionHeader
            title={content.values.title}
            subtitle={
              language === "en"
                ? "The principles that shape how we work, how we partner, and how we deliver."
                : "वे सिद्धांत जो हमारे काम, पार्टनरशिप और डिलीवरी को दिशा देते हैं।"
            }
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {content.values.items.map((v) => (
              <Card key={v.title} className="p-6">
                <div className="h-10 w-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/25 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                </div>
                <div className="mt-5 font-heading text-lg tracking-tight">{v.title}</div>
                <p className="mt-2 text-sm text-white/70">{v.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Why choose */}
      <section className="bg-[#020617]">
        <Container className="pb-24 md:pb-32">
          <SectionHeader title={content.whyChoose.title} subtitle={content.whyChoose.subtitle} align="center" />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.whyChoose.cards.map((c) => (
              <Card key={c.title} className="p-8">
                <div className="text-sm text-white/60">{language === "en" ? "Highlight" : "मुख्य बिंदु"}</div>
                <div className="mt-2 font-heading text-xl tracking-tight">{c.title}</div>
                <p className="mt-4 text-sm text-white/70">{c.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership (images intentionally left blank placeholders) */}
      <section id="leadership" className="bg-[#020617]">
        <Container className="pb-24 md:pb-32">
          <SectionHeader
            eyebrow={content.leadership.eyebrow}
            title={content.leadership.title}
            subtitle={content.leadership.subtitle}
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {content.leadership.members.map((m, idx) => (
              <Card key={idx} className="p-0 overflow-hidden">
                <div
                  className="h-52 w-full bg-[#0A1930]/50 border-b border-white/5 flex items-center justify-center"
                  aria-label={language === "en" ? "Leader photo placeholder" : "लीडर फोटो प्लेसहोल्डर"}
                  role="img"
                >
                  <div className="text-sm text-white/50">{m.note}</div>
                </div>
                <div className="p-8">
                  <div className="font-heading text-2xl tracking-tight">{m.name}</div>
                  <div className="mt-1 text-sm text-white/70">{m.role}</div>
                  <p className="mt-4 text-white/70">
                    {language === "en"
                      ? "You can replace this with the leader bio from the screenshot once images and final copy are added."
                      : "इमेज और फाइनल कॉपी जोड़ने के बाद यहाँ लीडर का बायो रख सकते हैं।"}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button asChild variant="secondary">
              <Link to="/leadership">{language === "en" ? "View full leadership" : "पूरी टीम देखें"}</Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
