import React, { useEffect, useMemo, useState } from "react";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Select from "@/components/ui/select";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function Careers() {
  const { language } = useLanguage();
  const [positions, setPositions] = useState([]);
  const [selected, setSelected] = useState("");

  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience_years: "",
    current_company: "",
    linkedin_url: "",
    cover_letter: "",
  });

  useEffect(() => {
    api.positions().then(setPositions).catch(() => setPositions([]));
  }, []);

  const selectedPosition = useMemo(
    () => positions.find((p) => p.id === selected),
    [positions, selected]
  );

  async function submit(e) {
    e.preventDefault();
    setStatus({ type: "loading", message: "" });

    try {
      await api.applyCareer({
        ...form,
        position: selectedPosition?.title || selected || "General",
        experience_years: Number(form.experience_years || 0),
        language,
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        experience_years: "",
        current_company: "",
        linkedin_url: "",
        cover_letter: "",
      });
      setSelected("");
      setStatus({
        type: "success",
        message:
          language === "en"
            ? "Application submitted. We’ll reach out if there’s a fit." 
            : "आवेदन सबमिट हो गया। उपयुक्त होने पर हम संपर्क करेंगे।",
      });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Failed" });
    }
  }

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
          {language === "en" ? "Careers" : "करियर"}
        </Badge>
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
          {language === "en" ? "Work with high standards" : "उच्च मानकों के साथ काम करें"}
        </h1>
        <p className="mt-6 text-lg text-white/70 max-w-3xl">
          {language === "en"
            ? "We hire operators, analysts, and consultants who care about execution quality and client impact." 
            : "हम ऐसे ऑपरेटर्स, एनालिस्ट्स और कंसल्टेंट्स को हायर करते हैं जो क्वालिटी और इम्पैक्ट को महत्व देते हैं।"}
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="text-sm text-white/60">{language === "en" ? "Open roles" : "ओपन रोल्स"}</div>
            <div className="mt-4 grid grid-cols-1 gap-4">
              {positions.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p.id)}
                  className={
                    "text-left rounded-lg border p-6 transition-colors " +
                    (selected === p.id
                      ? "border-[#D4AF37]/50 bg-[#0A1930]/50"
                      : "border-white/10 bg-[#0A1930]/20 hover:border-[#D4AF37]/40")
                  }
                  data-testid={`career-select-${p.id}`}
                >
                  <div className="font-heading text-xl tracking-tight">
                    {language === "en" ? p.title : p.title_hi || p.title}
                  </div>
                  <div className="mt-2 text-sm text-white/70">{p.location} • {p.type} • {p.experience}</div>
                  <div className="mt-3 text-sm text-white/70">{p.description}</div>
                </button>
              ))}
            </div>
          </div>

          <Card className="p-8">
            <div className="font-heading text-2xl tracking-tight">
              {language === "en" ? "Apply" : "आवेदन"}
            </div>
            <p className="mt-2 text-white/70">
              {language === "en"
                ? "We respond quickly for strong fits." 
                : "उपयुक्त उम्मीदवारों के लिए हम जल्दी जवाब देते हैं।"}
            </p>

            <form className="mt-6 space-y-4" onSubmit={submit}>
              <Select value={selected} onChange={(e) => setSelected(e.target.value)} data-testid="career-position" required>
                <option value="">{language === "en" ? "Select a role" : "रोल चुनें"}</option>
                {positions.map((p) => (
                  <option key={p.id} value={p.id}>
                    {language === "en" ? p.title : p.title_hi || p.title}
                  </option>
                ))}
              </Select>

              <Input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder={language === "en" ? "Full name" : "पूरा नाम"}
                data-testid="career-name"
                required
              />
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder={language === "en" ? "Email" : "ईमेल"}
                data-testid="career-email"
                required
              />
              <Input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder={language === "en" ? "Phone" : "फोन"}
                data-testid="career-phone"
                required
              />
              <Input
                type="number"
                min={0}
                value={form.experience_years}
                onChange={(e) => setForm((f) => ({ ...f, experience_years: e.target.value }))}
                placeholder={language === "en" ? "Years of experience" : "अनुभव (वर्ष)"}
                data-testid="career-experience"
                required
              />
              <Input
                value={form.current_company}
                onChange={(e) => setForm((f) => ({ ...f, current_company: e.target.value }))}
                placeholder={language === "en" ? "Current company (optional)" : "वर्तमान कंपनी (वैकल्पिक)"}
                data-testid="career-company"
              />
              <Input
                value={form.linkedin_url}
                onChange={(e) => setForm((f) => ({ ...f, linkedin_url: e.target.value }))}
                placeholder={language === "en" ? "LinkedIn URL (optional)" : "LinkedIn URL (वैकल्पिक)"}
                data-testid="career-linkedin"
              />
              <Textarea
                value={form.cover_letter}
                onChange={(e) => setForm((f) => ({ ...f, cover_letter: e.target.value }))}
                placeholder={language === "en" ? "Short note (optional)" : "संक्षिप्त नोट (वैकल्पिक)"}
                data-testid="career-cover"
              />

              <Button type="submit" disabled={status.type === "loading"} data-testid="career-submit">
                {status.type === "loading" ? (language === "en" ? "Submitting…" : "सबमिट…") : language === "en" ? "Submit application" : "आवेदन सबमिट"}
              </Button>
              {status.type !== "idle" ? (
                <p className={"text-sm " + (status.type === "error" ? "text-red-300" : "text-white/70")}>
                  {status.message}
                </p>
              ) : null}
            </form>
          </Card>
        </div>
      </Container>
    </div>
  );
}
