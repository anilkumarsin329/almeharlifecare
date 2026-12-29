const ARCH_PATH =
  "M0 1V.36C0 .21 .1 .175 .25 .12C.38 .072 .46 .05 .5 0C.54 .05 .62 .072 .75 .12C.9 .175 1 .21 1 .36V1Z";

/** Rendered once in the root layout; `.arch` clips any box to this shape. */
export function ArchDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <clipPath id="ogee-arch" clipPathUnits="objectBoundingBox">
          <path d={ARCH_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Hairline version of the same arch, stretched over its positioned parent. */
export function ArchOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-visible ${className}`}
    >
      <path
        d={ARCH_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
