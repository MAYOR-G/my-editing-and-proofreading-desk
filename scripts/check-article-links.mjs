import { readdirSync, readFileSync } from "node:fs";

const library = new URL("../lib/", import.meta.url);
const files = readdirSync(library).filter((name) => name.endsWith(".ts") && (name.includes("blog") || name.includes("posts")));
const locations = new Map();

for (const file of files) {
  const source = readFileSync(new URL(file, library), "utf8");
  for (const pattern of [/href:\s*"(https?:\/\/[^"\s]+)"/g, /\]\((https?:\/\/[^)\s]+)\)/g]) {
    for (const match of source.matchAll(pattern)) {
      try {
        const url = new URL(match[1]);
        if (!locations.has(url.href)) locations.set(url.href, []);
        locations.get(url.href).push(file);
      } catch { /* Ignore non-URL prose. */ }
    }
  }
}

const urls = [...locations.keys()];
const results = [];
let next = 0;
async function worker() {
  while (next < urls.length) {
    const url = urls[next++];
    try {
      let response = await fetch(url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(8000) });
      if (response.status === 405) response = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(8000) });
      results.push({ url, status: response.status, files: [...new Set(locations.get(url))] });
    } catch (error) {
      results.push({ url, status: "unverified", reason: String(error).slice(0, 100), files: [...new Set(locations.get(url))] });
    }
  }
}
await Promise.all(Array.from({ length: 5 }, () => worker()));
results.sort((a, b) => String(a.status).localeCompare(String(b.status)) || a.url.localeCompare(b.url));
const broken = results.filter((item) => item.status === 404 || item.status === 410);
const uncertain = results.filter((item) => typeof item.status !== "number" || item.status === 403 || item.status === 429 || item.status >= 500);
console.log(`Checked ${urls.length} distinct article URLs: ${broken.length} confirmed 404/410, ${uncertain.length} unverified or blocked.`);
for (const result of [...broken, ...uncertain]) console.log(`${result.status} ${result.url} (${result.files.join(", ")})`);
if (broken.length) process.exitCode = 1;
