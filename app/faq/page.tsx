import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedAccordion } from "@/components/AnimatedAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PublicPageShell } from "@/components/PublicPageShell";
import { FaqVisual } from "@/components/EditorialVisuals";
import { faqSections } from "@/lib/content";
import { buildPageMetadata, faqPageJsonLd, webPageJsonLd } from "@/lib/site";

const answerLinks: Record<string, Array<{ href: string; label: string }>> = {
  "What is the difference between editing and proofreading?": [{ href: "/blog/editing-vs-proofreading", label: "Compare editing and proofreading" }],
  "What does academic editing include?": [{ href: "/academic-proofreading", label: "Academic editing scope" }],
  "Can you edit a thesis or dissertation?": [{ href: "/thesis-editing", label: "Thesis editing" }, { href: "/dissertation-proofreading", label: "Dissertation proofreading" }],
  "Can you edit a research paper before journal submission?": [{ href: "/manuscript-editing", label: "Manuscript editing" }],
  "How is pricing calculated?": [{ href: "/pricing", label: "Check the pricing calculator" }],
  "How long will editing take?": [{ href: "/pricing", label: "See eligible turnaround options" }],
  "Why do documents above 50,000 words require a custom review?": [{ href: "/contact", label: "Ask for a custom quote" }],
  "Can I request a quote before uploading?": [{ href: "/pricing", label: "Estimate your price" }, { href: "/contact", label: "Ask a question" }],
  "Can I request a free sample edit?": [{ href: "/contact?type=sample-edit", label: "Request a sample edit" }, { href: "/submit?sample=true", label: "Use the sample submission option" }],
  "How do I upload my document?": [{ href: "/submit", label: "Start a secure submission" }],
  "Is my document confidential?": [{ href: "/privacy", label: "Read the privacy policy" }],
  "Will an editor rewrite my work for me?": [{ href: "/editorial-policy", label: "Read the editorial policy" }],
  "How do I contact support?": [{ href: "/contact", label: "Contact support" }],
};

export const metadata: Metadata = buildPageMetadata({
  title: "Editing Services FAQs | Common Proofreading Questions",
  description: "Get answers to common questions about document uploads, pricing, turnaround times, confidentiality, and our professional editing process.",
  path: "/faq",
});

export default function FaqPage() {
  const allFaqs = faqSections.flatMap((section) => section.items);

  return (
    <PublicPageShell
      eyebrow="Project guidance"
      title="Answers before you upload."
      description="Detailed guidance on choosing a service, academic and business editing, pricing, turnaround, privacy, files, delivery, and follow-up."
      visual={<FaqVisual />}
      seoPath="/faq"
    >
      <JsonLd
        data={[
          faqPageJsonLd(allFaqs),
          webPageJsonLd({
            path: "/faq",
            name: "Editing Services FAQs | Common Proofreading Questions",
            description: "Detailed guidance on choosing a service, academic and business editing, pricing, turnaround, privacy, files, delivery, and follow-up.",
          }),
        ]}
      />
      <section className="bg-canvas px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:items-start">
          <div className="rounded-2xl border border-hairline bg-surface-soft p-6 text-sm leading-7 text-body shadow-[0_18px_60px_rgba(17,17,15,0.035)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Need help?</p>
            <p className="mt-4">
              For custom timelines, large documents, or upload questions, contact support before checkout so we can guide the next step clearly.
            </p>
            <Link href="/blog/editing-vs-proofreading" className="mt-5 inline-flex font-semibold text-primary underline decoration-primary/25 underline-offset-4">
              Read our editing vs proofreading guide
            </Link>
          </div>
          <div className="grid gap-10">
            {faqSections.map((section) => (
              <section key={section.title} aria-labelledby={`faq-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <h2
                  id={`faq-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="mb-5 font-display text-3xl leading-tight text-ink"
                >
                  {section.title}
                </h2>
                <AnimatedAccordion items={section.items.map((item) => ({ ...item, links: answerLinks[item.question] }))} tone="card" />
              </section>
            ))}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
