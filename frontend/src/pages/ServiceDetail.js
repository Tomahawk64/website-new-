import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Select from "@/components/ui/select";
import { api } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const { language } = useLanguage();

  const [services, setServices] = useState([]);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    company_size: "",
    budget: "",
    message: "",
  });

  useEffect(() => {
    api.services().then(setServices).catch(() => setServices([]));
  }, []);

  const service = useMemo(
    () => services.find((s) => s.id === serviceId),
    [services, serviceId]
  );

  async function submit(e) {
    e.preventDefault();
    setStatus({ type: "loading", message: "" });

    try {
      await api.createLead({
        ...form,
        service_interest: serviceId,
        source: "service_cta",
        language,
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        company_size: "",
        budget: "",
        message: "",
      });
      setStatus({
        type: "success",
        message:
          language === "en"
            ? "Thanks — we’ll respond within 24 hours." 
            : "धन्यवाद — हम 24 घंटे में जवाब देंगे।",
      });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Failed" });
    }
  }

  if (!service) {
    return (
      <div className="bg-[#020617]">
        <Container className="py-24">
          <Card className="p-10">
            <div className="font-heading text-2xl">{language === "en" ? "Service not found" : "सेवा नहीं मिली"}</div>
            <p className="mt-3 text-white/70">
              {language === "en" ? "Please choose from our services." : "कृपया हमारी सेवाओं में से चुनें।"}
            </p>
            <div className="mt-6">
              <Button asChild variant="secondary" data-testid="service-back">
                <Link to="/services">{language === "en" ? "Back to services" : "सेवाओं पर वापस"}</Link>
              </Button>
            </div>
          </Card>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-[#020617]">
      <Container className="py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <Badge className="border-[#D4AF37]/30 bg-[#0A1930]/50">{language === "en" ? "Service" : "सेवा"}</Badge>
            <h1 className="mt-6 font-heading text-4xl md:text-5xl tracking-tight">
              {language === "en" ? service.title : service.title_hi || service.title}
            </h1>
            <p className="mt-6 text-lg text-white/70">
              {language === "en" ? service.description : service.description_hi || service.description}
            </p>

            <div className="mt-8">
              <div className="text-sm text-white/60">{language === "en" ? "What’s included" : "क्या शामिल है"}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(service.features || []).map((f) => (
                  <Badge key={f}>{f}</Badge>
                ))}
              </div>
            </div>
          </div>

          <Card className="p-8">
            <div className="font-heading text-2xl tracking-tight">
              {language === "en" ? "Talk to a specialist" : "स्पेशलिस्ट से बात करें"}
            </div>
            <p className="mt-2 text-white/70">
              {language === "en"
                ? "Share your needs and we’ll route the right team." 
                : "अपनी जरूरत बताएं — हम सही टीम से जोड़ेंगे।"}
            </p>

            <form className="mt-6 space-y-4" onSubmit={submit}>
              <Input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder={language === "en" ? "Full name" : "पूरा नाम"}
                data-testid="service-form-name"
                required
              />
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder={language === "en" ? "Work email" : "ईमेल"}
                data-testid="service-form-email"
                required
              />
              <Input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder={language === "en" ? "Phone (optional)" : "फोन (वैकल्पिक)"}
                data-testid="service-form-phone"
              />
              <Input
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                placeholder={language === "en" ? "Company (optional)" : "कंपनी (वैकल्पिक)"}
                data-testid="service-form-company"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  value={form.company_size}
                  onChange={(e) => setForm((f) => ({ ...f, company_size: e.target.value }))}
                  data-testid="service-form-company-size"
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
                  data-testid="service-form-budget"
                >
                  <option value="">{language === "en" ? "Budget range" : "बजट"}</option>
                  <option value="under_10k">Under 10k</option>
                  <option value="10k_50k">10k - 50k</option>
                  <option value="50k_100k">50k - 100k</option>
                  <option value="100k_500k">100k - 500k</option>
                  <option value="500k_plus">500k+</option>
                </Select>
              </div>

              <Textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder={language === "en" ? "Tell us what success looks like…" : "आपकी जरूरत…"}
                data-testid="service-form-message"
              />

              <Button type="submit" disabled={status.type === "loading"} data-testid="service-form-submit">
                {status.type === "loading"
                  ? language === "en" ? "Submitting…" : "सबमिट…"
                  : language === "en" ? "Request consultation" : "कंसल्टेशन रिक्वेस्ट"}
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
