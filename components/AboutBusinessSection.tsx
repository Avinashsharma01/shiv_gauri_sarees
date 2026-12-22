"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { BrandMark } from "./BrandMark";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function AboutBusinessSection() {
  const { language } = useShowroom();

  return (
    <section
      id="about"
      className="textile-weave-bg border-y border-[#B78A46]/30 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9" variant="burgundy" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
                {t(UI_COPY.about.eyebrow, language)}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#380816] sm:text-4xl">
              {t(UI_COPY.about.title, language)}
            </h2>

            <div className="zari-hairline my-6" />

            <div className="space-y-4 text-sm leading-relaxed text-[#5C514A] sm:text-base">
              <p>{t(UI_COPY.about.p1, language)}</p>
              <p>{t(UI_COPY.about.p2, language)}</p>
            </div>

            {/* Verified factual attributes only — no fabricated metrics */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {UI_COPY.about.highlights.map((item) => (
                <div
                  key={item.label.en}
                  className="border border-[#B78A46]/40 bg-[#FFF9F0] p-4"
                >
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8E662C] uppercase">
                    {t(item.label, language)}
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-[#380816]">
                    {t(item.value, language)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Architectural Editorial Frame */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative border border-[#B78A46]/50 bg-[#FFF9F0] p-3 shadow-[0_18px_45px_-20px_rgba(56,8,22,0.28)] sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#380816]">
                <Image
                  src="/images/showroom/surat-heritage-editorial.jpg"
                  alt="Indian heritage Banarasi saree editorial portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#B78A46]/25 pt-3 text-xs text-[#5C514A]">
                <span className="font-serif text-sm font-semibold text-[#380816]">
                  {language === "hi"
                    ? "शिव गौरी साड़ीज़ • सूरत"
                    : "Shiv Gauri Sarees • Surat"}
                </span>
                <span className="text-[11px] tracking-[0.14em] text-[#8E662C] uppercase">
                  {language === "hi"
                    ? "डिजिटल शोरूम अवधारणा"
                    : "Digital Showroom Concept"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
