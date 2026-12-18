const baseUrl = (process.env.SEO_TEST_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const productionOrigin = "https://www.editandproofread.com";
const requiredNewPaths = [
  "/blog/2027-university-journal-ai-disclosure-policies",
  "/blog/academic-editing-proofreading-rates-2027",
  "/blog/best-ai-proofreading-tools-vs-human-editors-2027",
  "/blog/2027-thesis-dissertation-submission-checklist",
  "/blog/2027-academic-cv-industry-resume-proofreading-standards",
];
const forbiddenSitemapPrefixes = ["/admin", "/api", "/auth", "/dashboard", "/login", "/signup", "/indexnow-key"];
const errors = [];
const internalLinks = new Set();

function countMatches(value, pattern) {
  return [...value.matchAll(pattern)].length;
}

function extractSitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

async function fetchText(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, { redirect: "manual", ...options });
  return { response, text: await response.text() };
}

const robots = await fetchText("/robots.txt");
if (robots.response.status !== 200) errors.push(`robots.txt returned ${robots.response.status}`);
if (!robots.text.includes(`${productionOrigin}/sitemap.xml`)) errors.push("robots.txt does not advertise the canonical sitemap URL");

const sitemap = await fetchText("/sitemap.xml");
if (sitemap.response.status !== 200) errors.push(`sitemap.xml returned ${sitemap.response.status}`);
const sitemapUrls = extractSitemapUrls(sitemap.text);
if (sitemapUrls.length === 0) errors.push("sitemap.xml contains no URLs");
if (new Set(sitemapUrls).size !== sitemapUrls.length) errors.push("sitemap.xml contains duplicate URLs");
if (sitemap.text.includes("<priority>") || sitemap.text.includes("<changefreq>")) errors.push("sitemap contains priority/changefreq values that should be omitted");

for (const path of requiredNewPaths) {
  if (!sitemapUrls.includes(`${productionOrigin}${path}`)) errors.push(`${path} is missing from sitemap.xml`);
}

for (const sitemapUrl of sitemapUrls) {
  const url = new URL(sitemapUrl);
  if (url.origin !== productionOrigin) errors.push(`non-canonical sitemap origin: ${sitemapUrl}`);
  if (forbiddenSitemapPrefixes.some((prefix) => url.pathname.startsWith(prefix))) errors.push(`private route in sitemap: ${url.pathname}`);

  const page = await fetchText(`${url.pathname}${url.search}`);
  if (page.response.status !== 200) {
    errors.push(`${url.pathname} returned ${page.response.status} instead of 200`);
    continue;
  }

  const titleCount = countMatches(page.text, /<title(?:\s[^>]*)?>[\s\S]*?<\/title>/gi);
  const h1Count = countMatches(page.text, /<h1(?:\s[^>]*)?>/gi);
  const canonicalMatches = [...page.text.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/gi)];
  const descriptionCount = countMatches(page.text, /<meta[^>]+name=["']description["'][^>]*>/gi);
  for (const match of page.text.matchAll(/<a\b[^>]*\bhref=["'](\/[^"'#]+)["']/gi)) {
    const href = match[1].replace(/&amp;/g, "&");
    const path = new URL(href, baseUrl).pathname;
    if (!/[.][a-z0-9]+$/i.test(path) && !["/_next", "/api", "/admin", "/dashboard", "/auth"].some((prefix) => path.startsWith(prefix))) internalLinks.add(path);
  }

  if (titleCount !== 1) errors.push(`${url.pathname} has ${titleCount} title elements`);
  if (h1Count !== 1) errors.push(`${url.pathname} has ${h1Count} H1 elements`);
  if (canonicalMatches.length !== 1) errors.push(`${url.pathname} has ${canonicalMatches.length} canonical links`);
  if (descriptionCount !== 1) errors.push(`${url.pathname} has ${descriptionCount} meta descriptions`);
  if (canonicalMatches[0]?.[1] !== sitemapUrl) errors.push(`${url.pathname} canonical ${canonicalMatches[0]?.[1] || "missing"} does not match sitemap URL ${sitemapUrl}`);
  if (url.pathname !== "/" && canonicalMatches[0]?.[1] === productionOrigin) errors.push(`${url.pathname} accidentally points to the homepage`);
  if (canonicalMatches[0]?.[1]) {
    const target = new URL(canonicalMatches[0][1]);
    if (target.origin !== productionOrigin) errors.push(`${url.pathname} has an incorrect canonical host`);
    const canonicalResponse = await fetch(`${baseUrl}${target.pathname}${target.search}`, { redirect: "manual", method: "HEAD" });
    if (canonicalResponse.status !== 200) errors.push(`${url.pathname} canonical target returned ${canonicalResponse.status}`);
  }

  for (const match of page.text.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(match[1].replace(/&quot;/g, '"'));
    } catch {
      errors.push(`${url.pathname} contains invalid JSON-LD`);
    }
  }
}

for (const path of internalLinks) {
  const result = await fetch(`${baseUrl}${path}`, { method: "HEAD", redirect: "manual" });
  if (result.status >= 400) errors.push(`public internal link ${path} returned ${result.status}`);
}

for (const [variant, canonical] of [
  ["/?utm_source=regression", productionOrigin],
  ["/contact?type=sample-edit&utm_source=regression", `${productionOrigin}/contact`],
  ["/submit?sample=true", `${productionOrigin}/submit`],
  ["/blog/page/2?utm_campaign=regression", `${productionOrigin}/blog/page/2`],
]) {
  const page = await fetchText(variant);
  if (page.response.status !== 200) errors.push(`${variant} returned ${page.response.status}`);
  const canonicalMatches = [...page.text.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/gi)];
  if (canonicalMatches.length !== 1 || canonicalMatches[0][1] !== canonical) errors.push(`${variant} has incorrect canonical`);
}

const pricingDocument = await fetchText("/pricing.md");
if (pricingDocument.response.status !== 200) errors.push("/pricing.md is unavailable");
if (!pricingDocument.response.headers.get("link")?.includes(`<${productionOrigin}/pricing>; rel="canonical"`)) errors.push("/pricing.md has no HTTP canonical to /pricing");

const privateDraft = await fetchText("/admin/blog-preview/double-anonymous-peer-review-manuscript-preparation");
if (![307, 308].includes(privateDraft.response.status) || !privateDraft.response.headers.get("location")?.includes("/admin/login")) {
  errors.push("unauthed users can access an editorial draft preview");
}

const blog = await fetchText("/blog");
for (const path of requiredNewPaths) {
  if (!blog.text.includes(`href=\"${path}\"`)) errors.push(`blog index does not contain a crawlable link to ${path}`);
}

for (const [legacy, destination] of [
  ["/services/manuscript-formatting", "/document-formatting"],
  ["/privacy-policy", "/privacy"],
  ["/terms-and-conditions", "/terms"],
]) {
  const result = await fetchText(legacy);
  if (![301, 308].includes(result.response.status)) errors.push(`${legacy} returned ${result.response.status}, expected permanent redirect`);
  const location = result.response.headers.get("location");
  if (!location || !location.endsWith(destination)) errors.push(`${legacy} has missing or incorrect Location header: ${location}`);
}

if (errors.length > 0) {
  console.error(`SEO regression checks failed (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

console.log(`SEO regression checks passed for ${sitemapUrls.length} sitemap URLs and ${internalLinks.size} public internal-link targets, plus robots.txt, JSON-LD, canonical variants, and permanent redirects.`);
