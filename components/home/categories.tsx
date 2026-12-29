import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ArchOutline } from "@/components/ui/arch";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Collection } from "@/lib/types";

export function Categories({ collections }: { collections: Collection[] }) {
  return (
    <section className="shell section-y">
      <SectionHeading title="Shop by category">
        Start with what you need today, whether that is wash day or your wider
        wellness routine.
      </SectionHeading>
      <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-3 sm:-mx-10 sm:px-10 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pt-0 lg:gap-10">
        {collections.map((collection, index) => (
          <li
            key={collection.handle}
            className="w-[74%] max-w-80 shrink-0 snap-center md:w-auto md:max-w-none"
          >
            <Reveal delay={index * 0.1}>
              <Link
                href={`/collections/${collection.handle}`}
                className="group block"
              >
                <div className="relative mx-2 aspect-[4/5]">
                  <div className="arch absolute inset-0 overflow-hidden bg-sand">
                    <Image
                      src={collection.image.url}
                      alt={collection.image.altText}
                      fill
                      sizes="(min-width: 768px) 32vw, 74vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-105"
                      style={{ objectPosition: collection.image.position }}
                    />
                  </div>
                  <ArchOutline className="-inset-2 size-[calc(100%+1rem)] text-gold transition-colors duration-500 group-hover:text-bronze" />
                </div>
                <div className="mt-7 text-center">
                  <h3 className="title-md text-forest">{collection.title}</h3>
                  <p className="mt-2 text-muted">{collection.description}</p>
                  <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-forest group-hover:text-bronze">
                    Explore
                    <span className="sr-only"> {collection.title}</span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
