"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCTS } from "@/data/products";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function SearchModal() {
  const pathname = usePathname();
  const router = useRouter();
  const { language, isSearchOpen, setSearchOpen } = useShowroom();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    return () => setSearchOpen(false);
  }, [pathname, setSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);
    }
    return PRODUCTS.filter(
      (p) =>
        p.designCode.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.nameHi.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colour.toLowerCase().includes(q) ||
        p.subStyle.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/collections?q=${encodeURIComponent(q)}` : "/collections");
  }

  const quickTags = ["SGS-1001", "Banarasi", "Organza", "Kanjivaram", "Cotton", "Bridal"];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 sm:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label={t(UI_COPY.nav.search, language)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#241E1B]/70 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl border border-[#B78A46]/50 bg-[#FFF9F0] shadow-2xl"
          >
            <form
              onSubmit={handleSubmit}
              className="flex items-center border-b border-[#B78A46]/30 px-4 py-3 sm:px-5"
            >
              <Search className="mr-3 h-5 w-5 shrink-0 text-[#650F29]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(UI_COPY.catalogue.searchPlaceholder, language)}
                className="w-full bg-transparent py-1.5 text-sm text-[#241E1B] placeholder:text-[#5C514A]/65 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="ml-2 inline-flex h-8 w-8 items-center justify-center text-[#5C514A] hover:text-[#650F29]"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
              {/* Quick suggestion chips */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                  {language === "hi" ? "त्वरित खोज:" : "Quick Lookups:"}
                </span>
                {quickTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="border border-[#B78A46]/35 bg-[#F3E8D7]/60 px-2.5 py-1 text-xs font-medium text-[#380816] transition-colors hover:border-[#650F29] hover:bg-[#F3E8D7]"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="group flex items-center gap-3 border border-[#B78A46]/25 bg-[#F3E8D7]/30 p-2.5 transition-colors hover:border-[#650F29]/50 hover:bg-[#F3E8D7]/70"
                  >
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-[#F3E8D7]">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#8E662C] uppercase">
                        {product.designCode} • {product.fabric}
                      </p>
                      <p className="truncate font-serif text-base font-semibold text-[#380816]">
                        {language === "hi" ? product.nameHi : product.name}
                      </p>
                      <p className="text-[11px] text-[#5C514A]">
                        {product.colour}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {results.length === 0 && (
                <p className="py-8 text-center text-sm text-[#5C514A]">
                  {t(UI_COPY.catalogue.emptyTitle, language)}
                </p>
              )}

              <div className="mt-4 flex justify-end border-t border-[#B78A46]/20 pt-3">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#650F29] uppercase hover:text-[#380816]"
                >
                  <span>
                    {query.trim()
                      ? language === "hi"
                        ? "सभी परिणाम कैटलॉग में देखें"
                        : "View All Matching Designs"
                      : t(UI_COPY.featured.viewAll, language)}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
