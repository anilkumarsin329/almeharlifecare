/**
 * Domain types. Field names follow the Shopify Storefront API (handle, title,
 * compareAtPrice, featuredImage…) so `lib/catalog.ts` can later map API
 * responses onto them without touching any component.
 */
export type Money = {
  amount: number;
  currencyCode: "INR";
};

export type ProductImage = {
  url: string;
  altText: string;
  width: number;
  height: number;
  /** `cutout` sits on a tinted stage, `photo` fills its frame. */
  kind: "cutout" | "photo";
};

export type CollectionHandle =
  | "hair-care"
  | "health-wellness"
  | "weight-management";

export type LabelIngredient = {
  name: string;
  amount?: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  /** Compact name for tight UI such as cart rows. */
  shortTitle: string;
  size: string;
  collection: CollectionHandle;
  price: Money;
  compareAtPrice: Money | null;
  availableForSale: boolean;
  bestSeller: boolean;
  summary: string;
  description: string[];
  includes?: string[];
  images: ProductImage[];
  ingredientsIntro: string;
  ingredients: LabelIngredient[];
  otherIngredients?: string;
  howToUse: string[];
  specifications: { label: string; value: string }[];
  faqs: Faq[];
  related: string[];
};

export type Collection = {
  handle: CollectionHandle;
  title: string;
  description: string;
  longDescription: string;
  image: { url: string; altText: string; position?: string };
};

export type Ingredient = {
  handle: string;
  name: string;
  hindi: string;
  botanical: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Handles of products whose label or product page lists it. */
  foundIn: string[];
};

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type Article = {
  handle: string;
  title: string;
  category: string;
  excerpt: string;
  readingTime: string;
  image: { url: string; altText: string };
  body: ArticleBlock[];
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  context: string;
};

export type ImageCredit = {
  subject: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};
