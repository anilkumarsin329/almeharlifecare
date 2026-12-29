import Image from "next/image";
import { ArchOutline } from "@/components/ui/arch";
import { ButtonLink } from "@/components/ui/button";
import { Sprig } from "@/components/ui/sprig";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-forest text-ivory">
      <Image
        src="/images/editorial/forest-leaves.webp"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="-z-20 object-cover object-[30%_40%] opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#102820_12%,rgb(16_40_32/0.86)_46%,rgb(22_61_50/0.55))]" />

      <div className="shell grid items-center gap-x-10 pt-10 sm:pt-14 lg:min-h-[min(46rem,calc(100svh-8rem))] lg:grid-cols-[1fr_1.12fr] lg:pt-0 xl:gap-x-16 3xl:min-h-[52rem]">
        <div className="relative z-10 pb-6 lg:py-16">
          <h1 className="rise-in max-w-[15ch] text-[clamp(2rem,1.4rem+3.2vw,4.75rem)] leading-[1.05] text-ivory">
            Nature&apos;s Care for Your Health &amp; Hair
          </h1>
          <p className="rise-in mt-4 max-w-[42ch] text-[0.9375rem] leading-relaxed text-ivory/85 [animation-delay:120ms] sm:mt-6 sm:text-[1.0625rem] lg:text-lg">
            Discover a range of Ayurvedic products crafted for everyday hair
            care, wellness and vitality.
          </p>
          <div className="rise-in mt-6 flex flex-wrap gap-3 [animation-delay:220ms] sm:mt-9">
            <ButtonLink href="/shop" variant="gold">
              Shop Now
            </ButtonLink>
            <ButtonLink href="/about" variant="outline-light">
              Discover Our Story
            </ButtonLink>
          </div>
        </div>

        <HeroStage
          backdrop={
            <>
              <div className="arch absolute inset-0 overflow-hidden bg-[#f7e3b4]">
                <Image
                  src="/images/editorial/eucalyptus.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 45vw, 88vw"
                  loading="eager"
                  className="object-cover object-left mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-[radial-gradient(75%_55%_at_62%_38%,rgb(255_240_200/0.9),transparent_72%),linear-gradient(to_top,rgb(140_98_42/0.55),transparent_50%)]" />
              </div>
              <ArchOutline className="-inset-3 size-[calc(100%+1.5rem)] text-gold/70 sm:-inset-4 sm:size-[calc(100%+2rem)]" />
            </>
          }
          foliage={
            <>
              <Sprig
                filled
                className="absolute -left-[19%] bottom-[6%] h-[66%] -rotate-[24deg] text-[#3b7461]"
              />
              <Sprig
                filled
                className="absolute -right-[20%] bottom-[10%] h-[70%] -scale-x-100 rotate-[22deg] text-[#2f6554]"
              />
            </>
          }
          products={
            <Image
              src="/images/brand/hero-products.webp"
              alt="AL MEHAR LIFE CARE products: AZAM-E-GOLD Capsules and Premium Oil, AL-MAJOON-E-JOSH, BIG Hair Herbal Shampoo and Herbal Oil"
              width={1690}
              height={1240}
              sizes="(min-width: 1024px) 52vw, 100vw"
              preload
              fetchPriority="high"
              className="h-auto w-full"
            />
          }
        />
      </div>
    </section>
  );
}
