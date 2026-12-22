"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCTS } from "@/data/products";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";
import { ProductCard } from "./ProductCard";

const CATEGORY_OPTIONS = [
  "All",
  "Banarasi Silk",
  "Bridal Collection",
  "Designer Sarees",
  "Cotton Collection",
  "Party Wear",
  "Printed & Daily",
] as const;

const FABRIC_OPTIONS = [
  "All",
  "Silk",
  "Cotton",
  "Organza",
  "Georgette",
  "Chiffon",
] as const;

const OCCASION_OPTIONS = [
  "All",
  "Bridal & Wedding",
  "Festive",
  "Party & Reception",
  "Boutique Daily",
  "Gifting & Trousseau",
] as const;

const COLOUR_OPTIONS = [
  "All",
  "Maroon & Wine",
  "Gold & Ivory",
  "Pink & Rose",
  "Emerald & Green",
  "Blue & Teal",
  "Mustard & Peach",
] as const;

function matchesColourBucket(colour: string, bucket: string): boolean {
  if (bucket === "All") return true;
  const c = colour.toLowerCase();
  if (bucket === "Maroon & Wine") {
    return (
      c.includes("maroon") ||
      c.includes("wine") ||
      c.includes("crimson") ||
      c.includes("ruby") ||
      c.includes("burgundy") ||
      c.includes("sindoor")
    );
  }
  if (bucket === "Gold & Ivory") {
    return (
      c.includes("ivory") ||
      c.includes("gold") ||
      c.includes("champagne") ||
      c.includes("cream") ||
      c.includes("beige")
    );
  }
  if (bucket === "Pink & Rose") {
    return (
      c.includes("pink") ||
      c.includes("rose") ||
      c.includes("blush") ||
      c.includes("magenta") ||
      c.includes("rani")
    );
  }
  if (bucket === "Emerald & Green") {
    return (
      c.includes("emerald") ||
      c.includes("green") ||
      c.includes("sage") ||
      c.includes("olive") ||
      c.includes("mehendi") ||
      c.includes("mint")
    );
  }
  if (bucket === "Blue & Teal") {
    return (
      c.includes("blue") ||
      c.includes("navy") ||
      c.includes("teal") ||
      c.includes("peacock") ||
      c.includes("sky") ||
      c.includes("indigo")
    );
  }
  if (bucket === "Mustard & Peach") {
    return (
      c.includes("mustard") ||
      c.includes("peach") ||
      c.includes("amber") ||
      c.includes("haldi") ||
      c.includes("coral") ||
      c.includes("saffron")
    );
  }
  return true;
}

interface InitialFilterParams {
  q: string;
  category: string;
  fabric: string;
  occasion: string;
  colour: string;
  onlyNew: boolean;
}

