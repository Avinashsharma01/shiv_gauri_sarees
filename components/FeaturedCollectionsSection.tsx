"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";
import { ProductCard } from "./ProductCard";

export function FeaturedCollectionsSection() {
  const { language } = useShowroom();
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <section className="border-y border-[#B78A46]/25 bg-[#F3E8D7]/45 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#B78A46]/30 pb-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#B78A46]" aria-hidden="true" />
              <span>{t(UI_COPY.featured.eyebrow, language)}</span>
            </div>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#380816] sm:text-4xl">
              {t(UI_COPY.featured.title, language)}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="max-w-md text-sm text-[#5C514A] md:text-right">
              {t(UI_COPY.featured.subtitle, language)}
            </p>
            <span className="text-[11px] font-medium tracking-wide text-[#650F29]">
              {t(UI_COPY.featured.illustrativeNote, language)}
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2.5 border border-[#650F29] bg-[#650F29] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#380816]"
          >
            <span>{t(UI_COPY.featured.viewAll, language)}</span>
            <ArrowRight className="h-4 w-4 text-[#D5B278]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
