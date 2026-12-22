export const SITE_NAME = "BackgroundReady";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://backgroundready.com";
export const SITE_DESCRIPTION =
  "Career support and employment verification help for real work history—organize records, protect employment data, and prepare for background checks.";

export const SITE_TAGLINE =
  "Employment verification and career support for professionals";

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Verification", href: "/verification" },
  { label: "Products", href: "/products" },
  { label: "Resources", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const PRIMARY_CTA = {
  label: "Get the free checklist",
  href: "/checklist",
};

export const SECONDARY_CTA = {
  label: "Contact us",
  href: "/contact",
};

export const SERVICES_CTA = {
  label: "View services",
  href: "/services",
};

export const CONSULT_CTA = {
  label: "Request a consultation",
  href: "/contact",
};

export const CONTACT_EMAIL = "contact@backgroundready.com";

export const CONTACT_MAILTO_SUBJECT = "Question for BackgroundReady";

export const CONTACT_MAILTO_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(CONTACT_MAILTO_SUBJECT)}`;

export const CONTACT_MAILTO_CHECKLIST_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Checklist request")}`;

/** Public path for the free checklist PDF (served from /public) */
export const CHECKLIST_PDF_HREF = "/downloads/background-ready-free-checklist.pdf";

export const CHECKLIST_PDF_FILENAME = "BackgroundReady-Free-Checklist.pdf";

export function contactMailtoForProduct(productTitle: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Product inquiry: ${productTitle}`)}`;
}
