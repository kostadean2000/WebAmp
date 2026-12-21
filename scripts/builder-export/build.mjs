/**
 * Builder export — step 2: produce paste-ready files for every tab (page).
 *
 *   export/pages/<page>/<page>.css    scoped stylesheet with only the styles that page uses
 *   export/pages/<page>/<page>.html   the page markup block
 *   export/pages/<page>/<page>.js     vanilla JavaScript with only the features that page uses
 *   export/paste/<page>-*.txt         the same, wrapped in <style>/<script> and ready to paste
 *   export/site-preview/              all pages at their real URLs (/, /services/, …) for local testing
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "../..");
const out = path.join(projectRoot, "export");
const work = path.join(out, ".work");
const SCOPE = ".webamp-site";

const data = JSON.parse(fs.readFileSync(path.join(work, "data.json"), "utf8"));
const template = fs.readFileSync(path.join(here, "webamp.template.js"), "utf8");
const globals = fs.readFileSync(path.join(projectRoot, "app/globals.css"), "utf8");
const b64 = (f) => fs.readFileSync(path.join(here, "assets", f)).toString("base64");
const TITLES = { home: "Home", services: "Services", pricing: "Pricing", about: "About", contact: "Contact", book: "Book a Call", privacy: "Privacy Policy", terms: "Terms of Service" };

/** Editable settings block placed at the top of every code element and footer script. */
const configBlock = `<script>
/* ═════ WebAmp settings — edit these (the same values work on every page) ═════ */
window.WEBAMP_CONFIG = {
  /* Contact form destination: Formspree, Zapier/Make webhook or a GHL inbound webhook. Empty = form says it isn't connected. */
  formEndpoint: "",
  /* "json" or "form" (use "form" for Formspree). */
  sendAs: "json",
  /* Not used by this version of the site (kept for compatibility). */
  bookingUrl: "",
  /* The address of each page in your GHL site. Change these if your page paths differ. */
  pages: { home: "/", services: "/services", about: "/about", pricing: "/pricing", contact: "/contact", book: "/book", privacy: "/privacy", terms: "/terms" }
};
</script>`;

/* Shared CSS additions for builder pages */
const additions = `
/* ───────── Builder export additions ───────── */
:root {
  --font-geist-sans: "Geist";
  --font-geist-mono: "Geist Mono";
}
html {
  background: var(--color-surface);
  color: var(--color-fg);
  font-family: var(--font-sans);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: left;
  overflow-x: clip;
}
html [id] { scroll-margin-top: 92px; }
/* Neutralize common builder-theme typography (zero-specificity, so our utilities still win) */
html :where(h1, h2, h3, h4, h5, h6, p, a, li, span, label, button, blockquote, figcaption, summary, legend, th, td) {
  text-transform: none;
  text-shadow: none;
  font-style: normal;
}
html :where(blockquote) { border: 0; padding: 0; quotes: none; }
html :where(blockquote)::before, html :where(blockquote)::after { content: none; }
html .wa-logo, html .wa-mark {
  display: block;
  background-position: center;
  background-size: contain;
  background-repeat: no-repeat;
}
html .wa-logo { aspect-ratio: 486 / 241; background-image: url("data:image/webp;base64,${b64("logo.webp")}"); }
html .wa-mark { aspect-ratio: 321 / 133; background-image: url("data:image/webp;base64,${b64("mark.webp")}"); }
`;

/**
 * 1. Flatten @layer blocks so a builder's own (unlayered) theme CSS can't override ours.
 * 2. Scope every top-level selector under .webamp-site; html/body/:root/:host become .webamp-site itself.
 */
