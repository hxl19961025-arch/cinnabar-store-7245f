// ============================================================
// Cinnabar Overseas Product Data
// For React / Next.js / Vue / Mini Programs
// Import directly, no extra requests needed
// ============================================================

// ---- Type Definitions ----
export interface ProductPricing {
  rmb: number;
  usdDomestic: number | null;
  tiktokMainstream: number | null;
  tiktokRange: string | null;
  amazonMainstream: number | null;
  amazonRange: string | null;
}
export interface MaterialDetail {
  type: string;
  features: string[];
  alternativeType?: string;
  alternativeFeatures?: string[];
}
export interface Product {
  id: string;
  name: string;
  nameEn: string;
  category: '吊坠' | '手串' | 'Bangle' | '项链';
  subCategory: string | null;
  images: string[];
  weight: string | null;
  pricing: ProductPricing;
  size: string | null;
  material: string | null;
  materialDetail: MaterialDetail | null;
  description: string | null;
  origin: string | null;
  tags: string[];
}
export interface CatalogMeta {
  catalog: string;
  version: string;
  updated: string;
  currency: {
    rmb: string;
    usd: string;
  };
  targetMarkets: string[];
  categories: string[];
  materials: string[];
  origin: string;
}
export interface PricingInsights {
  summary: string;
  tiktokPositioning: string;
  amazonPositioning: string;
  domesticUsdPositioning: string;
  priceStrategy: {
    tiktok: string;
    amazon: string;
    standalone: string;
  };
}
export interface ProductCatalog {
  meta: CatalogMeta;
  products: Product[];
  pricingInsights: PricingInsights;
}

// ---- Data ----

export const catalogMeta: CatalogMeta = {
  catalog: 'Cinnabar Overseas Product Catalog',
  version: '1.0',
  updated: '2026-06-24',
  currency: {
    rmb: 'RMB (CNY)',
    usd: 'USD',
  },
  targetMarkets: ['TikTok Shop', 'Amazon', 'Standalone'],
  categories: ['吊坠', '手串', 'Bangle', '项链'],
  materials: ['帝王砂', 'Red Sand', 'Purple-Gold'],
  origin:
    'Tongren, Guizhou — China\'s most renowned cinnabar source with over 2,000 years of mining history. Vibrant color, massive crystals, exceptional purity.',
};

