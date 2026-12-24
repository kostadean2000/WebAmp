# WebAmp — marketing website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons · Geist font. Animations are CSS plus a small IntersectionObserver `Reveal` component, and they respect `prefers-reduced-motion`.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Deploy on Vercel (recommended), Netlify or any Node host. `/api/contact` needs a server runtime, so don't use a static export.

## Pages

Five main pages, each its own route, plus two legal pages linked from the footer.

| Route | Contents |
|---|---|
| `/` Home | Hero with a local-search illustration, four services (Google Business Profile featured), Why WebAmp, How it works, call to action |
| `/services` | Google Business Profile (featured), SEO, Website Design and AI Automation, each with a Get Started button that preselects the service |
| `/about` | Intro, mission, three-step approach, Why WebAmp, call to action |
| `/pricing` | Growth $1,200 (up to 3 profiles) and Premium $2,000 (up to 5); comparison table, setup fees and add-ons, best-fit businesses, first 30 days, terms, FAQ |
| `/contact` | Inquiry form and contact details |
| `/privacy`, `/terms` | Templates that need legal review |

Prices are proposed starting prices: edit `plans` in `lib/site.ts`. Each plan has a `setupFee` (`null` shows a placeholder, `0` shows "No setup fee", a number shows the amount).

### Links that preselect the contact form

| Link | Effect |
|---|---|
| `/contact?package=growth` (`starter`, `dominate`) | Selects that package (and Google Business Profile as the service) |
| `/contact?service=seo` (`google-business-profile`, `website-design`, `ai-automation`) | Selects that service |

## Checking every link and button

With the production server running (`npm run build && npm start`):

```bash
npm run audit:site
```

It verifies the five-page structure, page titles and meta tags, every link and `#section` target, every tab from every page (desktop and mobile menu), the logo, the named buttons, pricing buttons, contact-form preselection, stage tabs, FAQ accordions, form validation, loading state, duplicate-submit protection, the honest "not connected" message and the success message, and that no page scrolls sideways on phones or tablets.

## Before launch: replace the placeholders

Anything in `[brackets]` or marked with an amber **PLACEHOLDER** badge is deliberately unfinished.

1. **`lib/site.ts`**: contact email, phone and hours; social URLs; reply time; setup fees; the setup-fee and contract answers in the pricing FAQ.
2. **`app/privacy` and `app/terms`**: have an attorney finalize them.
3. **`app/layout.tsx`**: add `address`, `telephone` and `areaServed` to the JSON-LD once confirmed, for local SEO.


## Contact form delivery

`POST /api/contact` validates on the server (the same rules as the browser, from `lib/contact.ts`), applies a honeypot and a basic rate limit, then delivers to one or more of:

- **Go High Level (recommended):** `GHL_API_KEY` (a Private Integration token with contacts and notes access) and `GHL_LOCATION_ID`. Each inquiry creates or updates the contact (tags: `website inquiry`, the service, the package) and adds a note with the details.
- **Webhook:** `CONTACT_WEBHOOK_URL`, for example a GHL workflow's Inbound Webhook trigger, or Zapier, Make or n8n. Sent from the server, so browser restrictions don't apply.
- **Email via Resend:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.

If none is configured, the API returns **503** and the visitor sees an honest "not connected yet" message. The form never shows a fake success.

## Optional settings

- `NEXT_PUBLIC_PORTAL_URL`: shows a "Client login" link in the navigation. It stays hidden until you have a real portal.
- `NEXT_PUBLIC_SITE_URL`: production URL, used for canonical links, the sitemap, Open Graph tags and schema.

## Website-builder export

`npm run export:builder` (with the production server running) produces paste-ready CSS, HTML and JS for each page in `export/`, formatted for Go High Level. See `export/HOW-TO-PASTE.md`.

## Brand assets (`public/`)

Cropped from the supplied logo: `webamp-logo.png` (full stacked logo), `webamp-mark.png` (icon), `webamp-wordmark.png`, `favicon.ico`, `icon-512.png`, `apple-icon.png` and `og.png` (the 1200×630 social share image).
