/**
 * Builder export — step 1: capture every tab of the site from the running Next.js app and
 * rewrite each into a self-contained HTML block for website builders.
 *
 *   npm run build && npm start              (terminal 1)
 *   node scripts/builder-export/extract.cjs [http://localhost:3000]
 *
 * Writes export/.work/<page>.html for each page plus export/.work/data.json.
 * Then run build.mjs (or simply `npm run export:builder`).
 */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.argv[2] || "http://localhost:3000";
const OUT = path.join(__dirname, "../../export/.work");
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  { key: "home", path: "/" },
  { key: "services", path: "/services" },
  { key: "pricing", path: "/pricing" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
];

/** Runs inside the browser: clone the rendered page and rewrite it for builders. */
function transformPage() {
  const root = document.createElement("div");
  root.className = "webamp-site";
  const parts = ["header", "main", "footer"].map((s) => document.querySelector(s).cloneNode(true));

  // <main> → <div> (the builder page already has its own <main>)
  const mainDiv = document.createElement("div");
  mainDiv.id = "main";
  mainDiv.append(...parts[1].childNodes);
  parts[1] = mainDiv;
  parts.forEach((p) => root.appendChild(p));

  // Sticky top row instead of fixed, and drop the padding that made room for the fixed bar.
  const header = root.querySelector("header");
  header.classList.remove("fixed", "inset-x-0");
  header.classList.add("sticky");
  header.setAttribute("data-wa", "header");
  const first = mainDiv.firstElementChild;
  if (first) {
    const hadHeroPad = ["pt-32", "pt-36"].some((c) => first.classList.contains(c));
    first.classList.remove("pt-32", "sm:pt-40", "pt-36", "sm:pt-44", "pt-16");
    if (hadHeroPad) first.classList.add("pt-16", "sm:pt-24");
  }

  // Logo images → CSS-embedded logo (no image uploads needed)
  root.querySelectorAll("img").forEach((img) => {
    const span = document.createElement("span");
    const src = decodeURIComponent(img.getAttribute("src"));
    span.className = (src.includes("webamp-logo") ? "wa-logo " : "wa-mark ") + img.className;
    if (img.alt) {
      span.setAttribute("role", "img");
      span.setAttribute("aria-label", img.alt);
    } else span.setAttribute("aria-hidden", "true");
    img.replaceWith(span);
  });

  // Links: keep real page URLs; the Solutions page isn't a tab, so point it at the Home section.
  root.querySelectorAll("a[href]").forEach((a) => {
    const href = a.getAttribute("href");
    if (!href.startsWith("/")) return;
    if (href === "/solutions") a.setAttribute("href", "/#platform");
    const q = href.split("#")[0].split("?")[1];
    const intent = new URLSearchParams(q || "").get("intent");
    if (intent) a.setAttribute("data-intent", intent);
  });

  // Reveal state and React leftovers
  root.querySelectorAll("[data-reveal]").forEach((el) => el.classList.remove("is-visible"));
  root.querySelectorAll("input").forEach((i) => {
    if (i.checked) i.setAttribute("checked", "");
  });
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_COMMENT);
  const comments = [];
  while (walker.nextNode()) comments.push(walker.currentNode);
  comments.forEach((c) => c.remove());

  // Section markers for easier editing / splitting
  const label = (el) =>
    (el.getAttribute("aria-labelledby") || el.id || el.getAttribute("aria-label") || "section")
      .replace(/-title$/, "")
      .toUpperCase();
  root.querySelectorAll("#main > section, #main > div > section, #main > article").forEach((sec) => {
    sec.before(document.createComment(` ═════ ${label(sec)} ═════ `));
  });
  header.before(document.createComment(" ═════ TOP ROW / NAVIGATION ═════ "));
  root.querySelector("footer").before(document.createComment(" ═════ FOOTER ═════ "));
  return root.outerHTML;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  /* ── Pages ── */
  for (const p of PAGES) {
    await page.goto(BASE + p.path, { waitUntil: "networkidle" });
    if (p.key === "contact") await page.waitForSelector("#contact form");
    const html = await page.evaluate(transformPage);
    fs.writeFileSync(path.join(OUT, `${p.key}.html`), html);
    console.log(`  ${p.key.padEnd(9)} ${(html.length / 1024).toFixed(0)} KB`);
  }

  /* ── Interactive data, read from the real components ── */
  await page.goto(BASE + "/services", { waitUntil: "networkidle" });
  const steps = [];
  for (let i = 0; i < 5; i++) {
    await page.click(`[data-wa-step="${i}"]`);
    steps.push(
      await page.evaluate(() => ({
        n: document.querySelector('[data-wa="step-n"]').textContent,
        title: document.querySelector('[data-wa="step-title"]').textContent,
        summary: document.querySelector('[data-wa="step-summary"]').textContent,
        details: [...document.querySelectorAll('[data-wa="step-details"] li')].map((li) => li.textContent.trim()),
      })),
    );
  }
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const eco = [];
  const ecoCount = await page.locator("button.group[data-wa-eco]").count();
  for (let i = 0; i < ecoCount; i++) {
    await page.click(`button.group[data-wa-eco="${i}"]`);
    eco.push(
      await page.evaluate(() => ({
        title: document.querySelector('[data-wa="eco-title"]').textContent,
        text: document.querySelector('[data-wa="eco-text"]').textContent,
      })),
    );
  }

  const menuIcons = await page.evaluate(() => document.querySelector("[aria-controls=mobile-menu]").innerHTML);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("[aria-controls=mobile-menu]");
  const closeIcon = await page.evaluate(() => document.querySelector("[aria-controls=mobile-menu]").innerHTML);
  await page.click("[aria-controls=mobile-menu]");
  await page.setViewportSize({ width: 1440, height: 900 });

  /* ── Form state markup ── */
  await page.goto(BASE + "/contact", { waitUntil: "networkidle" });
  await page.waitForSelector("#contact form");
  await page.click("form button[type=submit]");
  const fieldError = await page.evaluate(() => document.querySelector("#name-error").outerHTML);
  await page.fill("#name", "Jordan Example");
  await page.fill("#business", "Example Co");
  await page.fill("#email", "jordan@example.com");
  await page.check("input[name=consent]");
  await page.route("**/api/contact", (r) =>
    r.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ ok: false, message: "__MESSAGE__" }) }),
  );
  await page.click("form button[type=submit]");
  await page.waitForSelector("form > div[role=alert]");
  const serverError = await page.evaluate(() => document.querySelector("form > div[role=alert]").outerHTML);
  await page.unroute("**/api/contact");
  await page.route("**/api/contact", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }));
  await page.click("form button[type=submit]");
  await page.waitForSelector("[role=status]");
  const success = await page.evaluate(() => document.querySelector("[role=status]").outerHTML);
  const submitBusy =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg> Sending…';

  fs.writeFileSync(
    path.join(OUT, "data.json"),
    JSON.stringify({ pages: PAGES, steps, eco, menuIcons, closeIcon, fieldError, serverError, success, submitBusy }, null, 2),
  );
  console.log(`data: ${steps.length} steps, ${eco.length} ecosystem nodes`);
  await browser.close();
})();
