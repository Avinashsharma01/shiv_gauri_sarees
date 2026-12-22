"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { SareeProduct } from "@/types/catalog";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

function QuickViewContent({
  product,
  onClose,
}: {
  product: SareeProduct;
  onClose: () => void;
}) {
  const {
    language,
    addToEnquiry,
    isWishlisted,
    toggleWishlist,
    setEnquiryDrawerOpen,
  } = useShowroom();

  const [selectedColour, setSelectedColour] = useState(
    product.sampleColours[0]?.name ?? product.colour
  );
  const [quantity, setQuantity] = useState(5);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const saved = isWishlisted(product.id);

  function handleAdd() {
    addToEnquiry(product, selectedColour || product.colour, quantity);
    onClose();
    setEnquiryDrawerOpen(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#B78A46]/50 bg-[#FFF9F0] shadow-2xl md:grid-cols-2"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center border border-[#B78A46]/40 bg-[#FFF9F0] text-[#380816] hover:bg-[#F3E8D7]"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Left Image */}
      <div className="bg-[#F3E8D7] p-4">
        <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#B78A46]/30">
          <Image
            src={product.images[activeImgIdx] ?? product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover object-top"
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 flex gap-2">
            {product.images.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                className={`relative h-16 w-14 overflow-hidden border ${
                  idx === activeImgIdx
                    ? "border-[#650F29] ring-1 ring-[#B78A46]"
                    : "border-[#B78A46]/30 opacity-75"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Info */}
      <div className="flex flex-col justify-between p-5 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
            <span>{product.designCode}</span>
            <span>•</span>
            <span>
              {language === "hi" ? product.categoryHi : product.category}
            </span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#380816] sm:text-3xl">
            {language === "hi" ? product.nameHi : product.name}
          </h2>

          <p className="mt-2 inline-block border border-[#B78A46]/40 bg-[#F3E8D7]/70 px-3 py-1 text-xs font-semibold text-[#650F29]">
            {t(UI_COPY.productCard.requestPrice, language)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#5C514A]">
            {t(product.description, language)}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-[#B78A46]/25 py-3 text-xs">
            <div>
              <dt className="text-[#8E662C] uppercase">
                {t(UI_COPY.productDetail.fabricLabel, language)}
              </dt>
              <dd className="mt-0.5 font-medium text-[#241E1B]">
                {t(product.fabricDetail, language)}
              </dd>
            </div>
            <div>
              <dt className="text-[#8E662C] uppercase">
                {t(UI_COPY.productDetail.occasionLabel, language)}
              </dt>
              <dd className="mt-0.5 font-medium text-[#241E1B]">
                {language === "hi" ? product.occasionHi : product.occasion}
              </dd>
            </div>
          </dl>

          {/* Colours */}
          <div className="mt-4">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase">
              {t(UI_COPY.productDetail.selectColour, language)}:{" "}
              <span className="text-[#650F29]">{selectedColour}</span>
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sampleColours.map((col) => (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setSelectedColour(col.name)}
                  className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-colors ${
                    selectedColour === col.name
                      ? "border-[#650F29] bg-[#F3E8D7] font-semibold text-[#380816]"
                      : "border-[#B78A46]/35 bg-[#FFF9F0] text-[#5C514A]"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: col.hex }}
                  />
                  <span>{language === "hi" ? col.nameHi : col.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-4">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase">
              {t(UI_COPY.productDetail.quantity, language)}
            </span>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex items-center border border-[#B78A46]/45 bg-[#FFF9F0]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-[#380816] hover:bg-[#F3E8D7]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-14 bg-transparent py-2 text-center text-sm font-semibold text-[#241E1B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-2 text-[#380816] hover:bg-[#F3E8D7]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              {[5, 10, 20].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQuantity(preset)}
                  className={`border px-2.5 py-2 text-xs font-medium ${
                    quantity === preset
                      ? "border-[#650F29] bg-[#650F29] text-[#FFF9F0]"
                      : "border-[#B78A46]/35 bg-[#FFF9F0] text-[#380816]"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2.5 pt-4">
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 bg-[#650F29] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#380816]"
            >
              <ShoppingBag className="h-4 w-4 text-[#E4C58D]" />
              <span>{t(UI_COPY.productCard.addToEnquiry, language)}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`flex h-11 w-11 items-center justify-center border ${
                saved
                  ? "border-[#650F29] bg-[#650F29] text-[#FFF9F0]"
                  : "border-[#B78A46]/50 text-[#380816]"
              }`}
            >
              <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>

          <Link
            href={`/product/${product.slug}`}
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 border border-[#B78A46]/45 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase hover:bg-[#F3E8D7]"
          >
            <span>
              {language === "hi"
                ? "पूरा डिज़ाइन विवरण देखें"
                : "View Full Product Details"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useShowroom();

  if (!quickViewProduct) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={quickViewProduct.name}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#241E1B]/70 backdrop-blur-xs"
          onClick={() => setQuickViewProduct(null)}
        />
        <QuickViewContent
          key={quickViewProduct.id}
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      </div>
    </AnimatePresence>
  );
}
