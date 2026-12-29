import Image from "next/image";
import { ArchOutline } from "@/components/ui/arch";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "AL MEHAR LIFE CARE is a Delhi-based maker of herbal and Ayurvedic products for hair care and everyday wellness.",
  path: "/about",
});

const principles = [
  {
    title: "Say what is in it",
    text: "Where we hold a label or ingredient list, we publish it on the product page, quantities included.",
  },
  {
    title: "Leave out what we can’t show",
    text: "You won’t find promises of results here. We describe the product and let you decide.",
  },
  {
    title: "Stay easy to reach",
    text: "Our phone number, email and address are on every page, for questions before or after an order.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Rooted in Ayurveda, driven by your wellness"
        crumbs={[{ label: "Our Story", href: "/about" }]}
        image={{
          url: "/images/editorial/herbs-on-board.webp",
          altText: "Turmeric root, herbs and a wooden spoon on a chopping board",
          position: "100% 50%",
        }}
      >
        <p>
          AL MEHAR LIFE CARE is a Delhi-based maker of herbal and Ayurvedic
          products for hair care and everyday wellness.
        </p>
      </PageHero>

      <section className="shell section-y grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
        <Reveal className="relative mx-auto aspect-[4/5] w-[86%] max-w-lg lg:w-full">
          <div className="arch absolute inset-0 overflow-hidden bg-deep">
            <Image
              src="/images/products/big-hair-combo-studio.webp"
              alt="BIG Hair shampoo and oil surrounded by amla, bark and flowers"
              fill
              sizes="(min-width: 1024px) 40vw, 86vw"
              className="object-cover"
            />
          </div>
          <ArchOutline className="-inset-3 size-[calc(100%+1.5rem)] text-gold" />
        </Reveal>
        <Reveal>
          <h2 className="title-lg max-w-[16ch] text-forest">
            A small range with familiar herbs
          </h2>
          <div className="mt-6 max-w-[54ch] space-y-5 text-[1.0625rem] leading-relaxed">
            <p>
              Amla, bhringraj, neem, methi. Many of the plants on our labels
              are ones you may already know from the kitchen, the garden or a
              grandparent’s hair oil.
            </p>
            <p>
              BIG Hair covers wash day with a herbal shampoo and a herbal oil.
              AZAM-E-GOLD and AL-MAJOON-E-JOSH make up our wellness shelf, in
              capsule, oil and majoon form.
            </p>
          </div>
          <ButtonLink href="/shop" className="mt-8">
            See the full range
          </ButtonLink>
        </Reveal>
      </section>

      <Parallax className="h-[22rem] sm:h-[30rem] lg:h-[38rem]">
        <Image
          src="/images/editorial/herb-jars.webp"
          alt="A hand reaching for a spoon among glass jars of dried herbs"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>

      <section className="shell section-y">
        <Reveal>
          <h2 className="title-lg max-w-[18ch] text-forest">
            How we try to earn your trust
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 lg:gap-16">
          {principles.map(({ title, text }, index) => (
            <li key={title} className="border-t border-gold pt-6">
              <Reveal delay={index * 0.08}>
                <h3 className="title-md text-forest">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark bg-forest text-ivory">
        <div className="shell flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <h2 className="title-lg">Come and talk to us</h2>
            <p className="mt-4 text-[1.0625rem] text-ivory/85">
              {site.address.lines.join(", ")}
            </p>
          </div>
          <ButtonLink
            href="/contact"
            variant="gold"
            className="shrink-0 self-start lg:self-auto"
          >
            Contact us
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
