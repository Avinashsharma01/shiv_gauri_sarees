"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Lock, MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

interface WhatsAppPreviewCardProps {
  message: string;
  compact?: boolean;
}

export function WhatsAppPreviewCard({
  message,
  compact = false,
}: WhatsAppPreviewCardProps) {
  const { language, showToast } = useShowroom();
  const [copied, setCopied] = useState(false);

  const liveWhatsappUrl = getWhatsAppUrl(message);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      showToast(t(UI_COPY.enquiry.copied, language));
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast(
        language === "hi" ? "कॉपी नहीं हो सका" : "Could not copy message"
      );
    }
  }

  return (
    <div className="overflow-hidden border border-[#B78A46]/40 bg-[#FFF9F0]">
      {/* WhatsApp-inspired header bar tuned to luxury palette */}
      <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
            <MessageCircle className="h-4 w-4 fill-current" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide">
              {BUSINESS_CONFIG.brandName}
            </p>
            <p className="text-[10px] text-white/80">
              {BUSINESS_CONFIG.demoMode
                ? language === "hi"
                  ? "डेमो पूर्वावलोकन • कोई संदेश नहीं भेजा गया"
                  : "Demo Preview • Not Sent Automatically"
                : language === "hi"
                  ? "व्हाट्सऐप व्यापार डेस्क"
                  : "WhatsApp Wholesale Desk"}
            </p>
          </div>
        </div>
        <span className="border border-white/25 bg-black/20 px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase">
          {BUSINESS_CONFIG.demoMode ? "Demo Mode" : "Live"}
        </span>
      </div>

      {/* Chat bubble surface */}
      <div
        className={`bg-[#ECE5DD] ${compact ? "p-3" : "p-4 sm:p-5"}`}
        style={{
          backgroundImage:
            "radial-gradient(rgba(36, 30, 27, 0.04) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        <div className="ml-auto max-w-[95%] rounded-lg rounded-tr-none border border-[#B9D9A4] bg-[#DCF8C6] p-3.5 text-[#1F2C23] shadow-xs">
          <pre className="font-sans text-xs leading-relaxed whitespace-pre-wrap sm:text-[13px]">
            {message}
          </pre>
          <div className="mt-2 flex items-center justify-end gap-1.5 text-[10px] text-[#556B5B]">
            <span>{language === "hi" ? "पूर्वावलोकन" : "Prepared"}</span>
            <span>✓✓</span>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex flex-col gap-2.5 border-t border-[#B78A46]/25 bg-[#FFF9F0] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-2 border border-[#650F29] bg-[#FFF9F0] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#650F29] uppercase transition-colors hover:bg-[#F3E8D7]"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#1F7A4D]" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span>
            {copied
              ? t(UI_COPY.enquiry.copied, language)
              : t(UI_COPY.enquiry.copyMessage, language)}
          </span>
        </button>

        {liveWhatsappUrl ? (
          <a
            href={liveWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#0B2B18] uppercase transition-colors hover:bg-[#20BD5A]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{t(UI_COPY.enquiry.sendEnquiry, language)}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : (
          <div className="inline-flex items-center justify-center gap-2 border border-[#B78A46]/45 bg-[#F3E8D7] px-3.5 py-2.5 text-[11px] font-medium text-[#380816]">
            <Lock className="h-3.5 w-3.5 shrink-0 text-[#650F29]" />
            <span>{t(UI_COPY.enquiry.demoActionLabel, language)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
