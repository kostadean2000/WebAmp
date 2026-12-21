/**
 * ────────────────────────────────────────────────────────────────────────────
 *  WebAmp — central site configuration and copy.
 *  Edit prices, services and contact details here.
 *  Anything wrapped in [brackets] is a PLACEHOLDER to replace before launch.
 * ────────────────────────────────────────────────────────────────────────────
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Client portal / login URL. Empty → the "Client login" link is hidden. */
export const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || "";

export const site = {
  name: "WebAmp",
  legalName: "[WebAmp legal entity name]",
  description:
    "Google Business Profile setup and optimization, local SEO, websites and AI automation for local businesses.",
  /** PLACEHOLDERS — replace before launch */
  contact: {
    email: "hello@[your-domain].com",
    phone: "[(000) 000-0000]",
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
  getStarted: "/book",
  contact: "/contact",
  services: "/services",
  pricing: "/pricing",
};

export const industries = [
  "HVAC", "Plumbing", "Roofing", "Electricians", "Pest Control", "Dentists", "Med Spas", "Auto Repair", "Landscaping", "Cleaning",
];

/* ────────────────────────────── Services ────────────────────────────── */

export type ServiceSlug = "google-business-profile" | "seo" | "website-design" | "ai-automation";

export interface Service {
  slug: ServiceSlug;
  name: string;
  /** Value used by the contact form's "Service Interested In" field. */
  formValue: string;
  card: string;
  headline: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    slug: "google-business-profile",
    name: "Google Business Profile",
    formValue: "google-business-profile",
    card: "Get listed, optimized and positioned to attract more local customers.",
    headline: "Get Your Business on the Map.",
    description: "Establish and optimize your Google Business Profile so local customers can discover your business.",
    features: [
      "Profile creation and setup",
      "Business information optimization",
      "Categories and services",
      "Business description",
      "Service and product listings",
      "Photos and visual content",
      "Google Maps visibility",
      "Ongoing maintenance and updates",
    ],
  },
  {
    slug: "seo",
    name: "SEO",
    formValue: "seo",
    card: "Help customers find your business on search engines.",
    headline: "Get Found Where Customers Search.",
    description: "Improve your search visibility so more potential customers discover your business.",
    features: ["Local SEO", "Keyword research", "On-page SEO", "Website optimization", "Local citations", "Google Business Profile SEO", "Performance tracking"],
  },
  {
    slug: "website-design",
    name: "Website Design",
    formValue: "website-design",
    card: "Modern websites designed to turn visitors into customers.",
    headline: "Turn Your Website Into a Customer-Generating Tool.",
    description: "Modern, mobile-friendly websites built to earn trust and convert visitors.",
    features: ["Custom design", "Mobile-responsive layouts", "Landing pages", "Lead capture forms", "Contact and booking integrations", "Website maintenance"],
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    formValue: "ai-automation",
    card: "Automate customer communication, follow-up and repetitive tasks.",
    headline: "Let AI Handle the Repetitive Work.",
    description: "Automate customer communication, lead follow-up and everyday tasks.",
    features: ["AI website chat", "AI receptionist", "Missed-call text-back", "Automated lead follow-up", "Appointment reminders", "Communication workflows", "CRM automation"],
  },
];

/* ────────────────────────────── Pricing ────────────────────────────── */
/* Proposed starting prices — edit them here. */

export interface Plan {
  id: "starter" | "growth" | "dominate";
  name: string;
  tagline: string;
  price: number;
  /** One-time setup fee in USD. null = not decided yet (shown as a placeholder). 0 = no setup fee. */
  setupFee: number | null;
  featured?: boolean;
  includesLabel?: string;
  features: string[];
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Establish your online presence.",
    price: 297,
    setupFee: null,
    features: [
      "Google Business Profile setup",
      "Business information optimization",
      "Category selection",
      "Description optimization",
      "Initial profile improvements",
      "Basic profile maintenance",
    ],
    cta: "Book Appointment",
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Improve your local visibility.",
    price: 497,
    setupFee: null,
    featured: true,
    includesLabel: "Everything in Starter, plus",
    features: [
      "Ongoing profile optimization",
      "Google Maps visibility improvements",
      "Service and product optimization",
      "Photo and content updates",
      "Local SEO support",
      "Monthly performance reporting",
    ],
    cta: "Choose Growth",
  },
  {
    id: "dominate",
    name: "Dominate",
    tagline: "A complete digital growth system.",
    price: 997,
    setupFee: null,
    includesLabel: "Everything in Growth, plus",
    features: [
      "Advanced local SEO",
      "Website design or optimization",
      "AI automation",
      "Lead capture and follow-up",
      "Reputation management workflows",
      "Advanced reporting",
      "Priority support",
    ],
    cta: "Choose Dominate",
  },
];

export const usageNote =
  "AI automation usage (calls, texts, AI messages) is billed separately based on actual usage. We'll estimate it with you before you start.";

export const pricingFaqs: { q: string; a: string }[] = [
  { q: "Is there a setup fee?", a: "[Setup fee placeholder — state the amount for each plan, or that there is none.]" },
  { q: "Are there other costs?", a: usageNote },
  { q: "Is there a contract?", a: "[Policy placeholder — term length, notice period and cancellation.]" },
  { q: "Can I change plans?", a: "Yes. You can move up or down as your needs change." },
  { q: "Do you guarantee rankings?", a: "No one can guarantee Google rankings. We focus on the work that improves visibility and report on progress." },
];

/* ────────────────────────────── Shared lists ────────────────────────────── */

export const homeBenefits = [
  { title: "Better Online Visibility", text: "Show up where local customers look." },
  { title: "More Customer Opportunities", text: "Turn searches into calls and visits." },
  { title: "Professional Digital Presence", text: "Make a strong first impression." },
  { title: "Smarter Business Automation", text: "Let AI handle the busywork." },
];

export const homeSteps = [
  { title: "Discover", text: "We learn about your business." },
  { title: "Build", text: "We create and optimize your digital presence." },
  { title: "Grow", text: "We help you improve visibility and conversions." },
];

export const aboutSteps = [
  { title: "Understand Your Business", text: "Your services, area and goals." },
  { title: "Build Your Digital Presence", text: "Profile, search, website and automation." },
  { title: "Help You Grow", text: "Ongoing optimization and reporting." },
];

export const aboutBenefits = [
  { title: "Modern Technology", text: "Current tools, set up properly." },
  { title: "Customized Solutions", text: "Built around your business." },
  { title: "Focus on Local Businesses", text: "We know how local customers buy." },
  { title: "Growth-Oriented Strategies", text: "Every step aims at more customers." },
];
