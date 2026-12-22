import type { BilingualText } from "@/lib/i18n";

export type FabricName = "Silk" | "Cotton" | "Organza" | "Georgette" | "Chiffon";

export interface FabricProfile {
  id: string;
  name: FabricName;
  nameHi: string;
  tagline: BilingualText;
  description: BilingualText;
  drapeNote: BilingualText;
  bestFor: BilingualText;
  image: string;
}

export const FABRIC_PROFILES: FabricProfile[] = [
  {
    id: "silk",
    name: "Silk",
    nameHi: "सिल्क (रेशम)",
    tagline: {
      en: "Luminous Zari & Structured Heirloom Fall",
      hi: "चमकदार ज़री और शाही विरासत बुनाई",
    },
    description: {
      en: "Spanning Banarasi brocades, Kanjivaram temple weaves, and rich Dola silk blends, our silk range anchors bridal trousseaus and festive showroom displays with natural sheen and sculptural pleats.",
      hi: "बनारसी ब्रोकेड, कांजीवरम टेम्पल बॉर्डर और डोला सिल्क में उपलब्ध यह संग्रह ब्राइडल और त्योहारी शोरूम डिस्प्ले की शोभा बढ़ाता है।",
    },
    drapeNote: {
      en: "Rich body, crisp pleat retention, antique zari lustre",
      hi: "समृद्ध बनावट, सटीक प्लीट्स और एंटीक ज़री की चमक",
    },
    bestFor: {
      en: "Bridal & Wedding, Festive Showrooms",
      hi: "विवाह संग्रह व उत्सव शोरूम",
    },
    image: "/images/fabrics/silk.jpg",
  },
  {
    id: "cotton",
    name: "Cotton",
    nameHi: "कॉटन (सूती)",
    tagline: {
      en: "Breathable Heritage Weaves for All-Day Poise",
      hi: "पूरे दिन की सहजता के लिए हवादार हस्तकला बुनाई",
    },
    description: {
      en: "Crafted from airy Mulmul, Chanderi-blend, and crisp handloom-inspired cottons accented with delicate temple borders. Prized by boutiques serving summer wear, workwear, and refined daily dressing.",
      hi: "हल्के मलमल और चंदेरी-ब्लेंड कॉटन में बारीक बॉर्डर के साथ तैयार, जो गर्मियों और दैनिक बुटीक मांग के लिए बेहद लोकप्रिय है।",
    },
    drapeNote: {
      en: "Matte breathable grain, crisp starch finish, lightweight",
      hi: "हवादार बनावट, हल्का स्पर्श और सहज परिधान",
    },
    bestFor: {
      en: "Boutique Daily, Summer & Cultural Gifting",
      hi: "दैनिक बुटीक व समर कलेक्शन",
    },
    image: "/images/fabrics/cotton.jpg",
  },
  {
    id: "organza",
    name: "Organza",
    nameHi: "ऑर्गेंज़ा",
    tagline: {
      en: "Translucent Poise with Botanical Resham & Gota",
      hi: "पारदर्शी आभा और महीन रेशम व गोटा पट्टी कारीगरी",
    },
    description: {
      en: "Crisp sheer silk-organza weaves elevate pastel florals, scalloped zari borders, and contemporary boutique palettes—offering dramatic volume with whisper-light comfort.",
      hi: "शीयर सिल्क ऑर्गेंज़ा पर पेस्टल फ्लोरल कढ़ाई और स्कैलप्ड बॉर्डर आधुनिक बुटीक खरीदारों की पहली पसंद हैं।",
    },
    drapeNote: {
      en: "Ethereal translucent texture, structured airy silhouette",
      hi: "पारदर्शी चमक और हल्का फ्लोटिंग ड्रेप",
    },
    bestFor: {
      en: "Day Weddings, Boutique Festive & Trousseau",
      hi: "डे वेडिंग व बुटीक ट्रूसो",
    },
    image: "/images/fabrics/organza.jpg",
  },
  {
    id: "georgette",
    name: "Georgette",
    nameHi: "जॉर्जेट",
    tagline: {
      en: "Fluid Crepe Drape for Effortless Movement",
      hi: "सहज और लचीला क्रेप ड्रेप",
    },
    description: {
      en: "A subtle pebbly crepe texture gives pure and blended georgette its unmistakable fluid fall, carrying intricate sequin edges, tonal threadwork, and evening party detailing with grace.",
      hi: "हल्के क्रेप टेक्सचर के कारण जॉर्जेट शरीर पर बेहद खूबसूरती से ढलती है और सीक्विन व कढ़ाई को उभारती है।",
    },
    drapeNote: {
      en: "Fluid body-skimming fall, resilient crepe grain",
      hi: "तरल ड्रेप, झुर्री-प्रतिरोधी और आरामदायक",
    },
    bestFor: {
      en: "Party Wear, Cocktail & Designer Showrooms",
      hi: "पार्टी वियर व डिज़ाइनर बुटीक",
    },
    image: "/images/fabrics/georgette.jpg",
  },
  {
    id: "chiffon",
    name: "Chiffon",
    nameHi: "शिफॉन",
    tagline: {
      en: "Gossamer Grace & Luminous Ombre Shades",
      hi: "अत्यंत हल्का स्पर्श और आकर्षक रंग संयोजन",
    },
    description: {
      en: "Featherlight and deeply flattering, chiffon drapes seamlessly into soft pleats, pairing effortlessly with pearl cut-dana borders, digital prints, and fast-moving boutique collections.",
      hi: "पंखों जैसी हल्की शिफॉन साड़ियाँ कट-दाना बॉर्डर, डिजिटल प्रिंट और तेज़ी से बिकने वाले रिटेल कलेक्शन के लिए आदर्श हैं।",
    },
    drapeNote: {
      en: "Ultra-light airy veil, soft pleated movement",
      hi: "अत्यंत हल्का व मुलायम ड्रेप",
    },
    bestFor: {
      en: "Resellers, Evening Soirees & Digital Prints",
      hi: "रीसेलर्स, प्रिंटेड और इवनिंग वियर",
    },
    image: "/images/fabrics/chiffon.jpg",
  },
];
