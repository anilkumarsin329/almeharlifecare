import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { SocialLinks } from "@/components/ui/social-icons";
import { Sprig } from "@/components/ui/sprig";
import { footerNav, site } from "@/data/site";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[1.125rem] text-ivory sm:text-[1.375rem]">{title}</h2>
      <ul className="mt-2 sm:mt-3">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-10 items-center text-[0.875rem] text-ivory/75 transition-colors hover:text-gold sm:text-[0.9375rem]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-deep text-ivory">
      <Sprig className="absolute -right-28 -top-10 hidden h-[34rem] rotate-[24deg] text-gold/15 lg:block" />

      {/* Brand + social — full width on mobile */}
      <div className="shell relative pt-12 sm:pt-16 lg:pt-20">
        <div className="mb-10 lg:hidden">
          <Logo tone="light" />
          <p className="mt-4 max-w-[34ch] text-[0.9375rem] text-ivory/75">
            Ayurvedic and herbal products for everyday hair care and wellness,
            from Delhi to homes across India.
          </p>
          <SocialLinks className="mt-5" />
        </div>

        {/* Nav grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr_1.4fr] lg:gap-x-10">
          {/* Brand col — desktop only */}
          <div className="hidden lg:block">
            <Logo tone="light" />
            <p className="mt-5 max-w-[34ch] text-[0.9375rem] text-ivory/75">
              Ayurvedic and herbal products for everyday hair care and wellness,
              from Delhi to homes across India.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <FooterColumn title="Shop" links={footerNav.shop} />
          <FooterColumn title="Company" links={footerNav.company} />
          <FooterColumn title="Support" links={footerNav.support} />

          <address className="col-span-2 not-italic sm:col-span-1">
            <h2 className="text-[1.125rem] text-ivory sm:text-[1.375rem]">Get in touch</h2>
            <ul className="mt-2 space-y-1 text-[0.875rem] text-ivory/75 sm:mt-3 sm:text-[0.9375rem]">
              <li>
                <a
                  href={site.phone.href}
                  className="inline-flex min-h-10 items-center gap-3 hover:text-gold"
                >
                  <Phone aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 text-gold" />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-10 items-center gap-3 break-all hover:text-gold"
                >
                  <Mail aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 text-gold" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li className="flex gap-3 pt-1">
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="mt-1 size-4 shrink-0 text-gold"
                />
                <span>
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </address>
        </div>
      </div>

      <div className="shell relative mt-10 sm:mt-12">
        <div className="flex flex-col gap-3 border-t border-ivory/15 py-6 text-[0.8125rem] text-ivory/65 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p className="max-w-[80ch]">
            Product information is not medical advice. Read the label, and ask a
            qualified practitioner if you have a health condition.{" "}
            <Link
              href="/image-credits"
              className="underline underline-offset-4 hover:text-gold"
            >
              Image credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
