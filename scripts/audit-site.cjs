/**
 * Site audit: checks every page, link, tab, button and form behaviour.
 * Run against the production server:  npm run build && npm start, then
 *   node scripts/audit-site.cjs [http://localhost:3000]
 */
const { chromium } = require("playwright");

const B = process.argv[2] || "http://localhost:3000";
const MAIN = ["/", "/services", "/about", "/pricing", "/contact"];
const PAGES = [...MAIN, "/privacy", "/terms"];
const TABS = [["Home", "/"], ["Services", "/services"], ["About", "/about"], ["Pricing", "/pricing"], ["Contact", "/contact"]];
let fails = 0;
const ok = (cond, msg) => {
  if (!cond) { fails++; console.log("  ✗ " + msg); }
  return cond;
};
const pathOf = (u) => { const x = new URL(u); return x.pathname + x.search; };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(p.url() + " " + e.message));
  p.on("console", (m) => m.type() === "error" && !m.text().includes("503") && errs.push(p.url() + " " + m.text()));

  /* 1. Exactly five main pages, in the navigation and the sitemap. */
  await p.goto(B + "/", { waitUntil: "networkidle" });
  const navLinks = await p.evaluate(() => [...document.querySelectorAll("nav[aria-label=Primary] a")].map((a) => [a.textContent.trim(), a.getAttribute("href")]));
  ok(JSON.stringify(navLinks) === JSON.stringify(TABS), `nav tabs are ${JSON.stringify(navLinks)}`);
  const sitemap = await (await p.request.get(B + "/sitemap.xml")).text();
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  ok(locs.length === 5 && MAIN.every((m) => locs.includes(m)), `sitemap lists ${locs.join(", ")}`);
  console.log("structure: 5 nav tabs, 5 pages in sitemap");

  /* 2. Every link resolves; every #anchor exists on its target page. */
  const ids = {};
  const links = new Map();
  for (const path of PAGES) {
    await p.goto(B + path, { waitUntil: "networkidle" });
    ids[path] = await p.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id));
    const title = await p.title();
    const desc = await p.getAttribute('meta[name="description"]', "content");
    const og = await p.getAttribute('meta[property="og:title"]', "content");
    ok(title && desc && og, `${path} missing title/description/og:title`);
    ok((await p.locator("h1").count()) === 1, `${path} should have exactly one h1`);
    const found = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.getAttribute("href"), text: (a.textContent || a.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 40) })));
    // Buttons must do something: every <button> is a submit, a toggle, a tab or a menu control.
    const deadButtons = await p.evaluate(() => [...document.querySelectorAll("button")].filter((bt) => !(bt.type === "submit" || bt.getAttribute("role") === "tab" || bt.hasAttribute("aria-controls") || bt.hasAttribute("aria-pressed"))).map((bt) => bt.textContent.trim()));
    ok(deadButtons.length === 0, `${path} buttons without a clear action: ${deadButtons.join(", ")}`);
    console.log(`${path.padEnd(10)} ${String(found.length).padStart(3)} links · "${title}"`);
    for (const h of found) {
      if (!links.has(h.href)) links.set(h.href, []);
      links.get(h.href).push(`${path} "${h.text}"`);
    }
  }
  for (const [href, from] of links) {
    if (/^(https?:|mailto:|tel:)/.test(href)) { console.log("  external:", href); continue; }
    ok(href !== "#" && href !== "", `empty link from ${from[0]}`);
    const [pathq, hash] = href.split("#");
    const path = pathq.split("?")[0];
    if (path) {
      const r = await p.request.get(B + path);
      ok(r.status() === 200, `${href} → HTTP ${r.status()} (from ${from[0]})`);
    }
    if (hash) {
      const target = path || from[0].split(" ")[0];
      if (!ids[target]) { await p.goto(B + target); ids[target] = await p.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id)); }
      ok(ids[target].includes(hash), `${href}: no #${hash} on ${target} (from ${from[0]})`);
    }
  }
  console.log(`links: ${links.size} unique destinations checked`);

  /* 3. Tabs from every page; active tab indicated; logo returns home. */
  for (const start of MAIN) {
    for (const [label, dest] of TABS) {
      await p.goto(B + start, { waitUntil: "networkidle" });
      await p.click(`nav[aria-label=Primary] >> text="${label}"`);
      await p.waitForURL((u) => new URL(u).pathname === dest);
      const active = await p.evaluate(() => document.querySelector("nav[aria-label=Primary] a[aria-current=page]")?.textContent);
      ok(active === label, `tab ${label} from ${start}: active=${active}`);
    }
    if (start !== "/") {
      await p.goto(B + start, { waitUntil: "networkidle" });
      await p.click('header a[aria-label="WebAmp — home"]');
      await p.waitForURL((u) => new URL(u).pathname === "/");
    }
  }
  console.log("tabs: 25 tab clicks + logo → Home from every page");

  /* 4. Named buttons go where they should. */
  const expectations = [
    ["/", "Explore Our Services", "/services"],
    ["/", "Book a Free Consultation", "/contact?intent=consultation"],
    ["/", "Explore All Services", "/services"],
    ["/", "View Pricing", "/pricing"],
    ["/", "Let's Get Started", "/contact"],
    ["/", "Contact Us", "/contact"],
    ["/", "Book a Consultation", "/contact?intent=consultation"],
    ["/services", "Ask About AI Automation", "/contact?service=ai-automation"],
    ["/about", "Contact WebAmp", "/contact"],
    ["/pricing", "Get Started", "/contact?package=launch"],
    ["/pricing", "Choose Growth", "/contact?package=growth"],
    ["/pricing", "Choose Scale", "/contact?package=scale"],
  ];
  for (const [page, text, expect] of expectations) {
    await p.goto(B + page, { waitUntil: "networkidle" });
    await p.locator(`a:has-text("${text}") >> visible=true`).first().click();
    await p.waitForURL((u) => pathOf(u) !== page, { timeout: 5000 }).catch(() => {});
    ok(pathOf(p.url()) === expect, `${page} "${text}" → ${pathOf(p.url())} (expected ${expect})`);
  }
  // "Learn more" on every Home service card lands on that service.
  await p.goto(B + "/", { waitUntil: "networkidle" });
  const learn = await p.$$eval('a[aria-label^="Learn more about"]', (as) => as.map((a) => a.getAttribute("href")));
  ok(learn.length === 6 && learn.every((h) => /^\/services#[a-z-]+$/.test(h)), `Learn more links: ${learn.join(", ")}`);
  console.log(`buttons: ${expectations.length} named buttons + ${learn.length} Learn more links`);

  /* 5. Contact form preselection from links. */
  for (const [query, check] of [
    ["?package=growth", async () => (await p.inputValue("#package")) === "growth" && (await p.isVisible("text=You selected the"))],
    ["?package=scale", async () => (await p.inputValue("#package")) === "scale"],
    ["?service=seo", async () => p.isChecked('input[name=services][value="seo"]')],
    ["?intent=consultation", async () => p.isChecked("input[name=consultation]")],
  ]) {
    await p.goto(B + "/contact" + query, { waitUntil: "networkidle" });
    await p.waitForSelector("#contact form");
    ok(await check(), `/contact${query} not preselected`);
  }
  console.log("preselect: package, service and consultation from links");

  /* 6. Interactive elements. */
  for (const [page, n] of [["/", 5], ["/about", 4]]) {
    await p.goto(B + page, { waitUntil: "networkidle" });
    for (let i = 0; i < n; i++) {
      await p.click(`[data-wa-step="${i}"]`);
      ok((await p.getAttribute(`[data-wa-step="${i}"]`, "aria-selected")) === "true", `${page} stage ${i}`);
    }
    await p.keyboard.press("ArrowRight");
    ok((await p.getAttribute('[data-wa-step="0"]', "aria-selected")) === "true", `${page} arrow-key wrap`);
  }
  await p.goto(B + "/pricing", { waitUntil: "networkidle" });
  const faqCount = await p.locator("#faq details").count();
  for (let i = 0; i < faqCount; i++) await p.locator("#faq summary").nth(i).click();
  ok(faqCount > 0 && (await p.locator("#faq details[open]").count()) === faqCount, "pricing FAQ accordions open");
  await p.locator("#faq summary").first().click();
  ok(!(await p.locator("#faq details").first().evaluate((d) => d.open)), "FAQ accordion closes again");
  await p.goto(B + "/services", { waitUntil: "networkidle" });
  await p.click('nav[aria-label="Jump to a service"] >> text=SEO & Digital Growth');
  await p.waitForTimeout(900);
  const top = await p.evaluate(() => document.querySelector("#seo").getBoundingClientRect().top);
  ok(top > 0 && top < 200, `services jump link lands at ${top}px`);
  console.log(`interactive: stage tabs (Home 5, About 4), ${faqCount} FAQ items, service jump links`);

  /* 7. Contact form behaviour. */
  await p.goto(B + "/contact", { waitUntil: "networkidle" });
  await p.click("#contact form button[type=submit]");
  const required = await p.locator('#contact [id$="-error"]').count();
  ok(required === 8, `empty submit shows 8 required-field errors (got ${required})`);
  ok((await p.evaluate(() => document.activeElement?.getAttribute("name"))) === "name", "focus moves to first invalid field");
  await p.fill("#email", "not-an-email");
  await p.click("#contact form button[type=submit]");
  ok((await p.textContent("#email-error")).includes("valid email"), "email format validated");
  await p.fill("#name", "Test Owner");
  await p.fill("#business", "Test Heating & Air");
  await p.fill("#email", "owner@test.com");
  await p.fill("#phone", "(555) 123-4567");
  await p.selectOption("#industry", "HVAC");
  await p.locator('#contact label:has-text("Booking & follow-up")').click();
  await p.fill("#message", "We miss calls while on jobs and want faster follow-up.");
  await p.check("input[name=consent]");
  // Unconfigured backend → honest error, nothing pretends to be sent.
  await p.click("#contact form button[type=submit]");
  await p.waitForSelector("#contact form > [role=alert]");
  ok((await p.textContent("#contact form > [role=alert]")).includes("isn't connected"), "unconfigured form shows honest error");
  ok(!(await p.isVisible("[role=status]")), "no success message when not delivered");
  // Configured backend (mocked) → loading state, single request, success message.
  let requests = 0;
  await p.route("**/api/contact", async (r) => {
    requests++;
    await new Promise((res) => setTimeout(res, 600));
    r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  const btn = p.locator("#contact form button[type=submit]");
  await btn.click();
  ok(await btn.isDisabled(), "submit button disabled while sending");
  ok((await btn.textContent()).includes("Sending"), "loading state shown");
  await btn.click({ force: true }).catch(() => {});
  await p.waitForSelector("[role=status]");
  ok(requests === 1, `duplicate submission prevented (${requests} request(s))`);
  ok((await p.textContent("[role=status] h3")).includes("Test"), "success message shown");
  console.log("form: required fields, email format, focus, honest error, loading, no duplicates, success");

  /* 8. Mobile: menu opens/closes and reaches every tab; no horizontal scroll. */
  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  for (const [label, dest] of TABS) {
    await m.goto(B + "/about", { waitUntil: "networkidle" });
    await m.click("[aria-controls=mobile-menu]");
    ok(await m.isVisible("#mobile-menu"), "mobile menu opens");
    await m.click(`#mobile-menu >> text="${label}"`);
    await m.waitForURL((u) => new URL(u).pathname === dest);
    ok(await m.isHidden("#mobile-menu"), `mobile menu closes after ${label}`);
  }
  await m.click("[aria-controls=mobile-menu]");
  await m.keyboard.press("Escape");
  ok(await m.isHidden("#mobile-menu"), "Escape closes mobile menu");
  for (const w of [390, 768]) {
    await m.setViewportSize({ width: w, height: 900 });
    for (const path of PAGES) {
      await m.goto(B + path, { waitUntil: "networkidle" });
      const sw = await m.evaluate(() => document.documentElement.scrollWidth);
      ok(sw <= w, `${path} overflows at ${w}px (${sw})`);
    }
  }
  console.log("mobile: menu, Escape, no horizontal scroll at 390px and 768px");

  ok(errs.length === 0, "console errors: " + errs.join(" | "));
  console.log(fails ? `\n${fails} FAILURE(S)` : "\nALL CHECKS PASSED");
  process.exitCode = fails ? 1 : 0;
  await b.close();
})();
