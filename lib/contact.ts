/** Shared (client + server) contact form schema and validation. */

export const businessTypes = [
  "HVAC", "Plumbing", "Roofing", "Electrical", "Pest Control", "Dental", "Med Spa", "Auto Repair", "Landscaping", "Cleaning", "Other",
] as const;

export const serviceOptions = [
  { value: "google-business-profile", label: "Google Business Profile" },
  { value: "seo", label: "SEO" },
  { value: "website-design", label: "Website Design" },
  { value: "ai-automation", label: "AI Automation" },
  { value: "multiple", label: "Multiple Services" },
  { value: "not-sure", label: "Not Sure Yet" },
] as const;

export const packageOptions = [
  { value: "", label: "No package selected" },
  { value: "starter", label: "Starter — $297/month" },
  { value: "growth", label: "Growth — $497/month" },
  { value: "dominate", label: "Dominate — $997/month" },
] as const;

export interface ContactPayload {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  businessType: string;
  service: string;
  package: string;
  message: string;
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

export const labelForService = (v: string) => serviceOptions.find((s) => s.value === v)?.label ?? v;
export const labelForPackage = (v: string) => packageOptions.find((p) => p.value === v)?.label ?? v;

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
  else if (!EMAIL.test(email) || email.length > 200) e.email = "Please enter a valid email, like name@business.com.";

  const phone = p.phone?.trim() ?? "";
  if (!phone) e.phone = "Please enter your phone number.";
  else if (!PHONE.test(phone)) e.phone = "Please enter a valid phone number.";

  if (p.website?.trim()) {
    try {
      const u = new URL(normalizeWebsite(p.website));
      if (!u.hostname.includes(".")) throw new Error();
    } catch {
      e.website = "Please enter a valid web address, like yourbusiness.com.";
    }
  }

  if (!p.businessType) e.businessType = "Please choose your business type.";
  else if (!(businessTypes as readonly string[]).includes(p.businessType)) e.businessType = "Please choose from the list.";

  if (!p.service) e.service = "Please choose a service.";
  else if (!serviceOptions.some((o) => o.value === p.service)) e.service = "Please choose from the list.";

  if (p.package && !packageOptions.some((o) => o.value === p.package)) e.package = "Please choose a package from the list.";

  if ((p.message ?? "").length > 3000) e.message = "Please keep this under 3,000 characters.";
  return e;
}
