import Image from "next/image";
import { ArchOutline } from "@/components/ui/arch";
import { ButtonLink } from "@/components/ui/button";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";

export function BrandStory() {
  return (
    <section className="on-dark overflow-hidden bg-forest text-ivory">
      <div className="grid lg:grid-cols-2">
        <Parallax className="min-h-[20rem] sm:min-h-[28rem] lg:min-h-[48rem]">
          <Image
            src="/images/editorial/herbs-on-board.webp"
            alt="Turmeric root, herbs and a wooden spoon on a chopping board"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-right"
          />
        </Parallax>

        <div className="relative px-5 pb-14 pt-10 sm:px-10 sm:pb-16 sm:pt-12 lg:flex lg:flex-col lg:justify-center lg:py-24 lg:pl-20 lg:pr-16 xl:pl-28 xl:pr-24">
          {/* Floating arch card — inline on mobile, absolute on desktop */}
          <div className="relative mb-8 aspect-[4/5] w-36 sm:w-48 lg:absolute lg:-left-28 lg:bottom-20 lg:mb-0 lg:w-48 xl:-left-36 xl:w-60">
            <div className="arch absolute inset-0 overflow-hidden bg-deep">
              <Image
                src="/images/products/al-majoon-e-josh-studio.webp"
                alt="AL-MAJOON-E-JOSH jar under warm studio light"
                fill
                sizes="240px"
                className="object-cover object-[50%_70%]"
              />
            </div>
            <ArchOutline className="-inset-2 size-[calc(100%+1rem)] text-gold" />
          </div>

          <Reveal className="lg:pl-16 xl:pl-10">
            <h2 className="title-lg max-w-[16ch]">
              Rooted in Ayurveda, Driven by Your Wellness
            </h2>
            <div className="mt-6 max-w-[48ch] space-y-4 text-[1.0625rem] leading-relaxed text-ivory/85">
              <p>
                AL MEHAR LIFE CARE is a Delhi-based maker of herbal and
                Ayurvedic products for hair care and everyday wellness.
              </p>
              <p>
                We keep the range small and the labels readable, so you can see
                what is in each product and decide whether it belongs in your
                routine.
              </p>
            </div>
            <ButtonLink href="/about" variant="gold" className="mt-8">
              Know Our Story
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
