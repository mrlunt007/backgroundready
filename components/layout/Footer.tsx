import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ContactEmailLink } from "@/components/ui/ContactEmailLink";
import { Container } from "@/components/ui/Container";
import { CTAWithTrust } from "@/components/ui/CTAWithTrust";
import { FooterNewsletterForm } from "@/components/marketing/FooterNewsletterForm";
import {
  PRIMARY_CTA,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/constants";
import { TRUST_COPY } from "@/lib/trust-copy";

const resourceLinks = [
  { label: "Services", href: "/services" },
  { label: "Employment verification", href: "/verification" },
  { label: "Products", href: "/products" },
  { label: "Free checklist", href: "/checklist" },
  { label: "TWN freeze guide", href: "/blog/how-to-freeze-your-work-number-step-by-step" },
  { label: "What TWN means", href: "/blog/what-is-the-work-number-twn" },
  { label: "Resources", href: "/blog" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dark-section border-t border-white/5">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-primary)] text-sm font-bold text-white">
                BR
              </span>
              <span className="text-lg font-bold text-white">{SITE_NAME}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_DESCRIPTION}
            </p>
            <CTAWithTrust trust={TRUST_COPY.service} trustVariant="onDark" className="mt-4">
              <Button href="/services" size="sm">
                View services
              </Button>
            </CTAWithTrust>
            <p className="mt-3">
              <Button href={PRIMARY_CTA.href} variant="ghost" size="sm" className="px-0 text-slate-300 hover:bg-transparent hover:text-white">
                {PRIMARY_CTA.label}
              </Button>
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-white">Resources</p>
              <ul className="mt-4 space-y-3">
                {resourceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-white">Company</p>
              <ul className="mt-4 space-y-3">
                {[
                  { label: "Approach", href: "/approach" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                  { label: "Privacy", href: "/privacy" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-white">
              Stay prepared for your next background check
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Get practical tips about employment verification, background
              screening, and protecting your employment information.
            </p>
            <div className="mt-4">
              <FooterNewsletterForm />
            </div>
            <p className="mt-4 text-sm text-slate-400">
              <ContactEmailLink className="text-slate-400 decoration-slate-600 hover:text-white" />
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">{TRUST_COPY.general}</p>
        </div>
      </Container>
    </footer>
  );
}
