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
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className={[
                "flex gap-4 py-6 sm:py-8 lg:py-11",
                // mobile: border between every item
                index < highlights.length - 1 ? "border-b border-forest/10" : "",
                // sm: remove bottom borders, add right border on left column
                index % 2 === 0 ? "sm:border-b-0 sm:pr-6" : "sm:border-b-0 sm:pl-6",
                // sm: add border between the two rows
                index < 2 ? "sm:border-b sm:border-forest/10 lg:border-b-0" : "",
                // lg: left border on all except first
                index > 0 ? "lg:border-l lg:border-forest/10 lg:pl-7" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="mt-0.5 size-7 shrink-0 text-bronze sm:size-8"
              />
              <div>
                <h2 className="text-[1.125rem] font-semibold leading-tight text-forest sm:text-[1.3125rem]">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
