"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { hydrated, language, wishlist } = useShowroom();

  const savedProducts = hydrated
    ? PRODUCTS.filter((product) => wishlist.includes(product.id))
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#B78A46]/35 pb-6">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
          {language === "hi" ? "सहेजे गए डिज़ाइन" : "Saved Showroom Shortlist"}
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-[#380816] sm:text-5xl">
          {t(UI_COPY.nav.wishlist, language)}
        </h1>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-[#5C514A]">
          {language === "hi" ? "लोड हो रहा है..." : "Loading your wishlist..."}
        </div>
      ) : savedProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {savedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center border border-dashed border-[#B78A46]/45 bg-[#F3E8D7]/40 px-6 py-16 text-center">
          <Heart className="h-10 w-10 text-[#B78A46]" />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-[#380816]">
            {language === "hi"
              ? "आपकी पसंदीदा सूची खाली है"
              : "No Saved Saree Designs Yet"}
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#5C514A]">
            {language === "hi"
              ? "कैटलॉग देखते समय किसी भी डिज़ाइन के दिल आइकन पर टैप करें और बाद में पूछताछ के लिए सहेजें।"
              : "Tap the heart icon on any saree design while browsing to shortlist your boutique favourites here."}
          </p>
          <Link
            href="/collections"
            className="mt-6 inline-flex items-center gap-2 bg-[#650F29] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase hover:bg-[#380816]"
          >
            <span>{t(UI_COPY.hero.primaryCta, language)}</span>
            <ArrowRight className="h-4 w-4 text-[#D5B278]" />
          </Link>
        </div>
      )}
    </div>
  );
}
