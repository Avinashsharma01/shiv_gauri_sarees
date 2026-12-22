export type Language = "en" | "hi";

export interface BilingualText {
  en: string;
  hi: string;
}

export const UI_COPY = {
  announcement: {
    en: "Wholesale Saree Collections • Explore Designs • Enquire on WhatsApp",
    hi: "थोक साड़ी कलेक्शन • डिज़ाइन देखें • व्हाट्सऐप पर पूछताछ करें",
  },
  nav: {
    home: { en: "Home", hi: "होम" },
    collections: { en: "Collections", hi: "कलेक्शन" },
    newArrivals: { en: "New Arrivals", hi: "नया कलेक्शन" },
    wholesale: { en: "Wholesale", hi: "थोक प्रक्रिया" },
    about: { en: "About Us", hi: "हमारे बारे में" },
    contact: { en: "Contact", hi: "संपर्क" },
    search: { en: "Search", hi: "खोजें" },
    wishlist: { en: "Wishlist", hi: "पसंदीदा" },
    enquiry: { en: "Enquiry", hi: "पूछताछ" },
    enquiryBag: { en: "Enquiry Bag", hi: "पूछताछ बैग" },
  },
  hero: {
    eyebrow: {
      en: "SURAT • WHOLESALE SAREE COLLECTIONS",
      hi: "सूरत • थोक साड़ी कलेक्शन",
    },
    slides: [
      {
        tag: { en: "Banarasi Silk Edit", hi: "बनारसी सिल्क कलेक्शन" },
        headline: {
          en: "Elegance Woven\nInto Every Thread.",
          hi: "हर धागे में बुनी\nशाही सुंदरता।",
        },
        subtitle: {
          en: "Discover distinctive saree collections for your boutique, showroom and retail business.",
          hi: "अपने बुटीक, शोरूम और रिटेल व्यवसाय के लिए विशिष्ट साड़ी कलेक्शन खोजें।",
        },
      },
      {
        tag: { en: "Bridal & Kanjivaram Heritage", hi: "ब्राइडल और कांजीवरम हेरिटेज" },
        headline: {
          en: "Heirloom Silks For\nDiscerning Showrooms.",
          hi: "प्रतिष्ठित शोरूम के लिए\nविरासत सिल्क संग्रह।",
        },
        subtitle: {
          en: "Curated bridal drapes, temple zari borders and festive silk weaves tailored for wholesale buyers.",
          hi: "थोक खरीदारों के लिए विशेष ब्राइडल ड्रेप्स, टेम्पल ज़री बॉर्डर और उत्सव सिल्क साड़ियाँ।",
        },
      },
      {
        tag: { en: "Organza & Designer Festive", hi: "ऑर्गेंज़ा और डिज़ाइनर फेस्टिव" },
        headline: {
          en: "Effortless Drape.\nUnmistakable Craft.",
          hi: "सहज परिधान।\nअद्वितीय कारीगरी।",
        },
        subtitle: {
          en: "Lightweight organza, fine georgette and contemporary embroidery curated from Surat's textile heart.",
          hi: "सूरत के कपड़ा केंद्र से हल्की ऑर्गेंज़ा, महीन जॉर्जेट और आधुनिक कढ़ाई वाली साड़ियाँ।",
        },
      },
    ],
    primaryCta: { en: "Explore Collections", hi: "कलेक्शन देखें" },
    secondaryCta: { en: "View Wholesale Catalogue", hi: "थोक कैटलॉग देखें" },
  },
  categories: {
    eyebrow: { en: "CURATED CATEGORIES", hi: "चयनित श्रेणियाँ" },
    title: { en: "Shop by Collection", hi: "श्रेणी के अनुसार देखें" },
    subtitle: {
      en: "Select a saree edit to inspect illustrative wholesale catalogue designs, fabrics and colour options.",
      hi: "सैंपल थोक कैटलॉग डिज़ाइन, फैब्रिक और रंग विकल्प देखने के लिए कलेक्शन चुनें।",
    },
    exploreAction: { en: "Explore Edit", hi: "कलेक्शन देखें" },
  },
  featured: {
    eyebrow: { en: "ILLUSTRATIVE SHOWROOM EDIT", hi: "सैंपल शोरूम चयन" },
    title: { en: "Featured Collections", hi: "प्रमुख कलेक्शन" },
    subtitle: {
      en: "Hover to view secondary detail. Add multiple designs to your enquiry bag to prepare a structured wholesale request.",
      hi: "विवरण देखने के लिए कर्सर रखें। व्यवस्थित थोक पूछताछ तैयार करने हेतु कई डिज़ाइन बैग में जोड़ें।",
    },
    viewAll: { en: "View Complete Catalogue", hi: "पूरा कैटलॉग देखें" },
    illustrativeNote: {
      en: "Illustrative Sample Catalogue • Prices shared directly on wholesale enquiry",
      hi: "सैंपल कैटलॉग (डेमो) • थोक मूल्य पूछताछ पर साझा किए जाते हैं",
    },
  },
  productCard: {
    wholesalePrice: { en: "Wholesale Price", hi: "थोक मूल्य" },
    requestPrice: { en: "Request Wholesale Price", hi: "थोक मूल्य पूछें" },
    addToEnquiry: { en: "Add to Enquiry", hi: "पूछताछ में जोड़ें" },
    addedToBag: { en: "In Enquiry Bag", hi: "बैग में जुड़ा" },
    quickView: { en: "Quick View", hi: "त्वरित झलक" },
    wishlistSave: { en: "Save to Wishlist", hi: "पसंदीदा में सहेजें" },
    wishlistSaved: { en: "Saved in Wishlist", hi: "पसंदीदा में सहेजा गया" },
    newBadge: { en: "New Arrival", hi: "नया आगमन" },
    coloursAvailable: { en: "Sample Colours", hi: "उपलब्ध सैंपल रंग" },
  },
  wholesale: {
    eyebrow: { en: "STREAMLINED B2B ORDERING", hi: "सरल थोक ऑर्डरिंग प्रक्रिया" },
    title: {
      en: "Your Digital Wholesale Showroom",
      hi: "आपका डिजिटल थोक शोरूम",
    },
    description: {
      en: "Replace scattered gallery forwards with a structured digital catalogue. Let boutique owners and retailers browse, pick colours, set quantities, and send one clean WhatsApp enquiry.",
      hi: "बिखरी हुई तस्वीरों की जगह व्यवस्थित डिजिटल कैटलॉग का उपयोग करें। बुटीक और रिटेल व्यापारी आसानी से रंग, मात्रा चुनें और एक स्पष्ट व्हाट्सऐप पूछताछ भेजें।",
    },
    steps: [
      {
        num: "01",
        title: { en: "Explore the collection", hi: "कलेक्शन देखें" },
        desc: {
          en: "Browse curated categories by fabric, occasion, colour and design code.",
          hi: "फैब्रिक, अवसर, रंग और डिज़ाइन कोड के अनुसार साड़ियाँ खोजें।",
        },
      },
      {
        num: "02",
        title: { en: "Select designs and quantities", hi: "डिज़ाइन और मात्रा चुनें" },
        desc: {
          en: "Pick preferred sample colours and piece counts for each selected saree.",
          hi: "प्रत्येक साड़ी के लिए पसंदीदा रंग और पीस की संख्या चुनें।",
        },
      },
      {
        num: "03",
        title: { en: "Prepare a WhatsApp enquiry", hi: "व्हाट्सऐप पूछताछ तैयार करें" },
        desc: {
          en: "Automatically format your shop name, city and full item list into one neat message.",
          hi: "अपनी दुकान का नाम, शहर और चुने गए डिज़ाइन एक संदेश में व्यवस्थित करें।",
        },
      },
      {
        num: "04",
        title: {
          en: "Confirm pricing and availability with the seller",
          hi: "विक्रेता से मूल्य और उपलब्धता की पुष्टि करें",
        },
        desc: {
          en: "Share your prepared brief directly with Shiv Gauri Sarees for rates and dispatch details.",
          hi: "थोक दरों और डिलीवरी विवरण के लिए शिव गौरी साड़ीज़ से सीधे संवाद करें।",
        },
      },
    ],
    cta: { en: "Prepare Wholesale Enquiry", hi: "थोक पूछताछ तैयार करें" },
    browseCta: { en: "Browse Catalogue", hi: "कैटलॉग देखें" },
  },
  youtube: {
    eyebrow: { en: "OFFICIAL CHANNEL SHOWCASE", hi: "आधिकारिक यूट्यूब चैनल" },
    title: {
      en: "From Our Videos to Your Showroom",
      hi: "हमारे वीडियो से सीधे आपके शोरूम तक",
    },
    subtitle: {
      en: "Explore verified video showcases from Shiv Gauri Sarees on YouTube, alongside illustrative digital catalogue edits by category.",
      hi: "यूट्यूब पर शिव गौरी साड़ीज़ के वास्तविक वीडियो देखें और संबंधित सैंपल कैटलॉग श्रेणियों का अवलोकन करें।",
    },
    watchVideo: { en: "Play Showcase Video", hi: "वीडियो देखें" },
    exploreRelated: { en: "Explore Related Designs", hi: "संबंधित डिज़ाइन देखें" },
    visitChannel: {
      en: "Visit Official YouTube Channel",
      hi: "आधिकारिक यूट्यूब चैनल पर जाएं",
    },
    note: {
      en: "Videos shown are verified public uploads from @SURATSHIVGAURISAREE. Linked catalogue items are illustrative concept samples.",
      hi: "दिखाए गए वीडियो @SURATSHIVGAURISAREE के आधिकारिक अपलोड हैं। संबंधित कैटलॉग आइटम डेमो सैंपल हैं।",
    },
  },
  fabrics: {
    eyebrow: { en: "TEXTILE & DRAPE GUIDE", hi: "फैब्रिक एवं बुनाई परिचय" },
    title: { en: "Explore Signature Fabrics", hi: "प्रमुख फैब्रिक की पहचान" },
    subtitle: {
      en: "Select a weave to inspect its texture, drape character and wholesale suitability across seasonal retail demand.",
      hi: "बुनाई, बनावट और बुटीक व रिटेल मांग के अनुसार विभिन्न फैब्रिक का अनुभव करें।",
    },
    filterFabricCta: { en: "Browse Sarees in This Fabric", hi: "इस फैब्रिक की साड़ियाँ देखें" },
  },
  about: {
    eyebrow: { en: "SURAT • GUJARAT • INDIA", hi: "सूरत • गुजरात • भारत" },
    title: {
      en: "Curated in Surat for Boutiques, Retailers & Resellers",
      hi: "बुटीक, रिटेल शोरूम और रीसेलर्स के लिए सूरत से चयनित संग्रह",
    },
    p1: {
      en: "Rooted in Surat's vibrant textile trade, Shiv Gauri Sarees serves retail shop owners, independent boutiques, and saree resellers across India with diverse wholesale collections spanning festive silks, bridal drapes, lightweight organza, georgette, and everyday prints.",
      hi: "सूरत के प्रसिद्ध कपड़ा व्यापार में स्थित, शिव गौरी साड़ीज़ देश भर के रिटेल दुकानदारों, बुटीक संचालकों और रीसेलर्स को सिल्क, ब्राइडल, ऑर्गेंज़ा, जॉर्जेट और प्रिंटेड साड़ियों का विविध थोक संग्रह प्रदान करता है।",
    },
    p2: {
      en: "Already active on YouTube and WhatsApp, this digital showroom concept demonstrates how buyers can move seamlessly from watching collection previews to organizing exact design codes, colours, and quantities in seconds.",
      hi: "यूट्यूब और व्हाट्सऐप पर सक्रिय उपस्थिति के साथ, यह डिजिटल शोरूम कॉन्सेप्ट दिखाता है कि कैसे खरीदार वीडियो देखने के बाद तुरंत डिज़ाइन कोड, रंग और मात्रा के साथ पूछताछ तैयार कर सकते हैं।",
    },
    highlights: [
      {
        label: { en: "Origin", hi: "स्थान" },
        value: { en: "Surat, Gujarat", hi: "सूरत, गुजरात" },
      },
      {
        label: { en: "Trade Focus", hi: "व्यापार क्षेत्र" },
        value: { en: "Wholesale & Boutiques", hi: "थोक एवं बुटीक" },
      },
      {
        label: { en: "Existing Channels", hi: "प्रमुख माध्यम" },
        value: { en: "YouTube & WhatsApp", hi: "यूट्यूब एवं व्हाट्सऐप" },
      },
    ],
  },
  contact: {
    eyebrow: { en: "WHOLESALE DESK • DEMO MODE", hi: "थोक संपर्क डेस्क • डेमो मोड" },
    title: { en: "Connect With Our Wholesale Desk", hi: "हमारे थोक डेस्क से जुड़ें" },
    subtitle: {
      en: "Prepare a general business enquiry from Surat or preview how buyer requests are formatted cleanly for WhatsApp.",
      hi: "सूरत से सामान्य व्यापार पूछताछ तैयार करें और देखें कि व्हाट्सऐप संदेश कैसे व्यवस्थित होता है।",
    },
    name: { en: "Your Name", hi: "आपका नाम" },
    shopName: { en: "Shop / Boutique Name", hi: "दुकान / बुटीक का नाम" },
    city: { en: "City", hi: "शहर" },
    phone: { en: "Phone / WhatsApp Number", hi: "फ़ोन / व्हाट्सऐप नंबर" },
    collection: { en: "Interested Collection", hi: "रुचि वाला कलेक्शन" },
    message: { en: "Requirement Notes", hi: "आवश्यकता विवरण" },
    submit: { en: "Preview Enquiry Message", hi: "पूछताछ संदेश देखें" },
    demoBanner: {
      en: "Demo Mode Active: Enquiries generate a live WhatsApp preview locally without sending messages to the business.",
      hi: "डेमो मोड सक्रिय: यहाँ संदेश का लाइव पूर्वावलोकन बनता है; कोई वास्तविक संदेश नहीं भेजा जाता।",
    },
  },
  enquiry: {
    title: { en: "Wholesale Enquiry Bag", hi: "थोक पूछताछ बैग" },
    emptyTitle: { en: "Your Enquiry Bag is Empty", hi: "आपका पूछताछ बैग खाली है" },
    emptyDesc: {
      en: "Browse the saree catalogue, select your preferred colours and piece quantities, and build a single organized WhatsApp brief.",
      hi: "साड़ी कैटलॉग देखें, पसंदीदा रंग और पीस की संख्या चुनें और एक व्यवस्थित व्हाट्सऐप पूछताछ तैयार करें।",
    },
    shopDetails: { en: "Buyer & Store Details", hi: "खरीदार व दुकान विवरण" },
    previewHeading: { en: "WhatsApp Message Preview", hi: "व्हाट्सऐप संदेश पूर्वावलोकन" },
    copyMessage: { en: "Copy Message", hi: "संदेश कॉपी करें" },
    copied: { en: "Copied!", hi: "कॉपी हो गया!" },
    sendEnquiry: { en: "Send Enquiry", hi: "पूछताछ भेजें" },
    demoActionLabel: {
      en: "Preview Ready (Demo Mode — Not Sent)",
      hi: "पूर्वावलोकन तैयार (डेमो मोड — भेजा नहीं गया)",
    },
    totalDesigns: { en: "Total Designs", hi: "कुल डिज़ाइन" },
    totalQuantity: { en: "Total Quantity", hi: "कुल मात्रा" },
    piecesUnit: { en: "pcs", hi: "पीस" },
    clearBag: { en: "Clear Bag", hi: "बैग खाली करें" },
  },
  catalogue: {
    title: { en: "Wholesale Saree Catalogue", hi: "थोक साड़ी कैटलॉग" },
    searchPlaceholder: {
      en: "Search by design code (e.g. SGS-1001) or saree name...",
      hi: "डिज़ाइन कोड (जैसे SGS-1001) या साड़ी नाम से खोजें...",
    },
    filters: { en: "Filters", hi: "फ़िल्टर" },
    clearFilters: { en: "Clear Filters", hi: "फ़िल्टर हटाएं" },
    sortLabel: { en: "Sort by", hi: "क्रमबद्ध करें" },
    sortFeatured: { en: "Featured First", hi: "प्रमुख पहले" },
    sortNewest: { en: "Newest Arrivals", hi: "नवीनतम पहले" },
    sortCode: { en: "Design Code", hi: "डिज़ाइन कोड" },
    emptyTitle: {
      en: "No saree designs match your current filters",
      hi: "वर्तमान फ़िल्टर से कोई साड़ी नहीं मिली",
    },
    emptySubtitle: {
      en: "Try resetting one or more filters or searching with a broader fabric or category term.",
      hi: "कृपया कुछ फ़िल्टर हटाएं या किसी अन्य फैब्रिक व श्रेणी से खोजें।",
    },
    recentlyViewed: { en: "Recently Viewed Designs", hi: "हाल ही में देखे गए डिज़ाइन" },
  },
  productDetail: {
    copyCode: { en: "Copy Code", hi: "कोड कॉपी करें" },
    codeCopied: { en: "Code Copied", hi: "कोड कॉपी हुआ" },
    selectColour: { en: "Select Sample Colour", hi: "सैंपल रंग चुनें" },
    quantity: { en: "Wholesale Quantity (Pieces)", hi: "थोक मात्रा (पीस)" },
    shareProduct: { en: "Share Design", hi: "डिज़ाइन साझा करें" },
    linkCopied: { en: "Link Copied", hi: "लिंक कॉपी हुआ" },
    similarTitle: { en: "Similar Saree Designs", hi: "समान साड़ी डिज़ाइन" },
    fabricLabel: { en: "Fabric", hi: "फैब्रिक" },
    categoryLabel: { en: "Collection", hi: "कलेक्शन" },
    occasionLabel: { en: "Occasion", hi: "अवसर" },
    craftLabel: { en: "Work & Weave", hi: "कारीगरी व बुनाई" },
    lengthLabel: { en: "Length Specification", hi: "लंबाई विवरण" },
    quickPreviewLabel: {
      en: "Instant Single-Design WhatsApp Preview",
      hi: "त्वरित व्हाट्सऐप पूछताछ पूर्वावलोकन",
    },
  },
  footer: {
    quickCollections: { en: "Collections", hi: "कलेक्शन" },
    wholesaleDesk: { en: "Wholesale & Enquiry", hi: "थोक एवं पूछताछ" },
    connect: { en: "Connect", hi: "संपर्क सूत्र" },
  },
} as const;

export function t(text: BilingualText, lang: Language): string {
  return lang === "hi" ? text.hi : text.en;
}
