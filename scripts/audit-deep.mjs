#!/usr/bin/env node

import fs from "node:fs";
import { createRequire } from "node:module";
import puppeteer from "puppeteer-core";

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const baseUrl = process.argv[2] ?? "http://localhost:3000";
const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const executablePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) throw new Error("No Chrome or Edge executable found. Set CHROME_PATH.");

const keyPages = [
  "/",
  "/movies",
  "/movies/dune-part-two",
  "/series",
  "/series/breaking-bad",
  "/genres",
  "/articles",
  "/articles/dune-part-two-review",
  "/articles/dune-part-two-ending-explained",
  "/franchises/dune",
  "/tonight",
  "/choose",
  "/essentials",
  "/awards/2026",
  "/search",
  "/watchlist",
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pageUrl = (path) => new URL(path, baseUrl).toString();
const lowerText = (page) => page.evaluate(() => document.body.innerText.toLowerCase());

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const report = { baseUrl, pages: [], interactions: [], issues: [] };

function issue(issueText) {
  report.issues.push(issueText);
}

async function open(path, width = 1440, height = 900) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.evaluateOnNewDocument(() => {
    window.__vitals = { lcp: 0, cls: 0 };
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.__vitals.lcp = entry.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__vitals.cls += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });
  const errors = [];
  const failed = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("requestfailed", (request) => failed.push(`${request.url()} ${request.failure()?.errorText || ""}`));
  const response = await page.goto(pageUrl(path), { waitUntil: "networkidle0", timeout: 45000 });
  await sleep(250);
  return { page, response, errors, failed };
}

for (const path of keyPages) {
  const { page, response, errors, failed } = await open(path);
  const status = response?.status() ?? 0;
  const metrics = await page.evaluate(() => {
    const resources = performance.getEntriesByType("resource");
    const navigation = performance.getEntriesByType("navigation")[0];
    const bytes = resources.reduce((total, entry) => total + (entry.transferSize || 0), 0) + (navigation?.transferSize || 0);
    const unnamedControls = [];
    for (const element of document.querySelectorAll("a,button")) {
      const name = (element.innerText || element.textContent || element.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
      if (!name) unnamedControls.push({ tag: element.tagName.toLowerCase(), html: element.outerHTML.slice(0, 150) });
    }
    const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((heading) => ({ level: Number(heading.tagName[1]), text: heading.textContent.trim().slice(0, 90) }));
    const headingGaps = [];
    let previousLevel = 0;
    for (const heading of headings) {
      if (previousLevel && heading.level > previousLevel + 1) headingGaps.push({ from: previousLevel, to: heading.level, text: heading.text });
      previousLevel = heading.level;
    }
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    const unlabeledControls = [...document.querySelectorAll("input,select,textarea")].filter((control) => {
      const labelledBy = control.getAttribute("aria-labelledby");
      return !(control.labels?.length || control.getAttribute("aria-label") || (labelledBy && labelledBy.trim()) || control.getAttribute("title"));
    }).length;
    const images = [...document.querySelectorAll("img")].map((image) => ({ src: image.currentSrc || image.src, alt: image.getAttribute("alt"), width: image.naturalWidth, height: image.naturalHeight }));
    return {
      title: document.title,
      h1Count: document.querySelectorAll("h1").length,
      bytes,
      requests: resources.length + 1,
      vitals: window.__vitals,
      nestedAnchors: document.querySelectorAll("a a").length,
      mainCount: document.querySelectorAll("main").length,
      unnamedControls: unnamedControls.slice(0, 5),
      unnamedControlCount: unnamedControls.length,
      headingGaps,
      duplicateIds,
      unlabeledControls,
      imageCount: images.length,
      missingImageAlt: images.filter((image) => image.alt === null).length,
      oversizedImages: images.filter((image) => image.width > 1600).length,
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });

  await page.addScriptTag({ content: axeSource });
  const axe = await page.evaluate(async () => window.axe.run(document, { resultTypes: ["violations"] }));
  const result = {
    path,
    status,
    ...metrics,
    axeViolations: axe.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.length,
      help: violation.help,
      targets: violation.nodes.slice(0, 4).map((node) => node.target.join(" ")),
    })),
    consoleErrors: errors,
    failedRequests: failed,
  };
  report.pages.push(result);

  if (status !== 200) issue(`${path}: HTTP ${status}`);
  if (metrics.h1Count !== 1) issue(`${path}: expected one h1, found ${metrics.h1Count}`);
  if (metrics.nestedAnchors) issue(`${path}: ${metrics.nestedAnchors} nested anchors`);
  if (metrics.mainCount !== 1) issue(`${path}: expected one main landmark, found ${metrics.mainCount}`);
  if (metrics.unnamedControlCount) issue(`${path}: ${metrics.unnamedControlCount} links/buttons without accessible names`);
  if (metrics.headingGaps.length) issue(`${path}: heading-order gaps ${metrics.headingGaps.map((gap) => `h${gap.from}->h${gap.to} '${gap.text}'`).join("; ")}`);
  if (metrics.duplicateIds.length) issue(`${path}: duplicate ids ${metrics.duplicateIds.join(", ")}`);
  if (metrics.unlabeledControls) issue(`${path}: ${metrics.unlabeledControls} form controls without labels`);
  if (metrics.missingImageAlt) issue(`${path}: ${metrics.missingImageAlt} images missing alt attributes`);
  if (metrics.horizontalOverflow) issue(`${path}: horizontal overflow`);
  for (const violation of result.axeViolations) issue(`${path}: axe ${violation.id} (${violation.impact}, ${violation.nodes} nodes) — ${violation.help}`);
  for (const error of errors) issue(`${path}: console/page error ${error}`);
  for (const failure of failed) issue(`${path}: failed request ${failure}`);
  await page.close();
}

