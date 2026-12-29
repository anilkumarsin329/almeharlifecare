import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/content/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { SocialLinks } from "@/components/ui/social-icons";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Call ${site.phone.display}, email ${site.email} or visit AL MEHAR LIFE CARE in Laxmi Nagar, Delhi.`,
  path: "/contact",
});

const row = "flex gap-5 border-b border-forest/12 py-6";
const icon = "mt-1 size-6 shrink-0 text-bronze";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to us"
        crumbs={[{ label: "Contact", href: "/contact" }]}
      >
        <p>
          Ask about a product, an order or a delivery. Calling is the quickest
          way to reach us.
        </p>
      </PageHero>
      <div className="shell section-y grid gap-x-24 gap-y-14 lg:grid-cols-[1fr_1.15fr]">
        <address className="not-italic">
          <h2 className="title-md text-forest">Contact details</h2>
          <ul className="mt-6 border-t border-forest/12">
            <li className={row}>
              <Phone aria-hidden="true" strokeWidth={1.25} className={icon} />
              <div>
                <h3 className="font-sans text-sm font-normal tracking-normal text-muted">
                  Phone
                </h3>
                <a
                  href={site.phone.href}
                  className="font-display text-2xl font-medium text-forest hover:text-bronze"
                >
                  {site.phone.display}
                </a>
              </div>
            </li>
            <li className={row}>
              <Mail aria-hidden="true" strokeWidth={1.25} className={icon} />
              <div className="min-w-0">
                <h3 className="font-sans text-sm font-normal tracking-normal text-muted">
                  Email
                </h3>
                <a
                  href={`mailto:${site.email}`}
                  className="break-words font-display text-2xl font-medium text-forest hover:text-bronze"
                >
                  {site.email}
                </a>
              </div>
            </li>
            <li className={row}>
              <MapPin aria-hidden="true" strokeWidth={1.25} className={icon} />
              <div>
                <h3 className="font-sans text-sm font-normal tracking-normal text-muted">
                  Address
                </h3>
                <p className="font-display text-2xl font-medium leading-snug text-forest">
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <a
                  href={site.address.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center text-[0.9375rem] text-forest underline decoration-gold underline-offset-8 hover:text-bronze"
                >
                  Open in Google Maps
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
          </ul>
          <SocialLinks className="mt-7 text-forest" />
        </address>
        <div className="rounded-card bg-sand/70 p-6 sm:p-10">
          <h2 className="title-md mb-6 text-forest">Send a message</h2>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
