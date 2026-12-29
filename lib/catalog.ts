import { articles } from "@/data/articles";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import type { Article, Collection, Product } from "./types";

/**
 * The only module pages use to read the catalogue. Every function is async, so
 * swapping the local mock data for Shopify Storefront API calls is a change to
 * these bodies alone.
 */
export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  return products.find((product) => product.handle === handle);
}

export async function getProductsByHandle(
  handles: string[],
): Promise<Product[]> {
  return handles.flatMap(
    (handle) => products.find((product) => product.handle === handle) ?? [],
  );
}

export async function getBestSellers(): Promise<Product[]> {
  return products.filter((product) => product.bestSeller);
}

export async function getCollections(): Promise<Collection[]> {
  return collections;
}

export async function getCollection(
  handle: string,
): Promise<Collection | undefined> {
  return collections.find((collection) => collection.handle === handle);
}

export async function getArticles(): Promise<Article[]> {
  return articles;
}

export async function getArticle(handle: string): Promise<Article | undefined> {
  return articles.find((article) => article.handle === handle);
}
