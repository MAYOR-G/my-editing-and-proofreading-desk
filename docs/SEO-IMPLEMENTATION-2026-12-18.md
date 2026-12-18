# SEO and publishing implementation — 18 December 2026

## Executive summary

This repository is a Next.js 14 App Router application. Public pages are statically generated where possible; dashboards and API routes are dynamic. Metadata comes from `lib/site.ts`, the sitemap from `app/sitemap.ts`, and robots rules from `app/robots.ts`. Blog posts are typed objects in `lib/blog.ts` and companion files. Pricing is calculated in `lib/pricing.ts`. Admin and customer access is enforced in `middleware.ts` and server-side helpers.

This implementation aligns the homepage canonical with its sitemap URL, redirects three duplicate aliases, gives the machine-readable pricing document an HTTP canonical, adds live canonical regression checks, corrects three 24-hour prices in the rates guide, renders existing inline Markdown safely, adds four editorial article drafts, and improves both dashboard mobile menus. No production deployment or external publication was performed.

## Confirmed canonical issues and decisions

| URL group | Evidence | Decision |
| --- | --- | --- |
| Homepage | `buildPageMetadata` emitted a trailing slash while the sitemap stripped it | `absoluteUrl("/")` now returns the same bare origin as the sitemap and JSON-LD. `/` remains the route requested by browsers. |
| `/services/manuscript-formatting` | Local production server returned 200 with a canonical to `/document-formatting` | Permanent redirect directly to `/document-formatting`, its existing content/canonical target. |
| `/privacy-policy` and `/terms-and-conditions` | Local production server returned 200 with canonicals to `/privacy` and `/terms` | Permanent redirects to those existing preferred pages. |
| `/pricing.md` | Public Markdown pricing specification has a corresponding HTML pricing page | HTTP `Link: <https://www.editandproofread.com/pricing>; rel="canonical"`. The Markdown file remains accessible. |
| UTM and functional parameters | Local regression checks request homepage UTM, sample-edit contact, sample submission, and page-2 UTM variants | Keep the query strings functional and canonicalize each HTML response to the clean version of its own page. Page 2 stays self-canonical. |
| Non-www host | Existing `next.config.js` has a permanent non-www to www redirect | Retained. Production edge behavior still needs verification after deployment. |

The Search Console notification itself has no affected URL examples in this workspace. The fixes above are **confirmed local duplicate or signal issues**, not a claim that they resolve every URL Google classified as “Duplicate without user-selected canonical.” Google may continue to report legitimate duplicate variants after consolidation. Request the actual examples and Google-selected canonicals before attributing the warning to a single cause.

The canonical test checks all 79 sitemap URLs for status, title, H1, description, one absolute canonical, canonical/sitemap agreement, correct host, target status, JSON-LD parseability, private route exclusion, parameter variants, pricing-document header, and legacy redirects. It does not crawl every possible URL or prove how Google will select a canonical.

## Search performance evidence and data needed

The only local Search Console export ends **26 September 2026**. Its latest seven days had **5 clicks / 666 impressions**, versus **6 / 704** in the preceding seven days. Its latest complete 28 days had **19 clicks / 3,795 impressions**, versus **17 / 6,629** in the preceding 28 days. The older period suggests an impression decline without a corresponding click decline; it does not diagnose the newly reported ~1,000 to 700–800 daily impression decline. The export is too old for a current 7-, 28-, 90-day or year-over-year diagnosis. The 90-day window starts during initial low-volume growth, so a previous 90-day comparison is not comparable.

The older page export shows high impressions and very low CTR for `/thesis-editing` (3,897, 0.03%, average position 64.11), the homepage (3,515, 0.14%, position 53.84), and `/blog/thesis-tables-figures-references-checklist` (1,059, 0.28%, position 14.25). These are historical leads for investigation, not evidence to rewrite titles now. The query export has 503 impressions and no clicks for “thesis editing” at average position 63. Ranking, CTR, demand, country mix, and indexing all require current data before assigning a cause.

For follow-up, export Search Console **Performance → Search results** with date, page, query, country, device, and search appearance dimensions for the latest complete 7, 28 and 90 days, preceding matching windows, and 16 months where available. Include unfiltered daily chart exports and branded/non-branded query groups. Export **Page indexing → Duplicate without user-selected canonical** examples and URL Inspection output with user-declared and Google-selected canonicals. Provide Bing Webmaster Tools search performance, index coverage and AI Performance exports, plus approved analytics organic landing-page and conversion reports if available. Do not export customer documents or account credentials.

## Technical SEO, content, AEO, GEO, and structured data

