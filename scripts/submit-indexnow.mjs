const host = "www.editandproofread.com";
const siteOrigin = `https://${host}`;
const key = process.env.INDEXNOW_KEY?.trim();
const rawUrls = process.argv.slice(2);
const excludedPaths = ["/admin", "/api", "/auth", "/dashboard", "/login", "/signup", "/forgot-password", "/reset-password", "/indexnow-key"];
const utilityPaths = new Set(["/robots.txt", "/sitemap.xml", "/llms.txt", "/llms-full.txt", "/pricing.md"]);

if (!key || !/^[A-Za-z0-9-]{8,128}$/.test(key)) {
  console.error("Set a valid INDEXNOW_KEY before submitting URLs.");
  process.exit(1);
}

if (rawUrls.length === 0) {
  console.error("Pass one or more changed production URLs explicitly. This script does not submit the entire sitemap by default.");
  process.exit(1);
}

const urlList = [...new Set(rawUrls.map((value) => new URL(value, siteOrigin)).filter((url) =>
  url.protocol === "https:" &&
  url.hostname === host &&
  !url.search &&
  !url.hash &&
  (url.pathname === "/" || !url.pathname.endsWith("/")) &&
  !excludedPaths.some((path) => url.pathname === path || url.pathname.startsWith(`${path}/`)) &&
  !utilityPaths.has(url.pathname)
).map((url) => url.href))];
if (urlList.length !== rawUrls.length) {
  console.error(`Every URL must be a unique public HTML URL on ${siteOrigin}, without query parameters or fragments.`);
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${siteOrigin}/indexnow-key`,
    urlList,
  }),
});

if (!response.ok && response.status !== 202) {
  console.error(`IndexNow submission failed with HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
  process.exit(1);
}

console.log(`IndexNow accepted ${urlList.length} explicit URL${urlList.length === 1 ? "" : "s"} with HTTP ${response.status}.`);
