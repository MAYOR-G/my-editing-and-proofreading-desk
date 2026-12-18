import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/DashboardShell";
import { requireAdmin } from "@/lib/admin-auth";
import { adminNav } from "@/lib/admin-nav";
import { draftBlogPosts } from "@/lib/draft-blog-posts";
import type { BlogRichText } from "@/lib/blog";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata: Metadata = { robots: { index: false, follow: false } };

function DraftText({ content }: { content: BlogRichText }) {
  return <>{content.map((part, index) => typeof part === "string" ? part : (
    <Link key={`${part.href}-${index}`} href={part.href} target={part.external ? "_blank" : undefined} rel={part.external ? "noopener noreferrer" : undefined} className="text-primary underline">{part.text}</Link>
  ))}</>;
}

export default async function BlogDraftPreview({ params }: { params: { slug: string } }) {
  await requireAdmin();
  const draft = draftBlogPosts.find((post) => post.slug === params.slug);
  if (!draft) notFound();

  return (
    <DashboardShell
      eyebrow="Editorial review"
      title={draft.title}
      description="Private draft preview. Verify every claim, citation, example, and image before adding publication dates and publishing."
      nav={adminNav("")}
      primaryActionLabel="Projects"
      primaryActionHref="/admin/projects"
      secondaryActionLabel="Overview"
      secondaryActionHref="/admin"
    >
      <article className="mt-8 max-w-4xl border border-hairline bg-ivory p-6 sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Unpublished · {draft.category}</p>
        <p className="mt-4 text-lg leading-8 text-body">{draft.excerpt}</p>
        {draft.body.map((section) => (
          <section key={section.id} className="mt-10">
            <h2 className="font-display text-3xl text-ink">{section.heading}</h2>
            {section.paragraphs.map((paragraph, index) => <p key={index} className="mt-4 leading-8 text-body"><DraftText content={paragraph} /></p>)}
            {section.bullets && <ul className="mt-4 list-disc space-y-2 pl-6 text-body">{section.bullets.map((item, index) => <li key={index}><DraftText content={item} /></li>)}</ul>}
            {section.numberedSteps && <ol className="mt-4 list-decimal space-y-2 pl-6 text-body">{section.numberedSteps.map((item, index) => <li key={index}><DraftText content={item} /></li>)}</ol>}
            {section.table && <div className="mt-5 overflow-x-auto"><table className="min-w-full border-collapse text-left text-sm"><thead><tr>{section.table.headers.map((heading) => <th key={heading} scope="col" className="border border-hairline bg-paper p-3">{heading}</th>)}</tr></thead><tbody>{section.table.rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex} className="border border-hairline p-3">{cell}</td>)}</tr>)}</tbody></table></div>}
            {section.checklist && <div className="mt-5 border border-hairline bg-paper p-5"><h3 className="font-semibold">{section.checklist.title}</h3><ul className="mt-3 list-disc space-y-2 pl-6">{section.checklist.items.map((item, index) => <li key={index}><DraftText content={item} /></li>)}</ul></div>}
          </section>
        ))}
        <section className="mt-12 border-t border-hairline pt-7">
          <h2 className="font-display text-3xl text-ink">Questions and answers</h2>
          {draft.faq.map((item) => <div key={item.question} className="mt-5"><h3 className="font-semibold">{item.question}</h3><p className="mt-2 text-body">{item.answer}</p></div>)}
        </section>
        <section className="mt-12 border-t border-hairline pt-7">
          <h2 className="font-display text-3xl text-ink">Proposed related pages</h2>
          <ul className="mt-4 list-disc pl-6">{draft.internalLinks.map((item) => <li key={item.href}><Link href={item.href} className="text-primary underline">{item.label}</Link> — {item.description}</li>)}</ul>
        </section>
      </article>
    </DashboardShell>
  );
}
