import { BestSellers } from "@/components/home/best-sellers";
import { BrandStory } from "@/components/home/brand-story";
import { Categories } from "@/components/home/categories";
import { Hero } from "@/components/home/hero";
import { IngredientShowcase } from "@/components/home/ingredient-showcase";
import { JournalPreview } from "@/components/home/journal-preview";
import { Lifestyle } from "@/components/home/lifestyle";
import { Newsletter } from "@/components/home/newsletter";
import { Testimonials } from "@/components/home/testimonials";
import { TrustHighlights } from "@/components/home/trust-highlights";
import { ingredients } from "@/data/ingredients";
import { testimonials } from "@/data/testimonials";
import { getArticles, getBestSellers, getCollections } from "@/lib/catalog";

export default async function HomePage() {
  const [collections, bestSellers, articles] = await Promise.all([
    getCollections(),
    getBestSellers(),
    getArticles(),
  ]);

  return (
    <>
      <Hero />
      <TrustHighlights />
      <Categories collections={collections} />
      <BestSellers products={bestSellers} />
      <BrandStory />
      <IngredientShowcase ingredients={ingredients.slice(0, 6)} />
      <Lifestyle />
      <Testimonials testimonials={testimonials} />
      <JournalPreview articles={articles} />
      <Newsletter />
    </>
  );
}
