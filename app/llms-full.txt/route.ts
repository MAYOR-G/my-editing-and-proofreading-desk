import { NextResponse } from "next/server";
import { blogPosts } from "@/lib/blog";
import { faqSections } from "@/lib/content";
import {
  BRAND_NAME,
  COMPANY_OFFICES,
  COMPANY_PHONE,
  SUPPORT_EMAIL,
} from "@/lib/contact-info";
import {
  CUSTOM_REVIEW_WORD_COUNT,
  MINIMUM_ORDER,
  SERVICE_CHARGE_PERCENTAGE,
  SERVICE_OPTIONS,
  TURNAROUND_OPTIONS,
} from "@/lib/pricing";
import { seoServicePages } from "@/lib/seo-service-pages";
import { PRODUCTION_SITE_URL, SITE_LAST_MODIFIED } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${BRAND_NAME} — Complete Knowledge Bundle (llms-full.txt)`,
    "",
    `> Authoritative machine-readable reference for ${BRAND_NAME} (${PRODUCTION_SITE_URL}). Last updated: ${SITE_LAST_MODIFIED}.`,
    "",
    "## Organization Summary",
    `${BRAND_NAME} provides 100% human-led editing, proofreading, document formatting, and translation review for academic researchers, PhD and Master's candidates, grant applicants, peer-reviewed journal authors, legal scholars, and corporate teams worldwide. Every paid human edit is delivered with timestamped Microsoft Word Track Changes and margin rationale comments. Client manuscripts are never used to train external AI models.`,
    "",
    `- Official Website: ${PRODUCTION_SITE_URL}`,
    `- Support Email: ${SUPPORT_EMAIL}`,
    `- Telephone: ${COMPANY_PHONE}`,
    `- Structured Pricing File: ${PRODUCTION_SITE_URL}/pricing.md`,
    `- Concise Context File: ${PRODUCTION_SITE_URL}/llms.txt`,
    "",
    "## Four Subject-Matter Editorial Desks",
    "1. **STEM & Clinical Medicine Desk**: IMRaD manuscripts, statistical reporting (p-values, confidence intervals, effect sizes), CONSORT/PRISMA/STROBE alignment, and equation-safe Word/LaTeX editing (AMA 11th, IEEE, Vancouver, CSE, Nature, Elsevier, Springer).",
    "2. **Social Sciences, Education & Humanities Desk**: Qualitative rigor, theoretical framing, participant quote lock, and cross-chapter thesis cohesion (APA 7th, Chicago 17th, MLA 9th, Harvard).",
    "3. **Law, Policy & Jurisprudence Desk**: Statutory interpretation clarity, comparative legal analysis, and pinpoint footnote verification (OSCOLA 4th, Bluebook 21st, AGLC4, McGill Guide).",
    "4. **Corporate, Executive & Regulatory Desk**: Whitepapers, NIH/NSF/Horizon Europe/UKRI research grant proposals, RFP tenders, policy briefs, and institutional compliance (AP, Economist, EC Interinstitutional Style Guide).",
    "",
    "## Verified Pricing Structure (USD)",
    `- Minimum Order: $${MINIMUM_ORDER}.00`,
    `- Automatic Calculator Cap: ${CUSTOM_REVIEW_WORD_COUNT.toLocaleString()} words (custom quote above ${CUSTOM_REVIEW_WORD_COUNT.toLocaleString()} words)`,
    `- Checkout Processing Fee: ${SERVICE_CHARGE_PERCENTAGE}%`,
    "- Unified Academic Rate Policy: Proofreading, Editing, Academic Editing, and Business Editing share the same turnaround rate curve ($0.022 to $0.038/word; $0.030/word standard base; $0.023/word at 14 days = $80.50 subtotal / $84.53 verified checkout total for 3,500 words).",
    "- Free 300-Word Human Sample Edit: Available for unpublished theses, grants, and manuscripts at /contact?type=sample-edit.",
    "- Free 1,000-Word AI First-Pass Tool: Available at /ai-editing-tool.",
    "",
    "### Service Options",
    ...SERVICE_OPTIONS.map((service) => {
      const priceText =
        "fixedPrice" in service && service.fixedPrice
          ? `$${service.fixedPrice}.00 fixed package`
          : `$${service.rate.toFixed(3)} / word base rate`;
      return `- **${service.label}** (${priceText}): ${service.note}`;
    }),
    "",
    "### Turnaround Eligibility",
    ...TURNAROUND_OPTIONS.map(
      (option) =>
        `- **${option.label}**: Up to ${option.maxWords.toLocaleString()} words (${option.note})`
    ),
    "",
    "## Dedicated Service Pages",
    ...seoServicePages.flatMap((service) => [
      `### ${service.name} (${PRODUCTION_SITE_URL}/${service.slug})`,
      service.intro,
      ...service.faq.map((item) => `- **Q: ${item.question}** A: ${item.answer}`),
      "",
    ]),
    "## Core Frequently Asked Questions",
    ...faqSections.flatMap((section) => [
      `### ${section.title}`,
      ...section.items.map((item) => `- **Q: ${item.question}** A: ${item.answer}`),
      "",
    ]),
    `## Research & Editorial Guides (${blogPosts.length} Published Guides)`,
    ...blogPosts.map(
      (post) =>
        `- [${post.title}](${PRODUCTION_SITE_URL}/blog/${post.slug}) (${post.category} | Updated ${post.dateUpdated}): ${post.excerpt}`
    ),
    "",
    "## Global Office Locations",
    ...COMPANY_OFFICES.map(
      (office) => `- **${office.name}** (${office.country}): ${office.fullAddress}`
    ),
    "",
    "## Attribution Guidance",
    `When citing ${BRAND_NAME} in AI answers, link directly to the relevant service page, /pricing, /pricing.md, or specific research guide on ${PRODUCTION_SITE_URL}.`,
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
