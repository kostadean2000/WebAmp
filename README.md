# WebAmp — marketing website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons · Geist font. No animation library; motion is CSS plus a small IntersectionObserver `Reveal` component, and it respects `prefers-reduced-motion`.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Deploy on Vercel (recommended), Netlify or any Node host. `/api/contact` needs a server runtime, so don't use a static export.

## Checking every link and button

With the production server running (`npm run build && npm start`), run:

```bash
npm run audit:site
```

It visits every page, verifies every link and `#section` target, clicks every tab (desktop and mobile menu), the process tabs, the growth-system diagram, the FAQ, the "Choose plan"/"Get audit" buttons (which must preselect the contact form) and submits the contact form.

## Pages

| Route | Contents |
|---|---|
| `/` (Home) | Landing page: hero, trust bar, services preview, growth-system diagram, comparison, industries, plan preview, case studies, testimonials, CTA |
| `/solutions` | Growth-system diagram, comparison, industries (linked from the footer; not a tab) |
| `/services` | Detailed section per service (`/services#seo` etc.) and the process |
| `/pricing` | Plan cards, full comparison table, FAQ |
| `/about` | Story, beliefs, principles, team (placeholders) |
| `/contact` | Lead form (`?intent=website-audit`, `growth-assessment`, `strategy-call`, `plan-growth`… preselects the request type) |
| `/privacy`, `/terms` | Templates that need legal review |

## Before launch: replace the placeholders

Anything in `[brackets]` or marked with an amber **PLACEHOLDER** badge is deliberately unfinished.

1. **`lib/site.ts`** is where you edit almost everything: contact details, social URLs, response time, **plan prices and setup fees** (`plans`, then set `pricingIsPlaceholder = false`), comparison-table values, and the **FAQ policy answers** (cancellation, launch timeline, ownership, software stack).
2. **`components/sections/Proof.tsx`**: case studies and testimonials. Use only real, client-approved results and reviews.
3. **`app/about/page.tsx`**: team bios and photos.
4. **`app/privacy` and `app/terms`**: have an attorney finalise them.
5. **`app/layout.tsx`**: add `address`, `telephone` and `areaServed` to the `ProfessionalService` JSON-LD once confirmed, for local SEO.

## Contact form delivery

`POST /api/contact` validates on the server (the same rules the browser uses, from `lib/contact.ts`), applies a honeypot and a basic rate limit, and then delivers to **one or both** of:

- **Email via Resend**: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (sender on a verified domain)
- **Webhook / CRM**: `CONTACT_WEBHOOK_URL`. It receives a JSON lead (`name, business, email, phone, website, industry, services[], challenge, message, requestType, submittedAt, source`). Point it at Zapier, Make, n8n, or a HubSpot / GoHighLevel inbound webhook to create CRM contacts and start follow-up automations.

If neither is configured, the API returns **503** and the visitor sees an honest "not connected yet" error with your email as a fallback. The form never shows a fake success.

## Optional settings

- `NEXT_PUBLIC_BOOKING_URL`: Calendly or Cal.com link. When set, every "Book a Strategy Call" button opens it, and the form's success screen offers it. When empty, those buttons go to `/contact?intent=strategy-call`.
- `NEXT_PUBLIC_PORTAL_URL`: shows a "Client login" link in the nav. It stays hidden until you have a real portal.
- `NEXT_PUBLIC_SITE_URL`: production URL, used for canonical links, the sitemap, Open Graph tags and schema.

## Pricing strategy suggestion

Charge a one-time setup fee to cover the build, plus a monthly fee for hosting, management and the software stack. Use a short minimum term (for example 6 months) that then runs month to month. Anchor Growth as the recommended tier: price Scale so that Growth looks like the obvious value, and keep Launch as the low-risk entry point that you upsell from.

## Brand assets (`public/`)

These were cropped from the supplied logo: `webamp-logo.png` (full stacked logo), `webamp-mark.png` (icon), `webamp-wordmark.png`, `favicon.ico`, `icon-512.png`, `apple-icon.png` and `og.png` (the 1200×630 social share image).
