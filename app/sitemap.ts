import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getArticles, getCollections, getProducts } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, collections, articles] = await Promise.all([
    getProducts(),
    getCollections(),
    getArticles(),
  ]);
  return [
    "/",
    "/shop",
    "/about",
    "/ingredients",
    "/journal",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/shipping-policy",
    "/return-refund-policy",
    ...collections.map(({ handle }) => `/collections/${handle}`),
    ...products.map(({ handle }) => `/products/${handle}`),
    ...articles.map(({ handle }) => `/journal/${handle}`),
  ].map((path) => ({ url: new URL(path, site.url).toString() }));
}
