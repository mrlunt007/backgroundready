import type { BlogFaq } from "@/types/blog";

function stripMarkdown(value: string): string {
  return value
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/<\/?[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractFaqsFromMdx(source: string): BlogFaq[] {
  const faqHeading = source.search(
    /^##\s+.*(faq|frequently asked questions).*$/im,
  );
  if (faqHeading === -1) return [];

  const afterFaq = source.slice(faqHeading);
  const nextH2 = afterFaq.search(/\n##\s+(?!#)/);
  const faqBlock = nextH2 === -1 ? afterFaq : afterFaq.slice(0, nextH2);
  const sections = faqBlock.split(/^###\s+/m).slice(1);
  const faqs: BlogFaq[] = [];

  for (const section of sections) {
    const [rawQuestion, ...rest] = section.split("\n");
    const question = stripMarkdown(rawQuestion ?? "");
    const answer = stripMarkdown(
      rest
        .join("\n")
        .replace(/<[^>]+>[\s\S]*?<\/[^>]+>/g, "")
        .replace(/<[^>]+\/>/g, ""),
    );

    if (question && answer) {
      faqs.push({ question, answer });
    }
  }

  return faqs;
}
