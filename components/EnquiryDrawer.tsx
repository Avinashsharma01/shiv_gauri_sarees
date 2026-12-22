"use client";

import React, { useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  ArrowRight,
  Store,
  MapPin,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCTS } from "@/data/products";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";
import { WhatsAppPreviewCard } from "./WhatsAppPreviewCard";

export function EnquiryDrawer() {
  const pathname = usePathname();
  const {
    language,
    enquiryBag,
    isEnquiryDrawerOpen,
    setEnquiryDrawerOpen,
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

  useLayoutEffect(() => {
    return () => setEnquiryDrawerOpen(false);
  }, [pathname, setEnquiryDrawerOpen]);

  const message = buildWhatsAppMessage();

  return (
    <AnimatePresence>
      {isEnquiryDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t(UI_COPY.enquiry.title, language)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#241E1B]/65 backdrop-blur-xs"
            onClick={() => setEnquiryDrawerOpen(false)}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#B78A46]/40 bg-[#FFF9F0] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#B78A46]/30 bg-[#380816] px-5 py-4 text-[#FFF9F0]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[#D5B278]" />
                <div>
                  <h2 className="font-serif text-xl font-semibold tracking-wide">
                    {t(UI_COPY.enquiry.title, language)}
                  </h2>
                  <p className="text-[11px] tracking-[0.14em] text-[#D5B278] uppercase">
                    {totalDesigns} {t(UI_COPY.enquiry.totalDesigns, language)} •{" "}
                    {totalQuantity} {t(UI_COPY.enquiry.piecesUnit, language)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryDrawerOpen(false)}
                aria-label="Close enquiry drawer"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#B78A46]/40 text-[#FFF9F0] transition-colors hover:bg-[#650F29]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
              {enquiryBag.length === 0 ? (
                <div className="flex flex-col items-center justify-center border border-dashed border-[#B78A46]/45 bg-[#F3E8D7]/45 px-6 py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#B78A46]" />
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#380816]">
                    {t(UI_COPY.enquiry.emptyTitle, language)}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-[#5C514A]">
                    {t(UI_COPY.enquiry.emptyDesc, language)}
                  </p>
                  <Link
                    href="/collections"
                    onClick={() => setEnquiryDrawerOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 bg-[#650F29] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#380816]"
                  >
                    <span>{t(UI_COPY.hero.primaryCta, language)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Items */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
                        {language === "hi"
                          ? "चयनित साड़ियाँ"
                          : "Selected Saree Designs"}
                      </span>
                      <button
                        type="button"
                        onClick={clearEnquiryBag}
                        className="text-xs text-[#650F29] underline underline-offset-4 hover:text-[#380816]"
                      >
                        {t(UI_COPY.enquiry.clearBag, language)}
                      </button>
                    </div>

                    {enquiryBag.map((item) => {
                      const sourceProduct = PRODUCTS.find(
                        (p) => p.id === item.productId
                      );
                      return (
                        <div
                          key={`${item.productId}-${item.selectedColour}`}
                          className="flex gap-3.5 border border-[#B78A46]/30 bg-[#F3E8D7]/40 p-3"
                        >
                          <Link
                            href={`/product/${item.designCode.toLowerCase()}`}
                            onClick={() => setEnquiryDrawerOpen(false)}
                            className="relative h-24 w-20 shrink-0 overflow-hidden border border-[#B78A46]/25 bg-[#F3E8D7]"
                          >
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </Link>
                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                                  {item.designCode} • {item.fabric}
                                </p>
                                <Link
                                  href={`/product/${item.designCode.toLowerCase()}`}
                                  onClick={() => setEnquiryDrawerOpen(false)}
                                  className="font-serif text-base font-semibold text-[#380816] hover:underline"
                                >
                                  {language === "hi" ? item.nameHi : item.name}
                                </Link>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  removeFromEnquiry(
                                    item.productId,
                                    item.selectedColour
                                  )
                                }
                                aria-label={`Remove ${item.name}`}
                                className="p-1 text-[#5C514A] hover:text-[#650F29]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                              {sourceProduct ? (
                                <select
                                  aria-label="Select colour"
                                  value={item.selectedColour}
                                  onChange={(e) =>
                                    updateEnquiryColour(
                                      item.productId,
                                      item.selectedColour,
                                      e.target.value
                                    )
                                  }
                                  className="border border-[#B78A46]/40 bg-[#FFF9F0] px-2 py-1 text-xs text-[#241E1B]"
                                >
                                  {sourceProduct.sampleColours.map((col) => (
                                    <option key={col.name} value={col.name}>
                                      {col.name}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <span className="text-xs text-[#5C514A]">
                                  {item.selectedColour}
                                </span>
                              )}

                              <div className="flex items-center border border-[#B78A46]/40 bg-[#FFF9F0]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateEnquiryQty(
                                      item.productId,
                                      item.selectedColour,
                                      Math.max(1, item.quantity - 1)
                                    )
                                  }
                                  aria-label="Decrease quantity"
                                  className="px-2 py-1 text-[#380816] hover:bg-[#F3E8D7]"
                                >
                                  <Minus className="h-3 w-3" />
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
                                  aria-label="Quantity in pieces"
                                  className="w-12 bg-transparent py-1 text-center text-xs font-semibold text-[#241E1B] focus:outline-none"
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
                                  aria-label="Increase quantity"
                                  className="px-2 py-1 text-[#380816] hover:bg-[#F3E8D7]"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Buyer & Shop Inputs */}
                  <div className="space-y-3 border border-[#B78A46]/30 bg-[#F3E8D7]/45 p-4">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
                      {t(UI_COPY.enquiry.shopDetails, language)}
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-[#5C514A]">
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
                              ? "जैसे: शर्मा फैशन स्टोर"
                              : "e.g. Sharma Fashion Store"
                          }
                          className="w-full border border-[#B78A46]/40 bg-[#FFF9F0] px-3 py-2 text-sm text-[#241E1B] placeholder:text-[#5C514A]/50"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-[#5C514A]">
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
                          placeholder={
                            language === "hi" ? "जैसे: नई दिल्ली" : "e.g. New Delhi"
                          }
                          className="w-full border border-[#B78A46]/40 bg-[#FFF9F0] px-3 py-2 text-sm text-[#241E1B] placeholder:text-[#5C514A]/50"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Live WhatsApp Message Preview */}
                  <div>
                    <h3 className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
                      {t(UI_COPY.enquiry.previewHeading, language)}
                    </h3>
                    <WhatsAppPreviewCard message={message} compact />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Link to Full Page */}
            <div className="border-t border-[#B78A46]/30 bg-[#F3E8D7]/60 px-5 py-3.5">
              <Link
                href="/enquiry"
                onClick={() => setEnquiryDrawerOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-[#380816] px-4 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#650F29]"
              >
                <span>
                  {language === "hi"
                    ? "पूर्ण पूछताछ पृष्ठ खोलें"
                    : "Open Full Enquiry Studio"}
                </span>
                <ArrowRight className="h-4 w-4 text-[#D5B278]" />
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
