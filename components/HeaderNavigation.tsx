"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
  Globe,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BrandMark } from "./BrandMark";
import { BUSINESS_CONFIG } from "@/lib/site-config";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function HeaderNavigation() {
  const pathname = usePathname();
  const {
    hydrated,
    language,
    toggleLanguage,
    wishlist,
    totalDesigns,
    totalQuantity,
    setEnquiryDrawerOpen,
    setSearchOpen,
  } = useShowroom();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset mobile drawer cleanly when route changes or Activity hides route
  useLayoutEffect(() => {
    return () => setMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/", label: UI_COPY.nav.home },
    { href: "/collections", label: UI_COPY.nav.collections },
    {
      href: "/collections?new=true",
      label: UI_COPY.nav.newArrivals,
    },
    { href: "/#wholesale", label: UI_COPY.nav.wholesale },
    { href: "/#about", label: UI_COPY.nav.about },
    { href: "/#contact", label: UI_COPY.nav.contact },
  ];

  const wishlistCount = hydrated ? wishlist.length : 0;
  const enquiryCount = hydrated ? totalDesigns : 0;

  return (
    <>
      {/* A. Announcement Bar */}
      <div className="bg-[#650F29] px-3 py-2 text-center text-[11px] font-medium tracking-[0.14em] text-[#E4C58D] uppercase sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <Sparkles className="hidden h-3.5 w-3.5 text-[#B78A46] sm:inline-block" aria-hidden="true" />
          <span>{t(UI_COPY.announcement, language)}</span>
          <Sparkles className="hidden h-3.5 w-3.5 text-[#B78A46] sm:inline-block" aria-hidden="true" />
        </div>
      </div>

      {/* B. Sticky Luxury Navigation */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "border-[#B78A46]/35 bg-[#FFF9F0]/95 shadow-[0_6px_28px_-14px_rgba(56,8,22,0.18)] backdrop-blur-md"
            : "border-[#B78A46]/20 bg-[#FFF9F0]"
        }`}
      >
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-1.5 px-2.5 py-2 min-[360px]:gap-2 min-[360px]:px-3 sm:h-20 sm:gap-3 sm:px-6 sm:py-0 lg:px-8">
          {/* Left: Mobile drawer toggle + Brand Logo */}
          <div className="flex min-w-0 items-center gap-1.5 min-[360px]:gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#B78A46]/30 text-[#380816] transition-colors hover:border-[#650F29] hover:bg-[#F3E8D7] min-[360px]:h-9 min-[360px]:w-9 sm:h-10 sm:w-10 lg:hidden"
              aria-label={language === "hi" ? "मेनू खोलें" : "Open navigation menu"}
            >
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <Link
              href="/"
              className="group flex min-w-0 items-center gap-1.5 min-[360px]:gap-2 sm:gap-3"
              onClick={() => setMobileMenuOpen(false)}
            >
              <BrandMark className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-105 min-[360px]:h-8 min-[360px]:w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11" />
              <div className="flex min-w-0 flex-col leading-none">
                <span className="font-serif text-[13px] font-semibold tracking-[0.015em] whitespace-nowrap text-[#380816] min-[360px]:text-[15px] min-[360px]:tracking-[0.02em] sm:text-xl lg:text-[21px]">
                  {language === "hi"
                    ? BUSINESS_CONFIG.brandNameHi
                    : BUSINESS_CONFIG.brandName}
                </span>
                <span className="mt-0.5 text-[7.5px] font-medium tracking-[0.11em] whitespace-nowrap text-[#8E662C] uppercase min-[360px]:text-[8px] min-[360px]:tracking-[0.15em] sm:text-[10px] sm:tracking-[0.22em]">
                  {language === "hi" ? "सूरत • थोक साड़ियाँ" : "SURAT • WHOLESALE"}
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-7"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/collections"
                    ? pathname === "/collections"
                    : false;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-medium tracking-[0.07em] whitespace-nowrap uppercase transition-colors xl:text-[13px] xl:tracking-[0.08em] ${
                    isActive
                      ? "text-[#650F29]"
                      : "text-[#241E1B]/85 hover:text-[#650F29]"
                  }`}
                >
                  {t(item.label, language)}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B78A46]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch language between English and Hindi"
              className="inline-flex h-8 items-center gap-1 border border-[#B78A46]/45 bg-[#F3E8D7]/60 px-2 text-[10px] font-semibold tracking-wider text-[#380816] transition-colors hover:border-[#650F29] hover:bg-[#F3E8D7] sm:h-10 sm:gap-1.5 sm:px-3 sm:text-xs"
            >
              <Globe className="h-3 w-3 text-[#650F29] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>{language === "en" ? "हिंदी" : "ENG"}</span>
            </button>

            {/* Search Trigger (desktop/tablet; mobile uses bottom nav bar) */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t(UI_COPY.nav.search, language)}
              className="hidden h-9 w-9 items-center justify-center border border-transparent text-[#241E1B] transition-colors hover:border-[#B78A46]/40 hover:bg-[#F3E8D7]/60 hover:text-[#650F29] sm:inline-flex sm:h-10 sm:w-10"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            {/* Wishlist Link (desktop/tablet; mobile uses bottom nav bar) */}
            <Link
              href="/wishlist"
              aria-label={t(UI_COPY.nav.wishlist, language)}
              className="relative hidden h-9 w-9 items-center justify-center border border-transparent text-[#241E1B] transition-colors hover:border-[#B78A46]/40 hover:bg-[#F3E8D7]/60 hover:text-[#650F29] sm:inline-flex sm:h-10 sm:w-10"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center bg-[#B78A46] px-1 text-[10px] font-bold text-[#FFF9F0]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Enquiry Bag Button */}
            <button
              type="button"
              onClick={() => setEnquiryDrawerOpen(true)}
              aria-label={t(UI_COPY.nav.enquiryBag, language)}
              className="relative inline-flex h-8 items-center gap-1.5 border border-[#650F29] bg-[#650F29] px-2 text-xs font-medium tracking-wider text-[#FFF9F0] transition-colors hover:bg-[#380816] sm:h-10 sm:gap-2 sm:px-3.5"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#E4C58D] sm:h-4 sm:w-4" />
              <span className="hidden text-[11px] uppercase xl:inline">
                {t(UI_COPY.nav.enquiry, language)}
              </span>
              <motion.span
                key={enquiryCount}
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
                className="flex h-4 min-w-4 items-center justify-center bg-[#B78A46] px-1 text-[10px] font-bold text-[#380816] sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-[11px]"
              >
                {enquiryCount}
              </motion.span>
              {hydrated && totalQuantity > 0 && (
                <span className="sr-only">
                  ({totalQuantity} {t(UI_COPY.enquiry.piecesUnit, language)})
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-[#241E1B]/65 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 flex w-[84%] max-w-sm flex-col border-r border-[#B78A46]/40 bg-[#FFF9F0] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#B78A46]/25 bg-[#380816] px-5 py-4 text-[#FFF9F0]">
                <div className="flex items-center gap-3">
                  <BrandMark className="h-9 w-9" variant="gold" />
                  <div>
                    <p className="font-serif text-lg font-semibold tracking-wide">
                      {language === "hi"
                        ? BUSINESS_CONFIG.brandNameHi
                        : BUSINESS_CONFIG.brandName}
                    </p>
                    <p className="text-[10px] tracking-[0.2em] text-[#D5B278] uppercase">
                      {language === "hi"
                        ? BUSINESS_CONFIG.locationHi
                        : BUSINESS_CONFIG.location}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#B78A46]/40 text-[#FFF9F0] hover:bg-[#650F29]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <nav className="flex flex-col divide-y divide-[#B78A46]/20">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 text-sm font-medium tracking-[0.08em] text-[#241E1B] uppercase transition-colors hover:text-[#650F29]"
                    >
                      <span>{t(item.label, language)}</span>
                      <span className="text-[#B78A46]">→</span>
                    </Link>
                  ))}
                  <Link
                    href="/enquiry"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3.5 text-sm font-semibold tracking-[0.08em] text-[#650F29] uppercase"
                  >
                    <span>
                      {t(UI_COPY.nav.enquiryBag, language)} ({enquiryCount})
                    </span>
                    <span className="text-[#B78A46]">→</span>
                  </Link>
                </nav>

                <div className="mt-6 border border-[#B78A46]/35 bg-[#F3E8D7]/60 p-4">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#650F29] uppercase">
                    {language === "hi" ? "भाषा चुनें" : "Preferred Language"}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (language !== "en") toggleLanguage();
                      }}
                      className={`py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                        language === "en"
                          ? "bg-[#650F29] text-[#FFF9F0]"
                          : "border border-[#B78A46]/40 bg-[#FFF9F0] text-[#241E1B]"
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (language !== "hi") toggleLanguage();
                      }}
                      className={`py-2 text-xs font-semibold transition-colors ${
                        language === "hi"
                          ? "bg-[#650F29] text-[#FFF9F0]"
                          : "border border-[#B78A46]/40 bg-[#FFF9F0] text-[#241E1B]"
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#B78A46]/25 px-5 py-4 text-[11px] text-[#5C514A]">
                {language === "hi"
                  ? BUSINESS_CONFIG.disclosureHi
                  : BUSINESS_CONFIG.disclosureEn}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
