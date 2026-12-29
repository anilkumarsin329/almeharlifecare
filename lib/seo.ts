import type { Metadata } from "next";
import { site } from "@/data/site";

/** Page metadata with matching Open Graph fields and a canonical URL. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; altText: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [
        image
          ? { url: image.url, alt: image.altText }
          : {
              url: "/images/brand/social.jpg",
              width: 1200,
              height: 630,
              alt: "AL MEHAR LIFE CARE products",
            },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
