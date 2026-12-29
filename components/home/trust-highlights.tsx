import { BadgeCheck, Headset, Leaf, LockKeyhole } from "lucide-react";

const highlights = [
  {
    icon: BadgeCheck,
    title: "Product Quality",
    text: "Every order is carefully packed before it leaves us.",
  },
  {
    icon: Leaf,
    title: "Carefully Selected Ingredients",
    text: "We show label ingredients in full wherever we have them.",
  },
  {
    icon: LockKeyhole,
    title: "Secure Shopping",
    text: "Cash on Delivery is available, so you can pay at your door.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    text: "Call or email us with a question before or after you buy.",
  },
];

export function TrustHighlights() {
  return (
    <section aria-label="Why shop with us" className="border-b border-forest/10">
      <div className="shell">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-4 border-forest/10 py-6 not-last:border-b sm:border-b-0 sm:py-8 sm:pr-6 lg:py-11 lg:not-first:border-l lg:not-first:pl-7"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-8 shrink-0 text-bronze"
              />
              <div>
                <h2 className="text-[1.3125rem] font-semibold leading-tight text-forest">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
