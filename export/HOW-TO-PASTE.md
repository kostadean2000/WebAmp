# WebAmp in Go High Level

Each page is one **code element**: a single block with the page's styles, content, script and settings. The easiest way to copy them is the **WebAmp Paste Kit** page (one-click Copy buttons). The same files are in `ghl/`.

| Page | GHL page path | Code element |
|---|---|---|
| Home | `/` (set as home page) | `ghl/home-code-element.html` |
| Services | `services` | `ghl/services-code-element.html` |
| About | `about` | `ghl/about-code-element.html` |
| Pricing | `pricing` | `ghl/pricing-code-element.html` |
| Contact | `contact` | `ghl/contact-code-element.html` |
| Calendar (Book a Call) | `book` | `ghl/book-code-element.html` |
| Privacy Policy | `privacy` | `ghl/privacy-code-element.html` |
| Terms of Service | `terms` | `ghl/terms-code-element.html` |

## For each page in GHL

1. **Sites → Websites** (or Funnels): create the page and set its path from the table.
2. Add a section, set the section and its row to **full width with no padding**, and add one **Custom JS/HTML** element.
3. Paste that page's code element. Save and publish.

Using different page paths? Edit the `pages:` line in the settings block at the top of each code element, for example `services: "/our-services"`. Every tab and button then follows it.

The code element is safe in GHL:
- It waits for its HTML if the builder inserts code after the page loads.
- It only initialises once.
- Each feature is isolated, so one problem can't stop the others.
- All CSS is scoped to `.webamp-site`, so it won't restyle the rest of your GHL site.

Prefer separate blocks? `paste/` also has each page as Custom CSS (`-1-custom-css.txt`, for **Settings → Custom CSS**), HTML (`-2-page-html.txt`) and footer script (`-3-footer-js.txt`, for **Settings → Tracking Code → Footer Code**).

`site-preview/` has the whole site for testing locally:

```bash
python3 -m http.server --directory export/site-preview 8000
```

## Linking pages at their GHL preview/published URLs

`ghl/site-script.html` is one script for all five pages. Paste the same code into **Settings → Tracking Code → Footer Code** on every page (or once site-wide), after removing older WebAmp scripts. It:
- sends every tab, logo, button and footer link to the page URLs set in `PAGE_URLS` (keeping `?package=…`, `?service=…` and `#section`);
- adds the phone menu, animations and contact form to pages that were pasted without their page script;
- never starts twice on pages that already have the WebAmp page script.

## Calendar page (Book a Call)

`ghl/book-code-element.html` is the whole calendar page in one code element: styles, page content, your GHL booking calendar (the exact embed code: widget `8xPOtQM8CeIh1QbE7KNR` plus `form_embed.js`), the phone menu, and its own navigation script. Every tab, the logo, the buttons and the footer links open your five page URLs, so nothing else needs pasting on that page.

1. Create a new page (path `book`), add a full-width section with no padding and one **Custom JS/HTML** element.
2. Paste `book-code-element.html`. Save, then preview: the calendar loads in the white card.
3. Every page's code element now includes the navigation script. Put the calendar page's URL in `book: ""` inside `PAGE_URLS` in each code element (and in `ghl/site-script.html` if you use it). Every **Book Appointment** button then opens the calendar page. Until it's filled in, those buttons open your booking calendar link directly, so they never lead to a missing page.

"Get Started" buttons are now **Book Appointment** on every page. Older pages still showing "Get Started" are relabelled and pointed at the calendar by the navigation script.

## Book Appointment button

Your calendar page is `https://brand.webamp.biz/preview/6tHDqRXGtfU7Zk2s5pcu?notrack=true`, and it's already set as `book:` in every code element and in `site-script.html`.

`ghl/book-appointment-button.html` is a small script for pages that already have WebAmp code. Paste the same code into **Settings → Tracking Code → Footer Code** on every page (or once site-wide). Every "Book Appointment" button, and any old "Get Started" button, then opens the calendar page. It works alongside any version of the WebAmp code already on the page. To change the address later, edit `BOOK_URL` at the top.

## Settings (top of each code element)

```js
window.WEBAMP_CONFIG = {
  formEndpoint: "",   // where Contact-page submissions go
  sendAs: "json",     // "form" for Formspree or endpoints that reject JSON from browsers
  bookingUrl: "",     // not used by this version of the site
  pages: { home: "/", services: "/services", about: "/about", pricing: "/pricing", contact: "/contact", privacy: "/privacy", terms: "/terms" }
};
```

The Paste Kit fills these in for you. Until `formEndpoint` is set, the form says it isn't connected and sends nothing.

### Getting leads into GHL

- **Zapier or Make → GHL:** point `formEndpoint` at a Zapier/Make webhook, then create the contact in GHL from there.
- **GHL inbound webhook:** create a workflow with an *Inbound Webhook* trigger and use its URL. GHL may block requests sent directly from a web page. If the form shows an error after you connect it, use one of the other options.
- **Native GHL form:** on the Contact page, replace everything between `CONTACT FORM START` and `CONTACT FORM END` in the HTML with a GHL form element. Leads then land directly in your CRM.

Each submission includes: `name, business, email, phone, website, businessType, service, package, message, submittedAt, source`.

## Good to know

- Pricing buttons link to `/contact?package=starter|growth|dominate` and service buttons to `/contact?service=…`; the Contact page preselects the matching option.
- Privacy and Terms are templates: have them reviewed before launch.
- Anything in `[square brackets]` still needs real information.

## Regenerating after edits to the Next.js site

```bash
npm run build && npm start        # terminal 1
npm run export:builder            # terminal 2 (needs Playwright installed)
```
