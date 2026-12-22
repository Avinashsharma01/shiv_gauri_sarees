export const BUSINESS_CONFIG = {
  brandName: "Shiv Gauri Sarees",
  brandNameHi: "शिव गौरी साड़ीज़",
  monogram: "SGS",
  location: "Surat, Gujarat, India",
  locationHi: "सूरत, गुजरात, भारत",
  marketFocus: "Wholesale Sarees & Ethnic Fashion",
  marketFocusHi: "थोक साड़ी एवं पारंपरिक परिधान",
  youtubeChannelUrl: "https://www.youtube.com/channel/UCF9p58yMTB5xc9aGXSCieIw",
  youtubeHandle: "@SURATSHIVGAURISAREE",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
  agencyName: "ApnaFoundry",
  disclosureEn:
    "Independent website concept by ApnaFoundry. Sample products are for demonstration purposes.",
  disclosureHi:
    "ApnaFoundry द्वारा स्वतंत्र वेबसाइट कॉन्सेप्ट। प्रदर्शित नमूना उत्पाद केवल डेमो उद्देश्य के लिए हैं।",
} as const;

export function getWhatsAppUrl(message: string): string | null {
  const digits = BUSINESS_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  if (!digits || BUSINESS_CONFIG.demoMode) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