const scopePlugin = {
  postcssPlugin: "webamp-scope",
  Once(rootNode) {
    let flattened = true;
    while (flattened) {
      flattened = false;
      rootNode.walkAtRules("layer", (at) => {
        flattened = true;
        if (at.nodes && at.nodes.length) at.replaceWith(at.nodes);
        else at.remove();
      });
    }
    rootNode.walkRules((rule) => {
      let p = rule.parent;
      while (p && p.type === "atrule") {
        if (/keyframes$/i.test(p.name)) return;
        p = p.parent;
      }
      if (p && p.type === "rule") return; // nested rule: its parent is already scoped
      rule.selectors = rule.selectors.map((sel) => {
        const s = sel.trim();
        if (s.startsWith(SCOPE)) return s;
        if (/^(html|body|:root|:host)$/.test(s)) return SCOPE;
        const m = s.match(/^(html|body|:root|:host)(?=[\s>:.[])/);
        if (m) return SCOPE + s.slice(m[1].length);
        if (s.startsWith(".js ")) return `${SCOPE}.wa-js ${s.slice(4)}`;
        return `${SCOPE} ${s}`;
      });
    });
  },
};

/** Keep only the JS modules a page actually uses. */
function buildJs(key, html) {
  const uses = {
    lead: html.includes('data-wa="lead"'),
    process: html.includes("data-wa-step="),
    eco: html.includes("data-wa-eco="),
    form: /<form[\s>]/.test(html),
  };
  let js = template.replace("__PAGE__", TITLES[key]);
  for (const [mod, used] of Object.entries(uses)) {
    const re = new RegExp(`\\n?[ \\t]*/\\*<module:${mod}>\\*/[\\s\\S]*?/\\*</module:${mod}>\\*/\\n?`, "g");
    js = used
      ? js
          .replace(new RegExp(`[ \\t]*/\\*<module:${mod}>\\*/\\n`, "g"), "  try {\n")
          .replace(new RegExp(`[ \\t]*/\\*</module:${mod}>\\*/\\n`, "g"), `  } catch (err) { if (window.console) console.warn("[WebAmp] ${mod}", err); }\n`)
      : js.replace(re, "\n");
  }
  const pageData = { menuIcons: data.menuIcons, closeIcon: data.closeIcon };
  if (uses.process) pageData.steps = data.steps[key];
  if (uses.form) {
    Object.assign(pageData, {
      fieldError: data.fieldError,
      serverError: data.serverError.replace("__MESSAGE__", ""),
      success: data.success,
      submitBusy: data.submitBusy,
    });
  }
  js = js.replace("/*__DATA__*/ null", JSON.stringify(pageData, null, 2).replace(/\n/g, "\n  "));
  return { js, uses };
}

async function buildCss(key) {
  const input =
    globals.replace(
      '@import "tailwindcss";',
      `@import "tailwindcss" source(none);\n@source "./${key}.html";\n@source "./${key}.js";`,
    ) + additions;
  fs.writeFileSync(path.join(work, `${key}.input.css`), input);
  execFileSync(
    path.join(projectRoot, "node_modules/.bin/tailwindcss"),
    ["-i", path.join(work, `${key}.input.css`), "-o", path.join(work, `${key}.tw.css`), "--minify"],
    { stdio: "ignore", cwd: projectRoot },
  );
  const tw = fs.readFileSync(path.join(work, `${key}.tw.css`), "utf8");
  const scoped = (await postcss([scopePlugin]).process(tw, { from: undefined })).css;
  return `@import url("https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap");
/*
  WebAmp — website builder stylesheet · ${TITLES[key]} page
  Go High Level: Page → Settings → Custom CSS (paste exactly as-is).
  Every rule is scoped to .webamp-site, so it won't restyle the rest of your site.
*/
${scoped.replace(/^@charset[^;]*;\s*/, "")}
`;
}

/* Clean previous outputs */
for (const dir of ["pages", "paste", "site-preview"]) fs.rmSync(path.join(out, dir), { recursive: true, force: true });
for (const f of ["webamp.css", "webamp.html", "webamp.js", "preview.html"]) fs.rmSync(path.join(out, f), { force: true });
// export/ghl also holds hand-written navigation scripts (page-links.html, site-script.html): only remove generated files
if (fs.existsSync(path.join(out, "ghl"))) for (const f of fs.readdirSync(path.join(out, "ghl"))) if (/-code-element\.html$/.test(f)) fs.rmSync(path.join(out, "ghl", f));
// The navigation script for the Go High Level preview URLs; the calendar page carries its own copy
const navScript = fs.readFileSync(path.join(out, "ghl", "page-links.html"), "utf8").replace(/^<!--[\s\S]*?-->\s*/, "").trim();

const summary = [];
for (const { key, path: urlPath } of data.pages) {
  const calendarEmbed = fs.readFileSync(path.join(here, "assets", "calendar-embed.html"), "utf8").trim();
  const block = fs.readFileSync(path.join(work, `${key}.html`), "utf8").trim().replace("WA_CALENDAR_EMBED", "\n" + calendarEmbed + "\n");
  const { js, uses } = buildJs(key, block);
  fs.writeFileSync(path.join(work, `${key}.js`), js);
  const css = await buildCss(key);
  const html = `<!--
  WebAmp — website builder HTML block · ${TITLES[key]} page (URL: ${urlPath})
  Go High Level: add a "Custom JS/HTML" element to a full-width section on this page and paste this in.
  Needs ${key}.css in the page's Custom CSS and ${key}.js in the page's footer tracking code.
-->
${block.replace(/<!-- ═/g, "\n\n<!-- ═").replace(/(<\/(header|section|footer)>)/g, "$1\n")}
`;

  const dir = path.join(out, "pages", key);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${key}.css`), css);
  fs.writeFileSync(path.join(dir, `${key}.html`), html);
  fs.writeFileSync(path.join(dir, `${key}.js`), js);

  const paste = path.join(out, "paste");
  fs.mkdirSync(paste, { recursive: true });
  // Raw CSS: Go High Level's page "Custom CSS" setting takes plain CSS without <style> tags.
  fs.writeFileSync(path.join(paste, `${key}-1-custom-css.txt`), css.trim() + "\n");
  fs.writeFileSync(path.join(paste, `${key}-2-page-html.txt`), html.trim() + "\n");
  const navTail = true ? "\n<!-- ═════ Navigation between your Go High Level page URLs (edit PAGE_URLS below if a page address changes) ═════ -->\n" + navScript + "\n" : "";
  fs.writeFileSync(path.join(paste, `${key}-3-footer-js.txt`), `${configBlock}\n<script>\n${js.trim()}\n</script>\n${navTail}`);
  const codeElement = `<!-- ═════ WebAmp · ${TITLES[key]} page · paste into ONE Go High Level "Custom JS/HTML" element ═════ -->
${configBlock}
<style>
${css.trim()}
</style>
${html.trim()}
<script>
${js.trim()}
</script>
${navTail}`;
  fs.writeFileSync(path.join(paste, `${key}-all-in-one.txt`), codeElement);
  fs.mkdirSync(path.join(out, "ghl"), { recursive: true });
  fs.writeFileSync(path.join(out, "ghl", `${key}-code-element.html`), codeElement);

  // Local multi-page preview at the real URLs
  const pdir = path.join(out, "site-preview", urlPath === "/" ? "" : urlPath.slice(1));
  fs.mkdirSync(pdir, { recursive: true });
  fs.writeFileSync(
    path.join(pdir, "index.html"),
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>WebAmp — ${TITLES[key]}</title>
<style>html,body{margin:0}</style>
<style>
${css}
</style>
</head>
<body>
${configBlock}
${block}
<script>
${js}
</script>
</body>
</html>
`,
  );

  const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(0) + " KB";
  const mods = Object.entries(uses).filter(([, v]) => v).map(([k]) => k).join(", ") || "core only";
  summary.push(`${key.padEnd(9)} css ${kb(css).padStart(6)} · html ${kb(html).padStart(6)} · js ${kb(js).padStart(6)}  (${mods})`);
}
console.log(summary.join("\n"));
