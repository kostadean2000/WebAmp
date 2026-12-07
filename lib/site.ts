/**
 * ────────────────────────────────────────────────────────────────────────────
 *  WebAmp — central site configuration and copy
 *
 *  Contact details, social links, services, pricing and FAQ answers live here.
 *  Anything wrapped in [brackets] is a PLACEHOLDER to replace before launch.
 * ────────────────────────────────────────────────────────────────────────────
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** External scheduling link (Calendly / Cal.com…). Empty → consultation buttons go to /contact. */
export const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";

/** Client portal / login URL. Empty → the "Client login" link is hidden. */
export const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || "";

export const site = {
  name: "WebAmp",
  legalName: "[WebAmp legal entity name]",
  description:
    "WebAmp helps HVAC, plumbing, roofing, pest control, med spa, dental and other local businesses grow with modern websites, CRM and lead capture, AI automation, appointment booking and review management.",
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
  /** Typical first-reply time shown after a form submission. Placeholder until you commit to one. */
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

/** Routes used by the calls-to-action. */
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
  /** Short name used on chips and form options. */
  short: string;
  summary: string;
  what: string;
  why: string;
  how: string;
  benefits: string[];
  features: string[];
}

export const services: Service[] = [
  {
    slug: "websites",
    title: "Website Design & Development",
    short: "Website Design",
    summary: "Fast, mobile-first websites built to turn visitors into calls, quote requests and bookings.",
    what: "We design and build a professional website around your services, your service area and the one action you want visitors to take.",
    why: "Most customers check your website before they call. A slow, dated or confusing site sends them to the next company in the search results.",
    how: "We plan the pages with you, write conversion-focused layouts, connect every form to your CRM, and then host and maintain the site for you.",
    benefits: ["More visitors become inquiries", "A site that works on every phone", "No more chasing a web developer for updates"],
    features: ["Professional business websites", "Mobile-responsive design", "Landing pages", "Lead capture forms", "Conversion-focused layouts", "Website maintenance"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation & AI Receptionists",
    short: "AI Automation",
    summary: "Answer, qualify and follow up with every inquiry automatically, even after hours.",
    what: "AI chat, an AI receptionist and automated replies respond to calls, texts and website inquiries the moment they come in.",
    why: "Leads go cold fast. When the phone rings during a job or after hours, the business that answers first usually wins the work.",
    how: "We train the assistant on your services, pricing guidelines and FAQs, set clear hand-off rules to your team, and connect everything to your CRM.",
    benefits: ["Faster response to every lead", "Fewer missed calls turning into lost jobs", "Less time spent answering the same questions"],
    features: ["AI-powered customer communication", "Automated responses to inquiries", "AI website chat", "AI receptionist solutions", "Missed-call text-back", "Automated customer follow-up"],
  },
  {
    slug: "leads-crm",
    title: "Lead Generation & CRM Systems",
    short: "Lead Gen & CRM",
    summary: "Capture every lead in one place and always know who needs a follow-up.",
    what: "A CRM and lead capture system that collects calls, forms and messages into one organized sales pipeline.",
    why: "When leads live in voicemail, email, sticky notes and DMs, some never get called back. Each one that slips is revenue you already paid to attract.",
    how: "We set up your CRM, design pipeline stages that match how you sell, connect your lead sources and build automated nurturing sequences.",
    benefits: ["Every lead tracked from first contact to closed job", "A clear view of your sales pipeline", "Consistent follow-up without extra effort"],
    features: ["Lead capture systems", "CRM implementation", "Customer pipeline management", "Lead tracking", "Automated lead nurturing", "Sales pipeline organization"],
  },
  {
    slug: "booking",
    title: "Appointment Booking & Follow-Up",
    short: "Booking & Follow-Up",
    summary: "Let customers book online, then remind and follow up with them automatically.",
    what: "Online scheduling with automated reminders, confirmations and follow-up messages by email and text.",
    why: "Phone tag slows down bookings, and no-shows waste your team's time. Automated reminders and follow-ups fix both.",
    how: "We connect online booking to your calendar and CRM, then set up reminder, confirmation, no-show and follow-up sequences that sound like you.",
    benefits: ["More booked appointments", "Fewer no-shows", "Customers stay informed without extra calls"],
    features: ["Online appointment scheduling", "Automated appointment reminders", "Customer follow-up", "Missed appointment follow-up", "Automated email and SMS communication"],
  },
  {
    slug: "reputation",
    title: "Reputation & Review Management",
    short: "Review Management",
    summary: "Ask every happy customer for a review and catch concerns before they go public.",
    what: "Automated review requests and feedback workflows that run after every completed job or visit.",
    why: "Most people read reviews before choosing a local business. Great service doesn't turn into reviews unless someone asks.",
    how: "We set up review requests that send at the right moment, route unhappy feedback to you privately, and monitor new reviews so you can respond.",
    benefits: ["A steady flow of genuine reviews", "A chance to resolve issues privately", "A stronger first impression online"],
    features: ["Automated review requests", "Customer feedback workflows", "Online reputation management", "Review monitoring"],
  },
  {
    slug: "seo",
    title: "SEO & Digital Growth",
    short: "SEO & Growth",
    summary: "Show up when nearby customers search for what you do, on Google Search and Maps.",
    what: "Local SEO, website optimization and Google Business Profile support that improve how often you appear in local searches.",
    why: "If customers can't find you on the first page or in the map results, they call a competitor instead.",
    how: "We fix technical and on-page issues, strengthen your Google Business Profile, target the services and areas you want, and review progress with you.",
    benefits: ["More visibility in local search", "More organic traffic over time", "A clear plan for growth"],
    features: ["Local SEO", "Website optimization", "Google Business Profile support", "Search visibility improvements", "Digital growth strategy"],
  },
];

/* ────────────────────────────── Why WebAmp ────────────────────────────── */

export const advantages = [
  { title: "All-in-one digital growth", text: "Website, CRM, automation, booking, reviews and SEO from one team, built to work together." },
  { title: "AI-powered automation", text: "AI chat and receptionist tools handle routine conversations so your team can focus on the work." },
  { title: "Faster lead response", text: "New inquiries get an instant reply, day or night, instead of waiting for someone to call back." },
  { title: "Better customer communication", text: "Confirmations, reminders and follow-ups go out on time, every time." },
  { title: "Simpler operations", text: "Leads, conversations and appointments live in one place instead of five different apps." },
  { title: "Technology that scales", text: "Start with what you need now and add automation and integrations as you grow." },
  { title: "Built around your business", text: "Every system is configured for your services, your area and the way your team works." },
];

/* ────────────────────────────── Industries ────────────────────────────── */

export const industries = [
  { name: "HVAC", icon: "Snowflake", note: "Capture urgent service calls around the clock" },
  { name: "Plumbing", icon: "Wrench", note: "Respond to emergencies before a competitor does" },
  { name: "Roofing", icon: "Hammer", note: "Follow up on every estimate automatically" },
  { name: "Pest Control", icon: "Bug", note: "Book treatments and recurring service plans" },
  { name: "Med Spas", icon: "Flower2", note: "Fill consultations and rebook treatments" },
  { name: "Dental", icon: "Toothbrush", note: "Reduce no-shows and grow new patients" },
  { name: "Local Service Businesses", icon: "Store", note: "Win more of the customers searching nearby" },
] as const;

/* ────────────────────────────── Pricing ────────────────────────────── */

export interface Plan {
  id: "launch" | "growth" | "scale";
  name: string;
  tagline: string;
  price: number;
  setup: number;
  featured?: boolean;
  includesLabel?: string;
  features: string[];
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    tagline: "For businesses that need a professional digital foundation.",
    price: 297,
    setup: 500,
    features: [
      "CRM setup",
      "Lead capture forms",
      "Basic sales pipeline",
      "Website integration",
      "Missed-call text-back",
      "Basic email automation",
      "Review request automation",
      "Basic support",
    ],
    cta: "Get Started",
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For businesses that want to improve lead conversion and automate customer communication.",
    price: 597,
    setup: 1000,
    featured: true,
    includesLabel: "Everything in Launch, plus",
    features: [
      "Advanced CRM customization",
      "Automated lead follow-up",
      "SMS and email workflows",
      "Appointment booking",
      "Appointment reminders",
      "AI website chat",
      "Review management workflows",
      "Lead nurturing",
      "Monthly performance reporting",
    ],
    cta: "Choose Growth",
  },
  {
    id: "scale",
    name: "Scale",
    tagline: "For businesses that want a more comprehensive automation and growth system.",
    price: 997,
    setup: 2000,
    includesLabel: "Everything in Growth, plus",
    features: [
      "AI receptionist solutions",
      "Advanced lead qualification",
      "Estimate follow-up automation",
      "Customer reactivation campaigns",
      "Advanced workflow automation",
      "Custom integrations",
      "Multiple lead capture funnels",
      "Priority support",
      "Advanced reporting",
    ],
    cta: "Choose Scale",
  },
];

