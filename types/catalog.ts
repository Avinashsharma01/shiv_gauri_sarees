import type { BilingualText } from "@/lib/i18n";
import type { FabricName } from "@/data/fabrics";

export type SareeCategory =
  | "Banarasi Silk"
  | "Bridal Collection"
  | "Designer Sarees"
  | "Cotton Collection"
  | "Party Wear"
  | "Printed & Daily";

export type SareeSubStyle =
  | "Banarasi Silk"
  | "Kanjivaram"
  | "Designer"
  | "Wedding"
  | "Organza"
  | "Georgette"
  | "Cotton"
  | "Party Wear"
  | "Printed"
  | "Embroidered";

export type SareeOccasion =
  | "Bridal & Wedding"
  | "Festive"
  | "Party & Reception"
  | "Boutique Daily"
  | "Gifting & Trousseau";

export interface SampleColourOption {
  name: string;
  nameHi: string;
  hex: string;
}

export interface SareeProduct {
  id: string;
  designCode: string;
  slug: string;
  name: string;
  nameHi: string;
  category: SareeCategory;
  categoryHi: string;
  subStyle: SareeSubStyle;
  fabric: FabricName;
  fabricDetail: BilingualText;
  colour: string;
  sampleColours: SampleColourOption[];
  occasion: SareeOccasion;
  occasionHi: string;
  images: string[];
  description: BilingualText;
  craftNotes: BilingualText;
  sareeLength: BilingualText;
  isNew: boolean;
  isFeatured: boolean;
  releaseOrder: number;
}