async function clickButtonMatching(page, pattern) {
  return page.evaluate((source) => {
    const expression = new RegExp(source, "i");
    const button = [...document.querySelectorAll("button")].find((candidate) => expression.test(candidate.textContent || ""));
    if (!button) return false;
    button.click();
    return true;
  }, pattern.source);
}

{
  const { page } = await open("/choose", 390, 844);
  for (let index = 0; index < 4; index += 1) {
    await page.waitForSelector(".grid button", { timeout: 10000 });
    const buttons = await page.$$(".grid button");
    if (buttons[0]) await buttons[0].click();
    await sleep(180);
  }
  const text = await lowerText(page);
  const picks = await page.evaluate(() => document.querySelectorAll('a[href^="/movies/"],a[href^="/series/"]').length);
  report.interactions.push({ name: "choose quiz completes", pass: text.includes("your curated matches") && picks >= 3, detail: { picks, complete: text.includes("your curated matches") } });
  if (!text.includes("your curated matches") || picks < 3) issue(`/choose: quiz did not complete with visible picks (${picks})`);
  await page.close();
}

{
  const { page } = await open("/articles/dune-part-two-ending-explained");
  const before = (await lowerText(page)).includes("spoiler boundary");
  const clicked = await clickButtonMatching(page, /Reveal spoiler analysis/);
  await sleep(220);
  const after = (await lowerText(page)).includes("hide spoilers again");
  report.interactions.push({ name: "spoiler gate toggles", pass: before && clicked && after, detail: { before, clicked, after } });
  if (!(before && clicked && after)) issue(`/articles/dune-part-two-ending-explained: spoiler gate interaction failed ${JSON.stringify({ before, clicked, after })}`);
  await page.close();
}

{
  const { page } = await open("/movies/dune-part-two", 390, 844);
  await page.evaluate(() => localStorage.clear());
  const clicked = await clickButtonMatching(page, /Save to watchlist/);
  await sleep(160);
  await page.goto(pageUrl("/watchlist"), { waitUntil: "networkidle0" });
  await sleep(250);
  const count = await page.evaluate(() => document.body.innerText.match(/(\d+) saved title/)?.[1] || "0");
  const remove = await clickButtonMatching(page, /Remove/);
  await sleep(160);
  const empty = (await lowerText(page)).includes("your watchlist is empty");
  report.interactions.push({ name: "watchlist save render remove", pass: clicked && count === "1" && remove && empty, detail: { clicked, count, remove, empty } });
  if (!(clicked && count === "1" && remove && empty)) issue(`/watchlist: save/render/remove flow failed ${JSON.stringify({ clicked, count, remove, empty })}`);
  await page.close();
}

{
  const { page } = await open("/search");
  await page.type("#site-search", "Dune");
  await sleep(220);
  const text = await lowerText(page);
  const resultCount = text.match(/\d+ results?/)?.[0] || "none";
  const hasDune = text.includes("dune: part two");
  report.interactions.push({ name: "search filters client-side", pass: hasDune && !resultCount.startsWith("0 "), detail: { resultCount, hasDune } });
  if (!(hasDune && !resultCount.startsWith("0 "))) issue(`/search: client search failed ${JSON.stringify({ resultCount, hasDune })}`);
  await page.close();
}

{
  const { page } = await open("/movies");
  const readCount = () => page.evaluate(() => document.body.innerText.match(/(\d+)\s+of\s+(\d+)\s+curated/)?.[0] || "");
  const initial = await readCount();
  const changed = await page.evaluate(() => {
    const select = [...document.querySelectorAll("select")].find((candidate) => [...candidate.options].some((option) => /Essential/i.test(option.textContent)));
    if (!select) return false;
    select.value = [...select.options].find((option) => /Essential/i.test(option.textContent)).value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  });
  await sleep(220);
  const filtered = await readCount();
  report.interactions.push({ name: "movie filters apply", pass: changed && filtered !== initial, detail: { initial, filtered, changed } });
  if (!(changed && filtered !== initial)) issue(`/movies: recommendation filter did not apply ${JSON.stringify({ initial, filtered, changed })}`);
  await page.close();
}

report.summary = {
  pages: report.pages.length,
  interactions: report.interactions.length,
  failedInteractions: report.interactions.filter((interaction) => !interaction.pass).length,
  issueCount: report.issues.length,
  totalBytes: report.pages.reduce((total, page) => total + page.bytes, 0),
  worstLcp: Math.max(...report.pages.map((page) => page.vitals?.lcp || 0)),
  worstCls: Math.max(...report.pages.map((page) => page.vitals?.cls || 0)),
};

await browser.close();
console.log(JSON.stringify(report, null, 2));
process.exitCode = report.issues.length || report.interactions.some((interaction) => !interaction.pass) ? 1 : 0;
