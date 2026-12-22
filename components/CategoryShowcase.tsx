"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export interface CategoryTile {
  slug: string;
  href: string;
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
  image: string;
}

export const SHOP_CATEGORIES: CategoryTile[] = [
  {
    slug: "Banarasi Silk",
    href: "/collections?category=Banarasi+Silk",
    title: { en: "Banarasi Silk", hi: "बनारसी सिल्क" },
    subtitle: { en: "Handloom Zari & Katan Weaves", hi: "ज़री और कतान सिल्क बुनाई" },
    image: "/images/categories/banarasi-silk.jpg",
  },
  {
    slug: "Bridal Collection",
    href: "/collections?category=Bridal+Collection",
    title: { en: "Bridal Collection", hi: "ब्राइडल कलेक्शन" },
    subtitle: { en: "Kanjivaram & Wedding Silks", hi: "कांजीवरम व वेडिंग सिल्क" },
    image: "/images/categories/bridal-collection.jpg",
  },
  {
    slug: "Designer Sarees",
    href: "/collections?category=Designer+Sarees",
    title: { en: "Designer Sarees", hi: "डिज़ाइनर साड़ियाँ" },
    subtitle: { en: "Organza, Embroidered & Gota", hi: "ऑर्गेंज़ा व गोटा पट्टी कढ़ाई" },
    image: "/images/categories/designer-sarees.jpg",
  },
  {
    slug: "Cotton Collection",
    href: "/collections?category=Cotton+Collection",
    title: { en: "Cotton Collection", hi: "कॉटन कलेक्शन" },
    subtitle: { en: "Breathable Handloom & Chanderi", hi: "हल्के हैंडलूम व चंदेरी कॉटन" },
    image: "/images/categories/cotton-collection.jpg",
  },
  {
    slug: "Party Wear",
    href: "/collections?category=Party+Wear",
    title: { en: "Party Wear", hi: "पार्टी वियर" },
    subtitle: { en: "Georgette, Sequin & Reception", hi: "जॉर्जेट व रिसेप्शन कलेक्शन" },
    image: "/images/categories/party-wear.jpg",
  },
  {
    slug: "New Arrivals",
    href: "/collections?new=true",
    title: { en: "New Arrivals", hi: "नया कलेक्शन" },
    subtitle: { en: "Fresh Seasonal Showroom Edits", hi: "नवीनतम मौसमी शोरूम डिज़ाइन" },
    image: "/images/categories/new-arrivals.jpg",
  },
];

export function CategoryShowcase() {
  const { language } = useShowroom();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#B78A46]/30 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E662C] uppercase">
            {t(UI_COPY.categories.eyebrow, language)}
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#380816] sm:text-4xl">
            {t(UI_COPY.categories.title, language)}
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#5C514A]">
          {t(UI_COPY.categories.subtitle, language)}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:gap-6">
        {SHOP_CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.slug}
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href={cat.href}
              className="group relative block aspect-[3/4] overflow-hidden border border-[#B78A46]/35 bg-[#380816]"
            >
              <Image
                src={cat.image}
                alt={t(cat.title, language)}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(56,8,22,0.05) 32%, rgba(56,8,22,0.88) 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-2.5 border border-[#B78A46]/35 transition-colors duration-300 group-hover:border-[#D5B278]/75" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="text-[10px] font-medium tracking-[0.16em] text-[#E4C58D] uppercase sm:text-[11px]">
                  {t(cat.subtitle, language)}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[#FFF9F0] sm:text-2xl">
                    {t(cat.title, language)}
                  </h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#B78A46]/60 bg-[#380816]/75 text-[#E4C58D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#B78A46] group-hover:text-[#380816]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
