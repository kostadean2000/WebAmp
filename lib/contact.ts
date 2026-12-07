/** Shared (client + server) contact form schema and validation. */

export const industryOptions = [
  "HVAC",
  "Plumbing",
  "Roofing",
  "Pest Control",
  "Med Spa",
  "Dental",
  "Home Services",
  "Other local service business",
  "Other",
] as const;

/** Service options shown as chips. `value` matches the service slug used in links (/contact?service=…). */
export const serviceOptions = [
  { value: "websites", label: "Website design" },
  { value: "ai-automation", label: "AI automation & AI receptionist" },
  { value: "leads-crm", label: "Lead generation & CRM" },
  { value: "booking", label: "Booking & follow-up" },
  { value: "reputation", label: "Reviews & reputation" },
  { value: "seo", label: "SEO & digital growth" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const packageOptions = [
  { value: "", label: "No package selected yet" },
  { value: "launch", label: "Launch — $297/month + $500 setup" },
  { value: "growth", label: "Growth — $597/month + $1,000 setup" },
  { value: "scale", label: "Scale — $997/month + $2,000 setup" },
] as const;

export interface ContactPayload {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  services: string[];
  package: string;
  message: string;
  /** Visitor asked for a free consultation call. */
  consultation: boolean;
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

export function labelForService(value: string) {
  return serviceOptions.find((s) => s.value === value)?.label ?? value;
}

export function labelForPackage(value: string) {
  return packageOptions.find((p) => p.value === value)?.label ?? value;
}

export function validateContact(p: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  const name = p.name?.trim() ?? "";
  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 100) e.name = "That name is a little long.";

  const business = p.business?.trim() ?? "";
  if (!business) e.business = "Please enter your business name.";
  else if (business.length > 150) e.business = "That business name is a little long.";

  const email = p.email?.trim() ?? "";
  if (!email) e.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > 200) e.email = "Please enter a valid email address, like name@business.com.";

  const phone = p.phone?.trim() ?? "";
  if (!phone) e.phone = "Please enter a phone number we can reach you on.";
  else if (!PHONE.test(phone)) e.phone = "Please enter a valid phone number.";

  if (p.website?.trim()) {
    try {
      const u = new URL(normalizeWebsite(p.website));
      if (!u.hostname.includes(".")) throw new Error();
    } catch {
      e.website = "Please enter a valid web address, like yourbusiness.com.";
    }
  }

  if (!p.industry) e.industry = "Please choose your industry or business type.";
  else if (!(industryOptions as readonly string[]).includes(p.industry)) e.industry = "Please choose an industry from the list.";

  if (!Array.isArray(p.services) || p.services.length === 0) e.services = "Please choose at least one service (or “Not sure yet”).";
  else if (p.services.some((s) => !serviceOptions.some((o) => o.value === s))) e.services = "Please choose from the listed services.";

  if (p.package && !packageOptions.some((o) => o.value === p.package)) e.package = "Please choose a package from the list.";

  const message = p.message?.trim() ?? "";
  if (message.length < 10) e.message = "Please tell us a little about your business and goals (at least 10 characters).";
  else if (message.length > 3000) e.message = "Please keep this under 3,000 characters.";

  if (!p.consent) e.consent = "Please confirm we can contact you about your inquiry.";
  return e;
}
