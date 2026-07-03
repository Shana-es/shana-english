// Playwright render verification — confirms the site actually publishes/renders,
// not just HTTP 200. Usage: node scripts/verify-site.mjs [url]
import { chromium } from "playwright";

const url = process.argv[2] || "https://deannameraki.vercel.app";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const consoleErrors = [];
const failedRequests = [];
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
page.on("requestfailed", (r) =>
  failedRequests.push(`${r.url()} (${r.failure()?.errorText})`)
);
page.on("response", (r) => {
  if (r.status() >= 400) failedRequests.push(`${r.url()} -> HTTP ${r.status()}`);
});

const result = { url, checks: {}, consoleErrors, failedRequests };
try {
  const resp = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  result.checks.httpStatus = resp?.status();

  result.checks.h1 = await page.locator("h1").first().innerText();

  // Hero image actually rendered (decoded, non-zero dimensions)
  const heroOk = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")];
    const hero = imgs.find((i) => i.src.includes("hero") || i.closest("#hero"));
    return hero ? { src: hero.currentSrc || hero.src, w: hero.naturalWidth, h: hero.naturalHeight } : null;
  });
  result.checks.hero = heroOk;

  // Gallery images: count + all decoded
  const gallery = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("#gallery img")];
    return {
      count: imgs.length,
      allLoaded: imgs.every((i) => i.naturalWidth > 0),
      brokenSrcs: imgs.filter((i) => i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    };
  });
  result.checks.gallery = gallery;

  // Section headings present
  result.checks.sections = await page.evaluate(() =>
    ["about", "gallery", "teaching", "performance", "contact"].filter((id) => document.getElementById(id))
  );

  // Contact links
  result.checks.email = await page.locator('a[href^="mailto:"]').first().getAttribute("href").catch(() => null);
  result.checks.instagram = await page.locator('a[href*="instagram.com"]').first().getAttribute("href").catch(() => null);

  // Lightbox: click first gallery thumb, confirm overlay opens
  await page.locator("#gallery button").first().click();
  await page.waitForTimeout(800);
  result.checks.lightboxOpens = await page.evaluate(
    () => !!document.querySelector(".yarl__container, [class*='lightbox'], [aria-modal='true']")
  );

  await page.screenshot({ path: "_ingest/site-verify.png", fullPage: true });
  result.screenshot = "_ingest/site-verify.png";
} catch (e) {
  result.error = String(e);
} finally {
  await browser.close();
}

console.log(JSON.stringify(result, null, 2));
