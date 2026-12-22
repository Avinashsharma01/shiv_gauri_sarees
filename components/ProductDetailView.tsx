"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  Heart,
  Minus,
  Plus,
  Share2,
  ShoppingBag,
  X,
  ZoomIn,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { SareeProduct } from "@/types/catalog";
import { PRODUCTS } from "@/data/products";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";
import { ProductCard } from "./ProductCard";
import { WhatsAppPreviewCard } from "./WhatsAppPreviewCard";

interface ProductDetailViewProps {
  product: SareeProduct;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const {
    hydrated,
    language,
    isWishlisted,
    toggleWishlist,
    addToEnquiry,
    buyerDetails,
    recordViewed,
    setEnquiryDrawerOpen,
    showToast,
  } = useShowroom();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColour, setSelectedColour] = useState(
    product.sampleColours[0]?.name ?? product.colour
  );
  const [quantity, setQuantity] = useState(10);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    recordViewed(product.id);
  }, [product.id, recordViewed]);

  const saved = hydrated ? isWishlisted(product.id) : false;

  const singleDesignMessage = useMemo(() => {
    const shop = buyerDetails.shopName.trim() || "Your Boutique / Store Name";
    const city = buyerDetails.city.trim() || "Your City";
    return [
      "Namaste Shiv Gauri Sarees,",
      "",
      "I am interested in your wholesale collection.",
      "",
      `Shop Name: ${shop}`,
      `City: ${city}`,
      "",
      "Selected Designs",
      "",
      `1. ${product.name}`,
      `Design: ${product.designCode}`,
      `Colour: ${selectedColour}`,
      `Quantity: ${quantity} pcs`,
      "",
      "Total Designs: 1",
      `Total Quantity: ${quantity} pcs`,
      "",
      "Please share wholesale prices, availability,",
      "minimum order quantity and delivery details.",
      "",
      "Thank you.",
    ].join("\n");
  }, [buyerDetails.city, buyerDetails.shopName, product.designCode, product.name, quantity, selectedColour]);

  const similarProducts = useMemo(() => {
    return PRODUCTS.filter(
      (item) =>
        item.id !== product.id &&
        (item.category === product.category || item.fabric === product.fabric)
    ).slice(0, 4);
  }, [product.category, product.fabric, product.id]);

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(product.designCode);
      setCodeCopied(true);
      showToast(t(UI_COPY.productDetail.codeCopied, language));
      window.setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      showToast(product.designCode);
    }
  }

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} (${product.designCode}) — Shiv Gauri Sarees`,
          text: `Explore ${product.name} wholesale saree design (${product.designCode}).`,
          url,
        });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast(t(UI_COPY.productDetail.linkCopied, language));
    } catch {
      showToast(url);
    }
  }

  function handleAddToBag() {
    addToEnquiry(product, selectedColour, quantity);
    setEnquiryDrawerOpen(true);
  }

  function nextImage() {
    setActiveImageIdx((prev) => (prev + 1) % product.images.length);
  }

  function prevImage() {
    setActiveImageIdx(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 sm:py-10 lg:px-8 lg:pb-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#5C514A]"
      >
        <Link href="/" className="hover:text-[#650F29]">
          {t(UI_COPY.nav.home, language)}
        </Link>
        <span>/</span>
        <Link href="/collections" className="hover:text-[#650F29]">
          {t(UI_COPY.nav.collections, language)}
        </Link>
        <span>/</span>
        <Link
          href={`/collections?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#650F29]"
        >
          {language === "hi" ? product.categoryHi : product.category}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#380816]">{product.designCode}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Swipeable Gallery with Zoom + Lightbox */}
        <div className="lg:col-span-6">
          <div
            className="group relative aspect-[3/4] w-full overflow-hidden border border-[#B78A46]/40 bg-[#F3E8D7]"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setZoomOrigin({ x, y });
            }}
            onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX;
              const delta = endX - touchStartX;
              if (Math.abs(delta) > 40) {
                if (delta < 0) nextImage();
                else prevImage();
              }
              setTouchStartX(null);
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImageIdx}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.25 }}
                className="relative h-full w-full"
              >
                <Image
                  src={product.images[activeImageIdx] ?? product.images[0]}
                  alt={`${product.name} view ${activeImageIdx + 1}`}
                  fill
                  preload
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  style={{
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    transform: isZoomed ? "scale(1.55)" : "scale(1)",
                  }}
                  className="object-cover object-top transition-transform duration-200 ease-out"
                />
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              aria-label="Open fullscreen image preview"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center border border-[#B78A46]/50 bg-[#FFF9F0]/90 text-[#380816] shadow-sm transition-colors hover:bg-[#650F29] hover:text-[#FFF9F0]"
            >
              <Expand className="h-4 w-4" />
            </button>

            <span className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-1.5 border border-[#B78A46]/40 bg-[#FFF9F0]/88 px-2.5 py-1 text-[10px] font-medium text-[#380816] lg:inline-flex">
              <ZoomIn className="h-3.5 w-3.5 text-[#650F29]" />
              <span>
                {language === "hi" ? "ज़ूम के लिए कर्सर ले जाएं" : "Hover to zoom"}
              </span>
            </span>

            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Previous product image"
                  className="absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-[#B78A46]/50 bg-[#FFF9F0]/85 text-[#380816] hover:bg-[#650F29] hover:text-[#FFF9F0]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next product image"
                  className="absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-[#B78A46]/50 bg-[#FFF9F0]/85 text-[#380816] hover:bg-[#650F29] hover:text-[#FFF9F0]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Navigation */}
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative h-24 w-20 shrink-0 overflow-hidden border transition-all ${
                    idx === activeImageIdx
                      ? "border-[#650F29] ring-2 ring-[#B78A46]/70"
                      : "border-[#B78A46]/35 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Specifications, Swatches, Quantity & Preview */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="border border-[#B78A46]/50 bg-[#F3E8D7] px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[#650F29] uppercase">
                {product.designCode}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 border border-[#B78A46]/40 bg-[#FFF9F0] px-2.5 py-1 text-[11px] font-medium text-[#380816] hover:bg-[#F3E8D7]"
              >
                {codeCopied ? (
                  <Check className="h-3.5 w-3.5 text-[#1F7A4D]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#650F29]" />
                )}
                <span>
                  {codeCopied
                    ? t(UI_COPY.productDetail.codeCopied, language)
                    : t(UI_COPY.productDetail.copyCode, language)}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 border border-[#B78A46]/40 px-3 py-1 text-xs font-medium text-[#380816] hover:bg-[#F3E8D7]"
            >
              <Share2 className="h-3.5 w-3.5 text-[#650F29]" />
              <span>{t(UI_COPY.productDetail.shareProduct, language)}</span>
            </button>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold text-[#380816] sm:text-4xl">
            {language === "hi" ? product.nameHi : product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="inline-block border border-[#B78A46]/50 bg-[#380816] px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#E4C58D] uppercase">
              {t(UI_COPY.productCard.requestPrice, language)}
            </span>
            <span className="text-xs text-[#5C514A]">
              {language === "hi"
                ? "सैंपल कैटलॉग डिज़ाइन (डेमो)"
                : "Illustrative Sample Catalogue Design"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#5C514A] sm:text-base">
            {t(product.description, language)}
          </p>

          {/* Specification Table */}
          <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-[#B78A46]/30 py-5 text-xs sm:grid-cols-2 sm:text-sm">
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                {t(UI_COPY.productDetail.categoryLabel, language)}
              </dt>
              <dd className="mt-0.5 font-medium text-[#241E1B]">
                {language === "hi" ? product.categoryHi : product.category}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                {t(UI_COPY.productDetail.fabricLabel, language)}
              </dt>
              <dd className="mt-0.5 font-medium text-[#241E1B]">
                {t(product.fabricDetail, language)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                {t(UI_COPY.productDetail.craftLabel, language)}
              </dt>
              <dd className="mt-0.5 font-medium text-[#241E1B]">
                {t(product.craftNotes, language)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                {t(UI_COPY.productDetail.lengthLabel, language)}
              </dt>
              <dd className="mt-0.5 font-medium text-[#241E1B]">
                {t(product.sareeLength, language)}
              </dd>
            </div>
          </dl>

          {/* Colour Selection */}
          <div className="mt-6">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase">
              {t(UI_COPY.productDetail.selectColour, language)}:{" "}
              <span className="text-[#650F29]">{selectedColour}</span>
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.sampleColours.map((col) => (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setSelectedColour(col.name)}
                  className={`flex items-center gap-2 border px-3 py-2 text-xs transition-all ${
                    selectedColour === col.name
                      ? "border-[#650F29] bg-[#F3E8D7] font-semibold text-[#380816] shadow-xs"
                      : "border-[#B78A46]/40 bg-[#FFF9F0] text-[#5C514A] hover:border-[#650F29]"
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-black/20"
                    style={{ backgroundColor: col.hex }}
                  />
                  <span>{language === "hi" ? col.nameHi : col.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selection */}
          <div className="mt-6">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase">
              {t(UI_COPY.productDetail.quantity, language)}
            </span>
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <div className="flex items-center border border-[#B78A46]/50 bg-[#FFF9F0]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-2.5 text-[#380816] hover:bg-[#F3E8D7]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                  aria-label="Quantity in pieces"
                  className="w-16 bg-transparent py-2.5 text-center text-sm font-semibold text-[#241E1B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 py-2.5 text-[#380816] hover:bg-[#F3E8D7]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {[5, 10, 15, 25].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQuantity(preset)}
                  className={`border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    quantity === preset
                      ? "border-[#650F29] bg-[#650F29] text-[#FFF9F0]"
                      : "border-[#B78A46]/40 bg-[#FFF9F0] text-[#380816] hover:bg-[#F3E8D7]"
                  }`}
                >
                  {preset} {t(UI_COPY.enquiry.piecesUnit, language)}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-7 flex gap-3">
            <button
              type="button"
              onClick={handleAddToBag}
              className="flex flex-1 items-center justify-center gap-2 bg-[#650F29] px-6 py-4 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#380816]"
            >
              <ShoppingBag className="h-4 w-4 text-[#E4C58D]" />
              <span>{t(UI_COPY.productCard.addToEnquiry, language)}</span>
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleWishlist(product.id)}
              aria-label={
                saved
                  ? t(UI_COPY.productCard.wishlistSaved, language)
                  : t(UI_COPY.productCard.wishlistSave, language)
              }
              className={`flex items-center justify-center gap-2 border px-4 py-4 text-xs font-semibold uppercase transition-colors ${
                saved
                  ? "border-[#650F29] bg-[#650F29] text-[#FFF9F0]"
                  : "border-[#B78A46] bg-[#FFF9F0] text-[#380816] hover:bg-[#F3E8D7]"
              }`}
            >
              <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
              <span className="hidden sm:inline">
                {t(UI_COPY.nav.wishlist, language)}
              </span>
            </motion.button>
          </div>

          {/* Single-Product Live WhatsApp Preview */}
          <div className="mt-8">
            <p className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
              {t(UI_COPY.productDetail.quickPreviewLabel, language)}
            </p>
            <WhatsAppPreviewCard message={singleDesignMessage} compact />
          </div>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="mt-16 border-t border-[#B78A46]/30 pt-12">
          <h2 className="font-serif text-2xl font-semibold text-[#380816] sm:text-3xl">
            {t(UI_COPY.productDetail.similarTitle, language)}
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4">
            {similarProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Action Bar (cleanly offset above bottom nav) */}
      <div className="fixed inset-x-0 bottom-16 z-30 border-t border-[#B78A46]/40 bg-[#FFF9F0]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-sm font-semibold text-[#380816]">
              {language === "hi" ? product.nameHi : product.name}
            </p>
            <p className="text-[11px] text-[#650F29]">
              {selectedColour} • {quantity}{" "}
              {t(UI_COPY.enquiry.piecesUnit, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToBag}
            className="shrink-0 bg-[#650F29] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#FFF9F0] uppercase"
          >
            {t(UI_COPY.productCard.addToEnquiry, language)}
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {fullscreenOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#241E1B]/92 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen product gallery"
          >
            <button
              type="button"
              onClick={() => setFullscreenOpen(false)}
              aria-label="Close fullscreen preview"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center border border-[#B78A46]/60 bg-[#380816] text-[#FFF9F0]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-[82vh] w-full max-w-3xl">
              <Image
                src={product.images[activeImageIdx] ?? product.images[0]}
                alt={product.name}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
