"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Info,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  User,
  Phone,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { BUSINESS_CONFIG } from "@/lib/site-config";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";
import { WhatsAppPreviewCard } from "@/components/WhatsAppPreviewCard";

export default function EnquiryPage() {
  const {
    hydrated,
    language,
    enquiryBag,
    updateEnquiryQty,
    updateEnquiryColour,
    removeFromEnquiry,
    clearEnquiryBag,
    totalDesigns,
    totalQuantity,
    buyerDetails,
    setBuyerDetails,
    buildWhatsAppMessage,
  } = useShowroom();

  const message = buildWhatsAppMessage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-24 sm:px-6 sm:py-14 lg:px-8 lg:pb-16">
      <div className="border-b border-[#B78A46]/35 pb-6">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
          {language === "hi"
            ? "व्हाट्सऐप थोक ऑर्डर ब्रीफ"
            : "Wholesale WhatsApp Brief Builder"}
        </p>
        <div className="mt-1.5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h1 className="font-serif text-3xl font-semibold text-[#380816] sm:text-5xl">
            {t(UI_COPY.enquiry.title, language)}
          </h1>
          <p className="text-sm font-medium text-[#650F29]">
            {hydrated ? totalDesigns : 0} {t(UI_COPY.enquiry.totalDesigns, language)} •{" "}
            {hydrated ? totalQuantity : 0} {t(UI_COPY.enquiry.piecesUnit, language)}
          </p>
        </div>
      </div>

      {/* Demo Safety Banner */}
      <div className="mt-6 flex items-start gap-3 border border-[#B78A46]/50 bg-[#F3E8D7]/70 p-4 text-xs text-[#380816] sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#650F29]" />
        <span>
          {BUSINESS_CONFIG.demoMode
            ? t(UI_COPY.contact.demoBanner, language)
            : language === "hi"
              ? "लाइव व्हाट्सऐप मोड सक्रिय है।"
              : "Live WhatsApp integration active."}
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Items & Buyer Details */}
        <div className="space-y-6 lg:col-span-7">
          {enquiryBag.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-[#B78A46]/50 bg-[#F3E8D7]/40 px-6 py-16 text-center">
              <ShoppingBag className="h-10 w-10 text-[#B78A46]" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-[#380816]">
                {t(UI_COPY.enquiry.emptyTitle, language)}
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#5C514A]">
                {t(UI_COPY.enquiry.emptyDesc, language)}
              </p>
              <Link
                href="/collections"
                className="mt-6 inline-flex items-center gap-2 bg-[#650F29] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase hover:bg-[#380816]"
              >
                <span>{t(UI_COPY.hero.primaryCta, language)}</span>
                <ArrowRight className="h-4 w-4 text-[#D5B278]" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
                  {language === "hi"
                    ? "चयनित साड़ी डिज़ाइन"
                    : "Selected Designs in Enquiry"}
                </h2>
                <button
                  type="button"
                  onClick={clearEnquiryBag}
                  className="text-xs font-medium text-[#650F29] underline underline-offset-4"
                >
                  {t(UI_COPY.enquiry.clearBag, language)}
                </button>
              </div>

              {enquiryBag.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                return (
                  <div
                    key={`${item.productId}-${item.selectedColour}`}
                    className="flex flex-col gap-4 border border-[#B78A46]/35 bg-[#FFF9F0] p-4 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/product/${item.designCode.toLowerCase()}`}
                      className="relative h-28 w-24 shrink-0 overflow-hidden border border-[#B78A46]/30 bg-[#F3E8D7]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </Link>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                            {item.designCode} • {item.fabric}
                          </p>
                          <Link
                            href={`/product/${item.designCode.toLowerCase()}`}
                            className="font-serif text-xl font-semibold text-[#380816] hover:text-[#650F29]"
                          >
                            {language === "hi" ? item.nameHi : item.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromEnquiry(item.productId, item.selectedColour)
                          }
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-[#5C514A] hover:text-[#650F29]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {product && (
                          <select
                            aria-label="Colour option"
                            value={item.selectedColour}
                            onChange={(e) =>
                              updateEnquiryColour(
                                item.productId,
                                item.selectedColour,
                                e.target.value
                              )
                            }
                            className="border border-[#B78A46]/45 bg-[#F3E8D7]/55 px-3 py-1.5 text-xs font-medium text-[#241E1B]"
                          >
                            {product.sampleColours.map((c) => (
                              <option key={c.name} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        )}

                        <div className="flex items-center border border-[#B78A46]/45 bg-[#FFF9F0]">
                          <button
                            type="button"
                            onClick={() =>
                              updateEnquiryQty(
                                item.productId,
                                item.selectedColour,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            className="px-2.5 py-1.5 text-[#380816] hover:bg-[#F3E8D7]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                              updateEnquiryQty(
                                item.productId,
                                item.selectedColour,
                                Number(e.target.value)
                              )
                            }
                            className="w-14 bg-transparent py-1.5 text-center text-xs font-semibold text-[#241E1B] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateEnquiryQty(
                                item.productId,
                                item.selectedColour,
                                item.quantity + 1
                              )
                            }
                            className="px-2.5 py-1.5 text-[#380816] hover:bg-[#F3E8D7]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-xs text-[#5C514A]">
                          {t(UI_COPY.enquiry.piecesUnit, language)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Buyer & Shop Form */}
          <div className="space-y-4 border border-[#B78A46]/35 bg-[#F3E8D7]/40 p-5 sm:p-6">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
              {t(UI_COPY.enquiry.shopDetails, language)}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#380816]">
                  <Store className="h-3.5 w-3.5 text-[#B78A46]" />
                  {t(UI_COPY.contact.shopName, language)}
                </span>
                <input
                  type="text"
                  value={buyerDetails.shopName}
                  onChange={(e) =>
                    setBuyerDetails((prev) => ({
                      ...prev,
                      shopName: e.target.value,
                    }))
                  }
                  placeholder={
                    language === "hi"
                      ? "शर्मा फैशन स्टोर"
                      : "Sharma Fashion Store"
                  }
                  className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#380816]">
                  <MapPin className="h-3.5 w-3.5 text-[#B78A46]" />
                  {t(UI_COPY.contact.city, language)}
                </span>
                <input
                  type="text"
                  value={buyerDetails.city}
                  onChange={(e) =>
                    setBuyerDetails((prev) => ({
                      ...prev,
                      city: e.target.value,
                    }))
                  }
                  placeholder={language === "hi" ? "नई दिल्ली" : "New Delhi"}
                  className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#380816]">
                  <User className="h-3.5 w-3.5 text-[#B78A46]" />
                  {t(UI_COPY.contact.name, language)}
                </span>
                <input
                  type="text"
                  value={buyerDetails.buyerName}
                  onChange={(e) =>
                    setBuyerDetails((prev) => ({
                      ...prev,
                      buyerName: e.target.value,
                    }))
                  }
                  placeholder={
                    language === "hi" ? "संपर्क व्यक्ति" : "Buyer / Owner Name"
                  }
                  className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#380816]">
                  <Phone className="h-3.5 w-3.5 text-[#B78A46]" />
                  {t(UI_COPY.contact.phone, language)}
                </span>
                <input
                  type="tel"
                  value={buyerDetails.phone}
                  onChange={(e) =>
                    setBuyerDetails((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  placeholder="+91 98XXX XXXXX"
                  className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#241E1B]"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-[#380816]">
                {t(UI_COPY.contact.message, language)}
              </span>
              <textarea
                rows={2}
                value={buyerDetails.notes}
                onChange={(e) =>
                  setBuyerDetails((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder={
                  language === "hi"
                    ? "वैकल्पिक डिलीवरी या पैकिंग नोट..."
                    : "Optional delivery timeline or assortment notes..."
                }
                className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] px-3.5 py-2 text-sm text-[#241E1B]"
              />
            </label>
          </div>
        </div>

        {/* Right: WhatsApp Preview */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
              {t(UI_COPY.enquiry.previewHeading, language)}
            </h2>
            <WhatsAppPreviewCard message={message} />
          </div>
        </div>
      </div>
    </div>
  );
}
