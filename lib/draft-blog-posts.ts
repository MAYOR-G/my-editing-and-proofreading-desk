import type { BlogPost } from "@/lib/blog";

// Editorial queue. These are intentionally excluded from blogPosts, routes, and the sitemap.
// A human editor must confirm citations, examples, image choice, and publication dates before adding them.
export type BlogDraft = Omit<BlogPost, "datePublished" | "dateUpdated">;

const author = "My Editing and Proofreading Desk";
const image = "/images/blog/editing-vs-proofreading-hero-v2.png";

export const draftBlogPosts: BlogDraft[] = [
  {
    title: "How to Prepare a Manuscript for Double-Anonymized Peer Review",
    slug: "double-anonymous-peer-review-manuscript-preparation",
    excerpt: "A file-by-file checklist for removing identifying details before double-anonymized journal review, without losing the records authors need.",
    category: "Journal manuscript preparation",
    author,
    readingTime: "8 min read",
    metaTitle: "Double-Anonymized Peer Review: Manuscript Checklist",
    metaDescription: "Prepare an anonymous manuscript for peer review: title page, self-citations, Word properties, comments, supplementary files, and final checks.",
    heroImage: image,
    heroImageAlt: "Editor reviewing an anonymized manuscript and separate title page",
    body: [
      {
        id: "quick-answer", heading: "The short answer",
        paragraphs: [["For double-anonymized review, create a reviewer-facing manuscript that does not reveal author identity and keep author details in the separate files or submission fields the journal requests. Check the text, file properties, comments, figures, and supplementary materials. The journal's own instructions take precedence because review models and file requirements vary."], ["This is a submission preparation task, not a request to erase the research record. Keep an untouched master copy with authorship and editing history before making a clean review copy."]],
      },
      {
        id: "submission-files", heading: "Separate the files by audience",
        paragraphs: [["Read the journal's guide for authors and list every file reviewers can see. Many journals request a title page with names, affiliations, corresponding author details, and acknowledgments, plus a separate anonymized manuscript. Do not assume that uploading a title page automatically hides author names embedded elsewhere."], ["Cambridge University Press advises authors to check supplementary files as well as the manuscript. Its ", { text: "anonymization guidance", href: "https://www.cambridge.org/core/services/authors/anonymising-your-manuscript", external: true }, " explains the kinds of information that may identify an author."]],
        checklist: { title: "Reviewer-facing file inventory", items: [["Main manuscript, including title, running head, acknowledgments, ethics and funding statements."], ["Figures, tables, supplementary data, reporting checklists, response letters, and filenames."], ["PDF output and the document properties of each uploaded file."]] },
      },
      {
        id: "text-clues", heading: "Find identity clues in the text",
        paragraphs: [["Search for author names, initials, affiliations, department names, laboratory names, grant numbers, repository links, ethics board identifiers, and phrases such as ‘our previous study’. A self-citation is not automatically disallowed; the problem is language that makes authorship obvious. Follow the journal's prescribed treatment, and keep essential citations when removing them would distort the scholarship."], ["If a research site or ethics statement inherently identifies the team, do not fabricate a replacement. Ask the editorial office how to handle it. Sage's ", { text: "double-anonymized manuscript guidance", href: "https://www.sagepub.com/journals/information-for-authors/preparing-your-manuscript/manuscript-preparation-for-double-anonymized-journals", external: true }, " discusses such declarations and data-sharing constraints."]],
      },
      {
        id: "word-metadata", heading: "Inspect Word properties, comments, and revisions",
        paragraphs: [["Names can survive in file properties, tracked changes, and comments even after the visible title page is removed. Work on a copy. In Word, open File → Info → Check for Issues → Inspect Document, review the findings, and remove identifying data from the review copy. Microsoft warns that some removal cannot be undone; its ", { text: "Document Inspector instructions", href: "https://support.microsoft.com/en-us/office/collab-files/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks", external: true }, " explain the process."], ["Resolve all editorial comments and accept or reject changes in the clean submission copy only after author approval. Then export the exact file type required by the journal and inspect its properties again. Keep the marked-up working copy privately for your records."]],
      },
      {
        id: "final-check", heading: "Run a final submission check",
        numberedSteps: [["Confirm the journal actually uses double-anonymized review for this article type."], ["Save the named title page and anonymous manuscript as distinct files with neutral filenames."], ["Search each reviewer-facing file for identifying text and inspect properties, comments, and revisions."], ["Open the generated PDF or submission preview as a reviewer would see it."], ["Have a second person check the package against the journal's current author instructions."]],
        paragraphs: [["A human editor can help with language and a separate ", { text: "manuscript editing", href: "/manuscript-editing" }, " pass, while ", { text: "academic proofreading", href: "/academic-proofreading" }, " and ", { text: "document formatting", href: "/document-formatting" }, " can support the final file. Tell the editor your journal's anonymity rules before work begins."]],
      },
    ],
    faq: [
      { question: "Should I delete every self-citation?", answer: "No. Keep scholarly citations needed for the argument and follow the journal's instructions for wording that reveals authorship." },
      { question: "Can Track Changes identify an author?", answer: "Yes. Reviewer-facing Word files may expose names through tracked changes, comments, or document properties. Inspect a copy before submission." },
    ],
    internalLinks: [
      { href: "/manuscript-editing", label: "Manuscript editing", description: "Human review for journal manuscripts." },
      { href: "/academic-proofreading", label: "Academic proofreading", description: "A final language check before submission." },
      { href: "/document-formatting", label: "Document formatting", description: "Prepare files to a journal's instructions." },
    ],
  },
  {
    title: "What Counts Toward a Dissertation Word Count?",
    slug: "dissertation-word-count-rules",
    excerpt: "How to check whether references, footnotes, tables, abstracts, and appendices count toward your dissertation limit.",
    category: "Dissertation planning",
    author,
    readingTime: "7 min read",
    metaTitle: "Dissertation Word Count Rules: What Counts?",
    metaDescription: "Understand dissertation word-count rules for references, footnotes, tables, abstracts, and appendices, plus how editing quotes may differ.",
    heroImage: image,
    heroImageAlt: "Dissertation draft with sections marked for a word-count check",
    body: [
      {
        id: "quick-answer", heading: "There is no universal dissertation word-count rule",
        paragraphs: [["Your university, department, course, and submission year determine what counts. A bibliography may be excluded while footnotes count; another course may treat appendices differently. Find your current handbook before trimming a draft, and ask your supervisor or graduate office about ambiguous sections in writing."], ["For example, one Oxford mathematics dissertation guide includes footnotes and appendices but excludes its bibliography and some other elements. An Oxford archaeology guide describes a different set of exclusions. These are examples of variation, not rules for your dissertation: see the ", { text: "mathematics guide", href: "https://www.maths.ox.ac.uk/system/files/attachments/Dissertation_Guidenotes_2025-26.pdf", external: true }, " and ", { text: "archaeology guidance", href: "https://www.arch.ox.ac.uk/yellow-book-2025-26", external: true }, "."]],
      },
      {
        id: "categories", heading: "Check each category separately",
        paragraphs: [["Build a two-column list headed ‘included’ and ‘excluded’ from your course handbook. Record the rule and page number for the abstract, acknowledgments, table of contents, main text, in-text citations, block quotations, footnotes, endnotes, table text, figure captions, references, bibliography, and appendices. Do not infer the treatment of captions from the treatment of tables."], ["A 2026–27 Oxford computer science handbook explicitly excludes appendices in one course's dissertation count. That illustrates why an older or neighboring department's policy is unsafe to reuse; consult the ", { text: "current course handbook", href: "https://www.cs.ox.ac.uk/files/15305/MSc%20Handbook%2026-27%20V1.1.pdf", external: true }, " for the relevant programme."]],
        table: { headers: ["Section", "Question for your handbook"], rows: [["Footnotes and endnotes", "Are explanatory notes counted, and are reference-only notes treated differently?"], ["Tables and figures", "Do cell text, captions, and legends count separately?"], ["References", "Are in-text citations and the final bibliography treated differently?"], ["Appendices", "Are they excluded, capped, or counted when they contain essential argument?"]] },
      },
      {
        id: "counting", heading: "Count a working draft without losing track",
        paragraphs: [["Save a copy, then count the main text and each uncertain section separately in the same software and file format you will submit. Record the software result, any permitted exclusions, and the final declaration. A Word count can differ from a PDF or LaTeX tool because of field codes, equations, tables, and hyphenation. If your programme specifies a method, use it."], ["Example: a draft has 9,200 main-text words, 400 words of footnotes, 1,100 references, and 700 appendix words. If the handbook includes footnotes but excludes the last two categories, the declared count is 9,600. If it includes the appendix too, it is 10,300. The arithmetic is simple; the policy decision is what matters."]],
      },
      {
        id: "service-count", heading: "University limits and editing quotes are different counts",
        paragraphs: [["A university's declared limit controls submission eligibility. An editing-service word count estimates the material actually reviewed and may include sections your university excludes. When requesting ", { text: "dissertation proofreading", href: "/dissertation-proofreading" }, " or ", { text: "thesis editing", href: "/thesis-editing" }, ", specify the exact files and sections to edit. The ", { text: "pricing calculator", href: "/pricing" }, " uses the selected document word count for its estimate; documents above 50,000 words require custom review."],
          ["Keep a small margin below your institutional limit. Late changes to headings, citations, and captions can alter the declared total. Recount the final submitted file, not only the editor's returned draft."]],
      },
    ],
    faq: [
      { question: "Do references count toward a dissertation word limit?", answer: "Often a bibliography is excluded, but course policies differ. Check the current handbook's treatment of in-text citations and the final reference list separately." },
      { question: "Does a proofreading quote use the university's declared word count?", answer: "Not necessarily. The quote should reflect the document sections you ask the editor to review, which may differ from the university's submission count." },
    ],
    internalLinks: [
      { href: "/dissertation-proofreading", label: "Dissertation proofreading", description: "Final review for a dissertation." },
      { href: "/thesis-editing", label: "Thesis editing", description: "Human language and structure support." },
      { href: "/pricing", label: "Pricing calculator", description: "Estimate the sections you want edited." },
    ],
  },
  {
    title: "How to Write a Journal Submission Cover Letter, With Template",
    slug: "journal-submission-cover-letter-template",
    excerpt: "A practical cover letter structure and reusable example for sending a research manuscript to a journal editor.",
    category: "Journal submission",
    author,
    readingTime: "8 min read",
    metaTitle: "Journal Submission Cover Letter: Template & Example",
    metaDescription: "Write a journal cover letter with a clear research contribution, journal fit, required declarations, and an adaptable example.",
    heroImage: image,
    heroImageAlt: "Journal submission cover letter beside a research manuscript",
    body: [
      {
        id: "quick-answer", heading: "What a journal cover letter should do",
        paragraphs: [["A journal cover letter tells the editor what you are submitting, why the finding matters, and why it fits that journal. It is a concise editorial pitch, not a repeat of the abstract. Follow the target journal's current author instructions: some require declarations in the letter, while others collect them in separate submission fields."], ["Elsevier's ", { text: "editor's cover-letter advice", href: "https://www.elsevier.com/en-gb/connect/dear-editor-we-enclose-our-paper-for-your-kind-consideration", external: true }, " emphasizes explaining the manuscript's contribution and journal fit. Read the chosen journal's guide for authors before using any template."]],
      },
      {
        id: "structure", heading: "A reliable four-part structure",
        numberedSteps: [["Address the editor and name the manuscript title and article type."], ["State the research question, design or material, and most important finding in plain language."], ["Explain the contribution and why this journal's readers would care."], ["Add only the declarations the journal requests, then sign as the corresponding author."]],
        paragraphs: [["Keep the claims proportional to the evidence. ‘First ever’ and ‘definitive’ need proof. A more useful sentence identifies the precise gap your study addresses. Do not invent significance or imply the journal has endorsed the work."]],
      },
      {
        id: "example", heading: "An editable example",
        paragraphs: [["Dear Editor, Please consider our manuscript, ‘[Title],’ as a [article type] for [Journal]. We examined [question] using [design or material] and found [specific result with its necessary qualification]. This matters because [the reader-facing consequence], extending [brief description of prior work] by [your actual contribution]."], ["The manuscript fits [Journal] because [specific topic, audience, or article scope from its author guidance]. [Insert journal-required statements about originality, exclusive submission, author approval, conflicts, ethics, data availability, or preprints here; omit statements the authors cannot verify.] Thank you for considering the manuscript. Sincerely, [Corresponding author and contact details]."], ["The bracketed text is a template, not a sample factual study. Replace every field with author-confirmed information before submission."]],
      },
      {
        id: "declarations", heading: "Check declarations against the submission portal",
        paragraphs: [["Many journals ask whether the work is original, submitted elsewhere, approved by all authors, or subject to conflicts of interest. Do not paste standard statements without checking them. A preprint, conference paper, related manuscript, or reused data may need disclosure under the journal's policy. Elsevier's ", { text: "submission checklist", href: "https://scientific-publishing.webshop.elsevier.com/manuscript-review/submitting-your-manuscript-to-journals-checklist/", external: true }, " is a useful prompt, but the target journal is the authority."], ["Before sending, compare the letter with the abstract and manuscript. Numbers, study design, sample, and conclusions should match. Remove generic praise of the journal and any promise the research cannot support."]],
      },
      {
        id: "final-check", heading: "Final check before uploading",
        checklist: { title: "Cover-letter review", items: [["Correct journal, editor, manuscript title, and article type."], ["Contribution and fit are specific and evidence-based."], ["All required declarations are author-confirmed and match the portal."], ["No confidential reviewer information or unsupported superlatives."]] },
        paragraphs: [["If the manuscript still needs language work, review ", { text: "manuscript editing", href: "/manuscript-editing" }, ", ", { text: "academic proofreading", href: "/academic-proofreading" }, ", or a ", { text: "human sample edit", href: "/contact?type=sample-edit" }, " before submitting the package."]],
      },
    ],
    faq: [
      { question: "Should I copy my abstract into the cover letter?", answer: "No. Summarize the central result and explain its contribution and journal fit in fewer, more editorially useful sentences." },
      { question: "Should I declare conflicts of interest in the letter?", answer: "Follow the target journal's instructions. Some journals request a declaration in the letter; others collect it in the submission system or manuscript." },
    ],
    internalLinks: [
      { href: "/manuscript-editing", label: "Manuscript editing", description: "Human editing before journal submission." },
      { href: "/academic-proofreading", label: "Academic proofreading", description: "A final language check." },
      { href: "/contact?type=sample-edit", label: "Free sample edit", description: "Ask about a human sample review." },
    ],
  },
  {
    title: "How to Shorten a Research Abstract to 250 Words",
    slug: "shorten-research-abstract-250-words",
    excerpt: "A step-by-step way to cut an abstract while preserving the research question, method, main finding, and necessary qualification.",
    category: "Research writing",
    author,
    readingTime: "7 min read",
    metaTitle: "Shorten a Research Abstract to 250 Words",
    metaDescription: "Reduce an abstract to 250 words without losing findings: prioritize the question, method, result, and qualification, with a before-and-after example.",
    heroImage: image,
    heroImageAlt: "Research abstract with concise edits marked on a draft",
    body: [
      {
        id: "quick-answer", heading: "Cut repetition before you cut evidence",
        paragraphs: [["To shorten an abstract, retain the research question, the minimum method detail needed to interpret the result, the main finding, and the conclusion the data actually support. Remove long background, repeated aims, procedural detail, and broad claims first. Check the target journal's exact word limit and whether headings count before editing."], ["APA's ", { text: "abstract guide", href: "https://apastyle.apa.org/instructional-aids/abstract-keywords-guide.pdf", external: true }, " describes a 250-word limit for its example format while noting that journals and instructors may require something different. A structured abstract may also assign words to headings or sections."]],
      },
      {
        id: "content-budget", heading: "Give each sentence a job",
        paragraphs: [["Draft a one-sentence problem or aim, one or two sentences for study design and sample, two for primary results, and one for the conclusion or implication. This is a planning device, not a universal formula. A qualitative study may need context and analytic approach; a trial may need intervention, comparator, outcome, and uncertainty. Reporting standards and journal instructions determine what cannot be omitted."], ["APA's ", { text: "journal article reporting standards", href: "https://apastyle.apa.org/jars/", external: true }, " help identify essential method and result details for different study designs. Never remove a sample size, comparison, confidence interval, or limitation if its absence would make the result misleading."]],
      },
      {
        id: "cutting", heading: "A practical reduction pass",
        numberedSteps: [["Mark each sentence as context, aim, method, result, or implication."], ["Delete context already clear from the title and move detailed literature review to the introduction."], ["Keep the primary outcome; move secondary results to the paper unless the journal requires them in the abstract."], ["Replace long phrases with shorter precise ones, without changing the claim."], ["Check every number, qualifier, abbreviation, and conclusion against the manuscript."], ["Recount the exact final text using the journal's counting rule."]],
        paragraphs: [["Do not compress by stripping uncertainty. ‘The treatment improved survival’ is not an acceptable shortcut when the study only observed an association or when the interval includes no effect."]],
      },
      {
        id: "example", heading: "Before and after: a fictional editing example",
        paragraphs: [["Before: ‘In recent years there has been increasing interest in whether a weekly writing group might possibly be associated with improvements in doctoral students' reported writing confidence. In our exploratory survey of 48 volunteers, confidence scores were higher after eight weeks, although the survey did not include a comparison group and cannot establish causation.’"], ["After: ‘In an exploratory survey of 48 doctoral volunteers, self-reported writing confidence increased after eight weeks of a weekly writing group. Without a comparison group, the change cannot be attributed to the group.’"], ["Both versions describe fictional data. The shorter version retains the sample, observation, timing, and limitation. An editor should verify the exact measure and result before using such language in a real abstract."]],
      },
      {
        id: "final-check", heading: "Protect meaning in the final pass",
        checklist: { title: "Abstract accuracy check", items: [["The objective, study design, sample, primary result, and conclusion match the paper."], ["Numbers, units, effect direction, and uncertainty remain intact."], ["The conclusion does not overstate causation or generalizability."], ["The journal's structured headings and word-count rules are met."]] },
        paragraphs: [["For a second language pass, compare ", { text: "professional editing", href: "/editing-services" }, " and ", { text: "manuscript editing", href: "/manuscript-editing" }, ". You can also ", { text: "request a human sample edit", href: "/contact?type=sample-edit" }, " to see how the desk handles concise scientific meaning."]],
      },
    ],
    faq: [
      { question: "Is every journal abstract limited to 250 words?", answer: "No. Limits and structured-heading rules vary by journal and article type. Check the current author instructions." },
      { question: "What should I avoid cutting?", answer: "Keep the information needed to interpret the main result, including essential method details, numbers, and qualifications." },
    ],
    internalLinks: [
      { href: "/editing-services", label: "Professional editing", description: "Clearer research writing." },
      { href: "/manuscript-editing", label: "Manuscript editing", description: "Human review for journal articles." },
      { href: "/contact?type=sample-edit", label: "Sample edit", description: "See an example of a human language edit." },
    ],
  },
];
