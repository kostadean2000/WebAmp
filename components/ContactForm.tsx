"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarCheck, CircleCheck, CircleExclamationPoint, LoaderCircle, Send, Sparkles } from "lucide-react";
import {
  industryOptions, packageOptions, serviceOptions, validateContact, labelForPackage,
  type ContactErrors, type ContactPayload,
} from "@/lib/contact";
import { bookingUrl, site } from "@/lib/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const inputCls =
  "w-full rounded-xl border bg-surface px-4 py-3 text-[15px] text-fg placeholder:text-fg-subtle transition-colors outline-none focus:border-amp-400/70 focus:ring-4 focus:ring-amp-500/15";
const selectArrow =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%237a8396%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10";

function Field({
  id, label, required, error, hint, children,
}: { id: string; label: string; required?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">
        {label}{" "}
        {required ? (
          <span className="text-accent" aria-hidden>
            *
          </span>
        ) : (
          <span className="font-normal text-fg-subtle">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-fg-subtle">
          {hint}
        </p>
      )}
      {error && <FieldError id={id} message={error} />}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-danger">
      <CircleExclamationPoint aria-hidden className="size-3.5 shrink-0" /> {message}
    </p>
  );
}

const empty: ContactPayload = {
  name: "", business: "", email: "", phone: "", website: "", industry: "", services: [], package: "",
  message: "", consultation: false, consent: false, company_url: "",
};

