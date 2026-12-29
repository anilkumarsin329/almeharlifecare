import Image from "next/image";
import type { ReactNode } from "react";
import { ArchOutline } from "./arch";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { Sprig } from "./sprig";

/** Banner for inner pages, with an optional arched photograph. */
export function PageHero({
  title,
  children,
  crumbs,
  image,
}: {
  title: string;
  children?: ReactNode;
  crumbs: Crumb[];
  image?: { url: string; altText: string; position?: string };
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-forest text-ivory">
      <Sprig
        className={`absolute h-[30rem] rotate-[28deg] text-gold/25 ${image ? "-top-16 left-[42%] hidden lg:block" : "-right-6 -top-20 hidden sm:block"}`}
      />
      <div
        className={`shell relative grid gap-x-12 ${image ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}
      >
        <div className="pb-12 pt-6 lg:pb-20 lg:pt-8">
          <Breadcrumbs items={crumbs} />
          <h1 className="title-lg rise-in mt-7 max-w-[18ch] lg:mt-12">
            {title}
          </h1>
          {children && (
            <div className="rise-in mt-5 max-w-[54ch] text-[1.0625rem] leading-relaxed text-ivory/85 [animation-delay:100ms]">
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="relative mx-auto aspect-[1.25] w-[88%] self-end sm:w-[70%] lg:mt-12 lg:aspect-[1.12] lg:w-full lg:max-w-[30rem]">
            <div className="arch absolute inset-0 overflow-hidden bg-deep">
              <Image
                src={image.url}
                alt={image.altText}
                fill
                sizes="(min-width: 1024px) 30rem, 88vw"
                loading="eager"
                className="object-cover"
                style={{ objectPosition: image.position }}
              />
            </div>
            <ArchOutline className="-inset-x-2.5 -top-2.5 h-[calc(100%+1rem)] w-[calc(100%+1.25rem)] text-gold/80" />
          </div>
        )}
      </div>
    </section>
  );
}