export const products: Product[] = [
  {
    id: 'P001',
    name: '帝王砂单株吊坠',
    nameEn: 'Imperial Cinnabar Single Pearl Pendant',
    category: '吊坠',
    subCategory: null,
    images: ['/products/P001.png'],
    weight: '1个',
    pricing: { rmb: 89, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: null, material: null, materialDetail: null, description: null, origin: null, tags: [],
  },
  {
    id: 'P002',
    name: '柿柿如意吊坠（大号）',
    nameEn: 'Persimmon Fortune Pendant (Large)',
    category: '吊坠',
    subCategory: null,
    images: ['/products/P002.png'],
    weight: '1个',
    pricing: { rmb: 108, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: null, material: null, materialDetail: null, description: null, origin: null,
    tags: ['Fortune', 'Persimmon'],
  },
  {
    id: 'P003',
    name: '红砂铜镀真金如意锁',
    nameEn: 'Red Cinnabar Copper-Plated Gold Ruyi Lock Pendant',
    category: '吊坠',
    subCategory: 'Ruyi Lock',
    images: ['/products/P003.png'],
    weight: '1个',
    pricing: { rmb: 128, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: null, material: 'Red Sand + Gold-Plated Copper', materialDetail: null, description: null, origin: null,
    tags: ['Ruyi Lock', 'Gold-Plated', 'Red Sand'],
  },
  {
    id: 'P004',
    name: '红砂铜镀真金狐狸头吊坠',
    nameEn: 'Red Cinnabar Copper-Plated Gold Fox Head Pendant',
    category: '吊坠',
    subCategory: 'Animal Motif',
    images: ['/products/P004.png'],
    weight: '1个',
    pricing: { rmb: 108, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: null, material: 'Red Sand + Gold-Plated Copper', materialDetail: null, description: null, origin: null,
    tags: ['Fox', 'Gold-Plated', 'Red Sand'],
  },
  {
    id: 'P006',
    name: '紫金砂锁骨链',
    nameEn: 'Purple-Gold Cinnabar Collarbone Necklace',
    category: '项链',
    subCategory: 'Collarbone',
    images: ['/products/P006.png'],
    weight: '1个',
    pricing: { rmb: 128, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: null, material: 'Purple-Gold', materialDetail: null, description: null, origin: null,
    tags: ['Collarbone', 'Purple-Gold'],
  },
  {
    id: 'P007',
    name: '【素韵】单圈4mm',
    nameEn: 'Elegance Single-Row 4mm Bracelet',
    category: '手串',
    subCategory: 'Single Row',
    images: ['/products/P007.png'],
    weight: '5g',
    pricing: { rmb: 98, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: '4mm', material: null, materialDetail: null, description: null, origin: null,
    tags: ['Minimalist', 'Fine Bead'],
  },
  {
    id: 'P008',
    name: '【雄黄点金】单圈6mm',
    nameEn: 'Realgar Gold-Flecked Single-Row 6mm Bracelet',
    category: '手串',
    subCategory: 'Single Row',
    images: ['/products/P008.png'],
    weight: null,
    pricing: { rmb: 224, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: '6mm', material: null, materialDetail: null, description: null, origin: null,
    tags: ['Realgar', 'Gold Fleck'],
  },
  {
    id: 'P009',
    name: '【桃花引】单圈6mm',
    nameEn: 'Peach Blossom Single-Row 6mm Bracelet',
    category: '手串',
    subCategory: 'Single Row',
    images: ['/products/P009.png'],
    weight: null,
    pricing: { rmb: 226, usdDomestic: null, tiktokMainstream: null, tiktokRange: null, amazonMainstream: null, amazonRange: null },
    size: '6mm', material: null, materialDetail: null, description: null, origin: null,
    tags: ['Peach Blossom', 'Love Charm'],
  },
  {
    id: 'P010',
    name: '丝绒珠灯笼福手串',
    nameEn: 'Velvet Bead Lantern Fortune Bracelet',
    category: '手串',
    subCategory: 'Signature Design',
    images: ['/products/P010.png'],
    weight: '41g',
    pricing: { rmb: 738, usdDomestic: 107, tiktokMainstream: 35, tiktokRange: '$28–$42', amazonMainstream: 48.5, amazonRange: '$35–$60' },
    size: '卡10',
    material: 'Cinnabar (Red Sand)',
    materialDetail: { type: 'Red Sand', features: ['Matte velvet texture', 'Fine-grain sand texture', 'No mineral flash'] },
    description:
      null,
    origin: 'Tongren, Guizhou',
    tags: ['Lantern Bead', 'Red Sand', 'Fortune', 'Protection'],
  },
  {
    id: 'P011',
    name: '六字箴言圆珠手串',
    nameEn: 'Six-Character Mantra Round Bead Bracelet',
    category: '手串',
    subCategory: 'Scripture & Mantra',
    images: ['/products/P011.png'],
    weight: '81.7g',
    pricing: { rmb: 1470.6, usdDomestic: 213, tiktokMainstream: 44, tiktokRange: '$35–$55', amazonMainstream: 60, amazonRange: '$45–$75' },
    size: '卡15',
    material: 'Cinnabar (Purple-Gold / Red Sand)',
    materialDetail: {
      type: 'Purple-Gold',
      features: ['Natural mineral sparkle particles', 'Starry-sky effect'],
      alternativeType: 'Red Sand',
      alternativeFeatures: ['Matte velvet texture', 'Fine-grain sand texture', 'No mineral flash'],
    },
    description:
      null,
    origin: null,
    tags: ['Six-Character Mantra', 'Buddhist', 'Ward Evil', 'Blessing', 'Protection'],
  },
  {
    id: 'P012',
    name: '卡10-八卦珠手串',
    nameEn: 'Bagua Eight-Trigram Bead Bracelet (10mm)',
    category: '手串',
    subCategory: 'Scripture & Mantra',
    images: ['/products/P012.png'],
    weight: '37.4g',
    pricing: { rmb: 673.2, usdDomestic: 97.6, tiktokMainstream: 38.5, tiktokRange: '$30–$48', amazonMainstream: 54, amazonRange: '$40–$68' },
    size: '卡10',
    material: 'Cinnabar (Purple-Gold / Red Sand)',
    materialDetail: {
      type: 'Purple-Gold',
      features: ['Natural mineral sparkle particles', 'Starry-sky effect'],
      alternativeType: 'Red Sand',
      alternativeFeatures: ['Matte velvet texture', 'Fine-grain sand texture', 'No mineral flash'],
    },
    description:
      null,
    origin: null,
    tags: ['Bagua', 'Ward Evil', 'Wealth', 'Fortune', 'Five Elements'],
  },
  {
    id: 'P013',
    name: '六字箴言算盘珠手串',
    nameEn: 'Six-Character Mantra Abacus Bead Bracelet',
    category: '手串',
    subCategory: 'Scripture & Mantra',
    images: ['/products/P013.png'],
    weight: '80g',
    pricing: { rmb: 1440, usdDomestic: 208.7, tiktokMainstream: 41.5, tiktokRange: '$32–$50', amazonMainstream: 57, amazonRange: '$42–$72' },
    size: '卡10*13',
    material: 'Cinnabar (Purple-Gold / Red Sand)',
    materialDetail: {
      type: 'Purple-Gold',
      features: ['Natural mineral sparkle particles', 'Starry-sky effect', 'Typically purple-red hue'],
      alternativeType: 'Red Sand',
      alternativeFeatures: ['Matte velvet texture', 'Fine-grain sand texture', 'No mineral flash'],
    },
    description:
      null,
    origin: null,
    tags: ['Six-Character Mantra', 'Abacus Bead', 'Buddhist', 'Ward Evil', 'Blessing'],
  },
  {
    id: 'P014',
    name: '【福禄白韵】紫金砂双圈手串',
    nameEn: 'Fortune & Prosperity White-Charm Double-Row Purple-Gold Cinnabar Bracelet',
    category: '手串',
    subCategory: 'Double Row',
    images: ['/products/P014.png'],
    weight: '24g',
    pricing: { rmb: 432, usdDomestic: 62.6, tiktokMainstream: 50, tiktokRange: '$40–$65', amazonMainstream: 70, amazonRange: '$55–$85' },
    size: '卡6',
    material: 'Cinnabar (Purple-Gold)',
    materialDetail: { type: 'Purple-Gold', features: ['Natural mineral sparkle particles', 'Starry-sky effect'] },
    description: null,
    origin: null,
    tags: ['Double Row', 'Purple-Gold', 'DIY', 'Prosperity', 'Fine Bead'],
  },
  {
    id: 'P015',
    name: '光滑叮当手镯',
    nameEn: 'Smooth Tinkling Cinnabar Bangle',
    category: 'Bangle',
    subCategory: 'Polished',
    images: ['/products/P015.png'],
    weight: '22.2g',
    pricing: { rmb: 399.6, usdDomestic: 58, tiktokMainstream: 32.5, tiktokRange: '$25–$40', amazonMainstream: 65, amazonRange: '$50–$80' },
    size: '60圈口-卡6',
    material: 'Cinnabar (Purple-Gold)',
    materialDetail: { type: 'Purple-Gold', features: ['Natural mineral sparkle particles', 'Starry-sky effect'] },
    description: null,
    origin: null,
    tags: ['Bangle', 'Polished', 'Purple-Gold', 'Tinkling Bangle'],
  },
  {
    id: 'P016',
    name: '内刻心经手镯',
    nameEn: 'Heart Sutra Engraved Cinnabar Bangle',
    category: 'Bangle',
    subCategory: 'Scripture Engraved',
    images: ['/products/P016.png'],
    weight: '30g',
    pricing: { rmb: 540, usdDomestic: 78.3, tiktokMainstream: 48.5, tiktokRange: '$38–$60', amazonMainstream: 82.5, amazonRange: '$65–$100' },
    size: '60圈口',
    material: 'Cinnabar (Purple-Gold)',
    materialDetail: { type: 'Purple-Gold', features: ['Natural mineral sparkle particles', 'Starry-sky effect'] },
    description:
      null,
    origin: null,
    tags: ['Heart Sutra', 'Engraved', 'Calming', 'Wisdom', 'Bangle'],
  },
  {
    id: 'P017',
    name: '佛公吊坠',
    nameEn: 'Buddha Pendant',
    category: '吊坠',
    subCategory: 'Buddhist Figure',
    images: ['/products/P017.png'],
    weight: '92.8g',
    pricing: { rmb: 1670.4, usdDomestic: 242.1, tiktokMainstream: 60, tiktokRange: '$45–$75', amazonMainstream: 82.5, amazonRange: '$60–$105' },
    size: '46*50*9mm',
    material: 'Cinnabar (Purple-Gold)',
    materialDetail: { type: 'Purple-Gold', features: ['Natural mineral sparkle particles', 'Starry-sky effect'] },
    description:
      null,
    origin: null,
    tags: ['Buddha', 'Ward Evil', 'Wealth', 'Protection', 'Serenity'],
  },
  {
    id: 'P018',
    name: '观音吊坠',
    nameEn: 'Guanyin (Avalokiteshvara) Pendant',
    category: '吊坠',
    subCategory: 'Buddhist Figure',
    images: ['/products/P018.png'],
    weight: '24.5g',
    pricing: { rmb: 441, usdDomestic: 63.9, tiktokMainstream: 55, tiktokRange: '$42–$70', amazonMainstream: 72.5, amazonRange: '$55–$95' },
    size: '45*30*6mm',
    material: 'Cinnabar (Purple-Gold)',
    materialDetail: { type: 'Purple-Gold', features: ['Natural mineral sparkle particles', 'Starry-sky effect'] },
    description:
      null,
    origin: null,
    tags: ['Guanyin', 'Compassion', 'Protection', 'Fertility', 'Wisdom'],
  },
  {
    id: 'P019',
    name: '心经无事牌吊坠',
    nameEn: 'Heart Sutra Wushi Plaque Pendant',
    category: '吊坠',
    subCategory: 'Scripture Engraved',
    images: ['/products/P019.png'],
    weight: '17.2g',
    pricing: { rmb: 309.6, usdDomestic: 44.9, tiktokMainstream: 65, tiktokRange: '$50–$80', amazonMainstream: 90, amazonRange: '$70–$110' },
    size: null,
    material: 'Cinnabar (Purple-Gold)',
    materialDetail: { type: 'Purple-Gold', features: ['Natural mineral sparkle particles', 'Starry-sky effect'] },
    description:
      null,
    origin: null,
    tags: ['Heart Sutra', 'Wushi Plaque', 'Protection', 'Wisdom', 'Merit'],
  },
];

export const pricingInsights: PricingInsights = {
  summary: 'Overseas pricing (TikTok/Amazon) is significantly lower than domestic USD pricing. TikTok is lowest, Amazon mid-range, domestic USD highest',
  tiktokPositioning: 'Volume-driven, accessible pricing, ideal for short-video commerce',
  amazonPositioning: 'Quality-focused, room for brand premium',
  domesticUsdPositioning: 'Standalone site or premium channel pricing reference',
  priceStrategy: {
    tiktok: '以$25-$80为主力价格带，强调性价比与文化故事',
    amazon: '以$35-$110为价格带，强调品质与品牌感',
    standalone: '可参考国内美元售价（$45-$240），走高端文化饰品路线',
  },
};
export const productCatalog: ProductCatalog = {
  meta: catalogMeta,
  products,
  pricingInsights,
};

// ---- 工具函数 ----
export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category);
}
export function getProductsByTag(tag: string): Product[] {
  return products.filter((p) => p.tags.includes(tag));
}
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
export function getAllTags(): string[] {
  return [...new Set(products.flatMap((p) => p.tags))];
}
export function getOverseasReadyProducts(): Product[] {
  return products.filter((p) => p.pricing.tiktokMainstream !== null && p.pricing.amazonMainstream !== null);
}
export function formatPrice(amount: number | null, currency = 'USD'): string {
  if (amount === null) return 'N/A';
  return currency === 'USD' ? `$${amount.toFixed(2)}` : `¥${amount.toFixed(2)}`;
}