- The 79 URL sitemap, per-route metadata, self-canonical blog pagination, public robots rules, JSON-LD entities, and IndexNow script were already present. Their broad architecture was retained.
- Existing article strings containing `**bold**`, backticks and Markdown citation links now render as safe React text, `<strong>`, `<code>`, and HTTP(S) links. No raw HTML insertion was added.
- Thirteen relevant FAQ answers now offer contextual links to the matching service, pricing calculator, sample-edit request, secure submission, policy, contact page, or comparison guide. New direct answers explain the 10,000-word/48-hour boundary and the free sample edit, while the pricing answer states the $10 minimum, 5% fee and a verified worked example. FAQ JSON-LD is generated from the same visible answer text. Closed accordion links are removed from keyboard tab order.
- A read-only external citation check found two actual 404s: the old CIEP suggested-rates path and a ProQuest author-guide path. They now point to the current [CIEP rate guidance](https://www.ciep.uk/knowledge-hub/resources/suggested-minimum-rates.html) and [ProQuest manuscript preparation PDF](https://about.proquest.com/globalassets/proquest/files/pdf-files/preparing-your-manuscript.pdf). The CIEP sentence was corrected to distinguish its hourly minimums from EFA's broader rate chart. The follow-up check found **zero 404/410 among 48 distinct extracted URLs**; ten were blocked or otherwise unverified and require manual checking.
- The 2027 rates guide's three 24-hour standard editorial rows now state **$0.034 per word / $34 per 1,000 words**, matching the calculator's 1,000-word 24-hour example. The same table's Formatting and Translation examples were corrected against `calculatePrice(1000, service, 1)` and `calculatePrice(3500, service, 14)`, including the 5% fee. The pricing formula and checkout were unchanged.
- `public/pricing.md` now gives the calculator's actual $250 subtotal and $262.50 checkout total for a 10,000-word Academic Editing order at seven days, and states that **more than** 50,000 words need custom review. The pricing regression script checks these statements so future copy changes cannot silently drift from the calculator examples.
- `lib/draft-blog-posts.ts` holds four unpublished drafts with distinct search intent, clear answers, practical checks, source links, FAQs, metadata, and contextual service links. Their proposed URLs are `/blog/double-anonymous-peer-review-manuscript-preparation`, `/blog/dissertation-word-count-rules`, `/blog/journal-submission-cover-letter-template`, and `/blog/shorten-research-abstract-250-words`. They deliberately lack publication and modification dates and are absent from public routes, archives, and the sitemap pending editorial review. Admins can preview each at `/admin/blog-preview/<slug>` using the same slug. Preview pages require the existing admin role, are dynamic, and carry noindex directives.
- Existing organization identity, profile URL settings, JSON-LD and public business claims were preserved. Google Business Profile and Trustpilot URLs are environment-driven and should be supplied only from verified owner URLs. Supporting evidence to collect: actual profile URLs, editorial qualifications and process documents, office records, consented review records, and dated pricing policy.
- The existing `llms.txt`, `llms-full.txt`, `pricing.md`, and IndexNow submission script remain accessible. The IndexNow CLI now rejects private and utility paths, query strings, fragments, trailing-slash variants, and duplicate entries before sending. It still requires explicit URLs; no automatic publishing hook was introduced. No crawler-training preference or private access rule changed. Machine-readable content should be checked against calculator output whenever pricing copy changes.

## Mobile dashboards, security and performance

Both dashboards now use one `MobileDashboardMenu`. It closes after navigation, outside tap, Escape, or a desktop viewport change; locks background scroll while open; scrolls a long menu independently; traps keyboard focus in the open modal; restores toggle focus when explicitly closed; exposes expanded state, a dialog name, and active-page semantics. Desktop sidebars retain their layout. The existing role middleware and server-side admin checks were not changed.

The Markdown renderer avoids HTML injection by building React nodes from a limited inline grammar. This is a defensive improvement, not a complete security audit. The pre-existing build's homepage first-load JavaScript was approximately 301 kB; the post-change build also reports approximately 301 kB. That is a bundle observation, **not** a Core Web Vitals measurement. Older Lighthouse JSON files from October 2026 are not comparable before/after runs. No LCP, INP, CLS or real-user performance improvement is claimed.

## Publishing procedure

1. Confirm a draft's audience and search intent against the current Search Console query/page export and the existing `SEO_KEYWORD_MAP.md`; avoid duplicating a guide already ranking well.
2. Review every source URL and claim, examples, dates, service scope, pricing, image and alt text. Check journal and university rules at publication time. Obtain a real human reviewer and record the review; never label an AI-assisted draft “100% human-authored” or “human-verified” before that happens.
3. Add reviewed content to the existing `BlogPost` collection with accurate `datePublished` and `dateUpdated`. Ensure the article template's editorial claims accurately describe the reviewed work. Then add contextual incoming links from relevant existing guides or service pages.
4. Build and run `npm run test:seo` against the local production server. Confirm the URL appears in the blog archive, sitemap and JSON-LD with the intended canonical and date. Use the existing `npm run indexnow -- <canonical-url>` only for a genuinely published or substantially changed public URL after deployment.
5. After deployment, inspect the new URL in Search Console, submit the sitemap if needed, and monitor indexing, queries, clicks, CTR and conversions. Update `dateUpdated` only for substantive changes.

## Test results and limits

- `npm run build`: passed after the code changes.
- `npx tsc --noEmit`: passed after the build; an earlier simultaneous run failed because Next.js was regenerating `.next/types` during that run.
- `npm run test:pricing`: passed seven owner-supplied Editing subtotal examples, 5% fee math, $10 minimum, 50,000/50,001 boundaries and turnaround restrictions.
- An invalid `/dashboard/overview` IndexNow submission was rejected locally before any network request.
- `npm run test:seo`: passed against the local production server for 79 sitemap URLs, variant checks, redirects, and an unauthenticated admin draft-preview redirect after the fix.
- The extended SEO test followed **79 distinct public internal-link targets** from sitemap pages; none returned an error status in the local production build.
- `npm run test:article-links`: after the citation fixes, reported zero 404/410 among 48 distinct extracted article URLs; ten remain unverified or blocked. The checker uses HEAD with GET fallback for 405 and does not treat a 403 as proof of a broken link.
- `npm run lint`: blocked by the repository's existing unconfigured interactive Next.js ESLint setup. No lint result is claimed.
- Authenticated dashboard interaction, keyboard, 320–1024 px screenshots, Safari/Chrome device testing, production redirects, external links, broken citations, payment fixtures, and repeatable performance runs remain unverified. Do not treat the build as a substitute for those checks.

## Post-deployment Search Console validation

1. Verify production redirects for HTTP→HTTPS, non-www→www, the three alias URLs, trailing slashes, and any examples from the duplicate report. Check one-hop targets and query preservation where needed.
2. Fetch `/`, `/contact?type=sample-edit`, `/submit?sample=true`, `/blog/page/2`, `/pricing.md`, `/robots.txt`, and `/sitemap.xml`; compare status, canonical, robots signal and sitemap URL.
3. In URL Inspection, compare user-declared and Google-selected canonicals for each affected example. Use Live Test after deploying, then request recrawl for representative corrected URLs. Google may take days or weeks to reprocess them.
4. Recheck Page indexing duplicate groups weekly. A falling count alone does not prove traffic recovery; compare landing-page clicks, impressions, CTR and average position over matched complete periods.

## 30/60/90-day measurement plan

| When | Actions | Evidence of progress |
| --- | --- | --- |
| 30 days | Export fresh GSC/Bing baseline; validate duplicate examples and sitemap; complete human review of four drafts; inspect high-impression pages and conversion event coverage. | Canonical clusters, indexed URLs, query/page/device groups, organic leads. |
| 60 days | Publish approved drafts through the existing workflow; add selective internal links; repair verified broken citations; run repeatable mobile performance tests and usability checks. | New-page indexing, target-query visibility, CTR, mobile LCP/INP/CLS, sample requests. |
| 90 days | Compare matched periods and year-over-year where available; revise only pages supported by query evidence; evaluate qualified leads and revenue from approved analytics. | Organic clicks, commercial-query positions, indexed URLs, lead and order conversion rates. |

No ranking or citation outcome is guaranteed.

## Work requiring owner approval or further evidence

- Publish the four drafts only after human editorial review and source checks. Their article template currently displays strong human-review claims, so publishing unreviewed drafts would misrepresent the process.
- Supply current Search Console/Bing/analytics exports to diagnose the recent decline, and affected canonical examples to distinguish confirmed fixes from preventive coverage.
- Provide verified Google Business Profile and Trustpilot profile URLs before adding `sameAs` links.
- Approve any external outreach, major production deployment, pricing or billing change, and any substantial change to established URL structure beyond the duplicate aliases already canonicalized.
- Review the remaining content and service copy for unsupported arithmetic, blocked citation destinations, and article-source quality before a broad refresh. The current patch does not claim to have completed the full content or backlink audit.

## Files in this change

| Area | Files |
| --- | --- |
| Canonicals and redirects | `lib/site.ts`, `app/sitemap.ts`, `next.config.js`, `scripts/seo-regression.mjs`, `scripts/submit-indexnow.mjs` |
| Pricing and article rendering | `lib/blog-2027-seo-geo-posts-part1.ts`, `lib/blog-2027-seo-geo-posts-part2.ts`, `lib/content.ts`, `app/blog/[slug]/page.tsx`, `app/faq/page.tsx`, `components/AnimatedAccordion.tsx`, `public/pricing.md`, `scripts/pricing-regression.mjs`, `scripts/check-article-links.mjs`, `package.json` |
| Mobile dashboards | `components/MobileDashboardMenu.tsx`, `components/DashboardShell.tsx`, `app/dashboard/layout.tsx` |
| Editorial and research | `lib/draft-blog-posts.ts`, `app/admin/blog-preview/[slug]/page.tsx`, `SEO_KEYWORD_MAP.md`, `docs/SEO-IMPLEMENTATION-2026-12-18.md`, `docs/BACKLINK-OPPORTUNITIES-2026-12-18.md` |

The workspace also contains a pre-existing `.DS_Store` change unrelated to this implementation.

## Official guidance used

- [Google canonicalization guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google canonical troubleshooting](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting)
- [Google generative AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [IndexNow documentation](https://www.indexnow.org/documentation)
- [Microsoft Document Inspector](https://support.microsoft.com/en-us/office/collab-files/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks)
