import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { Sprig } from "@/components/ui/sprig";

export function Lifestyle() {
  return (
    <section className="relative overflow-hidden bg-sand">
      <Sprig className="absolute -left-16 top-10 hidden h-[36rem] -rotate-12 text-bronze/20 lg:block" />
      <div className="shell section-y relative">
        {/* Text block — full width on mobile */}
        <Reveal className="mb-10 sm:mb-12 lg:hidden">
          <h2 className="title-lg max-w-[12ch] text-forest">
            Care that fits an ordinary day
          </h2>
          <div className="mt-5 max-w-[44ch] space-y-4 text-[1.0625rem] leading-relaxed">
            <p>
              Ten quiet minutes with warm oil. A proper lather. A towel, a
              window, a cup of something hot.
            </p>
            <p>
              Hair care and personal care don&apos;t need to be elaborate. They
              need to be easy enough to do again next week.
            </p>
          </div>
          <ButtonLink href="/collections/hair-care" className="mt-7">
            Shop Hair Care
          </ButtonLink>
        </Reveal>

        {/* Image row — 2 cols on mobile/tablet, 3 cols on desktop */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-[1.05fr_1fr_0.8fr] lg:items-end lg:gap-x-10">
          {/* Desktop-only text column */}
          <Reveal className="hidden lg:col-span-1 lg:block lg:self-center">
            <h2 className="title-lg max-w-[12ch] text-forest">
              Care that fits an ordinary day
            </h2>
            <div className="mt-6 max-w-[44ch] space-y-4 text-[1.0625rem] leading-relaxed">
              <p>
                Ten quiet minutes with warm oil. A proper lather. A towel, a
                window, a cup of something hot.
              </p>
              <p>
                Hair care and personal care don&apos;t need to be elaborate.
                They need to be easy enough to do again next week.
              </p>
            </div>
            <ButtonLink href="/collections/hair-care" className="mt-8">
              Shop Hair Care
            </ButtonLink>
          </Reveal>

          <figure>
            <Parallax className="aspect-[3/4] rounded-card sm:aspect-[3/4] lg:aspect-[4/5]">
              <Image
                src="/images/lifestyle/big-hair-oil-ritual.webp"
                alt="A woman pouring BIG Hair Herbal Oil onto her hair in a softly lit bathroom"
                fill
                sizes="(min-width: 1024px) 36vw, 48vw"
                className="object-cover object-[50%_40%]"
              />
            </Parallax>
            <figcaption className="mt-2 text-sm text-muted sm:mt-3">
              Oil first, massaged in slowly
            </figcaption>
          </figure>

          <figure className="lg:mb-24">
            <Parallax className="aspect-[3/4] rounded-card" amount={-5}>
              <Image
                src="/images/lifestyle/big-hair-shampoo-ritual.webp"
                alt="A woman lathering BIG Hair Herbal Shampoo into wet hair"
                fill
                sizes="(min-width: 1024px) 28vw, 48vw"
                className="object-cover object-[60%_50%]"
              />
            </Parallax>
            <figcaption className="mt-2 text-sm text-muted sm:mt-3">
              Then shampoo, rinsed out well
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
