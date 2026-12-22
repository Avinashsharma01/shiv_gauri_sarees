"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  Search,
  Heart,
  ShoppingBag,
  MessageCircle,
} from "lucide-react";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function MobileBottomNavAndFloatingEnquiry() {
  const pathname = usePathname();
  const {
    hydrated,
    language,
    wishlist,
    totalDesigns,
    setEnquiryDrawerOpen,
    setSearchOpen,
  } = useShowroom();

  const isProductPage = pathname?.startsWith("/product/");
  const isEnquiryPage = pathname === "/enquiry";

  const wishlistCount = hydrated ? wishlist.length : 0;
  const enquiryCount = hydrated ? totalDesigns : 0;

  return (
    <>
      {/* Floating WhatsApp Enquiry Button — hidden on mobile product view (sticky action bar handles it) and /enquiry */}
      {!isEnquiryPage && (
        <div
          className={`fixed right-4 z-30 transition-all duration-300 ${
            isProductPage ? "hidden lg:block lg:bottom-7" : "bottom-20 lg:bottom-7"
          }`}
        >
          <button
            type="button"
            onClick={() => setEnquiryDrawerOpen(true)}
            aria-label={t(UI_COPY.wholesale.cta, language)}
            className="group flex items-center gap-2.5 border border-[#B78A46] bg-[#380816] px-3.5 py-2.5 text-xs font-semibold tracking-wider text-[#FFF9F0] shadow-[0_10px_30px_-6px_rgba(56,8,22,0.55)] transition-all hover:bg-[#650F29] sm:px-4 sm:py-3"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-[#FFF9F0]">
              <MessageCircle className="h-3.5 w-3.5 fill-current" />
            </span>
            <span className="hidden sm:inline">
              {language === "hi" ? "व्हाट्सऐप पूछताछ" : "WhatsApp Enquiry"}
            </span>
            {enquiryCount > 0 && (
              <span className="bg-[#B78A46] px-1.5 py-0.5 text-[10px] font-bold text-[#380816]">
                {enquiryCount}
              </span>
            )}
          </button>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#B78A46]/35 bg-[#FFF9F0]/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium ${
              pathname === "/" ? "text-[#650F29]" : "text-[#5C514A]"
            }`}
          >
            <Home className="h-[18px] w-[18px]" />
            <span>{t(UI_COPY.nav.home, language)}</span>
          </Link>

          <Link
            href="/collections"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium ${
              pathname === "/collections" ? "text-[#650F29]" : "text-[#5C514A]"
            }`}
          >
            <LayoutGrid className="h-[18px] w-[18px]" />
            <span>{t(UI_COPY.nav.collections, language)}</span>
          </Link>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-[#5C514A]"
          >
            <Search className="h-[18px] w-[18px]" />
            <span>{t(UI_COPY.nav.search, language)}</span>
          </button>

          <Link
            href="/wishlist"
            className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium ${
              pathname === "/wishlist" ? "text-[#650F29]" : "text-[#5C514A]"
            }`}
          >
            <div className="relative">
              <Heart className="h-[18px] w-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center bg-[#B78A46] px-1 text-[9px] font-bold text-[#FFF9F0]">
                  {wishlistCount}
                </span>
              )}
            </div>
            <span>{t(UI_COPY.nav.wishlist, language)}</span>
          </Link>

          <button
            type="button"
            onClick={() => setEnquiryDrawerOpen(true)}
            className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium ${
              isEnquiryPage ? "text-[#650F29]" : "text-[#5C514A]"
            }`}
          >
            <div className="relative">
              <ShoppingBag className="h-[18px] w-[18px]" />
              {enquiryCount > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center bg-[#650F29] px-1 text-[9px] font-bold text-[#FFF9F0]">
                  {enquiryCount}
                </span>
              )}
            </div>
            <span>{t(UI_COPY.nav.enquiry, language)}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
