import { NextResponse } from "next/server";
import {
  validateContact, normalizeWebsite, labelForService, labelForPackage, type ContactPayload,
} from "@/lib/contact";

/**
 * POST /api/contact
 *
 * Delivers contact-form submissions to one or both of:
 *   A) Email via Resend  → RESEND_API_KEY + CONTACT_TO_EMAIL (+ CONTACT_FROM_EMAIL)
 *   B) A JSON webhook    → CONTACT_WEBHOOK_URL (Zapier, Make, n8n, your CRM's inbound webhook…)
 *
 * If neither is configured the endpoint returns 503 so the visitor sees an honest
 * error (with a direct-email fallback). It never pretends a lead was received.
 */

export const runtime = "nodejs";

// Best-effort, per-instance rate limit (use a shared store such as Upstash for multi-instance deploys).
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function toLead(p: ContactPayload) {
  return {
    name: p.name.trim(),
    business: p.business.trim(),
    email: p.email.trim(),
    phone: p.phone.trim(),
    website: normalizeWebsite(p.website),
    industry: p.industry,
    services: p.services.map(labelForService),
    package: p.package ? labelForPackage(p.package) : "",
    message: p.message.trim(),
    consultationRequested: p.consultation,
    submittedAt: new Date().toISOString(),
    source: "webamp-website",
  };
}

async function sendEmail(lead: ReturnType<typeof toLead>) {
  const rows = Object.entries({
    "Full name": lead.name,
    Business: lead.business,
    Email: lead.email,
    Phone: lead.phone,
    Website: lead.website || "—",
    Industry: lead.industry,
    "Services interested in": lead.services.join(", "),
    Package: lead.package || "—",
    "Wants a consultation call": lead.consultationRequested ? "Yes" : "No",
    "Business & goals": lead.message,
  })
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666;vertical-align:top">${k}</td><td style="padding:6px 12px">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "WebAmp Website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL!.split(",").map((s) => s.trim()),
      reply_to: lead.email,
      subject: `New inquiry: ${lead.business}${lead.package ? ` — ${lead.package.split(" — ")[0]} plan` : ""}`,
      html: `<h2 style="font-family:sans-serif">New WebAmp website inquiry</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}

async function sendWebhook(lead: ReturnType<typeof toLead>) {
  const res = await fetch(process.env.CONTACT_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited", message: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request", message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently drop obvious bots.
  if (body.company_url) return NextResponse.json({ ok: true });

  const payload: ContactPayload = {
    name: String(body.name ?? ""),
    business: String(body.business ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    website: String(body.website ?? ""),
    industry: String(body.industry ?? ""),
    services: Array.isArray(body.services) ? body.services.map(String).slice(0, 12) : [],
    package: String(body.package ?? ""),
    message: String(body.message ?? ""),
    consultation: body.consultation === true,
    consent: body.consent === true,
  };

  const errors = validateContact(payload);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "validation", errors, message: "Please fix the highlighted fields." }, { status: 422 });
  }

  const emailReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
  const webhookReady = Boolean(process.env.CONTACT_WEBHOOK_URL);

  if (!emailReady && !webhookReady) {
    console.error("[contact] No delivery method configured. Set RESEND_API_KEY + CONTACT_TO_EMAIL and/or CONTACT_WEBHOOK_URL.");
    return NextResponse.json(
      { ok: false, error: "not_configured", message: "Our contact form isn't connected yet, so your message was not sent." },
      { status: 503 },
    );
  }

  const lead = toLead(payload);
  const jobs: Promise<void>[] = [];
  if (emailReady) jobs.push(sendEmail(lead));
  if (webhookReady) jobs.push(sendWebhook(lead));

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled");
  results.forEach((r) => r.status === "rejected" && console.error("[contact] delivery failed:", r.reason));

  if (!delivered) {
    return NextResponse.json({ ok: false, error: "delivery_failed", message: "We couldn't deliver your message just now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
