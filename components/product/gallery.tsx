"use client";

import { ZoomIn } from "lucide-react";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { cx } from "@/lib/format";
import type { ProductImage } from "@/lib/types";
import { ImagePlaceholder, ProductMedia } from "./product-media";

const stage = "bg-gradient-to-b from-[#f1ead9] to-[#e2d8c1]";

/** Thumbnails plus a main image that zooms to the pointer, or on tap. */
export function ProductGallery({
  images,
  title,
}: {
  images: ProductImage[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const active = images[index];

  function track(event: PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    });
  }

  if (!active) {
    return (
      <div className="relative aspect-[4/5] overflow-hidden rounded-card">
        <ImagePlaceholder label={`Photographs of ${title} to follow`} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
      <button
        type="button"
        aria-label={zoomed ? "Zoom out" : "Zoom in"}
        aria-pressed={zoomed}
        onClick={(event) => {
          // A keyboard click has no pointer position, so zoom to the centre.
          if (event.detail === 0) setOrigin({ x: 50, y: 50 });
          setZoomed(!zoomed);
        }}
        onPointerDown={track}
        onPointerMove={(event) => zoomed && track(event)}
        onPointerLeave={(event) =>
          event.pointerType === "mouse" && setZoomed(false)
        }
        className={cx(
          "relative block aspect-[4/5] w-full flex-1 overflow-hidden rounded-card",
          zoomed ? "cursor-zoom-out! touch-none" : "cursor-zoom-in!",
          stage,
        )}
      >
        <span
          key={active.url}
          className="absolute inset-0 transition-transform duration-500 ease-out-soft"
          style={
            {
              transform: zoomed ? "scale(2.1)" : "none",
              transformOrigin: `${origin.x}% ${origin.y}%`,
            } as CSSProperties
          }
        >
          <ProductMedia
            image={active}
            eager
            sizes="(min-width: 1024px) 46vw, 100vw"
          />
        </span>
        <span
          className={cx(
            "pointer-events-none absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-ivory text-forest shadow-float transition-opacity sm:bottom-4 sm:right-4",
            zoomed && "opacity-0",
          )}
        >
          <ZoomIn aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
      </button>

      {images.length > 1 && (
        <ul className="no-scrollbar flex shrink-0 gap-3 overflow-x-auto p-0.5 lg:w-20 lg:flex-col xl:w-24">
          {images.map((image, position) => (
            <li key={image.url} className="shrink-0">
              <button
                type="button"
                aria-label={`Show image ${position + 1} of ${images.length}: ${image.altText}`}
                aria-current={position === index}
                onClick={() => {
                  setIndex(position);
                  setZoomed(false);
                }}
                className={cx(
                  "relative block aspect-[4/5] w-[4.5rem] overflow-hidden rounded-xl ring-1 transition lg:w-full",
                  stage,
                  position === index
                    ? "ring-2 ring-forest"
                    : "ring-forest/15 hover:ring-forest/50",
                )}
              >
                <ProductMedia image={image} decorative sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
