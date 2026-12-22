"use client";

import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { BrandMark, YouTubeIcon } from "./BrandMark";
import { BUSINESS_CONFIG } from "@/lib/site-config";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function Footer() {
  const { language, setEnquiryDrawerOpen } = useShowroom();

  const collectionLinks = [
    {
      href: "/collections?category=Banarasi+Silk",
      label: { en: "Banarasi Silk", hi: "बनारसी सिल्क" },
    },
    {
      href: "/collections?category=Bridal+Collection",
      label: { en: "Bridal Collection", hi: "ब्राइडल कलेक्शन" },
    },
    {
      href: "/collections?category=Designer+Sarees",
      label: { en: "Designer Sarees", hi: "डिज़ाइनर साड़ियाँ" },
    },
    {
      href: "/collections?category=Cotton+Collection",
      label: { en: "Cotton Collection", hi: "कॉटन कलेक्शन" },
    },
    {
      href: "/collections?category=Party+Wear",
      label: { en: "Party Wear", hi: "पार्टी वियर" },
    },
    {
      href: "/collections?new=true",
      label: { en: "New Arrivals", hi: "नया कलेक्शन" },
    },
  ];

  return (
    <footer className="border-t border-[#B78A46]/35 bg-[#380816] pb-24 text-[#FFF9F0] lg:pb-10">
      {/* Subtle gold zari top accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#380816] via-[#B78A46] to-[#380816]" />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <BrandMark className="h-12 w-12 shrink-0" variant="gold" />
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-wide text-[#FFF9F0]">
                  {language === "hi"
                    ? BUSINESS_CONFIG.brandNameHi
                    : BUSINESS_CONFIG.brandName}
                </h2>
                <p className="text-[11px] tracking-[0.2em] text-[#D5B278] uppercase">
                  {language === "hi"
                    ? BUSINESS_CONFIG.locationHi
                    : BUSINESS_CONFIG.location}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F3E8D7]/80">
              {language === "hi"
                ? "सूरत से बुटीक, रिटेल शोरूम और रीसेलर्स के लिए थोक साड़ी संग्रह और सुव्यवस्थित व्हाट्सऐप पूछताछ का डिजिटल अनुभव।"
                : "A digital wholesale showroom concept curated for boutiques, retail counters and saree resellers looking to explore collections and prepare WhatsApp enquiries effortlessly."}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 border border-[#B78A46]/40 bg-[#650F29]/50 px-3 py-1.5 text-xs text-[#E4C58D]">
              <span>
                {language === "hi"
                  ? "डेमो मोड सक्रिय • सैंपल कैटलॉग"
                  : "Demo Mode Active • Illustrative Sample Catalogue"}
              </span>
            </div>
          </div>

          {/* Collection Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D5B278] uppercase">
              {t(UI_COPY.footer.quickCollections, language)}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {collectionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#F3E8D7]/85 transition-colors hover:text-[#D5B278]"
                  >
                    {t(link.label, language)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Wholesale Desk Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D5B278] uppercase">
              {t(UI_COPY.footer.wholesaleDesk, language)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F3E8D7]/85">
              <li>
                <Link href="/enquiry" className="hover:text-[#D5B278]">
                  {t(UI_COPY.nav.enquiryBag, language)}
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#D5B278]">
                  {t(UI_COPY.nav.wishlist, language)}
                </Link>
              </li>
              <li>
                <Link href="/#wholesale" className="hover:text-[#D5B278]">
                  {t(UI_COPY.nav.wholesale, language)}
                </Link>
              </li>
              <li>
                <Link href="/#fabrics" className="hover:text-[#D5B278]">
                  {language === "hi" ? "फैब्रिक गाइड" : "Fabric Explorer"}
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[#D5B278]">
                  {t(UI_COPY.nav.contact, language)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Channel */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D5B278] uppercase">
              {t(UI_COPY.footer.connect, language)}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#F3E8D7]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B78A46]" />
                <span>
                  {language === "hi"
                    ? BUSINESS_CONFIG.locationHi
                    : BUSINESS_CONFIG.location}
                </span>
              </div>

              <a
                href={BUSINESS_CONFIG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#D5B278]"
              >
                <YouTubeIcon className="h-4 w-4 shrink-0 text-[#B78A46]" />
                <span>{BUSINESS_CONFIG.youtubeHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>

              <button
                type="button"
                onClick={() => setEnquiryDrawerOpen(true)}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 border border-[#B78A46]/60 bg-[#650F29] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:border-[#D5B278] hover:bg-[#7C1836]"
              >
                <MessageCircle className="h-4 w-4 text-[#D5B278]" />
                <span>{t(UI_COPY.wholesale.cta, language)}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom disclosure bar */}
        <div className="mt-12 border-t border-[#B78A46]/25 pt-6">
          <div className="flex flex-col items-start justify-between gap-3 text-xs text-[#F3E8D7]/70 sm:flex-row sm:items-center">
            <p className="font-medium text-[#E4C58D]">
              {language === "hi"
                ? BUSINESS_CONFIG.disclosureHi
                : BUSINESS_CONFIG.disclosureEn}
            </p>
            <p className="text-[11px] tracking-wider text-[#F3E8D7]/55 uppercase">
              Concept Design & Digital Craft by {BUSINESS_CONFIG.agencyName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
