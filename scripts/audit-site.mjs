#!/usr/bin/env node

const baseUrl = process.argv[2] ?? "http://localhost:3000";
const base = new URL(baseUrl);
const concurrency = 6;

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–");
}

function stripTags(value) {
  return decodeEntities(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function attrs(tag) {
  const result = {};
  for (const match of tag.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    result[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
  }
  return result;
}

function normalizeInternal(href, pageUrl) {
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return null;
  let url;
  try {
    url = new URL(href, pageUrl);
  } catch {
    return null;
  }
  const equivalentHosts = new Set([base.host, base.host.replace(/^www\./, ""), `www.${base.host.replace(/^www\./, "")}`, "moviesmarvel.com", "www.moviesmarvel.com", "moviesmarvel-liard.vercel.app"]);
  if (!equivalentHosts.has(url.host)) return null;
  url.host = base.host;
  url.protocol = base.protocol;
  return url;
}

async function fetchText(url) {
  const response = await fetch(url, { redirect: "follow" });
  return { response, text: await response.text(), finalUrl: response.url };
}

async function mapLimit(items, worker) {
  const results = new Array(items.length);
  let index = 0;
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (index < items.length) {
      const current = index++;
      results[current] = await worker(items[current], current);
    }
  }));
  return results;
}

const sitemapUrl = new URL("/sitemap.xml", base).toString();
const sitemap = await fetchText(sitemapUrl);
if (!sitemap.response.ok) throw new Error(`Could not fetch sitemap: ${sitemap.response.status}`);
const pageUrls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
  const url = new URL(decodeEntities(match[1]));
  url.protocol = base.protocol;
  url.host = base.host;
  return url.toString();
});

const pageResults = await mapLimit(pageUrls, async (url) => {
  try {
    const { response, text, finalUrl } = await fetchText(url);
    const title = stripTags(text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
    const description = attrs(text.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0] ?? "").content ?? "";
    const canonicalTag = text.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)?.[0] ?? "";
    const canonical = attrs(canonicalTag).href ?? "";
    const h1s = [...text.matchAll(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/gi)].map((match) => stripTags(match[1]));
    const links = [];
    for (const match of text.matchAll(/<a(?:\s[^>]*)?>/gi)) {
      const attributes = attrs(match[0]);
      const normalized = normalizeInternal(attributes.href, finalUrl);
      if (normalized) links.push({ href: attributes.href, url: normalized.toString(), text: stripTags((text.slice(match.index, match.index + 1200).match(/<a(?:\s[^>]*)?>([\s\S]*?)<\/a>/i)?.[1]) ?? "") });
    }
    const images = [];
    for (const match of text.matchAll(/<img(?:\s[^>]*)?>/gi)) {
      const attributes = attrs(match[0]);
      const normalized = normalizeInternal(attributes.src, finalUrl);
      if (normalized) images.push({ src: attributes.src, url: normalized.toString(), alt: attributes.alt ?? null });
    }
    const ids = new Set([...text.matchAll(/\sid=["']([^"']+)["']/gi)].map((match) => decodeEntities(match[1])));
    return { url, finalUrl, status: response.status, title, description, canonical, h1s, links, images, ids, error: null };
  } catch (error) {
    return { url, finalUrl: url, status: 0, title: "", description: "", canonical: "", h1s: [], links: [], images: [], ids: new Set(), error: error instanceof Error ? error.message : String(error) };
  }
});

const failures = [];
const metadataIssues = [];
const linkTargets = new Map();
const imageTargets = new Map();
const hashIssues = [];
const titleCounts = new Map();
const descriptionCounts = new Map();

