type Leaf = { x: number; y: number; angle: number; length: number };

/** Paired leaflets along a curved stem, like a neem or amla frond. */
const leaves: Leaf[] = Array.from({ length: 11 }, (_, index) => {
  const t = index / 10;
  const x = 100 + Math.sin(t * 1.5) * 34;
  const y = 372 - t * 330;
  const length = 34 + Math.sin(Math.PI * (0.18 + t * 0.78)) * 48;
  const lean = 58 - t * 26;
  return [
    { x, y, angle: -lean, length },
    { x, y: y - 9, angle: lean + 8, length: length * 0.96 },
  ];
}).flat();

const round = (value: number) => Math.round(value * 10) / 10;

export function Sprig({
  className = "",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 230 400"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1"
    >
      <path
        d="M100 398C101 330 108 240 122 160C128 118 132 74 134 30"
        fill="none"
        stroke="currentColor"
        strokeWidth={filled ? 2 : 1}
      />
      {leaves.map(({ x, y, angle, length }, index) => {
        const l = round(length);
        const w = round(length * 0.19);
        return (
          <g
            key={index}
            transform={`translate(${round(x)} ${round(y)}) rotate(${round(angle)})`}
          >
            <path
              d={`M0 0C${w} ${round(-l * 0.25)} ${w} ${round(-l * 0.7)} 0 ${-l}C${-w} ${round(-l * 0.7)} ${-w} ${round(-l * 0.25)} 0 0Z`}
            />
            {!filled && <path d={`M0 0V${round(-l * 0.86)}`} opacity="0.5" />}
          </g>
        );
      })}
    </svg>
  );
}
