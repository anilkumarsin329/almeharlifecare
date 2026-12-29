import { PageHero } from "@/components/ui/page-hero";
import { imageCredits } from "@/data/image-credits";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Image Credits",
  description:
    "Photographers and licences for the botanical images used on the AL MEHAR LIFE CARE website.",
  path: "/image-credits",
});

const link =
  "text-forest underline decoration-gold underline-offset-4 hover:text-bronze";

export default function ImageCreditsPage() {
  return (
    <>
      <PageHero
        title="Image credits"
        crumbs={[{ label: "Image credits", href: "/image-credits" }]}
      >
        <p>
          Product and hair care photographs belong to AL MEHAR LIFE CARE. The
          botanical photographs below come from Wikimedia Commons and have been
          cropped, resized and in some cases tinted.
        </p>
      </PageHero>
      <div className="shell py-12 lg:py-20">
        <ul className="border-t border-forest/12">
          {imageCredits.map((credit) => (
            <li
              key={credit.sourceUrl}
              className="grid gap-x-8 gap-y-1 border-b border-forest/12 py-4 text-[0.9375rem] md:grid-cols-[1fr_1.6fr_1fr]"
            >
              <span className="font-medium">{credit.subject}</span>
              <span className="min-w-0 break-words">
                <a href={credit.sourceUrl} className={link}>
                  {credit.title}
                </a>{" "}
                by {credit.author}
              </span>
              <span>
                {credit.licenseUrl ? (
                  <a href={credit.licenseUrl} className={link}>
                    {credit.license}
                  </a>
                ) : (
                  credit.license
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
