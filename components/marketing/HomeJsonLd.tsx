import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export function HomeJsonLd() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does TWN mean?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "TWN means The Work Number, Equifax's employment and income verification database.",
        },
      },
      {
        "@type": "Question",
        name: "What is a TWN freeze?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A TWN freeze limits third-party access to Work Number employment data. It does not delete the file. The official freeze is requested through Equifax.",
        },
      },
      {
        "@type": "Question",
        name: "How do I get my TWN report?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can request your free Employment Data Report from The Work Number's official employee portal and review the employers, dates, and other details on file.",
        },
      },
      {
        "@type": "Question",
        name: "How do employment background checks verify work history?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most employers use a third-party screener who contacts HR, payroll, or a staffing agency listed on your application. Contract and agency placements are often verified through the agency, not the client company.",
        },
      },
      {
        "@type": "Question",
        name: "How can I prepare for an employment verification check?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Align your resume dates with official records, document contract and agency roles clearly, brief your references, and gather supporting paperwork before screening begins.",
        },
      },
      {
        "@type": "Question",
        name: "Does BackgroundReady help with employment gaps?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We provide guides, templates, and coaching to help you explain gaps honestly and keep your timeline consistent across applications and verification forms.",
        },
      },
      {
        "@type": "Question",
        name: "Does BackgroundReady verify employment or provide references?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. BackgroundReady helps customers prepare and organize real work history. We do not act as a substitute employer or provide references for roles a customer did not hold.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}
