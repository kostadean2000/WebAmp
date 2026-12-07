/**
 * ────────────────────────────────────────────────────────────────────────────
 *  WebAmp — central site configuration and copy
 *  Anything wrapped in [brackets] is a PLACEHOLDER to replace before launch.
 * ────────────────────────────────────────────────────────────────────────────
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** External scheduling link (Calendly / Cal.com / GHL calendar…). Empty → consultation buttons go to /contact. */
export const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";

/** Client portal / login URL. Empty → the "Client login" link is hidden. */
export const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || "";

export const site = {
  name: "WebAmp",
  legalName: "[WebAmp legal entity name]",
  description:
    "Websites, CRM and AI automation for high-ticket businesses: dental practices, medical imaging and radiology centers, plumbers and electricians.",
  /** PLACEHOLDERS — replace before launch */
  contact: {
    email: "hello@[your-domain].com",
    phone: "[(000) 000-0000]",
    location: "[City, State]",
    hours: "[Mon–Fri, 9:00 am – 5:00 pm]",
  },
  /** Leave href empty to hide a social link. */
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
    { label: "X", href: "" },
  ],
  responseTime: "[within 1 business day]",
};

/** The five main pages, in navigation order. */
export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const cta = {
  consultation: bookingUrl || "/contact?intent=consultation",
  contact: "/contact",
  services: "/services",
  pricing: "/pricing",
};

/* ────────────────────────────── Services ────────────────────────────── */

export type ServiceSlug = "websites" | "ai-automation" | "leads-crm" | "booking" | "reputation" | "seo";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Short name used on buttons. */
  short: string;
  summary: string;
  features: string[];
  result: string;
}

export const services: Service[] = [
  {
    slug: "websites",
    title: "Website Design & Development",
    short: "Websites",
    summary: "A fast, credible website built to turn visitors into calls and booked appointments.",
    features: ["Custom, mobile-first design", "Service and location pages", "Lead capture forms", "Hosting and maintenance"],
    result: "More visitors become inquiries.",
  },
  {
    slug: "ai-automation",
    title: "AI Automation & AI Receptionists",
    short: "AI Automation",
    summary: "Answer every call, text and chat instantly, even after hours.",
    features: ["AI receptionist", "AI website chat", "Missed-call text-back", "Automated follow-up"],
    result: "No high-value lead goes unanswered.",
  },
  {
    slug: "leads-crm",
    title: "Lead Generation & CRM Systems",
    short: "CRM",
    summary: "Every lead in one pipeline, with automatic follow-up until they book.",
    features: ["CRM setup", "Sales pipeline", "Lead tracking", "Automated nurturing"],
    result: "Nothing slips through the cracks.",
  },
  {
    slug: "booking",
    title: "Appointment Booking & Follow-Up",
    short: "Booking",
    summary: "Online booking with reminders that keep your schedule full.",
    features: ["Online scheduling", "SMS and email reminders", "No-show follow-up", "Estimate and treatment-plan follow-up"],
    result: "More booked appointments, fewer no-shows.",
  },
  {
    slug: "reputation",
    title: "Reputation & Review Management",
    short: "Reviews",
    summary: "Ask every happy patient or customer for a review, automatically.",
    features: ["Automated review requests", "Private feedback first", "Review monitoring"],
    result: "A stronger reputation that wins bigger jobs.",
  },
  {
    slug: "seo",
    title: "SEO & Digital Growth",
    short: "SEO",
    summary: "Rank for the high-value services people search for in your area.",
    features: ["Local SEO", "Google Business Profile", "Website optimization"],
    result: "More qualified traffic from Google.",
  },
];

/* ────────────────────────────── Who we serve ────────────────────────────── */

export const markets = [
  {
    id: "healthcare",
    name: "Healthcare Clinics",
    note: "Fill your schedule with high-value patients and procedures.",
    segments: [
      { name: "Dental Practices", icon: "Toothbrush", detail: "Implants, orthodontics, cosmetic and new patients" },
      { name: "Medical Imaging & Radiology", icon: "ScanLine", detail: "MRI, CT, ultrasound and referral scheduling" },
    ],
  },
  {
    id: "contractors",
    name: "Contractors",
    note: "Win more large jobs and follow up on every estimate.",
    segments: [
      { name: "Plumbers", icon: "Wrench", detail: "Repipes, water heaters, sewer lines and emergencies" },
      { name: "Electricians", icon: "Zap", detail: "Panel upgrades, EV chargers, rewiring and generators" },
    ],
  },
] as const;

/* ────────────────────────────── Why WebAmp ────────────────────────────── */

export const advantages = [
  { title: "Built for high-ticket work", text: "When one patient or job is worth thousands, every missed lead costs real money." },
  { title: "Instant response", text: "Calls, texts and forms get answered in seconds, day or night." },
  { title: "One connected system", text: "Website, CRM, AI, booking and reviews working together." },
  { title: "Done for you", text: "We set it up, run it and keep improving it." },
];

/* ────────────────────────────── Pricing ────────────────────────────── */

export interface Plan {
  id: "launch" | "scale";
  name: string;
  tagline: string;
  price: number;
  featured?: boolean;
  badge?: string;
  includesLabel?: string;
  features: string[];
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    tagline: "Capture and convert every lead.",
    price: 1000,
    features: [
      "CRM and sales pipeline",
      "Lead capture forms",
      "Website integration",
      "Missed-call text-back",
      "SMS and email follow-up",
      "Online booking and reminders",
      "Review request automation",
      "Monthly reporting",
    ],
    cta: "Choose Launch",
  },
  {
    id: "scale",
    name: "Scale",
    tagline: "A fully automated growth system.",
    price: 2000,
    featured: true,
    badge: "Complete system",
    includesLabel: "Everything in Launch, plus",
    features: [
      "AI receptionist",
      "AI website chat",
      "Advanced lead qualification",
      "Estimate and treatment-plan follow-up",
      "Reactivation campaigns",
      "Multiple lead funnels",
      "Custom integrations",
      "Advanced reporting",
      "Priority support",
    ],
    cta: "Choose Scale",
  },
];

export const usageNote =
  "Phone, SMS, email and AI usage are billed separately based on actual usage, where applicable. We estimate these with you before you start.";

export const pricingFaqs: { q: string; a: string }[] = [
  { q: "Are there other costs?", a: usageNote },
  { q: "Is there a contract?", a: "[Policy placeholder — term length, notice period and cancellation.]" },
  { q: "Can I switch plans?", a: "Yes. You can move from Launch to Scale at any time." },
  { q: "Which plan is right for me?", a: "Launch covers lead capture, follow-up and booking. Scale adds AI and advanced automation for busier teams. We'll recommend one on your consultation." },
];

/* ────────────────────────────── About ────────────────────────────── */

export const aboutDifferences = [
  { title: "Outcomes first", text: "We measure success in booked patients and jobs." },
  { title: "Simple to use", text: "You get a working system, not more software to learn." },
  { title: "Connected", text: "Every tool shares the same data and workflows." },
  { title: "Built to scale", text: "Add locations, services and automation as you grow." },
];
