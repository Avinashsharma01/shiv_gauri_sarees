"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FABRIC_PROFILES } from "@/data/fabrics";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function FabricExplorerSection() {
  const { language } = useShowroom();
  const [activeIndex, setActiveIndex] = useState(0);

  const fabric = FABRIC_PROFILES[activeIndex];

  return (
    <section
      id="fabrics"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#B78A46]/30 pb-6 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
            <Layers className="h-3.5 w-3.5 text-[#B78A46]" aria-hidden="true" />
            <span>{t(UI_COPY.fabrics.eyebrow, language)}</span>
          </div>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#380816] sm:text-4xl">
            {t(UI_COPY.fabrics.title, language)}
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#5C514A]">
          {t(UI_COPY.fabrics.subtitle, language)}
        </p>
      </div>

      {/* Interactive Selector Tabs */}
      <div
        role="tablist"
        aria-label="Saree fabrics"
        className="mt-7 flex flex-wrap gap-2 sm:gap-3"
      >
        {FABRIC_PROFILES.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`border px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all sm:px-5 ${
                isSelected
                  ? "border-[#650F29] bg-[#650F29] text-[#FFF9F0] shadow-md"
                  : "border-[#B78A46]/45 bg-[#FFF9F0] text-[#380816] hover:border-[#650F29] hover:bg-[#F3E8D7]"
              }`}
            >
              {language === "hi" ? item.nameHi : item.name}
            </button>
          );
        })}
      </div>

      {/* Active Fabric Showcase */}
      <div className="mt-6 grid grid-cols-1 items-stretch overflow-hidden border border-[#B78A46]/35 bg-[#F3E8D7]/45 lg:grid-cols-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#380816] lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={fabric.id}
              initial={{ opacity: 0.35, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={fabric.image}
                alt={`${fabric.name} saree textile macro detail`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-3 border border-[#FFF9F0]/35" />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${fabric.id}-${language}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8E662C] uppercase">
                {language === "hi" ? fabric.nameHi : fabric.name}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#380816] sm:text-3xl">
                {t(fabric.tagline, language)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#5C514A] sm:text-base">
                {t(fabric.description, language)}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#B78A46]/30 py-4 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.16em] text-[#8E662C] uppercase">
                    {language === "hi" ? "ड्रेप एवं बुनाई" : "Weave & Drape"}
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[#241E1B] sm:text-sm">
                    {t(fabric.drapeNote, language)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.16em] text-[#8E662C] uppercase">
                    {language === "hi" ? "उपयुक्त श्रेणी" : "Best Suited For"}
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[#241E1B] sm:text-sm">
                    {t(fabric.bestFor, language)}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6">
            <Link
              href={`/collections?fabric=${encodeURIComponent(fabric.name)}`}
              className="inline-flex items-center gap-2 bg-[#650F29] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#380816]"
            >
              <span>{t(UI_COPY.fabrics.filterFabricCta, language)}</span>
              <ArrowRight className="h-4 w-4 text-[#D5B278]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
