"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { MotionConfig } from "motion/react";
import type { Language } from "./i18n";
import type { SareeProduct } from "@/types/catalog";

export interface EnquiryItem {
  productId: string;
  designCode: string;
  name: string;
  nameHi: string;
  category: string;
  fabric: string;
  selectedColour: string;
  quantity: number;
  image: string;
}

export interface BuyerDetails {
  buyerName: string;
  shopName: string;
  city: string;
  phone: string;
  notes: string;
}

interface PersistedState {
  language: Language;
  wishlist: string[];
  enquiryBag: EnquiryItem[];
  buyerDetails: BuyerDetails;
  recentlyViewed: string[];
}

interface ToastMessage {
  id: number;
  text: string;
}

interface ShowroomContextValue {
  hydrated: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  enquiryBag: EnquiryItem[];
  addToEnquiry: (
    product: SareeProduct,
    selectedColour: string,
    quantity: number
  ) => void;
  updateEnquiryQty: (
    productId: string,
    selectedColour: string,
    quantity: number
  ) => void;
  updateEnquiryColour: (
    productId: string,
    oldColour: string,
    newColour: string
  ) => void;
  removeFromEnquiry: (productId: string, selectedColour: string) => void;
  clearEnquiryBag: () => void;
  totalDesigns: number;
  totalQuantity: number;
  buyerDetails: BuyerDetails;
  setBuyerDetails: React.Dispatch<React.SetStateAction<BuyerDetails>>;
  recentlyViewed: string[];
  recordViewed: (productId: string) => void;
  isEnquiryDrawerOpen: boolean;
  setEnquiryDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  quickViewProduct: SareeProduct | null;
  setQuickViewProduct: (product: SareeProduct | null) => void;
  showToast: (text: string) => void;
  buildWhatsAppMessage: (customBuyer?: Partial<BuyerDetails>) => string;
}

const STORAGE_KEYS = {
  language: "sgs_language_v1",
  wishlist: "sgs_wishlist_v1",
  enquiry: "sgs_enquiry_bag_v1",
  buyer: "sgs_buyer_details_v1",
  recent: "sgs_recently_viewed_v1",
} as const;

const DEFAULT_BUYER: BuyerDetails = {
  buyerName: "",
  shopName: "",
  city: "",
  phone: "",
  notes: "",
};

const SERVER_SNAPSHOT: PersistedState = {
  language: "en",
  wishlist: [],
  enquiryBag: [],
  buyerDetails: DEFAULT_BUYER,
  recentlyViewed: [],
};

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

let clientCache: PersistedState | null = null;
const listeners = new Set<() => void>();

function readClientState(): PersistedState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (clientCache) return clientCache;
  const savedLang = window.localStorage.getItem(STORAGE_KEYS.language);
  clientCache = {
    language: savedLang === "hi" ? "hi" : "en",
    wishlist: safeParseJson<string[]>(
      window.localStorage.getItem(STORAGE_KEYS.wishlist),
      []
    ),
    enquiryBag: safeParseJson<EnquiryItem[]>(
      window.localStorage.getItem(STORAGE_KEYS.enquiry),
      []
    ),
    buyerDetails: {
      ...DEFAULT_BUYER,
      ...safeParseJson<Partial<BuyerDetails>>(
        window.localStorage.getItem(STORAGE_KEYS.buyer),
        {}
      ),
    },
    recentlyViewed: safeParseJson<string[]>(
      window.localStorage.getItem(STORAGE_KEYS.recent),
      []
    ),
  };
  return clientCache;
}

function writeClientState(updater: (prev: PersistedState) => PersistedState) {
  const prev = readClientState();
  const next = updater(prev);
  clientCache = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEYS.language, next.language);
    window.localStorage.setItem(
      STORAGE_KEYS.wishlist,
      JSON.stringify(next.wishlist)
    );
    window.localStorage.setItem(
      STORAGE_KEYS.enquiry,
      JSON.stringify(next.enquiryBag)
    );
    window.localStorage.setItem(
      STORAGE_KEYS.buyer,
      JSON.stringify(next.buyerDetails)
    );
    window.localStorage.setItem(
      STORAGE_KEYS.recent,
      JSON.stringify(next.recentlyViewed)
    );
  }
  listeners.forEach((l) => l());
}

