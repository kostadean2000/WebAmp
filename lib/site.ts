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
  id: "growth" | "premium";
  name: string;
  tagline: string;
  price: number;
  /** One-time setup fee in USD. */
  setupFee: number;
  profiles: string;
  featured?: boolean;
  badge?: string;
  includesLabel?: string;
  features: string[];
  cta: string;
}

/* Both plans work out to $400 per Google Business Profile. */
export const plans: Plan[] = [
  {
    id: "growth",
    name: "Growth",
    tagline: "More calls from Search and Maps for every location.",
    price: 1200,
    setupFee: 750,
    profiles: "Up to 3 Google Business Profiles",
    features: [
      "Profile setup and upkeep",
      "2 posts per profile a month",
      "Automated review requests by text and email",
      "Review replies within 2 business days",
      "Basic SEO on up to 5 website pages",
      "Core directory listings set up and corrected",
      "Missed-call text-back",
      "Monthly report: calls, reviews, rankings",
      "Quarterly 30-minute strategy call",
    ],
    cta: "Choose Growth",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Deeper SEO and AI that answers and books for you.",
    price: 2000,
    setupFee: 1250,
    profiles: "Up to 5 Google Business Profiles",
    featured: true,
    badge: "Advanced SEO + AI",
    includesLabel: "Everything in Growth, plus",
    features: [
      "4 posts per profile a month",
      "Quarterly competitor review",
      "AI-drafted review replies, approved by a person, within 1 business day",
      "Advanced SEO on up to 10 pages",
      "2 new service or city pages a month",
      "5 new listings or local links a month",
      "AI chat and text assistant that books appointments",
      "After-hours AI call answering, up to 200 minutes a month",
      "Leads by source and an AI visibility check",
      "Monthly 30-minute strategy call",
    ],
    cta: "Choose Premium",
  },
];

/** Full side-by-side comparison. */
export const planComparison: { feature: string; growth: string; premium: string }[] = [
  { feature: "Google Business Profiles", growth: "Up to 3", premium: "Up to 5" },
  { feature: "Profile setup and upkeep", growth: "Categories, services, photos, hours", premium: "Same, plus quarterly competitor review" },
  { feature: "Posts per profile", growth: "2 a month", premium: "4 a month" },
  { feature: "Review requests", growth: "Automated text and email", premium: "Same" },
  { feature: "Review replies", growth: "Drafted from templates, 2 business days", premium: "AI-drafted and approved by a person, 1 business day" },
  { feature: "SEO", growth: "Basic: titles, descriptions and contact details on up to 5 existing pages", premium: "Advanced: Growth work on up to 10 pages, technical fixes, schema, internal links" },
  { feature: "New content", growth: "Not included", premium: "2 service or city pages a month" },
  { feature: "Directory listings", growth: "Core listings set up and corrected", premium: "Same, plus 5 new listings or local links a month" },
  { feature: "Missed-call text-back", growth: "Included", premium: "Included" },
  { feature: "AI chat and text assistant", growth: "Not included", premium: "Answers common questions and books appointments" },
  { feature: "AI call answering", growth: "Not included", premium: "After hours, up to 200 minutes a month" },
  { feature: "Reporting", growth: "Monthly: calls, reviews, rankings", premium: "Same, plus leads by source and AI visibility check" },
  { feature: "Strategy call", growth: "Quarterly, 30 minutes", premium: "Monthly, 30 minutes" },
];

export const addOns: { item: string; price: string; note?: string }[] = [
  { item: "Growth setup", price: "$750", note: "One time" },
  { item: "Premium setup", price: "$1,250", note: "One time" },
  { item: "Extra profile", price: "$350", note: "Per month, on either plan" },
  { item: "Extra service or city page", price: "$200", note: "Each" },
  { item: "Suspended profile appeal", price: "$500", note: "Each, no guaranteed result" },
  { item: "Website build or paid ads", price: "Quoted", note: "Separately" },
];

export const bestFit: { who: string; why: string; plan: string }[] = [
  { who: "Dental, med spa and physical therapy groups", why: "Each staffed office can have its own profile.", plan: "Growth or Premium" },
  { who: "Law firms and medical practices", why: "Offices, plus eligible public-facing practitioners.", plan: "Premium" },
  { who: "HVAC, plumbing and roofing companies", why: "Each branch with its own staff and service area.", plan: "Growth or Premium" },
  { who: "Auto repair and tire shops", why: "Each shop can have its own profile.", plan: "Growth" },
];

export const onboardingSteps = [
  { title: "Sign and start", text: "Sign the agreement, pay setup and the first month, and fill in one intake form." },
  { title: "Give us access", text: "Add WebAmp as a manager on each profile. You stay the owner." },
  { title: "Record your starting point", text: "We log your calls, reviews and rankings so progress can be proven." },
  { title: "Fix the basics", text: "Profiles, website basics and core listings, done in the first 14 days." },
  { title: "Go live", text: "Review requests and missed-call text-back turn on. Premium's AI assistant is tested on 20 sample questions first." },
  { title: "First report", text: "Your first monthly report arrives on day 30." },
];

export const pricingPromises = [
  { title: "You own your profiles", text: "You always keep ownership of every profile. We only ever work as a manager." },
  { title: "Google Business Profile is free", text: "Google doesn't charge for it. Our fee is for managing it, and it's shown on every invoice." },
  { title: "No ranking guarantees", text: "No one can promise top placement, and we're not Google. We report real calls and reviews instead." },
  { title: "Easy to leave", text: "Ask to leave and we return full control and remove our access within 7 business days." },
  { title: "Honest reviews only", text: "Review requests go to every customer. We never buy reviews or offer rewards for them." },
];

export const pricingFaqs: { q: string; a: string }[] = [
  { q: "Is there a setup fee?", a: "Yes, one time: $750 for Growth and $1,250 for Premium." },
  { q: "Is there a contract?", a: "Plans start with a 90-day term, then continue month to month with 30 days' notice." },
  { q: "How am I billed?", a: "Monthly, in advance, by card or bank transfer. No payment is taken on this website." },
  { q: "I only have one location. Can I sign up?", a: "Yes. Growth still gives you the SEO, review and lead features, but Google allows one profile per real location, so you'll use one profile." },
  { q: "Can I add more profiles?", a: "Yes, $350 a month for each extra profile on either plan, for real locations only. If you need 5 profiles, Premium costs about the same as Growth plus two extras and includes much more." },
  { q: "Do you guarantee rankings?", a: "No. No one can guarantee placement on Google. We focus on the work that earns calls and show you the results every month." },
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
