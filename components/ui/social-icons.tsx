import { site } from "@/data/site";

type SocialName = (typeof site.social)[number]["name"];

/** Simple brand glyphs; lucide no longer ships brand icons. */
const glyphs: Record<SocialName, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M14.5 21v-8h2.8l.5-3.4h-3.3V7.7c0-1 .4-1.7 1.8-1.7h1.6V3.1A19 19 0 0 0 15.5 3C13 3 11 4.5 11 7.3v2.3H8.2V13H11v8" />,
  YouTube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10.2 9.2 5 2.8-5 2.8z" fill="currentColor" />
    </>
  ),
  Pinterest: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 20.5 12.3 10.5M9.3 13.2c-1.5-2.7.2-5.7 3-5.7 2.2 0 3.7 1.5 3.5 3.7-.2 2.3-1.7 3.8-3.3 3.6-.8-.1-1.3-.6-1.5-1.1" />
    </>
  ),
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {site.social.map(({ name, href }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`AL MEHAR LIFE CARE on ${name} (opens in a new tab)`}
            className="grid size-11 place-items-center rounded-full border border-current/25 transition-colors hover:border-gold hover:text-gold"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden="true"
              className="size-5"
            >
              {glyphs[name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