export function ContactForm() {
  const params = useSearchParams();
  const [data, setData] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const submitting = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Preselect from links such as /contact?package=growth, ?service=seo or ?intent=consultation.
  useEffect(() => {
    const pkg = params.get("package") ?? "";
    const service = params.get("service") ?? "";
    const intent = params.get("intent") ?? "";
    setData((d) => ({
      ...d,
      package: packageOptions.some((p) => p.value === pkg) && pkg ? pkg : d.package,
      services: serviceOptions.some((s) => s.value === service) && !d.services.includes(service) ? [...d.services, service] : d.services,
      consultation: intent === "consultation" ? true : d.consultation,
    }));
  }, [params]);

  const set = <K extends keyof ContactPayload>(k: K, v: ContactPayload[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const toggleService = (s: string) =>
    set("services", data.services.includes(s) ? data.services.filter((x) => x !== s) : [...data.services, s]);

  const describedBy = (k: keyof ContactPayload, hint = false) => (errors[k] ? `${k}-error` : hint ? `${k}-hint` : undefined);
  const border = (k: keyof ContactPayload) => (errors[k] ? "border-rose-400/70" : "border-line");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting.current || status === "success") return; // guard against double submits
    const v = validateContact(data);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    submitting.current = true;
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: ContactErrors };
      if (res.ok && json.ok) {
        setStatus("success");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerMessage(json.message || "Something went wrong and your message was not sent.");
      setStatus("error");
    } catch {
      setServerMessage("We couldn't reach our server. Please check your connection and try again.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center px-4 py-16 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-signal/15">
          <CircleCheck aria-hidden className="size-8 text-signal" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold text-fg">Thanks, {data.name.trim().split(" ")[0]}. Your message was sent.</h3>
        <p className="mt-3 max-w-md text-fg-muted">
          The WebAmp team received your inquiry and will reply to <span className="font-medium text-fg">{data.email}</span> {site.responseTime}.
        </p>
        {bookingUrl && (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-amp-400 to-amp-600 px-6 py-3 font-medium text-white"
          >
            <CalendarCheck aria-hidden className="size-4" /> Pick a time for your consultation
          </a>
        )}
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={busy} className="space-y-6" aria-describedby="form-required-note">
      {data.package && (
        <div className="flex items-start gap-3 rounded-2xl border border-amp-400/40 bg-amp-500/[0.07] p-4 text-sm">
          <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
          <p className="text-fg">
            You selected the <strong>{labelForPackage(data.package).split(" — ")[0]}</strong> plan. You can change it below.
          </p>
        </div>
      )}

      <p id="form-required-note" className="text-xs text-fg-subtle">
        Fields marked <span className="text-accent">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full Name" required error={errors.name}>
          <input id="name" name="name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name} aria-describedby={describedBy("name")} aria-required
            className={cn(inputCls, border("name"))} placeholder="Jane Smith" />
        </Field>
        <Field id="business" label="Business Name" required error={errors.business}>
          <input id="business" name="business" autoComplete="organization" value={data.business} onChange={(e) => set("business", e.target.value)}
            aria-invalid={!!errors.business} aria-describedby={describedBy("business")} aria-required
            className={cn(inputCls, border("business"))} placeholder="Smith Heating & Air" />
        </Field>
        <Field id="email" label="Email Address" required error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email} aria-describedby={describedBy("email")} aria-required
            className={cn(inputCls, border("email"))} placeholder="jane@business.com" />
        </Field>
        <Field id="phone" label="Phone Number" required error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} aria-required
            className={cn(inputCls, border("phone"))} placeholder="(555) 123-4567" />
        </Field>
        <Field id="website" label="Website URL" error={errors.website}>
          <input id="website" name="website" inputMode="url" autoComplete="url" value={data.website} onChange={(e) => set("website", e.target.value)}
            aria-invalid={!!errors.website} aria-describedby={describedBy("website")}
            className={cn(inputCls, border("website"))} placeholder="yourbusiness.com" />
        </Field>
        <Field id="industry" label="Industry / Business Type" required error={errors.industry}>
          <select id="industry" name="industry" value={data.industry} onChange={(e) => set("industry", e.target.value)}
            aria-invalid={!!errors.industry} aria-describedby={describedBy("industry")} aria-required
            className={cn(inputCls, selectArrow, border("industry"), !data.industry && "text-fg-subtle")}>
            <option value="">Select your industry</option>
            {industryOptions.map((o) => (
              <option key={o} value={o} className="text-fg">{o}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="mb-3 text-sm font-medium text-fg">
          Services Interested In <span className="text-accent" aria-hidden>*</span>{" "}
          <span className="font-normal text-fg-subtle">(choose any)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((s) => {
            const on = data.services.includes(s.value);
            return (
              <label key={s.value} className="cursor-pointer rounded-full border border-line px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg has-checked:border-amp-400/70 has-checked:bg-amp-500/10 has-checked:text-fg has-focus-visible:ring-2 has-focus-visible:ring-amp-400">
                <input type="checkbox" name="services" value={s.value} checked={on} onChange={() => toggleService(s.value)} className="sr-only" />
                {s.label}
              </label>
            );
          })}
        </div>
        {errors.services && <FieldError id="services" message={errors.services} />}
      </fieldset>

      <Field id="package" label="Package" error={errors.package} hint="Pick a plan if you already know which one you want.">
        <select id="package" name="package" value={data.package} onChange={(e) => set("package", e.target.value)}
          aria-describedby={describedBy("package", true)} className={cn(inputCls, selectArrow, border("package"))}>
          {packageOptions.map((o) => (
            <option key={o.value} value={o.value} className="text-fg">{o.label}</option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Tell Us About Your Business and Goals" required error={errors.message}
        hint="What do you want to improve? For example: more leads, faster follow-up, fewer no-shows, more reviews.">
        <textarea id="message" name="message" rows={5} value={data.message} onChange={(e) => set("message", e.target.value)}
          aria-invalid={!!errors.message} aria-describedby={describedBy("message", true)} aria-required maxLength={3000}
          className={cn(inputCls, "resize-y", border("message"))} />
      </Field>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" value={data.company_url} onChange={(e) => set("company_url", e.target.value)} />
      </div>

      <div className="space-y-3 rounded-2xl border border-line bg-surface-2 p-4">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-fg">
          <input type="checkbox" name="consultation" checked={data.consultation} onChange={(e) => set("consultation", e.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-amp-500" />
          <span>I&apos;d like to book a free consultation call.</span>
        </label>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-fg-muted">
            <input type="checkbox" name="consent" checked={data.consent} onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={!!errors.consent} aria-describedby={describedBy("consent")} aria-required
              className="mt-0.5 size-4 shrink-0 accent-amp-500" />
            <span>
              WebAmp may contact me by email or phone about this inquiry. See our{" "}
              <a href="/privacy" className="font-medium text-fg underline underline-offset-2">Privacy Policy</a>.{" "}
              <span className="text-accent" aria-hidden>*</span>
            </span>
          </label>
          {errors.consent && <FieldError id="consent" message={errors.consent} />}
        </div>
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-rose-400/40 bg-rose-400/[0.07] p-4 text-sm text-danger">
          <p className="flex items-center gap-2 font-semibold">
            <CircleExclamationPoint aria-hidden className="size-4 shrink-0" /> {serverMessage}
          </p>
          <p className="mt-1">
            Please try again, or email us directly at <span className="font-medium">{site.contact.email}</span>.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={busy}
        className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-amp-400 to-amp-600 px-7 font-semibold text-white shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_8px_30px_-8px_rgb(13_139_255/0.7)] transition-all hover:-translate-y-px disabled:cursor-progress disabled:opacity-70"
      >
        {busy ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Submit <Send aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
