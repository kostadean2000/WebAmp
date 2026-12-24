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
  id: "essential" | "premium";
  name: string;
  tagline: string;
  price: number;
  profiles: string;
  featured?: boolean;
  badge?: string;
  includesLabel?: string;
  features: string[];
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "essential",
    name: "Essential",
    tagline: "The core work to get found on Google and earn more reviews.",
    price: 1200,
    profiles: "3 Google Business Profiles",
    features: [
      "Basic profile optimization",
      "2 Google posts per profile a month",
      "Basic keyword research",
      "Basic local SEO",
      "Basic website SEO",
      "Basic competitor analysis",
      "Review monitoring",
      "Automated review requests",
      "Basic CRM integration",
      "Monthly reporting",
    ],
    cta: "Choose Essential",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Advanced SEO plus AI and automation that follow up for you.",
    price: 2000,
    profiles: "5 Google Business Profiles",
    featured: true,
    badge: "Most complete",
    includesLabel: "Everything in Essential, upgraded to",
    features: [
      "Advanced profile optimization",
      "4 Google posts per profile a month",
      "Advanced keyword research and local SEO",
      "Expanded website SEO",
      "2 location pages optimized a month",
      "Advanced competitor analysis",
      "AI review assistance",
      "AI website chatbot",
      "Missed-call text-back",
      "Automated lead follow-up",
      "Advanced CRM integration and reporting",
      "Priority support",
    ],
    cta: "Choose Premium",
  },
];

/** Plan comparison, exactly as listed in the pricing plan. "—" = not included, "Yes" = included. */
export const planComparison: { feature: string; essential: string; premium: string }[] = [
  { feature: "Monthly price", essential: "$1,200", premium: "$2,000" },
  { feature: "Google Business Profiles", essential: "3", premium: "5" },
  { feature: "Profile optimization", essential: "Basic", premium: "Advanced" },
  { feature: "Google posts/profile", essential: "2/mo", premium: "4/mo" },
  { feature: "Keyword research", essential: "Basic", premium: "Advanced" },
  { feature: "Local SEO", essential: "Basic", premium: "Advanced" },
  { feature: "Website SEO", essential: "Basic", premium: "Expanded" },
  { feature: "Location page optimization", essential: "—", premium: "2/mo" },
  { feature: "Competitor analysis", essential: "Basic", premium: "Advanced" },
  { feature: "Review monitoring", essential: "Yes", premium: "Yes" },
  { feature: "Automated review requests", essential: "Yes", premium: "Yes" },
  { feature: "AI review assistance", essential: "—", premium: "Yes" },
  { feature: "AI website chatbot", essential: "—", premium: "Yes" },
  { feature: "Missed-call text-back", essential: "—", premium: "Yes" },
  { feature: "Automated lead follow-up", essential: "—", premium: "Yes" },
  { feature: "CRM integration", essential: "Basic", premium: "Advanced" },
  { feature: "Monthly reporting", essential: "Yes", premium: "Advanced" },
  { feature: "Priority support", essential: "—", premium: "Yes" },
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
