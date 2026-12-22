import type { BilingualText } from "@/lib/i18n";

export interface VerifiedChannelVideo {
  videoId: string;
  title: string;
  subtitle: BilingualText;
  categorySlug: string;
  categoryLabel: BilingualText;
  thumbnail: string;
  youtubeUrl: string;
  isShort?: boolean;
}

export const VERIFIED_CHANNEL_VIDEOS: VerifiedChannelVideo[] = [
  {
    videoId: "NNLqYEmHb68",
    title: "Bridal & Readymade Blouse Saree Collection",
    subtitle: {
      en: "Showcasing festive bridal drapes and coordinated designer blouse pairings from Surat.",
      hi: "सूरत से शानदार ब्राइडल साड़ियाँ और रेडीमेड ब्लाउज़ पेयरिंग संग्रह।",
    },
    categorySlug: "Bridal Collection",
    categoryLabel: { en: "Bridal Collection", hi: "ब्राइडल कलेक्शन" },
    thumbnail: "/images/youtube/NNLqYEmHb68.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=NNLqYEmHb68",
  },
  {
    videoId: "Mu_vhv26Mno",
    title: "Dola Silk & Position Print Saree Collection",
    subtitle: {
      en: "Rich silk textures paired with contemporary placement prints for boutique displays.",
      hi: "बुटीक शोकेस के लिए डोला सिल्क और पोजीशन प्रिंट साड़ी डिज़ाइन।",
    },
    categorySlug: "Banarasi Silk",
    categoryLabel: { en: "Banarasi & Dola Silk", hi: "बनारसी व डोला सिल्क" },
    thumbnail: "/images/youtube/Mu_vhv26Mno.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=Mu_vhv26Mno",
  },
  {
    videoId: "KnIt0wAhcm0",
    title: "Embroidery & Dupatta Saree Showcase",
    subtitle: {
      en: "Detailed zari embroidery and statement pallu concepts for festive retail demand.",
      hi: "उत्सव और शोरूम मांग के लिए बारीक एम्ब्रॉयडरी व दुपट्टा साड़ी संग्रह।",
    },
    categorySlug: "Designer Sarees",
    categoryLabel: { en: "Designer & Embroidered", hi: "डिज़ाइनर व कढ़ाईदार" },
    thumbnail: "/images/youtube/KnIt0wAhcm0.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=KnIt0wAhcm0",
  },
  {
    videoId: "iL8VQJLxfYs",
    title: "Celebrity Taste & Party Wear Sarees",
    subtitle: {
      en: "High-drape evening and reception silhouettes curated for boutique counters.",
      hi: "रिसेप्शन और शाम के आयोजनों के लिए सेलिब्रिटी स्टाइल पार्टी वियर साड़ियाँ।",
    },
    categorySlug: "Party Wear",
    categoryLabel: { en: "Party Wear", hi: "पार्टी वियर" },
    thumbnail: "/images/youtube/iL8VQJLxfYs.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=iL8VQJLxfYs",
  },
  {
    videoId: "amBO_QOzWH0",
    title: "Digital Print Wholesale Saree Edit",
    subtitle: {
      en: "Crisp botanical and modern digital prints tailored for steady daily boutique turnover.",
      hi: "दैनिक रिटेल बिक्री के लिए आकर्षक डिजिटल प्रिंट थोक साड़ी संग्रह।",
    },
    categorySlug: "Printed & Daily",
    categoryLabel: { en: "Printed Sarees", hi: "प्रिंटेड साड़ियाँ" },
    thumbnail: "/images/youtube/amBO_QOzWH0.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=amBO_QOzWH0",
  },
  {
    videoId: "z8AzPflhBeo",
    title: "Printed Sarees Wholesale Collection",
    subtitle: {
      en: "Lightweight printed sarees curated for retail counters, resellers and festive gifting.",
      hi: "रिटेल काउंटर और रीसेलर्स के लिए हल्की व आकर्षक प्रिंटेड साड़ियाँ।",
    },
    categorySlug: "Printed & Daily",
    categoryLabel: { en: "Printed Sarees", hi: "प्रिंटेड साड़ियाँ" },
    thumbnail: "/images/youtube/z8AzPflhBeo.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=z8AzPflhBeo",
  },
];
