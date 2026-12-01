const { chromium } = require('playwright');
const B = process.argv[2] || 'http://localhost:3000';
/* Site audit: checks every link, tab and interactive control. Run against `npm start`: node scripts/audit-site.cjs [url] */
const PAGES = ['/', '/services', '/pricing', '/about', '/contact', '/solutions', '/privacy', '/terms'];
const TABS = [['Home', '/'], ['Services', '/services'], ['Pricing', '/pricing'], ['About', '/about'], ['Contact', '/contact']];
let fails = 0;
const ok = (cond, msg) => { if (!cond) { fails++; console.log('  ✗ ' + msg); } return cond; };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(p.url() + ' ' + e.message));
  p.on('console', m => m.type() === 'error' && errs.push(p.url() + ' ' + m.text()));

  /* 1. Every link on every page resolves; every #anchor exists on its target page. */
  const idsByPage = {};
  const links = new Map();
  for (const path of PAGES) {
    await p.goto(B + path, { waitUntil: 'networkidle' });
    idsByPage[path] = await p.evaluate(() => [...document.querySelectorAll('[id]')].map(e => e.id));
    const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => ({ href: a.getAttribute('href'), text: (a.textContent || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40) })));
    const buttons = await p.evaluate(() => [...document.querySelectorAll('button')].length);
    console.log(`${path.padEnd(11)} ${String(hrefs.length).padStart(3)} links, ${String(buttons).padStart(2)} buttons`);
    for (const h of hrefs) { if (!links.has(h.href)) links.set(h.href, []); links.get(h.href).push(`${path} "${h.text}"`); }
  }
  for (const [href, from] of links) {
    if (/^https?:/.test(href)) { console.log('  external:', href); continue; }
    if (href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    const [pathq, hash] = href.split('#');
    const path = pathq.split('?')[0];
    if (path) {
      const r = await p.request.get(B + path);
      ok(r.status() === 200, `${href} → HTTP ${r.status()} (from ${from[0]})`);
    }
    if (hash) {
      const target = path || from[0].split(' ')[0];
      if (!idsByPage[target]) { await p.goto(B + target); idsByPage[target] = await p.evaluate(() => [...document.querySelectorAll('[id]')].map(e => e.id)); }
      ok(idsByPage[target].includes(hash), `${href}: no #${hash} on ${target} (from ${from[0]})`);
    }
  }
  console.log(`checked ${links.size} unique link targets`);

  /* 2. Tabs: from every page, every tab opens the right page and is highlighted. */
  for (const start of ['/', '/services', '/pricing', '/about', '/contact']) {
    for (const [label, dest] of TABS) {
      await p.goto(B + start, { waitUntil: 'networkidle' });
      await p.click(`nav[aria-label=Primary] >> text="${label}"`);
      await p.waitForURL(u => new URL(u).pathname === dest);
      const active = await p.evaluate(() => document.querySelector('nav[aria-label=Primary] a[aria-current=page]')?.textContent);
      ok(active === label, `tab ${label} from ${start}: active=${active}`);
    }
  }
  console.log('tabs: 25 tab clicks checked');

  /* 3. Every call-to-action with an intent preselects the form on /contact. */
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  const intents = [...links.keys()].filter(h => h.includes('intent='));
  for (const h of intents) {
    await p.goto(B + h, { waitUntil: 'networkidle' });
    await p.waitForSelector('#contact form');
    const intent = new URL(B + h).searchParams.get('intent');
    const radio = await p.$(`input[name=requestType][value="${intent}"]`);
    const shown = radio ? await radio.isChecked() : (await p.textContent('[data-wa="plan-note"]')).includes(intent.replace('plan-', '').replace(/^./, c => c.toUpperCase()));
    ok(shown, `${h}: form not preselected`);
  }
  console.log(`intents: ${intents.length} CTA destinations preselect the form`);

  /* 4. Interactive buttons. */
  // Primary CTA buttons on Home
  for (const [text, expect] of [['Get Your Free Growth Audit', '/contact?intent=website-audit'], ['Book a Strategy Call', '/contact?intent=strategy-call'], ['Explore all services', '/services'], ['Compare plans in detail', '/pricing']]) {
    await p.goto(B + '/', { waitUntil: 'networkidle' });
    await p.locator(`#main a:has-text("${text}")`).first().click();
    await p.waitForURL(u => new URL(u).pathname !== '/', { timeout: 5000 }).catch(() => {});
    const u = new URL(p.url()); ok(u.pathname + u.search === expect, `Home "${text}" → ${u.pathname + u.search}`);
  }
  // Process tabs on Services and About
  for (const path of ['/services', '/about']) {
    await p.goto(B + path, { waitUntil: 'networkidle' });
    for (let i = 0; i < 5; i++) {
      await p.click(`[data-wa-step="${i}"]`);
      ok((await p.getAttribute(`[data-wa-step="${i}"]`, 'aria-selected')) === 'true', `${path} step ${i} not selected`);
    }
    await p.keyboard.press('ArrowRight');
    ok((await p.getAttribute('[data-wa-step="0"]', 'aria-selected')) === 'true', `${path} arrow key wrap`);
  }
  // Growth-system diagram on Home
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  const nodes = await p.locator('button.group[data-wa-eco]').count();
  for (let i = 0; i < nodes; i++) {
    await p.click(`button.group[data-wa-eco="${i}"]`);
    ok((await p.getAttribute(`button.group[data-wa-eco="${i}"]`, 'aria-pressed')) === 'true', `eco node ${i}`);
  }
  // FAQ on Pricing and Contact
  for (const path of ['/pricing', '/contact']) {
    await p.goto(B + path, { waitUntil: 'networkidle' });
    const n = await p.locator('#faq details').count();
    for (let i = 0; i < n; i++) { await p.locator('#faq summary').nth(i).click(); }
    ok((await p.locator('#faq details[open]').count()) === n, `${path} FAQ: not all ${n} opened`);
  }
  // Services jump links
  await p.goto(B + '/services', { waitUntil: 'networkidle' });
  await p.click('nav[aria-label="Jump to a service"] >> text=Reputation & Reviews'); await p.waitForTimeout(900);
  const top = await p.evaluate(() => document.querySelector('#reputation').getBoundingClientRect().top);
  ok(top > 0 && top < 200, `jump link lands at ${top}`);
  // Contact form: validation, honest not-configured error, and success path
  await p.goto(B + '/contact', { waitUntil: 'networkidle' });
  await p.click('#contact form button[type=submit]');
  ok((await p.locator('[id$="-error"]').count()) >= 3, 'form validation errors');
  await p.fill('#name', 'Test Owner'); await p.fill('#business', 'Test Co'); await p.fill('#email', 'owner@test.com');
  await p.locator('#contact label:has-text("SEO")').click();
  ok(await p.isChecked('input[value="SEO"]'), 'service chip toggles');
  await p.check('input[name=consent]');
  await p.click('#contact form button[type=submit]');
  await p.waitForSelector('form [role=alert].rounded-xl');
  ok((await p.textContent('form [role=alert].rounded-xl')).includes("isn't connected"), 'unconfigured form shows honest error');
  await p.route('**/api/contact', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await p.click('#contact form button[type=submit]');
  await p.waitForSelector('[role=status]');
  ok((await p.textContent('[role=status] h3')).includes('Test'), 'success state');
  console.log('interactive: process tabs, diagram, FAQ, jump links, form checked');

  /* 5. Mobile menu on every tab page. */
  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  for (const [label, dest] of TABS) {
    await m.goto(B + '/about', { waitUntil: 'networkidle' });
    await m.click('[aria-controls=mobile-menu]');
    await m.click(`#mobile-menu >> text="${label}"`);
    await m.waitForURL(u => new URL(u).pathname === dest);
    ok(await m.isHidden('#mobile-menu'), `mobile menu closes after ${label}`);
    ok((await m.evaluate(() => document.documentElement.scrollWidth)) <= 390, `${dest} overflows on phone`);
  }
  console.log('mobile: menu navigates to all 5 tabs');

  const realErrs = errs.filter(e => !e.includes('/api/contact') && !e.includes('503'));
  ok(realErrs.length === 0, 'console errors: ' + realErrs.join(' | '));
  console.log(fails ? `\n${fails} FAILURE(S)` : '\nALL CHECKS PASSED');
  process.exitCode = fails ? 1 : 0;
  await b.close();
})();
