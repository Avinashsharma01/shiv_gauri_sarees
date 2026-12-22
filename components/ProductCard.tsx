"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, Check } from "lucide-react";
import { motion } from "motion/react";
import type { SareeProduct } from "@/types/catalog";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

interface ProductCardProps {
  product: SareeProduct;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const {
    hydrated,
    language,
    isWishlisted,
    toggleWishlist,
    addToEnquiry,
    enquiryBag,
    setQuickViewProduct,
  } = useShowroom();

  const [selectedColourIndex, setSelectedColourIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeColour =
    product.sampleColours[selectedColourIndex] ?? product.sampleColours[0];
  const saved = hydrated ? isWishlisted(product.id) : false;
  const inBag = hydrated
    ? enquiryBag.some((item) => item.productId === product.id)
    : false;

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] ?? product.images[0];

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToEnquiry(product, activeColour.name, 5);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col border border-[#B78A46]/25 bg-[#FFF9F0] transition-all duration-300 hover:border-[#B78A46]/70 hover:shadow-[0_14px_34px_-16px_rgba(56,8,22,0.22)]"
    >
      {/* Image Stage */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3E8D7]">
        <Link
          href={`/product/${product.slug}`}
          className="relative block h-full w-full"
          aria-label={language === "hi" ? product.nameHi : product.name}
        >
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
          />
          <Image
            src={secondaryImage}
            alt={`${product.name} detail`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-col gap-1.5 sm:top-3 sm:left-3">
          {product.isNew && (
            <span className="border border-[#B78A46]/60 bg-[#380816]/90 px-2 py-0.5 text-[9px] font-semibold tracking-[0.16em] text-[#E4C58D] uppercase sm:text-[10px]">
              {t(UI_COPY.productCard.newBadge, language)}
            </span>
          )}
          <span className="border border-[#B78A46]/40 bg-[#FFF9F0]/90 px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-[#650F29] uppercase backdrop-blur-xs sm:text-[10px]">
            {product.designCode}
          </span>
        </div>

        {/* Floating Wishlist + Quick View Buttons */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 sm:top-3 sm:right-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.86 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={
              saved
                ? t(UI_COPY.productCard.wishlistSaved, language)
                : t(UI_COPY.productCard.wishlistSave, language)
            }
            className={`flex h-8 w-8 items-center justify-center border transition-colors sm:h-9 sm:w-9 ${
              saved
                ? "border-[#650F29] bg-[#650F29] text-[#FFF9F0]"
                : "border-[#B78A46]/40 bg-[#FFF9F0]/90 text-[#380816] hover:border-[#650F29] hover:text-[#650F29]"
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
          </motion.button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            aria-label={t(UI_COPY.productCard.quickView, language)}
            className="hidden h-8 w-8 items-center justify-center border border-[#B78A46]/40 bg-[#FFF9F0]/90 text-[#380816] opacity-0 transition-all duration-200 group-hover:opacity-100 hover:border-[#650F29] hover:text-[#650F29] sm:flex sm:h-9 sm:w-9"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Hover Quick-View Bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 lg:block">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="w-full border border-[#B78A46]/70 bg-[#380816]/92 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase backdrop-blur-xs transition-colors hover:bg-[#650F29]"
          >
            {t(UI_COPY.productCard.quickView, language)}
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.12em] text-[#8E662C] uppercase sm:text-[11px]">
            <span className="truncate">
              {language === "hi" ? product.categoryHi : product.category}
            </span>
            <span className="shrink-0 text-[#5C514A]">{product.fabric}</span>
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="mt-1 block font-serif text-base leading-snug font-semibold text-[#380816] transition-colors hover:text-[#650F29] sm:text-lg"
          >
            {language === "hi" ? product.nameHi : product.name}
          </Link>

          {/* Sample Colour Swatches */}
          <div className="mt-2.5 flex items-center gap-1.5">
            {product.sampleColours.map((col, idx) => (
              <button
                key={col.name}
                type="button"
                onClick={() => setSelectedColourIndex(idx)}
                title={language === "hi" ? col.nameHi : col.name}
                aria-label={`Select colour ${col.name}`}
                className={`h-4 w-4 rounded-full border transition-transform ${
                  idx === selectedColourIndex
                    ? "scale-110 border-[#380816] ring-1 ring-[#B78A46] ring-offset-1"
                    : "border-[#241E1B]/25 hover:scale-105"
                }`}
                style={{ backgroundColor: col.hex }}
              />
            ))}
            <span className="ml-1 truncate text-[10px] text-[#5C514A] sm:text-[11px]">
              {language === "hi" ? activeColour.nameHi : activeColour.name}
            </span>
          </div>
        </div>

        {/* Price Enquiry + Add to Bag */}
        <div className="mt-3 border-t border-[#B78A46]/20 pt-3">
          <p className="text-[11px] font-semibold tracking-wide text-[#650F29] sm:text-xs">
            {t(UI_COPY.productCard.requestPrice, language)}
          </p>

          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`flex flex-1 items-center justify-center gap-1.5 border px-2.5 py-2 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors sm:text-[11px] ${
                justAdded || inBag
                  ? "border-[#650F29] bg-[#650F29] text-[#FFF9F0]"
                  : "border-[#650F29] bg-transparent text-[#650F29] hover:bg-[#650F29] hover:text-[#FFF9F0]"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{t(UI_COPY.productCard.addedToBag, language)}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>{t(UI_COPY.productCard.addToEnquiry, language)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
