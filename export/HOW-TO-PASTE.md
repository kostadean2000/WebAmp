# WebAmp in Go High Level

Each page has its own CSS, HTML and script. The easiest way to copy them is the **WebAmp Paste Kit** page (one-click Copy buttons). The same code is in this folder.

| Page | GHL page path | Files in `paste/` |
|---|---|---|
| Home | `/` (set as home page) | `home-1-custom-css.txt`, `home-2-page-html.txt`, `home-3-footer-js.txt` |
| Services | `services` | `services-…` |
| About | `about` | `about-…` |
| Pricing | `pricing` | `pricing-…` |
| Contact | `contact` | `contact-…` |

`pages/<page>/` holds the same code unwrapped, and `site-preview/` has the whole site for testing locally:

```bash
python3 -m http.server --directory export/site-preview 8000
```

## For each page in GHL

1. **Sites → Websites** (or Funnels): create the page and set its path from the table.
2. **Custom CSS:** open the page → **Settings → Custom CSS**, and paste `<page>-1-custom-css.txt` exactly as it is.
3. **HTML:** add a section, set the section and its row to **full width with no padding**, add a **Custom JS/HTML** element, and paste `<page>-2-page-html.txt`.
4. **Script:** **Settings → Tracking Code → Footer Code**: paste `<page>-3-footer-js.txt`, including the `<script>` tags.

Prefer one step? Paste `<page>-all-in-one.txt` into a single Custom JS/HTML element instead of steps 2 to 4.

All CSS is scoped to `.webamp-site`, so it won't restyle anything else in GHL.

## Settings (top of each script)

```js
var CONFIG = {
  formEndpoint: "",   // where Contact-page submissions go
  sendAs: "json",     // "form" for Formspree or endpoints that reject JSON from browsers
  bookingUrl: "",     // e.g. your GHL calendar link for every "Book a Consultation" button
};
```

The Paste Kit fills these in for you. Until `formEndpoint` is set, the form says it isn't connected and sends nothing.

### Getting leads into GHL

- **Zapier or Make → GHL:** point `formEndpoint` at a Zapier/Make webhook, then create the contact in GHL from there.
- **GHL inbound webhook:** create a workflow with an *Inbound Webhook* trigger and use its URL. GHL may block requests sent directly from a web page. If the form shows an error after you connect it, use one of the other options.
- **Native GHL form:** on the Contact page, replace everything between `CONTACT FORM START` and `CONTACT FORM END` in the HTML with a GHL form element. Leads then land directly in your CRM.

Each submission includes: `name, business, email, phone, website, industry, services, package, message, consultationRequested, submittedAt, source`.

## Good to know

- Buttons link to `/contact?package=launch|scale`, `/contact?service=…` and `/contact?intent=consultation`, and the Contact page preselects the matching option.
- The footer links to `/privacy` and `/terms`. Create those pages in GHL or change the links.
- Anything in `[square brackets]` still needs real information.

## Regenerating after edits to the Next.js site

```bash
npm run build && npm start        # terminal 1
npm run export:builder            # terminal 2 (needs Playwright installed)
```
