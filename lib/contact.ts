/** Shared (client + server) contact form schema and validation. */

export const requestTypes = [
  { value: "strategy-call", label: "Book a free strategy call" },
  { value: "website-audit", label: "Free website audit" },
  { value: "growth-assessment", label: "Free business growth assessment" },
  { value: "plan-launch", label: "Launch plan" },
  { value: "plan-growth", label: "Growth plan" },
  { value: "plan-scale", label: "Scale plan" },
  { value: "general", label: "General question" },
] as const;

export const industryOptions = [
  "Home services", "HVAC", "Plumbing", "Roofing", "Contractor", "Auto detailing", "Automotive", "Real estate",
  "Med spa", "Dental", "Fitness / personal training", "Restaurant", "Professional services", "Other local business", "Other",
] as const;

export const serviceOptions = [
  "New website", "Website redesign", "AI & automation", "Lead generation & CRM", "SEO", "Digital marketing", "Reviews & reputation", "Analytics & reporting", "Not sure yet",
] as const;

export const challengeOptions = [
  "Not enough leads",
  "Leads don't turn into customers",
  "Too slow to respond / follow up",
  "Website is outdated or underperforming",
  "Hard to find us on Google",
  "Too much manual admin work",
  "Not enough reviews",
  "I don't know what's working",
  "Something else",
] as const;

export interface ContactPayload {
  requestType: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  services: string[];
  challenge: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  company_url?: string;
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s.-]{7,20}$/;

export function normalizeWebsite(v: string) {
  const s = v.trim();
  if (!s) return "";
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
}

export function validateContact(p: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  if (!p.name?.trim() || p.name.trim().length < 2) e.name = "Please enter your name.";
  else if (p.name.length > 100) e.name = "That name is a little long.";
  if (!p.business?.trim()) e.business = "Please enter your business name.";
  else if (p.business.length > 150) e.business = "That business name is a little long.";
  if (!p.email?.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL.test(p.email.trim()) || p.email.length > 200) e.email = "Please enter a valid email address.";
  if (p.phone?.trim() && !PHONE.test(p.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (p.website?.trim()) {
    try {
      const u = new URL(normalizeWebsite(p.website));
      if (!u.hostname.includes(".")) throw new Error();
    } catch {
      e.website = "Please enter a valid web address (e.g. yourbusiness.com).";
    }
  }
  if (!requestTypes.some((r) => r.value === p.requestType)) e.requestType = "Please choose what you'd like help with.";
  if (p.industry && !(industryOptions as readonly string[]).includes(p.industry)) e.industry = "Please choose an industry.";
  if (!Array.isArray(p.services) || p.services.some((s) => !(serviceOptions as readonly string[]).includes(s)))
    e.services = "Please choose from the listed services.";
  if (p.challenge && !(challengeOptions as readonly string[]).includes(p.challenge)) e.challenge = "Please choose a challenge.";
  if ((p.message ?? "").length > 3000) e.message = "Please keep additional information under 3,000 characters.";
  if (!p.consent) e.consent = "Please confirm we can contact you about your request.";
  return e;
}
