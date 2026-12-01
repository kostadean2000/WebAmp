/**
 * ────────────────────────────────────────────────────────────────────────────
 *  WebAmp — central site configuration
 *
 *  Everything a non-developer is likely to edit lives here: contact details,
 *  social links, pricing, and policy answers. Anything wrapped in [brackets]
 *  or flagged `placeholder: true` is a PLACEHOLDER that must be replaced
 *  with real information before launch.
 * ────────────────────────────────────────────────────────────────────────────
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** External scheduling link (Calendly / Cal.com…). Empty → CTAs route to /contact. */
export const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";

/** Client portal / login URL. Empty → the "Client login" link is hidden. */
export const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || "";

export const site = {
  name: "WebAmp",
  legalName: "[WebAmp legal entity name]",
  tagline: "Your website shouldn't just look good. It should grow your business.",
  description:
    "WebAmp builds and runs complete digital growth systems for small businesses: high-converting websites, AI-assisted lead response, CRM, local SEO and review automation — on one monthly plan.",
  /** PLACEHOLDERS — replace before launch */
  contact: {
    email: "hello@[your-domain].com",
    phone: "[(000) 000-0000]",
    location: "[City, State]",
    hours: "[Mon–Fri, 9am–6pm]",
  },
  /** Leave href empty to hide a social link. */
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
    { label: "X", href: "" },
  ],
  /** Typical first-reply time shown near the form. Placeholder until you commit to one. */
  responseTime: "[within 1 business day]",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Routes used by the main calls-to-action. */
export const cta = {
  strategyCall: bookingUrl || "/contact?intent=strategy-call",
  audit: "/contact?intent=website-audit",
  assessment: "/contact?intent=growth-assessment",
  contact: "/contact",
};

/* ────────────────────────────── Services ────────────────────────────── */

export type ServiceSlug =
  | "websites"
  | "automation"
  | "leads-crm"
  | "seo"
  | "marketing"
  | "reputation"
  | "analytics";

export interface Service {
  slug: ServiceSlug;
  title: string;
  short: string;
  problem: string;
  outcome: string;
  features: string[];
}

export const services: Service[] = [
  {
    slug: "websites",
    title: "Website Design & Development",
    short: "Fast, mobile-first websites engineered to turn visitors into calls, bookings and quote requests.",
    problem: "Most small-business sites look fine but leak customers: slow pages, buried phone numbers, no clear next step.",
    outcome: "A site that loads fast, ranks, and makes it effortless for a visitor to become a lead — and we keep it updated for you.",
    features: [
      "Custom design — no recycled templates",
      "Conversion-focused landing pages",
      "Mobile-first, responsive builds",
      "Performance & Core Web Vitals tuning",
      "Hosting, security & maintenance",
      "Ongoing content updates and support",
    ],
  },
  {
    slug: "automation",
    title: "AI & Business Automation",
    short: "Respond to every lead in seconds and let software handle the follow-ups, reminders and busywork.",
    problem: "Leads go cold while you're on a job. Admin tasks eat evenings. The same questions get answered again and again.",
    outcome: "An AI assistant and automated workflows that answer, qualify, book and remind — so nothing slips while you work.",
    features: [
      "AI chat assistant trained on your business",
      "Automated appointment booking",
      "Instant replies & follow-up sequences",
      "Lead qualification questions",
      "Team & customer notifications",
      "Workflow and process automation",
    ],
  },
  {
    slug: "leads-crm",
    title: "Lead Generation & CRM",
    short: "Capture every inquiry in one place and see exactly where each opportunity stands.",
    problem: "Leads are scattered across voicemail, email, DMs and sticky notes — and some never get a call back.",
    outcome: "One pipeline for every lead, with automatic follow-ups so prospects move forward without you chasing them.",
    features: [
      "High-converting lead capture forms",
      "CRM setup and integration",
      "Visual sales pipelines",
      "Automated follow-up & nurturing",
      "Lead source tracking",
      "Customer history in one place",
    ],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization",
    short: "Show up when nearby customers search for what you do — on Google Search and Maps.",
    problem: "If customers can't find you on page one or in the map pack, they call your competitor instead.",
    outcome: "A technically sound, locally optimized presence that earns more organic traffic month over month.",
    features: [
      "Local SEO & map pack visibility",
      "Google Business Profile optimization",
      "On-page & technical SEO",
      "Keyword and content strategy",
      "Site speed & structure improvements",
      "Monthly ranking & traffic reviews",
    ],
  },
  {
    slug: "marketing",
    title: "Digital Marketing & Growth",
    short: "Funnels, email campaigns and retention programs that turn one-time buyers into repeat customers.",
    problem: "Marketing happens in bursts — when you have time — so results are unpredictable.",
    outcome: "Always-on campaigns that bring past customers back and move new prospects toward a purchase.",
    features: [
      "Marketing funnels & landing pages",
      "Email marketing campaigns",
      "Campaign automation",
      "Customer retention & win-back",
      "Conversion rate optimization",
      "Quarterly growth strategy",
    ],
  },
  {
    slug: "reputation",
    title: "Reputation & Reviews",
    short: "Ask every happy customer for a review automatically — and catch unhappy ones before they post.",
    problem: "Great service doesn't turn into reviews unless someone asks. Most businesses forget to.",
    outcome: "A steady, authentic stream of reviews and feedback that builds trust before a customer ever calls.",
    features: [
      "Automated review requests",
      "Review monitoring & alerts",
      "Reply templates and workflows",
      "Private feedback collection",
      "Reputation growth strategy",
    ],
  },
  {
    slug: "analytics",
    title: "Analytics & Reporting",
    short: "Know where your leads come from, what converts, and what to improve next — in plain English.",
    problem: "Without tracking, you can't tell which marketing works, so you keep paying for what doesn't.",
    outcome: "Clear dashboards and monthly reports that tie your website and marketing to real leads and revenue.",
    features: [
      "Website & traffic analytics",
      "Lead and call tracking",
      "Conversion tracking",
      "Marketing performance reports",
      "Growth dashboards",
      "Actionable monthly recommendations",
    ],
  },
];