for (const page of pageResults) {
  if (page.error || page.status !== 200) failures.push(`${page.url}: ${page.error ?? `HTTP ${page.status}`}`);
  if (!page.title) metadataIssues.push(`${page.url}: missing title`);
  if (!page.description) metadataIssues.push(`${page.url}: missing meta description`);
  if (page.h1s.length !== 1) metadataIssues.push(`${page.url}: expected exactly one h1, found ${page.h1s.length}`);
  if (!page.canonical) metadataIssues.push(`${page.url}: missing canonical link`);
  titleCounts.set(page.title, [...(titleCounts.get(page.title) ?? []), page.url]);
  descriptionCounts.set(page.description, [...(descriptionCounts.get(page.description) ?? []), page.url]);
  for (const link of page.links) {
    const target = new URL(link.url);
    if (!linkTargets.has(target.toString())) linkTargets.set(target.toString(), []);
    linkTargets.get(target.toString()).push(page.url);
    if (target.hash) {
      const samePage = target.pathname === new URL(page.finalUrl).pathname;
      const targetPage = samePage ? page : null;
      if (samePage && !targetPage.ids.has(decodeURIComponent(target.hash.slice(1)))) {
        hashIssues.push(`${page.url}: broken same-page hash ${target.hash}`);
      }
    }
  }
  for (const image of page.images) {
    if (!imageTargets.has(image.url)) imageTargets.set(image.url, []);
    imageTargets.get(image.url).push(page.url);
    if (image.alt === null) metadataIssues.push(`${page.url}: image ${image.src} is missing the alt attribute`);
  }
}

const duplicateTitles = [...titleCounts.entries()].filter(([title, urls]) => title && urls.length > 1);
const duplicateDescriptions = [...descriptionCounts.entries()].filter(([description, urls]) => description && urls.length > 1);
for (const [title, urls] of duplicateTitles) metadataIssues.push(`duplicate title '${title}' on ${urls.length} pages: ${urls.slice(0, 5).join(", ")}`);
for (const [description, urls] of duplicateDescriptions) metadataIssues.push(`duplicate description '${description.slice(0, 80)}…' on ${urls.length} pages: ${urls.slice(0, 5).join(", ")}`);

const linkResults = await mapLimit([...linkTargets.keys()], async (target) => {
  const url = new URL(target);
  url.hash = "";
  try {
    const response = await fetch(url, { redirect: "follow" });
    return { target, checkUrl: url.toString(), status: response.status, finalUrl: response.url };
  } catch {
    return { target, checkUrl: url.toString(), status: 0, finalUrl: "" };
  }
});

const brokenLinks = linkResults.filter((result) => result.status !== 200).map((result) => {
  const sources = linkTargets.get(result.target)?.slice(0, 4) ?? [];
  return `${result.target}: HTTP ${result.status}; linked from ${sources.join(", ")}`;
});

const imageResults = await mapLimit([...imageTargets.keys()], async (target) => {
  try {
    const response = await fetch(target, { redirect: "follow" });
    return { target, status: response.status, contentType: response.headers.get("content-type") ?? "" };
  } catch {
    return { target, status: 0, contentType: "" };
  }
});
const brokenImages = imageResults.filter((result) => result.status !== 200).map((result) => `${result.target}: HTTP ${result.status}`);

console.log(`Audited ${pageUrls.length} sitemap pages at ${baseUrl}`);
console.log(`Internal links checked: ${linkTargets.size}`);
console.log(`Rendered image URLs checked: ${imageTargets.size}`);
console.log(`Page failures: ${failures.length}`);
console.log(`Broken internal links: ${brokenLinks.length}`);
console.log(`Broken rendered images: ${brokenImages.length}`);
console.log(`Same-page hash issues: ${hashIssues.length}`);
console.log(`Metadata/accessibility issues: ${metadataIssues.length}`);

if (failures.length) console.log(`\nPAGE FAILURES\n${failures.join("\n")}`);
if (brokenLinks.length) console.log(`\nBROKEN LINKS\n${brokenLinks.join("\n")}`);
if (brokenImages.length) console.log(`\nBROKEN IMAGES\n${brokenImages.join("\n")}`);
if (hashIssues.length) console.log(`\nHASH ISSUES\n${hashIssues.join("\n")}`);
if (metadataIssues.length) console.log(`\nMETADATA / ACCESSIBILITY ISSUES\n${metadataIssues.join("\n")}`);

if (failures.length || brokenLinks.length || brokenImages.length || hashIssues.length || metadataIssues.length) process.exitCode = 1;
