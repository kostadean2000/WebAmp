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
| `/` Home | Hero with dashboard visual, What We Do (6 services → `/services#…`), the five-stage WebAmp Growth System, Why Choose WebAmp, Industries We Help, final call to action |
| `/services` | One section per service: what it does, why a business needs it, how WebAmp implements it, benefits, what's included, and an "Ask About…" button that preselects that service on the contact form |
| `/about` | About WebAmp, mission, four-stage approach, why WebAmp, call to action |
| `/pricing` | Launch / Growth (recommended) / Scale with setup fees, usage-based charges notice, comparison table, pricing FAQ |
| `/contact` | Contact form, consultation call-to-action, contact details, what happens next |
| `/privacy`, `/terms` | Templates that need legal review (not part of the main navigation) |

### Links that preselect the contact form

| Link | Effect |
|---|---|
| `/contact?package=growth` (`launch`, `scale`) | Selects that package and shows a confirmation note |
| `/contact?service=seo` (`websites`, `ai-automation`, `leads-crm`, `booking`, `reputation`) | Ticks that service |
| `/contact?intent=consultation` | Ticks "I'd like to book a free consultation call" |

## Checking every link and button

With the production server running (`npm run build && npm start`):

```bash
npm run audit:site
```

It verifies the five-page structure, page titles and meta tags, every link and `#section` target, every tab from every page (desktop and mobile menu), the logo, the named buttons, pricing buttons, contact-form preselection, stage tabs, FAQ accordions, form validation, loading state, duplicate-submit protection, the honest "not connected" message and the success message, and that no page scrolls sideways on phones or tablets.

## Before launch: replace the placeholders

Anything in `[brackets]` or marked with an amber **PLACEHOLDER** badge is deliberately unfinished.

1. **`lib/site.ts`**: contact email, phone, hours and location; social URLs; reply time; the pricing FAQ policy answers (contract term, payment, upgrades, new-website pricing).
2. **`app/privacy` and `app/terms`**: have an attorney finalize them.
3. **`app/layout.tsx`**: add `address`, `telephone` and `areaServed` to the JSON-LD once confirmed, for local SEO.

Prices, setup fees and plan features also live in `lib/site.ts` (`plans`, `planMatrix`, `usageNote`).

## Contact form delivery

`POST /api/contact` validates on the server (the same rules the browser uses, from `lib/contact.ts`), applies a honeypot and a basic rate limit, and then delivers to **one or both** of:

- **Email via Resend**: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (a sender on a domain you verified in Resend).
- **Webhook / CRM**: `CONTACT_WEBHOOK_URL`. It receives a JSON lead: `name, business, email, phone, website, industry, services[], package, message, consultationRequested, submittedAt, source`. Point it at Zapier, Make, n8n, or your CRM's inbound webhook (for example HubSpot or GoHighLevel).

If neither is configured, the API returns **503** and the visitor sees an honest "not connected yet" message with your email as a fallback. The form never shows a fake success.

## Optional settings

- `NEXT_PUBLIC_BOOKING_URL`: Calendly or Cal.com link. When set, every "Book a Consultation" button opens it, and the success screen offers it. When empty, those buttons go to `/contact?intent=consultation`.
- `NEXT_PUBLIC_PORTAL_URL`: shows a "Client login" link in the navigation. It stays hidden until you have a real portal.
- `NEXT_PUBLIC_SITE_URL`: production URL, used for canonical links, the sitemap, Open Graph tags and schema.

## Website-builder export

`npm run export:builder` (with the production server running) produces paste-ready CSS, HTML and JS for each page in `export/`. See `export/HOW-TO-PASTE.md`.

## Brand assets (`public/`)

Cropped from the supplied logo: `webamp-logo.png` (full stacked logo), `webamp-mark.png` (icon), `webamp-wordmark.png`, `favicon.ico`, `icon-512.png`, `apple-icon.png` and `og.png` (the 1200×630 social share image).
