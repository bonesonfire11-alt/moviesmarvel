import puppeteer from "puppeteer-core";

const executablePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const baseUrl = process.argv[2] ?? "http://localhost:3000";
const widths = [1440, 1280, 1024, 768, 390];
const pages = ["/", "/movies", "/series", "/genres", "/articles", "/tonight", "/choose", "/essentials", "/awards/2026", "/articles/dune-part-two-review", "/franchises/dune"];

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const results = [];

for (const width of widths) {
  for (const path of pages) {
    const page = await browser.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.setViewport({ width, height: 800, deviceScaleFactor: 1 });
    try {
      await page.goto(new URL(path, baseUrl).toString(), { waitUntil: "networkidle0", timeout: 45000 });
      const metrics = await page.evaluate(() => {
        const vw = window.innerWidth;
        const header = document.querySelector("header");
        const primaryNav = document.querySelector('nav[aria-label="Primary navigation"]');
        const masthead = document.querySelector('nav[aria-label="Publication links"]');
        const navLinks = primaryNav ? [...primaryNav.querySelectorAll("a")].map((a) => {
          const rect = a.getBoundingClientRect();
          return { text: a.textContent.trim(), width: rect.width, height: rect.height, top: rect.top, bottom: rect.bottom, whitespace: getComputedStyle(a).whiteSpace };
        }) : [];
        const offenders = [];
        for (const el of document.querySelectorAll("body *")) {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          if (!rect.width || !rect.height || style.display === "none" || style.visibility === "hidden") continue;
          if ((rect.right > vw + 2 || rect.left < -2) && offenders.length < 30) {
            offenders.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 120), text: (el.textContent ?? "").trim().slice(0, 80), left: rect.left, right: rect.right, width: rect.width });
          }
        }
        return {
          viewport: vw,
          scrollWidth: document.documentElement.scrollWidth,
          horizontalOverflow: document.documentElement.scrollWidth > vw + 1,
          headerHeight: header?.getBoundingClientRect().height ?? 0,
          primaryNavVisible: primaryNav ? getComputedStyle(primaryNav).display !== "none" : false,
          primaryNavWidth: primaryNav?.getBoundingClientRect().width ?? 0,
          primaryNavClientWidth: primaryNav?.clientWidth ?? 0,
          primaryNavScrollWidth: primaryNav?.scrollWidth ?? 0,
          primaryNavOverflowing: primaryNav ? primaryNav.scrollWidth > primaryNav.clientWidth + 1 : false,
          mastheadVisible: masthead ? getComputedStyle(masthead).display !== "none" : false,
          mastheadHeight: masthead?.getBoundingClientRect().height ?? 0,
          navLinks,
          h1: document.querySelector("h1")?.textContent?.trim() ?? "",
          h1Height: document.querySelector("h1")?.getBoundingClientRect().height ?? 0,
          offenders,
        };
      });
      let menuMetrics = null;
      const menuButton = await page.$('button[aria-controls="mobile-navigation"]');
      if (menuButton) {
        const visible = await menuButton.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden";
        });
        if (visible) {
          await menuButton.click();
          await new Promise((resolve) => setTimeout(resolve, 150));
          menuMetrics = await page.evaluate(() => {
            const menu = document.querySelector("#mobile-navigation");
            if (!menu) return null;
            const rect = menu.getBoundingClientRect();
            const links = [...menu.querySelectorAll("a")].map((a) => ({ text: a.textContent.trim(), bottom: a.getBoundingClientRect().bottom }));
            return {
              height: rect.height,
              bottom: rect.bottom,
              viewportHeight: innerHeight,
              clientHeight: menu.clientHeight,
              scrollHeight: menu.scrollHeight,
              overflowY: getComputedStyle(menu).overflowY,
              linksBelowFold: links.filter((link) => link.bottom > innerHeight).map((link) => link.text),
            };
          });
          await menuButton.click();
        }
      }
      results.push({ width, path, ...metrics, menuMetrics, consoleErrors, pageErrors });
    } catch (error) {
      results.push({ width, path, error: error instanceof Error ? error.message : String(error), consoleErrors, pageErrors });
    }
    await page.close();
  }
}

await browser.close();

const issues = [];
for (const result of results) {
  const label = `${result.width}px ${result.path}`;
  if (result.error) issues.push(`${label}: navigation error ${result.error}`);
  if (result.horizontalOverflow) issues.push(`${label}: horizontal overflow scrollWidth=${result.scrollWidth} viewport=${result.viewport}; offenders=${result.offenders?.slice(0, 3).map((o) => `${o.tag}.${o.cls} right=${Math.round(o.right)} text=${o.text}`).join(" | ")}`);
  const wrapped = result.navLinks?.filter((link) => link.height > 42) ?? [];
  if (wrapped.length) issues.push(`${label}: nav links wrapping (${wrapped.map((link) => `${link.text} h=${Math.round(link.height)}`).join(", ")})`);
  if (result.primaryNavVisible && result.headerHeight > 76) issues.push(`${label}: header too tall (${Math.round(result.headerHeight)}px), likely wrapped navigation`);
  if (result.primaryNavVisible && result.primaryNavOverflowing) issues.push(`${label}: primary nav horizontally clipped or scrollable scrollWidth=${result.primaryNavScrollWidth} clientWidth=${result.primaryNavClientWidth}`);
  if (result.menuMetrics?.linksBelowFold?.length) issues.push(`${label}: mobile menu extends below fold; hidden links: ${result.menuMetrics.linksBelowFold.join(", ")}; menu height ${Math.round(result.menuMetrics.height)} overflowY=${result.menuMetrics.overflowY}`);
  for (const error of result.pageErrors ?? []) issues.push(`${label}: page error ${error}`);
  for (const error of result.consoleErrors ?? []) if (!/favicon|third-party/i.test(error)) issues.push(`${label}: console error ${error}`);
}

console.log(JSON.stringify({ baseUrl, audited: results.length, issueCount: issues.length, issues, sample: results.filter((r) => ["/", "/choose"].includes(r.path)).map((r) => ({ width: r.width, path: r.path, scrollWidth: r.scrollWidth, viewport: r.viewport, headerHeight: r.headerHeight, primaryNavVisible: r.primaryNavVisible, primaryNavWidth: r.primaryNavWidth, primaryNavClientWidth: r.primaryNavClientWidth, primaryNavScrollWidth: r.primaryNavScrollWidth, navLinks: r.navLinks, menuMetrics: r.menuMetrics })) }, null, 2));
process.exitCode = issues.length ? 1 : 0;
