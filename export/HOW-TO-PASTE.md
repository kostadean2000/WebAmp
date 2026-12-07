# WebAmp: paste-in code for website builders (one page per tab)

Each tab of the site is its own page with its own stylesheet, HTML and script. The easiest way to copy them is the **WebAmp Paste Kit** page, which has one-click Copy buttons. The same code is in this folder:

| Page | Builder address | Files | Script includes |
|---|---|---|---|
| Home | `/` | `pages/home/home.{css,html,js}` | sample lead notification, growth-system stage tabs |
| Services | `/services` | `pages/services/…` | menu and animations only |
| About | `/about` | `pages/about/…` | approach stage tabs |
| Pricing | `/pricing` | `pages/pricing/…` | menu and animations only |
| Contact | `/contact` | `pages/contact/…` | contact form |

The `paste/` folder holds the same code already wrapped for pasting:
- `<page>-1-head-css.txt`: the stylesheet, wrapped in `<style>`
- `<page>-2-page-html.txt`: the page HTML
- `<page>-3-footer-js.txt`: the script, wrapped in `<script>`
- `<page>-all-in-one.txt`: all three in one block, for single-embed builders

`site-preview/` contains every page at its real address so you can test the whole site locally:
```bash
python3 -m http.server --directory export/site-preview 8000
```
Then open http://localhost:8000.

## For each page
1. Create the page in your builder at the address in the table above.
2. **Stylesheet:** paste into **that page's** header code (page settings, not site-wide).
3. **HTML:** paste into a full-width Custom HTML / Embed block on that page.
4. **Script:** paste into **that page's** footer code ("before `</body>`").
5. Hide the builder's own header and footer on that page.

## How the pages connect
- The tabs link to `/`, `/services`, `/about`, `/pricing` and `/contact`. If your builder uses other addresses, find and replace them in each page's HTML.
- On the Home page, "Learn more" on a service opens `/services#<service>` and jumps to that service.
- Pricing buttons open `/contact?package=…`, service buttons open `/contact?service=…`, and "Book a Consultation" opens `/contact?intent=consultation`. The Contact page preselects the matching option in the form.
- The footer links to `/privacy` and `/terms`. Create those pages or change the links.

## Settings (top of each script)
```js
var CONFIG = {
  formEndpoint: "",   // Formspree / Zapier / Make / CRM webhook. Used on the Contact page (the page with the form).
  bookingUrl: "",     // optional Calendly/Cal.com link for every "Book a Consultation" button
};
```
The Paste Kit fills these in for you if you type them into its settings box. Until `formEndpoint` is set, the form tells visitors it isn't connected yet and sends nothing.

Each submission is sent as JSON:
`name, business, email, phone, website, industry, services[], package, message, consultationRequested, submittedAt, source`

## Good to know
- **Scoped styles.** Every CSS rule is scoped to `.webamp-site`, so the code won't restyle anything else on your site.
- **Size limits.** Some builders cap one embed (Webflow allows about 50,000 characters). If a block is too long, split the HTML at its `<!-- ═════ SECTION ═════ -->` markers into consecutive embeds, and host the CSS and JS as files linked with `<link rel="stylesheet" href="…">` and `<script src="…" defer></script>`.
- **Placeholders.** Anything in `[square brackets]` (prices, contact details, testimonials, case studies, policy answers) still needs real information.
- **SEO.** Set each page's title and meta description in the builder's page settings.

## Regenerating after edits to the Next.js site
```bash
npm run build && npm start        # terminal 1
npm run export:builder            # terminal 2 (needs Playwright installed)
```
