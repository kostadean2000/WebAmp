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
  locations: string;
  featured?: boolean;
  badge?: string;
  includesLabel?: string;
  features: string[];
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "growth",
    name: "Growth",
    tagline: "Get found on Google and turn more searches into calls.",
    price: 1200,
    locations: "Up to 3 locations",
    features: [
      "Your Google listing set up and kept up to date",
      "Regular posts and photo updates",
      "Automatic review requests to your customers",
      "Replies to your reviews",
      "Website improvements to help you show up in search",
      "Your business details kept accurate across the web",
      "Automatic text-back when you miss a call",
      "A simple monthly results report",
      "A strategy call every 3 months",
    ],
    cta: "Choose Growth",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Everything in Growth, plus AI that answers and books for you.",
    price: 2000,
    locations: "Up to 5 locations",
    featured: true,
    badge: "Most complete",
    includesLabel: "Everything in Growth, plus",
    features: [
      "More posts, and a regular look at your competitors",
      "Faster review replies",
      "Deeper website improvements for search",
      "New pages for your services and cities every month",
      "More places online that list and link to your business",
      "An AI assistant that answers questions and books appointments",
      "AI that answers your calls after hours",
      "A report on where your new leads come from",
      "A strategy call every month",
    ],
    cta: "Choose Premium",
  },
];

/** Side-by-side comparison, in plain language. */
export const planComparison: { feature: string; growth: string; premium: string }[] = [
  { feature: "Locations", growth: "Up to 3", premium: "Up to 5" },
  { feature: "Google listing kept up to date", growth: "Included", premium: "Included, plus a regular competitor check" },
  { feature: "Posts and photos", growth: "Twice a month per location", premium: "Every week per location" },
  { feature: "Review requests", growth: "Included", premium: "Included" },
  { feature: "Review replies", growth: "Within 2 business days", premium: "Within 1 business day" },
  { feature: "Website improvements for search", growth: "The basics on your main pages", premium: "Deeper improvements across more pages" },
  { feature: "New website pages", growth: "Not included", premium: "2 new pages a month" },
  { feature: "Business details across the web", growth: "Kept accurate", premium: "Kept accurate, plus new listings every month" },
  { feature: "Missed-call text-back", growth: "Included", premium: "Included" },
  { feature: "AI assistant that books appointments", growth: "Not included", premium: "Included" },
  { feature: "AI call answering after hours", growth: "Not included", premium: "Included" },
  { feature: "Monthly results report", growth: "Calls, reviews and rankings", premium: "Same, plus where your leads come from" },
  { feature: "Strategy call", growth: "Every 3 months", premium: "Every month" },
];

export const bestFit: { who: string; why: string; plan: string }[] = [
  { who: "Dental, med spa and physical therapy offices", why: "Each office can have its own Google listing.", plan: "Growth or Premium" },
  { who: "Law firms and medical practices", why: "Offices, plus eligible practitioners, can each be listed.", plan: "Premium" },
  { who: "HVAC, plumbing and roofing companies", why: "Each branch can have its own Google listing.", plan: "Growth or Premium" },
  { who: "Auto repair and tire shops", why: "Each shop can have its own Google listing.", plan: "Growth" },
];

export const onboardingSteps = [
  { title: "Sign up", text: "Sign the agreement, pay your first month and fill in one short form." },
  { title: "Give us access", text: "Add WebAmp as a manager on your Google listings. You stay the owner." },
  { title: "Measure where you start", text: "We record your calls, reviews and rankings so you can see the progress." },
  { title: "Fix the basics", text: "Your listings, website basics and business details, done in the first 14 days." },
  { title: "Turn it on", text: "Review requests and missed-call text-back go live. On Premium, we test the AI assistant before it goes live." },
  { title: "First report", text: "Your first monthly report arrives on day 30." },
];

export const pricingPromises = [
  { title: "You own your listings", text: "Your Google listings always stay yours. We only manage them for you." },
  { title: "Google's listing is free", text: "Google doesn't charge for it. You pay us for managing it, and it's shown on every invoice." },
  { title: "No ranking guarantees", text: "No one can promise top spots on Google, and we're not Google. We show you real calls and reviews instead." },
  { title: "Easy to leave", text: "If you leave, we hand back full control within 7 business days." },
  { title: "Honest reviews only", text: "We ask every customer for a review. We never buy reviews or offer rewards for them." },
];

export const pricingFaqs: { q: string; a: string }[] = [
  { q: "Is there a setup fee?", a: "No. You pay the monthly price and nothing else to get started." },
  { q: "Is there a contract?", a: "Plans start with a 90-day term, then continue month to month. Cancel any time after that with 30 days' notice." },
  { q: "How am I billed?", a: "Monthly, in advance, by card or bank transfer. No payment is taken on this website." },
  { q: "I only have one location. Can I sign up?", a: "Yes. Growth still helps you get found and get more reviews and calls. Google allows one listing per real location, so you'll use one." },
  { q: "What if I have more locations?", a: "Additional locations can be added to either plan for $350 a month each." },
  { q: "Do you guarantee rankings?", a: "No. No one can guarantee placement on Google. We focus on the work that brings in calls and show you the results every month." },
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