function CatalogueExplorerInner({
  initial,
}: {
  initial: InitialFilterParams;
}) {
  const router = useRouter();
  const { hydrated, language, recentlyViewed } = useShowroom();

  const [searchQuery, setSearchQuery] = useState(initial.q);
  const [selectedCategory, setSelectedCategory] = useState(initial.category);
  const [selectedFabric, setSelectedFabric] = useState(initial.fabric);
  const [selectedOccasion, setSelectedOccasion] = useState(initial.occasion);
  const [selectedColour, setSelectedColour] = useState(initial.colour);
  const [onlyNew, setOnlyNew] = useState(initial.onlyNew);
  const [sortBy, setSortBy] = useState<"featured" | "newest" | "code">(
    initial.onlyNew ? "newest" : "featured"
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      if (onlyNew && !item.isNew) return false;
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedFabric !== "All" && item.fabric !== selectedFabric) {
        return false;
      }
      if (selectedOccasion !== "All" && item.occasion !== selectedOccasion) {
        return false;
      }
      if (!matchesColourBucket(item.colour, selectedColour)) {
        return false;
      }
      if (q) {
        const haystack = [
          item.designCode,
          item.name,
          item.nameHi,
          item.category,
          item.categoryHi,
          item.fabric,
          item.colour,
          item.subStyle,
          item.occasion,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "newest") {
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        return b.releaseOrder - a.releaseOrder;
      }
      if (sortBy === "code") {
        return a.designCode.localeCompare(b.designCode);
      }
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return b.releaseOrder - a.releaseOrder;
    });
  }, [
    searchQuery,
    onlyNew,
    selectedCategory,
    selectedFabric,
    selectedOccasion,
    selectedColour,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedFabric !== "All" ||
    selectedOccasion !== "All" ||
    selectedColour !== "All" ||
    onlyNew;

  function clearAllFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedFabric("All");
    setSelectedOccasion("All");
    setSelectedColour("All");
    setOnlyNew(false);
    setSortBy("featured");
    router.replace("/collections", { scroll: false });
  }

  const recentProducts = useMemo(() => {
    if (!hydrated || recentlyViewed.length === 0) return [];
    return recentlyViewed
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 4);
  }, [hydrated, recentlyViewed]);

  const filterControls = (
    <div className="space-y-6">
      {/* New Arrivals Toggle */}
      <div className="border-b border-[#B78A46]/25 pb-5">
        <label className="flex cursor-pointer items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#B78A46]" />
            {t(UI_COPY.nav.newArrivals, language)}
          </span>
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="h-4 w-4 accent-[#650F29]"
          />
        </label>
      </div>

      {/* Category Filter */}
      <div className="border-b border-[#B78A46]/25 pb-5">
        <h3 className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
          {language === "hi" ? "श्रेणी" : "Collection"}
        </h3>
        <div className="mt-3 flex flex-col gap-1.5">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center justify-between px-2.5 py-1.5 text-left text-xs transition-colors sm:text-sm ${
                selectedCategory === cat
                  ? "bg-[#650F29] font-semibold text-[#FFF9F0]"
                  : "text-[#241E1B] hover:bg-[#F3E8D7]"
              }`}
            >
              <span>{cat}</span>
              <span className="text-[11px] opacity-75">
                {cat === "All"
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Fabric Filter */}
      <div className="border-b border-[#B78A46]/25 pb-5">
        <h3 className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
          {t(UI_COPY.productDetail.fabricLabel, language)}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {FABRIC_OPTIONS.map((fab) => (
            <button
              key={fab}
              type="button"
              onClick={() => setSelectedFabric(fab)}
              className={`border px-2.5 py-1 text-xs transition-colors ${
                selectedFabric === fab
                  ? "border-[#650F29] bg-[#650F29] font-semibold text-[#FFF9F0]"
                  : "border-[#B78A46]/35 bg-[#FFF9F0] text-[#380816] hover:bg-[#F3E8D7]"
              }`}
            >
              {fab}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion Filter */}
      <div className="border-b border-[#B78A46]/25 pb-5">
        <h3 className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
          {t(UI_COPY.productDetail.occasionLabel, language)}
        </h3>
        <div className="mt-3 flex flex-col gap-1.5">
          {OCCASION_OPTIONS.map((occ) => (
            <button
              key={occ}
              type="button"
              onClick={() => setSelectedOccasion(occ)}
              className={`px-2.5 py-1.5 text-left text-xs transition-colors sm:text-sm ${
                selectedOccasion === occ
                  ? "bg-[#380816] font-semibold text-[#FFF9F0]"
                  : "text-[#241E1B] hover:bg-[#F3E8D7]"
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>

      {/* Colour Bucket Filter */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.16em] text-[#650F29] uppercase">
          {language === "hi" ? "रंग परिवार" : "Colour Family"}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {COLOUR_OPTIONS.map((col) => (
            <button
              key={col}
              type="button"
              onClick={() => setSelectedColour(col)}
              className={`border px-2.5 py-1 text-xs transition-colors ${
                selectedColour === col
                  ? "border-[#650F29] bg-[#650F29] font-semibold text-[#FFF9F0]"
                  : "border-[#B78A46]/35 bg-[#FFF9F0] text-[#380816] hover:bg-[#F3E8D7]"
              }`}
            >
              {col}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="inline-flex w-full items-center justify-center gap-2 border border-[#650F29] py-2.5 text-xs font-semibold tracking-[0.14em] text-[#650F29] uppercase hover:bg-[#F3E8D7]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t(UI_COPY.catalogue.clearFilters, language)}</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#B78A46]/35 pb-6">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
          {t(UI_COPY.featured.illustrativeNote, language)}
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-serif text-3xl font-semibold text-[#380816] sm:text-5xl">
            {t(UI_COPY.catalogue.title, language)}
          </h1>
          <p className="text-sm font-medium text-[#5C514A]">
            {filteredProducts.length} / {PRODUCTS.length}{" "}
            {language === "hi" ? "डिज़ाइन" : "designs"}
          </p>
        </div>

        {/* Search & Toolbar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#650F29]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(UI_COPY.catalogue.searchPlaceholder, language)}
              className="w-full border border-[#B78A46]/45 bg-[#FFF9F0] py-2.5 pr-4 pl-10 text-sm text-[#241E1B] placeholder:text-[#5C514A]/60"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-[#B78A46]/50 bg-[#F3E8D7]/70 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#380816] uppercase lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#650F29]" />
              <span>{t(UI_COPY.catalogue.filters, language)}</span>
            </button>

            <label className="flex items-center gap-2 border border-[#B78A46]/45 bg-[#FFF9F0] px-3 py-2 text-xs text-[#5C514A]">
              <span className="hidden uppercase sm:inline">
                {t(UI_COPY.catalogue.sortLabel, language)}:
              </span>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "featured" | "newest" | "code")
                }
                className="bg-transparent font-semibold text-[#380816] focus:outline-none"
              >
                <option value="featured">
                  {t(UI_COPY.catalogue.sortFeatured, language)}
                </option>
                <option value="newest">
                  {t(UI_COPY.catalogue.sortNewest, language)}
                </option>
                <option value="code">
                  {t(UI_COPY.catalogue.sortCode, language)}
                </option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden border border-[#B78A46]/30 bg-[#F3E8D7]/30 p-5 lg:col-span-3 lg:block lg:self-start">
          {filterControls}
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border border-dashed border-[#B78A46]/50 bg-[#F3E8D7]/40 px-6 py-16 text-center">
              <Search className="h-9 w-9 text-[#B78A46]" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-[#380816]">
                {t(UI_COPY.catalogue.emptyTitle, language)}
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#5C514A]">
                {t(UI_COPY.catalogue.emptySubtitle, language)}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 inline-flex items-center gap-2 bg-[#650F29] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase hover:bg-[#380816]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t(UI_COPY.catalogue.clearFilters, language)}</span>
              </button>
            </div>
          )}

          {recentProducts.length > 0 && (
            <div className="mt-14 border-t border-[#B78A46]/30 pt-10">
              <h2 className="font-serif text-2xl font-semibold text-[#380816]">
                {t(UI_COPY.catalogue.recentlyViewed, language)}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4">
                {recentProducts.map((item, idx) => (
                  <ProductCard key={item.id} product={item} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end lg:hidden"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#241E1B]/65 backdrop-blur-xs"
              onClick={() => setMobileFilterOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-[85%] max-w-sm flex-col border-l border-[#B78A46]/45 bg-[#FFF9F0] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#B78A46]/30 bg-[#380816] px-5 py-4 text-[#FFF9F0]">
                <h2 className="font-serif text-xl font-semibold">
                  {t(UI_COPY.catalogue.filters, language)}
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#B78A46]/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{filterControls}</div>
              <div className="border-t border-[#B78A46]/25 p-4">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full bg-[#650F29] py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase"
                >
                  {language === "hi"
                    ? `${filteredProducts.length} डिज़ाइन देखें`
                    : `Show ${filteredProducts.length} Designs`}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CatalogueExplorer() {
  const searchParams = useSearchParams();
  const routeKey = searchParams.toString();

  const initial: InitialFilterParams = {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "All",
    fabric: searchParams.get("fabric") ?? "All",
    occasion: searchParams.get("occasion") ?? "All",
    colour: searchParams.get("colour") ?? "All",
    onlyNew: searchParams.get("new") === "true",
  };

  return <CatalogueExplorerInner key={routeKey} initial={initial} />;
}
