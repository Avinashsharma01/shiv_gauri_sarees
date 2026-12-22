"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

const HERO_SLIDES = [
  {
    id: "banarasi",
    desktopImg: "/images/hero/hero-slide-1-desktop.jpg",
    mobileImg: "/images/hero/hero-slide-1-mobile.jpg",
    categoryHref: "/collections?category=Banarasi+Silk",
  },
  {
    id: "kanjivaram",
    desktopImg: "/images/hero/hero-slide-2-desktop.jpg",
    mobileImg: "/images/hero/hero-slide-2-mobile.jpg",
    categoryHref: "/collections?category=Bridal+Collection",
  },
  {
    id: "organza",
    desktopImg: "/images/hero/hero-slide-3-desktop.jpg",
    mobileImg: "/images/hero/hero-slide-3-mobile.jpg",
    categoryHref: "/collections?category=Designer+Sarees",
  },
] as const;

export function HeroShowcase() {
  const { language } = useShowroom();
  const [activeIndex, setActiveIndex] = useState(0);

  const slide = HERO_SLIDES[activeIndex];
  const slideCopy = UI_COPY.hero.slides[activeIndex];

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  return (
    <section
      aria-label="Featured Wholesale Saree Collections"
      className="relative overflow-hidden bg-[#380816]"
    >
      {/* Fixed responsive height container */}
      <div className="relative h-[590px] w-full sm:h-[640px] lg:h-[680px] xl:h-[730px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.45 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {/* Desktop Landscape Banner */}
            <div className="relative hidden h-full w-full md:block">
              <Image
                src={slide.desktopImg}
                alt={t(slideCopy.tag, language)}
                fill
                preload={activeIndex === 0}
                loading={activeIndex === 0 ? "eager" : "lazy"}
                fetchPriority={activeIndex === 0 ? "high" : "auto"}
                sizes="100vw"
                className="object-cover object-[72%_20%]"
              />
              {/* Editorial left-to-right deep wine shadow mask for flawless contrast */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(56,8,22,0.92) 0%, rgba(56,8,22,0.78) 34%, rgba(56,8,22,0.34) 60%, rgba(56,8,22,0.08) 100%)",
                }}
              />
            </div>

            {/* Mobile Portrait Banner */}
            <div className="relative block h-full w-full md:hidden">
              <Image
                src={slide.mobileImg}
                alt={t(slideCopy.tag, language)}
                fill
                preload={activeIndex === 0}
                loading={activeIndex === 0 ? "eager" : "lazy"}
                fetchPriority={activeIndex === 0 ? "high" : "auto"}
                sizes="100vw"
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(56,8,22,0.12) 0%, rgba(56,8,22,0.22) 38%, rgba(56,8,22,0.88) 72%, rgba(56,8,22,0.97) 100%)",
                }}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Subtle golden hairline border accent */}
        <div className="pointer-events-none absolute inset-4 hidden border border-[#B78A46]/30 sm:block" />

        {/* Editorial Content Overlay */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 sm:pb-20 md:justify-center md:pb-0">
          <div className="max-w-xl">
            <motion.div
              key={`meta-${slide.id}-${language}`}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 border border-[#B78A46]/55 bg-[#380816]/75 px-3 py-1 backdrop-blur-xs">
                <Sparkles className="h-3 w-3 text-[#D5B278]" aria-hidden="true" />
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#E4C58D] uppercase sm:text-[11px]">
                  {t(UI_COPY.hero.eyebrow, language)}
                </span>
              </div>

              <p className="mt-3 text-xs font-medium tracking-[0.18em] text-[#D5B278] uppercase sm:mt-4">
                {t(slideCopy.tag, language)}
              </p>

              <h1 className="mt-2 font-serif text-4xl leading-[1.06] font-semibold whitespace-pre-line text-[#FFF9F0] sm:text-5xl lg:text-6xl">
                {t(slideCopy.headline, language)}
              </h1>

              <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[#F3E8D7]/90 sm:mt-4 sm:text-base">
                {t(slideCopy.subtitle, language)}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <Link
                  href={slide.categoryHref}
                  className="inline-flex items-center gap-2 border border-[#B78A46] bg-[#B78A46] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase transition-all hover:bg-[#D5B278] sm:px-6 sm:py-3.5"
                >
                  <span>{t(UI_COPY.hero.primaryCta, language)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/collections"
                  className="inline-flex items-center gap-2 border border-[#FFF9F0]/55 bg-[#380816]/55 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase backdrop-blur-xs transition-all hover:border-[#D5B278] hover:bg-[#650F29]/80 sm:px-6 sm:py-3.5"
                >
                  <span>{t(UI_COPY.hero.secondaryCta, language)}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Manual Slide Controls */}
        <div className="absolute inset-x-0 bottom-4 z-20 mx-auto flex max-w-7xl items-center justify-between px-5 sm:bottom-8 sm:px-8">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View slide ${idx + 1}`}
                className="group flex items-center gap-2 py-1"
              >
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-10 bg-[#D5B278]"
                      : "w-5 bg-[#FFF9F0]/35 group-hover:bg-[#FFF9F0]/70"
                  }`}
                />
                <span
                  className={`text-[10px] font-semibold tracking-widest ${
                    idx === activeIndex ? "text-[#E4C58D]" : "text-[#FFF9F0]/50"
                  }`}
                >
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous hero collection"
              className="flex h-9 w-9 items-center justify-center border border-[#B78A46]/50 bg-[#380816]/75 text-[#FFF9F0] backdrop-blur-xs transition-colors hover:border-[#D5B278] hover:bg-[#650F29]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next hero collection"
              className="flex h-9 w-9 items-center justify-center border border-[#B78A46]/50 bg-[#380816]/75 text-[#FFF9F0] backdrop-blur-xs transition-colors hover:border-[#D5B278] hover:bg-[#650F29]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