export const usageNote =
  "Usage-based charges for phone calls, SMS, email sending, AI usage and other third-party services may apply where applicable. These are billed separately based on actual usage, and we review expected usage with you before you sign up.";

type Cell = boolean | string;
/** Feature comparison for /pricing. */
export const planMatrix: { group: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[] = [
  {
    group: "Leads & CRM",
    rows: [
      { label: "CRM setup", values: [true, true, true] },
      { label: "Lead capture forms", values: [true, true, true] },
      { label: "Sales pipeline", values: ["Basic", "Advanced", "Advanced"] },
      { label: "Website integration", values: [true, true, true] },
      { label: "Automated lead follow-up & nurturing", values: [false, true, true] },
      { label: "Advanced lead qualification", values: [false, false, true] },
      { label: "Multiple lead capture funnels", values: [false, false, true] },
    ],
  },
  {
    group: "Communication & AI",
    rows: [
      { label: "Missed-call text-back", values: [true, true, true] },
      { label: "Email automation", values: ["Basic", "Workflows", "Advanced"] },
      { label: "SMS workflows", values: [false, true, true] },
      { label: "AI website chat", values: [false, true, true] },
      { label: "AI receptionist", values: [false, false, true] },
    ],
  },
  {
    group: "Booking & follow-up",
    rows: [
      { label: "Appointment booking", values: [false, true, true] },
      { label: "Appointment reminders", values: [false, true, true] },
      { label: "Estimate follow-up automation", values: [false, false, true] },
      { label: "Customer reactivation campaigns", values: [false, false, true] },
    ],
  },
  {
    group: "Reviews, reporting & support",
    rows: [
      { label: "Review request automation", values: [true, true, true] },
      { label: "Review management workflows", values: [false, true, true] },
      { label: "Reporting", values: [false, "Monthly", "Advanced"] },
      { label: "Custom integrations", values: [false, false, true] },
      { label: "Support", values: ["Basic", "Standard", "Priority"] },
    ],
  },
];

export const pricingFaqs: { q: string; a: string }[] = [
  {
    q: "What does the setup fee cover?",
    a: "The one-time setup fee covers building and configuring your system: CRM and pipeline setup, forms, automations, integrations and testing before launch. It is charged once, when your project starts.",
  },
  {
    q: "Are there any other costs?",
    a: "Your monthly plan covers our work and the platform. Phone calls, text messages, email sending, AI usage and some third-party tools are usage-based and may be billed separately where applicable. We'll estimate these with you up front so there are no surprises.",
  },
  {
    q: "Is a website included in every plan?",
    a: "Every plan includes website integration, which connects your existing website's forms and calls to your CRM and automations. If you need a new website built, we'll quote it during your consultation. [Confirm how new website builds are priced.]",
  },
  {
    q: "Can I change plans later?",
    a: "Yes. You can move up to a larger plan as your business grows. [Confirm how upgrades and downgrades are handled and billed.]",
  },
  {
    q: "Is there a contract or minimum term?",
    a: "[Policy placeholder — state your term length, notice period and cancellation process here.]",
  },
  {
    q: "How do I pay?",
    a: "[Policy placeholder — state accepted payment methods and when the first monthly payment is due.] No payment is taken on this website; we confirm everything with you first.",
  },
  {
    q: "Which plan is right for me?",
    a: "Launch is a strong foundation if you mainly need leads captured and organized. Growth adds booking, AI chat and automated follow-up for businesses that want to convert more leads. Scale adds an AI receptionist and advanced automation for busier teams. Book a consultation and we'll recommend one.",
  },
];

/* ────────────────────────────── About ────────────────────────────── */

export const aboutDifferences = [
  { title: "We focus on business outcomes.", text: "We measure our work by calls, bookings and revenue, not by the number of features we install." },
  { title: "We simplify complicated technology.", text: "You get a working system and plain-English explanations, without having to learn five new tools." },
  { title: "We provide connected digital solutions.", text: "Your website, CRM, automation, booking and reviews share information instead of working in silos." },
  { title: "We prioritize customer experience.", text: "Every message and workflow is designed to make your customers feel looked after." },
  { title: "We build systems that scale.", text: "Start with what you need now and add capabilities as your business grows." },
];