/* ────────────────────────────── Pricing ────────────────────────────── */

export interface Plan {
  id: string;
  name: string;
  headline: string;
  description: string;
  /** PLACEHOLDER — set your real monthly price, e.g. "$349". */
  price: string;
  /** PLACEHOLDER — set your setup / onboarding fee, or "No setup fee". */
  setup: string;
  featured?: boolean;
  includesLabel?: string;
  features: string[];
  cta: string;
}

export const pricingIsPlaceholder = true;

export const plans: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    headline: "Establish your online presence",
    description: "A professional, fast website and the digital foundation every business needs.",
    price: "$[___]",
    setup: "[Setup fee TBD]",
    features: [
      "Custom professional website",
      "Mobile-responsive design",
      "Hosting, SSL & security",
      "Monthly maintenance & updates",
      "Foundational on-page SEO",
      "Contact & lead capture forms",
      "Basic monthly reporting",
    ],
    cta: "Get started with Launch",
  },
  {
    id: "growth",
    name: "Growth",
    headline: "Generate more leads",
    description: "Turn your website into a lead engine with a CRM, AI assistant and automated follow-ups.",
    price: "$[___]",
    setup: "[Setup fee TBD]",
    featured: true,
    includesLabel: "Everything in Launch, plus",
    features: [
      "CRM setup & lead pipeline",
      "AI chat assistant",
      "Automated email follow-ups",
      "SMS follow-ups (with customer consent)",
      "Online appointment booking",
      "Review request automation",
      "Enhanced local SEO",
      "Analytics dashboard",
    ],
    cta: "Choose Growth",
  },
  {
    id: "scale",
    name: "Scale",
    headline: "Automate and scale",
    description: "A complete growth system with advanced automation, nurturing and priority support.",
    price: "$[___]",
    setup: "[Setup fee TBD]",
    includesLabel: "Everything in Growth, plus",
    features: [
      "Advanced, multi-step automations",
      "AI-powered workflows",
      "Advanced CRM workflows",
      "Lead nurturing campaigns",
      "Marketing automation",
      "Advanced reporting",
      "Conversion rate optimization",
      "Custom integrations",
      "Priority support",
    ],
    cta: "Talk to us about Scale",
  },
];

/** Comparison matrix for the /pricing page. true = included, string = detail, false = not included. */
export const planMatrix: { group: string; rows: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] }[] = [
  {
    group: "Website",
    rows: [
      { label: "Custom website design", values: [true, true, true] },
      { label: "Hosting, SSL & maintenance", values: [true, true, true] },
      { label: "Content updates", values: ["[x/mo]", "[x/mo]", "Priority"] },
      { label: "Conversion-focused landing pages", values: [false, "[x]", "[x]"] },
    ],
  },
  {
    group: "Leads & automation",
    rows: [
      { label: "Lead capture forms", values: [true, true, true] },
      { label: "CRM & lead pipeline", values: [false, true, true] },
      { label: "AI chat assistant", values: [false, true, true] },
      { label: "Automated email & SMS follow-up", values: [false, true, true] },
      { label: "Appointment booking", values: [false, true, true] },
      { label: "Advanced multi-step workflows", values: [false, false, true] },
      { label: "Custom integrations", values: [false, false, true] },
    ],
  },
  {
    group: "Visibility & reputation",
    rows: [
      { label: "On-page SEO", values: ["Foundational", "Enhanced", "Advanced"] },
      { label: "Google Business Profile optimization", values: [false, true, true] },
      { label: "Review request automation", values: [false, true, true] },
      { label: "Lead nurturing & marketing campaigns", values: [false, false, true] },
    ],
  },
  {
    group: "Reporting & support",
    rows: [
      { label: "Reporting", values: ["Basic", "Dashboard", "Advanced"] },
      { label: "Conversion rate optimization", values: [false, false, true] },
      { label: "Support", values: ["Standard", "Standard", "Priority"] },
    ],
  },
];