function subscribeStore(listener: () => void) {
  listeners.add(listener);
  const onStorage = () => {
    clientCache = null;
    listener();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

const emptySubscribe = () => () => {};

const ShowroomContext = createContext<ShowroomContextValue | null>(null);

export function ShowroomProvider({ children }: { children: React.ReactNode }) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const persisted = useSyncExternalStore(
    subscribeStore,
    readClientState,
    () => SERVER_SNAPSHOT
  );

  const [isEnquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<SareeProduct | null>(
    null
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    if (hydrated) {
      document.documentElement.lang = persisted.language === "hi" ? "hi" : "en";
    }
  }, [hydrated, persisted.language]);

  const showToast = useCallback((text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    writeClientState((prev) => ({ ...prev, language: lang }));
  }, []);

  const toggleLanguage = useCallback(() => {
    writeClientState((prev) => ({
      ...prev,
      language: prev.language === "en" ? "hi" : "en",
    }));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const current = readClientState();
      const exists = current.wishlist.includes(productId);
      writeClientState((prev) => ({
        ...prev,
        wishlist: exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [productId, ...prev.wishlist],
      }));
      showToast(
        exists
          ? current.language === "hi"
            ? "पसंदीदा से हटाया गया"
            : "Removed from wishlist"
          : current.language === "hi"
            ? "पसंदीदा में सहेजा गया"
            : "Saved to wishlist"
      );
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => persisted.wishlist.includes(productId),
    [persisted.wishlist]
  );

  const addToEnquiry = useCallback(
    (product: SareeProduct, selectedColour: string, quantity: number) => {
      const safeQty = Math.max(1, Math.round(quantity || 1));
      const lang = readClientState().language;
      writeClientState((prev) => {
        const idx = prev.enquiryBag.findIndex(
          (item) =>
            item.productId === product.id &&
            item.selectedColour === selectedColour
        );
        if (idx >= 0) {
          const updated = [...prev.enquiryBag];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + safeQty,
          };
          return { ...prev, enquiryBag: updated };
        }
        return {
          ...prev,
          enquiryBag: [
            ...prev.enquiryBag,
            {
              productId: product.id,
              designCode: product.designCode,
              name: product.name,
              nameHi: product.nameHi,
              category: product.category,
              fabric: product.fabric,
              selectedColour,
              quantity: safeQty,
              image: product.images[0],
            },
          ],
        };
      });
      showToast(
        lang === "hi"
          ? `${product.designCode} पूछताछ बैग में जोड़ा गया`
          : `Added ${product.designCode} to enquiry bag`
      );
    },
    [showToast]
  );

  const updateEnquiryQty = useCallback(
    (productId: string, selectedColour: string, quantity: number) => {
      const safeQty = Math.max(1, Math.round(quantity || 1));
      writeClientState((prev) => ({
        ...prev,
        enquiryBag: prev.enquiryBag.map((item) =>
          item.productId === productId && item.selectedColour === selectedColour
            ? { ...item, quantity: safeQty }
            : item
        ),
      }));
    },
    []
  );

  const updateEnquiryColour = useCallback(
    (productId: string, oldColour: string, newColour: string) => {
      writeClientState((prev) => {
        const target = prev.enquiryBag.find(
          (item) =>
            item.productId === productId && item.selectedColour === oldColour
        );
        if (!target) return prev;
        const duplicate = prev.enquiryBag.find(
          (item) =>
            item.productId === productId && item.selectedColour === newColour
        );
        if (duplicate && oldColour !== newColour) {
          return {
            ...prev,
            enquiryBag: prev.enquiryBag
              .filter(
                (item) =>
                  !(
                    item.productId === productId &&
                    item.selectedColour === oldColour
                  )
              )
              .map((item) =>
                item.productId === productId && item.selectedColour === newColour
                  ? { ...item, quantity: item.quantity + target.quantity }
                  : item
              ),
          };
        }
        return {
          ...prev,
          enquiryBag: prev.enquiryBag.map((item) =>
            item.productId === productId && item.selectedColour === oldColour
              ? { ...item, selectedColour: newColour }
              : item
          ),
        };
      });
    },
    []
  );

  const removeFromEnquiry = useCallback(
    (productId: string, selectedColour: string) => {
      writeClientState((prev) => ({
        ...prev,
        enquiryBag: prev.enquiryBag.filter(
          (item) =>
            !(
              item.productId === productId &&
              item.selectedColour === selectedColour
            )
        ),
      }));
    },
    []
  );

  const clearEnquiryBag = useCallback(() => {
    writeClientState((prev) => ({ ...prev, enquiryBag: [] }));
  }, []);

  const setBuyerDetails = useCallback<
    React.Dispatch<React.SetStateAction<BuyerDetails>>
  >((valueOrUpdater) => {
    writeClientState((prev) => ({
      ...prev,
      buyerDetails:
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(prev.buyerDetails)
          : valueOrUpdater,
    }));
  }, []);

  const recordViewed = useCallback((productId: string) => {
    writeClientState((prev) => {
      if (prev.recentlyViewed[0] === productId) return prev;
      return {
        ...prev,
        recentlyViewed: [
          productId,
          ...prev.recentlyViewed.filter((id) => id !== productId),
        ].slice(0, 8),
      };
    });
  }, []);

  const totalDesigns = persisted.enquiryBag.length;
  const totalQuantity = useMemo(
    () => persisted.enquiryBag.reduce((sum, item) => sum + item.quantity, 0),
    [persisted.enquiryBag]
  );

  const buildWhatsAppMessage = useCallback(
    (customBuyer?: Partial<BuyerDetails>) => {
      const info = { ...persisted.buyerDetails, ...customBuyer };
      const shop = info.shopName.trim() || "Your Boutique / Store Name";
      const city = info.city.trim() || "Your City";

      if (persisted.enquiryBag.length === 0) {
        return [
          "Namaste Shiv Gauri Sarees,",
          "",
          "I am interested in your wholesale saree collection.",
          "",
          `Shop Name: ${shop}`,
          `City: ${city}`,
          info.buyerName.trim() ? `Contact Person: ${info.buyerName.trim()}` : "",
          info.phone.trim() ? `Phone: ${info.phone.trim()}` : "",
          info.notes.trim() ? `Note: ${info.notes.trim()}` : "",
          "",
          "Please share wholesale prices, availability,",
          "minimum order quantity and delivery details.",
          "",
          "Thank you.",
        ]
          .filter((line, idx, arr) => {
            if (line !== "") return true;
            return idx > 0 && arr[idx - 1] !== "";
          })
          .join("\n");
      }

      const itemBlocks = persisted.enquiryBag.map((item, index) =>
        [
          `${index + 1}. ${item.name}`,
          `Design: ${item.designCode}`,
          `Colour: ${item.selectedColour}`,
          `Quantity: ${item.quantity} pcs`,
        ].join("\n")
      );

      return [
        "Namaste Shiv Gauri Sarees,",
        "",
        "I am interested in your wholesale collection.",
        "",
        `Shop Name: ${shop}`,
        `City: ${city}`,
        info.buyerName.trim() ? `Contact Person: ${info.buyerName.trim()}` : "",
        "",
        "Selected Designs",
        "",
        itemBlocks.join("\n\n"),
        "",
        `Total Designs: ${persisted.enquiryBag.length}`,
        `Total Quantity: ${totalQuantity} pcs`,
        info.notes.trim() ? `\nAdditional Notes: ${info.notes.trim()}` : "",
        "",
        "Please share wholesale prices, availability,",
        "minimum order quantity and delivery details.",
        "",
        "Thank you.",
      ]
        .filter((line) => line !== undefined)
        .join("\n")
        .replace(/\n{3,}/g, "\n\n");
    },
    [persisted.buyerDetails, persisted.enquiryBag, totalQuantity]
  );

  const value = useMemo<ShowroomContextValue>(
    () => ({
      hydrated,
      language: persisted.language,
      setLanguage,
      toggleLanguage,
      wishlist: persisted.wishlist,
      toggleWishlist,
      isWishlisted,
      enquiryBag: persisted.enquiryBag,
      addToEnquiry,
      updateEnquiryQty,
      updateEnquiryColour,
      removeFromEnquiry,
      clearEnquiryBag,
      totalDesigns,
      totalQuantity,
      buyerDetails: persisted.buyerDetails,
      setBuyerDetails,
      recentlyViewed: persisted.recentlyViewed,
      recordViewed,
      isEnquiryDrawerOpen,
      setEnquiryDrawerOpen,
      isSearchOpen,
      setSearchOpen,
      quickViewProduct,
      setQuickViewProduct,
      showToast,
      buildWhatsAppMessage,
    }),
    [
      hydrated,
      persisted,
      setLanguage,
      toggleLanguage,
      toggleWishlist,
      isWishlisted,
      addToEnquiry,
      updateEnquiryQty,
      updateEnquiryColour,
      removeFromEnquiry,
      clearEnquiryBag,
      totalDesigns,
      totalQuantity,
      setBuyerDetails,
      recordViewed,
      isEnquiryDrawerOpen,
      isSearchOpen,
      quickViewProduct,
      showToast,
      buildWhatsAppMessage,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <ShowroomContext.Provider value={value}>
        {children}
        {toasts.length > 0 && (
          <div
            aria-live="polite"
            className="pointer-events-none fixed bottom-36 left-1/2 z-[65] flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col items-center gap-2 sm:bottom-8"
          >
            {toasts.map((toast) => (
              <div
                key={toast.id}
                className="border border-[#B78A46]/60 bg-[#380816] px-4 py-2 text-xs font-medium tracking-wide text-[#FFF9F0] shadow-xl sm:text-sm"
              >
                {toast.text}
              </div>
            ))}
          </div>
        )}
      </ShowroomContext.Provider>
    </MotionConfig>
  );
}

export function useShowroom() {
  const ctx = useContext(ShowroomContext);
  if (!ctx) {
    throw new Error("useShowroom must be used inside ShowroomProvider");
  }
  return ctx;
}
