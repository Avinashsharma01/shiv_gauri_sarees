import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { ShowroomProvider } from "@/lib/store";
import { HeaderNavigation } from "@/components/HeaderNavigation";
import { Footer } from "@/components/Footer";
import { EnquiryDrawer } from "@/components/EnquiryDrawer";
import { SearchModal } from "@/components/SearchModal";
import { QuickViewModal } from "@/components/QuickViewModal";
import { MobileBottomNavAndFloatingEnquiry } from "@/components/MobileBottomNav";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shiv Gauri Sarees | Digital Showroom Concept",
    template: "%s | Shiv Gauri Sarees",
  },
  description:
    "Explore a premium wholesale saree catalogue and a simpler way to prepare product enquiries.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: "Shiv Gauri Sarees | Digital Showroom Concept",
    description:
      "Explore a premium wholesale saree catalogue and a simpler way to prepare product enquiries.",
    type: "website",
    locale: "en_IN",
    siteName: "Shiv Gauri Sarees",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shiv Gauri Sarees | Digital Showroom Concept",
    description:
      "Explore a premium wholesale saree catalogue and a simpler way to prepare product enquiries.",
  },
};

export const viewport: Viewport = {
  themeColor: "#650F29",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FFF9F0] text-[#241E1B]">
        <ShowroomProvider>
          <HeaderNavigation />
          <main className="flex-1">{children}</main>
          <Footer />
          <EnquiryDrawer />
          <SearchModal />
          <QuickViewModal />
          <MobileBottomNavAndFloatingEnquiry />
        </ShowroomProvider>
      </body>
    </html>
  );
}
