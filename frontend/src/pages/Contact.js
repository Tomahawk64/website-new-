import React, { useEffect, useState } from "react";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Select from "@/components/ui/select";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { language } = useLanguage();
  const [info, setInfo] = useState(null);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    company_size: "",
    budget: "",
    service_interest: "",
    message: "",
  });

  useEffect(() => {
    api.companyInfo().then(setInfo).catch(() => setInfo(null));
  }, []);

  async function submit(e) {
    e.preventDefault();
    setStatus({ type: "loading", message: "" });

    try {
      await api.createLead({ ...form, source: "contact_form", language });
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        company_size: "",
        budget: "",
        service_interest: "",
        message: "",
      });
      setStatus({
        type: "success",
        message:
          language === "en" ? "Message sent. We’ll respond within 24 hours." : "संदेश भेज दिया गया। हम 24 घंटे में जवाब देंगे।",
      });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Failed" });
    }
  }

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">
          {language === "en" ? "Contact" : "संपर्क"}
        </Badge>
        <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
          {language === "en" ? "Let’s talk" : "आइए बात करें"}
        </h1>
        <p className="mt-6 text-lg text-white/70 max-w-3xl">
          {language === "en"
            ? "Share your goals — we’ll connect you with the right specialists." 
            : "अपने लक्ष्य बताएं — हम आपको सही स्पेशलिस्ट से जोड़ेंगे।"}
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Card className="p-8">
            <div className="font-heading text-2xl tracking-tight">
              {language === "en" ? "Contact form" : "कॉन्टैक्ट फॉर्म"}
            </div>
            <form className="mt-6 space-y-4" onSubmit={submit}>
              <Input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder={language === "en" ? "Full name" : "पूरा नाम"}
                data-testid="contact-name"
                required
              />
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder={language === "en" ? "Work email" : "ईमेल"}
                data-testid="contact-email"
                required
              />
              <Input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder={language === "en" ? "Phone (optional)" : "फोन (वैकल्पिक)"}
                data-testid="contact-phone"
              />
              <Input
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                placeholder={language === "en" ? "Company (optional)" : "कंपनी (वैकल्पिक)"}
                data-testid="contact-company"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  value={form.company_size}
                  onChange={(e) => setForm((f) => ({ ...f, company_size: e.target.value }))}
                  data-testid="contact-company-size"
                >
                  <option value="">{language === "en" ? "Company size" : "कंपनी आकार"}</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-500">201-500</option>
                  <option value="500+">500+</option>
                </Select>
                <Select
                  value={form.budget}
                  onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
                  data-testid="contact-budget"
                >
                  <option value="">{language === "en" ? "Budget range" : "बजट"}</option>
                  <option value="under_10k">Under 10k</option>
                  <option value="10k_50k">10k - 50k</option>
                  <option value="50k_100k">50k - 100k</option>
                  <option value="100k_500k">100k - 500k</option>
                  <option value="500k_plus">500k+</option>
                </Select>
              </div>

              <Select
                value={form.service_interest}
                onChange={(e) => setForm((f) => ({ ...f, service_interest: e.target.value }))}
                data-testid="contact-service-interest"
              >
                <option value="">{language === "en" ? "Service interest (optional)" : "सेवा (वैकल्पिक)"}</option>
                <option value="recruitment">Recruitment Solutions</option>
                <option value="management_consulting">Management Consultancy</option>
                <option value="retail_solutions">Retail Requirement Solutions</option>
                <option value="contact_center">Virtual Contact Center</option>
                <option value="business_transformation">Business Transformation</option>
              </Select>

              <Textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder={language === "en" ? "How can we help?" : "हम कैसे मदद करें?"}
                data-testid="contact-message"
              />

              <Button type="submit" disabled={status.type === "loading"} data-testid="contact-submit">
                {status.type === "loading" ? (language === "en" ? "Sending…" : "भेज रहे…") : language === "en" ? "Send" : "भेजें"}
              </Button>

              {status.type !== "idle" ? (
                <p className={"text-sm " + (status.type === "error" ? "text-red-300" : "text-white/70")}>
                  {status.message}
                </p>
              ) : null}
            </form>
          </Card>

          <div className="space-y-6">
            <Card className="p-8">
              <div className="font-heading text-2xl tracking-tight">
                {language === "en" ? "Direct" : "डायरेक्ट"}
              </div>
              <div className="mt-4 text-white/70">
                <div>
                  <span className="text-white/60">Sales Email:</span> {info?.contact?.sales_email || info?.contact?.email || "sales@reddingtonglobal.com"}
                </div>
                <div className="mt-2">
                  <span className="text-white/60">Career Email:</span> {info?.contact?.careers_email || "careers@reddingtonglobal.com"}
                </div>
                <div className="mt-2">
                  <span className="text-white/60">Phone:</span> {info?.contact?.phone_india || "+91 9818224495"}
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="font-heading text-2xl tracking-tight">
                {language === "en" ? "Offices" : "ऑफिस"}
              </div>
              <div className="mt-4 space-y-4">
                {(info?.offices || []).map((o) => (
                  <div key={o.name} className="text-sm">
                    <div className="text-white">{o.name}</div>
                    <div className="text-white/70">{o.address}</div>
                    <div className="text-white/60">{o.country} • {o.phone}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