/* ────────────────────────────── FAQ ────────────────────────────── */

export const faqs: { q: string; a: string }[] = [
  {
    q: "What exactly does WebAmp do?",
    a: "We design, build and run the digital systems that bring a small business new customers: your website, lead capture, CRM, AI-assisted responses, automated follow-ups, local SEO, review requests and reporting. Instead of hiring five vendors, you get one team and one monthly plan.",
  },
  {
    q: "Who is WebAmp designed for?",
    a: "Owner-led and growing small-to-medium businesses — especially service businesses like contractors, home services, clinics, studios and local shops — that want more leads and less admin, without hiring an in-house marketing team.",
  },
  {
    q: "Do I need an existing website?",
    a: "No. Many clients start with nothing or with a site they've outgrown. If you already have one, we'll audit it first and recommend whether to improve it or rebuild.",
  },
  {
    q: "Can WebAmp build a website from scratch?",
    a: "Yes. Every plan includes a custom-designed website built around your services, your customers and the action you want visitors to take.",
  },
  {
    q: "What is included in the monthly subscription?",
    a: "It depends on the plan: Launch covers your website, hosting, maintenance, foundational SEO and lead forms; Growth adds the CRM, AI assistant, automated follow-ups, booking and review automation; Scale adds advanced automation, campaigns, CRO and priority support. See the pricing page for the full comparison.",
  },
  {
    q: "Can WebAmp automate my customer follow-ups?",
    a: "Yes, on the Growth and Scale plans. We set up email — and SMS where customers have opted in — sequences that respond to new inquiries instantly, remind people about appointments and follow up on quotes automatically.",
  },
  {
    q: "Can I manage my leads and customers?",
    a: "Yes. Growth and Scale include a CRM with a visual pipeline, so every lead, conversation and appointment lives in one place you can access from desktop or phone.",
  },
  {
    q: "Can WebAmp help me get more Google reviews?",
    a: "Yes. We automate polite review requests after each job or visit and help you monitor and respond to reviews. We only ever request reviews from real customers — we never buy, write or filter reviews in ways that break Google's policies.",
  },
  {
    q: "Do you offer SEO?",
    a: "Yes. Every plan includes on-page SEO fundamentals. Growth and Scale add local SEO, Google Business Profile optimization and ongoing improvements based on what your data shows.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "[Policy placeholder — state your term length, notice period and cancellation process here, e.g. month-to-month after an initial term.]",
  },
  {
    q: "How long does it take to launch?",
    a: "[Timeline placeholder — e.g. most Launch sites launch within X weeks of receiving your content; Growth and Scale systems typically take X–X weeks.] We'll give you a specific timeline after the discovery call.",
  },
  {
    q: "What happens after my website is built?",
    a: "That's when the real work starts. We host and maintain the site, keep it updated, monitor performance, review your results with you and keep improving your pages, automations and SEO month after month.",
  },
  {
    q: "Do I own my website?",
    a: "[Ownership placeholder — define what the client owns (domain, content, design, code) and what happens to the site and data if they cancel.] Your domain and your customer data should always remain yours.",
  },
  {
    q: "What platforms and software do you use?",
    a: "We choose proven, well-supported tools for each job — modern web frameworks and hosting for your site, and established CRM, scheduling, email/SMS and analytics platforms for your growth system. [List your standard stack here.] Where you already use tools you like, we'll integrate with them where possible.",
  },
];

/* ────────────────────────────── Industries ────────────────────────────── */

export const industries = [
  { name: "Home Services", icon: "House", note: "Book more jobs from local searches" },
  { name: "HVAC", icon: "Snowflake", note: "Capture urgent service calls 24/7" },
  { name: "Plumbing", icon: "Wrench", note: "Answer emergencies instantly" },
  { name: "Roofing", icon: "Hammer", note: "Turn storm-season traffic into quotes" },
  { name: "Contractors", icon: "HardHat", note: "Showcase projects, qualify bids" },
  { name: "Auto Detailing", icon: "SprayCan", note: "Online booking and rebooking" },
  { name: "Automotive", icon: "Car", note: "Fill service bays consistently" },
  { name: "Real Estate", icon: "Building", note: "Nurture buyers and sellers automatically" },
  { name: "Med Spas", icon: "Flower2", note: "Book consults and rebook treatments" },
  { name: "Dental Offices", icon: "Toothbrush", note: "Fill the chair, cut no-shows" },
  { name: "Fitness Studios", icon: "Dumbbell", note: "Convert trials into members" },
  { name: "Personal Trainers", icon: "HeartPulse", note: "Book sessions without the back-and-forth" },
  { name: "Restaurants", icon: "UtensilsCrossed", note: "Drive reservations and repeat visits" },
  { name: "Professional Services", icon: "Briefcase", note: "Qualify inquiries before the call" },
  { name: "Local Businesses", icon: "Store", note: "Be the obvious choice nearby" },
] as const;
