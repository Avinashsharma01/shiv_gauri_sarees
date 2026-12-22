"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function WholesaleExperienceSection() {
  const { language, setEnquiryDrawerOpen } = useShowroom();

  return (
    <section
      id="wholesale"
      className="mx-auto max-w-7xl overflow-x-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 border border-[#B78A46]/35 bg-[#FFF9F0] lg:grid-cols-12 lg:gap-0">
        {/* Left Editorial Photography */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3E8D7] lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[600px]"
        >
          <Image
            src="/images/showroom/wholesale-folded.jpg"
            alt="Folded wholesale sarees stacked on an antique table"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-4 border border-[#FFF9F0]/40" />
          <div className="absolute right-6 bottom-6 left-6 border border-[#B78A46]/50 bg-[#380816]/88 p-4 text-[#FFF9F0] backdrop-blur-xs">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#D5B278] uppercase">
              {language === "hi"
                ? "रिटेलर्स • बुटीक • रीसेलर्स"
                : "RETAILERS • BOUTIQUES • RESELLERS"}
            </p>
            <p className="mt-1 font-serif text-lg">
              {language === "hi"
                ? "सूरत से सीधे व्यवस्थित थोक कैटलॉग अनुभव"
                : "Structured digital ordering from Surat"}
            </p>
          </div>
        </motion.div>

        {/* Right Steps */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-10 lg:col-span-7 lg:p-14"
        >
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
            {t(UI_COPY.wholesale.eyebrow, language)}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#380816] sm:text-4xl">
            {t(UI_COPY.wholesale.title, language)}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C514A] sm:text-base">
            {t(UI_COPY.wholesale.description, language)}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {UI_COPY.wholesale.steps.map((step) => (
              <div
                key={step.num}
                className="border border-[#B78A46]/30 bg-[#F3E8D7]/45 p-4 transition-colors hover:border-[#650F29]/45"
              >
                <span className="font-serif text-2xl font-semibold text-[#B78A46]">
                  {step.num}.
                </span>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#380816]">
                  {t(step.title, language)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5C514A] sm:text-sm">
                  {t(step.desc, language)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setEnquiryDrawerOpen(true)}
              className="inline-flex items-center gap-2 bg-[#650F29] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#380816]"
            >
              <MessageCircle className="h-4 w-4 text-[#D5B278]" />
              <span>{t(UI_COPY.wholesale.cta, language)}</span>
            </button>

            <Link
              href="/collections"
              className="inline-flex items-center gap-2 border border-[#B78A46] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#380816] uppercase transition-colors hover:bg-[#F3E8D7]"
            >
              <span>{t(UI_COPY.wholesale.browseCta, language)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
