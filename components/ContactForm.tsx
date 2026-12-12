"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck, CircleExclamationPoint, LoaderCircle, Send, Sparkles } from "lucide-react";
import {
  businessTypes, packageOptions, serviceOptions, validateContact, labelForPackage,
  type ContactErrors, type ContactPayload,
} from "@/lib/contact";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const inputCls =
  "w-full rounded-xl border bg-surface px-4 py-3 text-[15px] text-fg placeholder:text-fg-subtle transition-colors outline-none focus:border-amp-400/70 focus:ring-4 focus:ring-amp-500/15";
const selectArrow =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%237a8396%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10";

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-danger">
      <CircleExclamationPoint aria-hidden className="size-3.5 shrink-0" /> {message}
    </p>
  );
}

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: ReactNode }) {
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
      {error && <FieldError id={id} message={error} />}
    </div>
  );
}

const empty: ContactPayload = {
  name: "", business: "", email: "", phone: "", website: "", businessType: "", service: "", package: "", message: "", company_url: "",
};

export function ContactForm() {
  const params = useSearchParams();
  const [data, setData] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const submitting = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Preselect from links such as /contact?package=growth or /contact?service=seo.
  useEffect(() => {
    const pkg = params.get("package") ?? "";
    const service = params.get("service") ?? "";
    setData((d) => ({
      ...d,
      package: pkg && packageOptions.some((p) => p.value === pkg) ? pkg : d.package,
      service: service && serviceOptions.some((s) => s.value === service) ? service : pkg && !d.service ? "google-business-profile" : d.service,
    }));
  }, [params]);

  const set = <K extends keyof ContactPayload>(k: K, v: ContactPayload[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const describedBy = (k: keyof ContactPayload) => (errors[k] ? `${k}-error` : undefined);
  const border = (k: keyof ContactPayload) => (errors[k] ? "border-rose-400/70" : "border-line");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting.current || status === "success") return; // no duplicate submissions
    const v = validateContact(data);
    setErrors(v);
    if (Object.keys(v).length) {
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`)?.focus();
      return;
    }
    submitting.current = true;
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: ContactErrors };
      if (res.ok && json.ok) {
        setStatus("success");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerMessage(json.message || "Something went wrong and your inquiry was not sent.");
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
        <h3 className="mt-6 text-2xl font-semibold text-fg">Thanks, {data.name.trim().split(" ")[0]}. Your inquiry was sent.</h3>
        <p className="mt-3 max-w-md text-fg-muted">
          We&apos;ll reply to <span className="font-medium text-fg">{data.email}</span> {site.responseTime}.
        </p>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={busy} className="space-y-5">
      {data.package && (
        <div className="flex items-start gap-3 rounded-2xl border border-amp-400/40 bg-amp-500/[0.07] p-4 text-sm">
          <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
          <p className="text-fg">
            Selected package: <strong>{labelForPackage(data.package).split(" — ")[0]}</strong>
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full Name" required error={errors.name}>
          <input id="name" name="name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name} aria-describedby={describedBy("name")} aria-required className={cn(inputCls, border("name"))} />
        </Field>
        <Field id="business" label="Business Name" required error={errors.business}>
          <input id="business" name="business" autoComplete="organization" value={data.business} onChange={(e) => set("business", e.target.value)}
            aria-invalid={!!errors.business} aria-describedby={describedBy("business")} aria-required className={cn(inputCls, border("business"))} />
        </Field>
        <Field id="email" label="Email Address" required error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email} aria-describedby={describedBy("email")} aria-required className={cn(inputCls, border("email"))} />
        </Field>
        <Field id="phone" label="Phone Number" required error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} aria-required className={cn(inputCls, border("phone"))} />
        </Field>
        <Field id="website" label="Business Website" error={errors.website}>
          <input id="website" name="website" inputMode="url" autoComplete="url" value={data.website} onChange={(e) => set("website", e.target.value)}
            aria-invalid={!!errors.website} aria-describedby={describedBy("website")} className={cn(inputCls, border("website"))} placeholder="yourbusiness.com" />
        </Field>
        <Field id="businessType" label="Business Type" required error={errors.businessType}>
          <select id="businessType" name="businessType" value={data.businessType} onChange={(e) => set("businessType", e.target.value)}
            aria-invalid={!!errors.businessType} aria-describedby={describedBy("businessType")} aria-required
            className={cn(inputCls, selectArrow, border("businessType"), !data.businessType && "text-fg-subtle")}>
            <option value="">Select</option>
            {businessTypes.map((o) => <option key={o} value={o} className="text-fg">{o}</option>)}
          </select>
        </Field>
        <Field id="service" label="Service Interested In" required error={errors.service}>
          <select id="service" name="service" value={data.service} onChange={(e) => set("service", e.target.value)}
            aria-invalid={!!errors.service} aria-describedby={describedBy("service")} aria-required
            className={cn(inputCls, selectArrow, border("service"), !data.service && "text-fg-subtle")}>
            <option value="">Select</option>
            {serviceOptions.map((o) => <option key={o.value} value={o.value} className="text-fg">{o.label}</option>)}
          </select>
        </Field>
        <Field id="package" label="Package" error={errors.package}>
          <select id="package" name="package" value={data.package} onChange={(e) => set("package", e.target.value)}
            aria-describedby={describedBy("package")} className={cn(inputCls, selectArrow, border("package"))}>
            {packageOptions.map((o) => <option key={o.value} value={o.value} className="text-fg">{o.label}</option>)}
          </select>
        </Field>
      </div>

      <Field id="message" label="Additional Information" error={errors.message}>
        <textarea id="message" name="message" rows={4} value={data.message} onChange={(e) => set("message", e.target.value)}
          aria-invalid={!!errors.message} aria-describedby={describedBy("message")} maxLength={3000} className={cn(inputCls, "resize-y", border("message"))} />
      </Field>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" value={data.company_url} onChange={(e) => set("company_url", e.target.value)} />
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-rose-400/40 bg-rose-400/[0.07] p-4 text-sm text-danger">
          <p className="flex items-center gap-2 font-semibold">
            <CircleExclamationPoint aria-hidden className="size-4 shrink-0" /> {serverMessage}
          </p>
          <p className="mt-1">
            Please try again, or email us at <span className="font-medium">{site.contact.email}</span>.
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
            Submit Inquiry <Send aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-fg-subtle">
        By submitting, you agree we may contact you about your inquiry. <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>
      </p>
    </form>
  );
}
