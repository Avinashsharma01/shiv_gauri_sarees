"use client";

import React, { useMemo, useState } from "react";
import { MapPin, Send, Info } from "lucide-react";
import { YouTubeIcon } from "./BrandMark";
import { BUSINESS_CONFIG } from "@/lib/site-config";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";
import { WhatsAppPreviewCard } from "./WhatsAppPreviewCard";

export function ContactSection() {
  const { language, showToast } = useShowroom();
  const [name, setName] = useState("");
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [collection, setCollection] = useState("Banarasi Silk");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const previewText = useMemo(() => {
    return [
      "Namaste Shiv Gauri Sarees,",
      "",
      "I would like to connect regarding your wholesale saree collections.",
      "",
      `Name: ${name.trim() || "Boutique Buyer"}`,
      `Shop Name: ${shopName.trim() || "Your Store / Boutique"}`,
      `City: ${city.trim() || "Your City"}`,
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      `Interested Collection: ${collection}`,
      message.trim() ? `Message: ${message.trim()}` : "",
      "",
      "Please share wholesale catalogue details, pricing and dispatch information.",
      "",
      "Thank you.",
    ]
      .filter((line, idx, arr) => {
        if (line !== "") return true;
        return idx > 0 && arr[idx - 1] !== "";
      })
      .join("\n");
  }, [name, shopName, city, phone, collection, message]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    showToast(
      language === "hi"
        ? "डेमो पूछताछ पूर्वावलोकन तैयार किया गया"
        : "Demo enquiry preview prepared"
    );
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="border-b border-[#B78A46]/30 pb-6">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
          {t(UI_COPY.contact.eyebrow, language)}
        </p>
        <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#380816] sm:text-4xl">
          {t(UI_COPY.contact.title, language)}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#5C514A] sm:text-base">
          {t(UI_COPY.contact.subtitle, language)}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-[#B78A46]/35 bg-[#F3E8D7]/40 p-5 sm:p-7 lg:col-span-7"
        >
          <div className="flex items-start gap-2.5 border border-[#B78A46]/45 bg-[#FFF9F0] p-3 text-xs text-[#380816]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#650F29]" />
            <span>{t(UI_COPY.contact.demoBanner, language)}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold tracking-wider text-[#380816] uppercase">
                {t(UI_COPY.contact.name, language)}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={language === "hi" ? "अमित शर्मा" : "e.g. Amit Sharma"}
                className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B] placeholder:text-[#5C514A]/50"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold tracking-wider text-[#380816] uppercase">
                {t(UI_COPY.contact.shopName, language)}
              </span>
              <input
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder={
                  language === "hi"
                    ? "शर्मा एथनिक बुटीक"
                    : "e.g. Sharma Ethnic Boutique"
                }
                className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B] placeholder:text-[#5C514A]/50"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold tracking-wider text-[#380816] uppercase">
                {t(UI_COPY.contact.city, language)}
              </span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={language === "hi" ? "जयपुर" : "e.g. Jaipur"}
                className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B] placeholder:text-[#5C514A]/50"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold tracking-wider text-[#380816] uppercase">
                {t(UI_COPY.contact.phone, language)}
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B] placeholder:text-[#5C514A]/50"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold tracking-wider text-[#380816] uppercase">
              {t(UI_COPY.contact.collection, language)}
            </span>
            <select
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
              className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B]"
            >
              <option value="Banarasi Silk">Banarasi Silk</option>
              <option value="Bridal Collection">Bridal Collection</option>
              <option value="Designer Sarees">Designer Sarees</option>
              <option value="Cotton Collection">Cotton Collection</option>
              <option value="Party Wear">Party Wear</option>
              <option value="Printed & Daily">Printed & Daily</option>
              <option value="Mixed Wholesale Assortment">
                Mixed Wholesale Assortment
              </option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold tracking-wider text-[#380816] uppercase">
              {t(UI_COPY.contact.message, language)}
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                language === "hi"
                  ? "अपने शोरूम की मौसमी आवश्यकता या फैब्रिक प्राथमिकता बताएं..."
                  : "Share your boutique requirements, preferred fabrics, or festive assortment needs..."
              }
              className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B] placeholder:text-[#5C514A]/50"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#650F29] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#380816]"
          >
            <Send className="h-4 w-4 text-[#D5B278]" />
            <span>{t(UI_COPY.contact.submit, language)}</span>
          </button>

          {submitted && (
            <p className="text-xs font-medium text-[#650F29]">
              {language === "hi"
                ? "दाईं ओर आपका व्हाट्सऐप पूछताछ पूर्वावलोकन अपडेट हो गया है (डेमो मोड सक्रिय)।"
                : "Your WhatsApp enquiry preview is updated on the right (Demo Mode active — no external message sent)."}
            </p>
          )}
        </form>

        {/* Right Info + Live Preview */}
        <div className="space-y-5 lg:col-span-5">
          <div className="border border-[#B78A46]/35 bg-[#380816] p-5 text-[#FFF9F0]">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D5B278]" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#D5B278] uppercase">
                  {language === "hi" ? "व्यवसाय केंद्र" : "Wholesale Hub"}
                </p>
                <p className="mt-1 font-serif text-xl font-semibold">
                  {language === "hi"
                    ? BUSINESS_CONFIG.brandNameHi
                    : BUSINESS_CONFIG.brandName}
                </p>
                <p className="text-sm text-[#F3E8D7]/85">
                  {language === "hi"
                    ? BUSINESS_CONFIG.locationHi
                    : BUSINESS_CONFIG.location}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-[#B78A46]/25 pt-4 text-sm">
              <YouTubeIcon className="h-4 w-4 shrink-0 text-[#D5B278]" />
              <a
                href={BUSINESS_CONFIG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F3E8D7] underline underline-offset-4 hover:text-[#D5B278]"
              >
                {BUSINESS_CONFIG.youtubeHandle}
              </a>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
              {t(UI_COPY.enquiry.previewHeading, language)}
            </p>
            <WhatsAppPreviewCard message={previewText} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
