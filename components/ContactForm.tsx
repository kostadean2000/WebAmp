"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarCheck, CircleCheck, CircleExclamationPoint, LoaderCircle, Send } from "lucide-react";
import {
  challengeOptions, industryOptions, requestTypes, serviceOptions, validateContact,
  type ContactErrors, type ContactPayload,
} from "@/lib/contact";
import { bookingUrl, site } from "@/lib/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const inputCls =
  "w-full rounded-xl border bg-tint px-4 py-3 text-[15px] text-fg placeholder:text-fg-subtle transition-colors outline-none focus:border-amp-400/70 focus:bg-tint-2 focus:ring-4 focus:ring-amp-500/15";

function Field({
  id, label, required, error, hint, children,
}: { id: string; label: string; required?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">
        {label} {required ? <span className="text-accent" aria-hidden>*</span> : <span className="font-normal text-fg-subtle">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-fg-subtle">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-danger">
          <CircleExclamationPoint aria-hidden className="size-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const params = useSearchParams();
  const intent = params.get("intent");
  const initialType = requestTypes.some((r) => r.value === intent) ? (intent as string) : "strategy-call";

  const [data, setData] = useState<ContactPayload>({
    requestType: initialType,
    name: "", business: "", email: "", phone: "", website: "",
    industry: "", services: [], challenge: "", message: "", consent: false, company_url: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof ContactPayload>(k: K, v: ContactPayload[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const toggleService = (s: string) =>
    set("services", data.services.includes(s) ? data.services.filter((x) => x !== s) : [...data.services, s]);

  const describedBy = (k: keyof ContactPayload, hint = false) =>
    errors[k] ? `${k}-error` : hint ? `${k}-hint` : undefined;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validateContact(data);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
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
      setServerMessage("We couldn't reach our server — please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center px-4 py-16 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-signal/15">
          <CircleCheck aria-hidden className="size-8 text-signal" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold text-fg">Thanks, {data.name.split(" ")[0]} — we&apos;ve got it.</h3>
        <p className="mt-3 max-w-md text-fg-muted">
          Your request was delivered to the WebAmp team. We&apos;ll reply to <span className="text-fg">{data.email}</span> {site.responseTime}.
        </p>
        {bookingUrl && (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-amp-400 to-amp-600 px-6 py-3 font-medium text-white"
          >
            <CalendarCheck aria-hidden className="size-4" /> Pick a time for your call now
          </a>
        )}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-required-note">
      <p id="form-required-note" className="text-xs text-fg-subtle">
        Fields marked <span className="text-accent">*</span> are required. Takes about 60 seconds.
      </p>

      {/* Request type */}
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-fg">
          What can we help with? <span className="text-accent" aria-hidden>*</span>
        </legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {requestTypes.slice(0, 3).map((r) => (
            <label
              key={r.value}
              className="group flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm text-fg-muted transition-colors hover:border-line-strong has-checked:border-amp-400/60 has-checked:bg-amp-500/10 has-checked:text-fg has-focus-visible:ring-2 has-focus-visible:ring-amp-400"
            >
              <input
                type="radio"
                name="requestType"
                value={r.value}
                checked={data.requestType === r.value}
                onChange={() => set("requestType", r.value)}
                className="sr-only"
              />
              <span className="size-4 shrink-0 rounded-full border-2 border-line-strong group-has-checked:border-amp-400 group-has-checked:bg-amp-400 group-has-checked:shadow-[inset_0_0_0_2px_white]" aria-hidden />
              {r.label}
            </label>
          ))}
        </div>
        <p data-wa="plan-note" hidden={requestTypes.slice(0, 3).some((r) => r.value === data.requestType)} className="mt-2 text-sm text-fg-muted">
          Selected: <span data-wa="plan-note-label" className="text-fg">{requestTypes.find((r) => r.value === data.requestType)?.label}</span>
        </p>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" required error={errors.name}>
          <input id="name" name="name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name} aria-describedby={describedBy("name")} aria-required
            className={cn(inputCls, errors.name ? "border-rose-400/60" : "border-line")} placeholder="Jane Smith" />
        </Field>
        <Field id="business" label="Business name" required error={errors.business}>
          <input id="business" name="business" autoComplete="organization" value={data.business} onChange={(e) => set("business", e.target.value)}
            aria-invalid={!!errors.business} aria-describedby={describedBy("business")} aria-required
            className={cn(inputCls, errors.business ? "border-rose-400/60" : "border-line")} placeholder="Smith Plumbing Co." />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email} aria-describedby={describedBy("email")} aria-required
            className={cn(inputCls, errors.email ? "border-rose-400/60" : "border-line")} placeholder="jane@business.com" />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")}
            className={cn(inputCls, errors.phone ? "border-rose-400/60" : "border-line")} placeholder="(555) 123-4567" />
        </Field>
        <Field id="website" label="Current website" error={errors.website}>
          <input id="website" name="website" inputMode="url" autoComplete="url" value={data.website} onChange={(e) => set("website", e.target.value)}
            aria-invalid={!!errors.website} aria-describedby={describedBy("website")}
            className={cn(inputCls, errors.website ? "border-rose-400/60" : "border-line")} placeholder="yourbusiness.com" />
        </Field>
        <Field id="industry" label="Industry" error={errors.industry}>
          <select id="industry" name="industry" value={data.industry} onChange={(e) => set("industry", e.target.value)}
            aria-invalid={!!errors.industry} aria-describedby={describedBy("industry")}
            className={cn(inputCls, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a3aab7%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10", errors.industry ? "border-rose-400/60" : "border-line", !data.industry && "text-fg-subtle")}>
            <option value="">Select your industry</option>
            {industryOptions.map((o) => <option key={o} value={o} className="bg-surface-2 text-fg">{o}</option>)}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-fg">
          Which services interest you? <span className="font-normal text-fg-subtle">(choose any)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((s) => {
            const on = data.services.includes(s);
            return (
              <label key={s} className="cursor-pointer rounded-full border border-line px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg has-checked:border-amp-400/60 has-checked:bg-amp-500/15 has-checked:text-fg has-focus-visible:ring-2 has-focus-visible:ring-amp-400">
                <input type="checkbox" name="services" value={s} checked={on} onChange={() => toggleService(s)} className="sr-only" />
                {s}
              </label>
            );
          })}
        </div>
        {errors.services && <p role="alert" className="mt-1.5 text-xs text-danger">{errors.services}</p>}
      </fieldset>

      <Field id="challenge" label="Biggest business challenge right now" error={errors.challenge}>
        <select id="challenge" name="challenge" value={data.challenge} onChange={(e) => set("challenge", e.target.value)}
          aria-describedby={describedBy("challenge")}
          className={cn(inputCls, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a3aab7%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10", "border-line", !data.challenge && "text-fg-subtle")}>
          <option value="">Select the one that fits best</option>
          {challengeOptions.map((o) => <option key={o} value={o} className="bg-surface-2 text-fg">{o}</option>)}
        </select>
      </Field>

      <Field id="message" label="Anything else we should know?" error={errors.message} hint="Goals, timelines, tools you already use…">
        <textarea id="message" name="message" rows={4} value={data.message} onChange={(e) => set("message", e.target.value)}
          aria-describedby={describedBy("message", true)} maxLength={3000}
          className={cn(inputCls, "resize-y", errors.message ? "border-rose-400/60" : "border-line")} />
      </Field>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" value={data.company_url} onChange={(e) => set("company_url", e.target.value)} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-fg-muted">
          <input type="checkbox" name="consent" checked={data.consent} onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent} aria-describedby={describedBy("consent")}
            className="mt-0.5 size-4 shrink-0 accent-amp-500" />
          <span>
            WebAmp may contact me by email or phone about this request. See our{" "}
            <a href="/privacy" className="text-fg underline underline-offset-2">Privacy Policy</a>.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-danger">
            <CircleExclamationPoint aria-hidden className="size-3.5" /> {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-rose-400/30 bg-rose-400/[0.06] p-4 text-sm text-danger">
          <p className="flex items-center gap-2 font-medium">
            <CircleExclamationPoint aria-hidden className="size-4" /> {serverMessage}
          </p>
          <p className="mt-1 text-danger">
            Please try again, or email us directly at <span className="text-fg">{site.contact.email}</span>
            {bookingUrl && (
              <>
                {" "}or <a className="underline" href={bookingUrl} target="_blank" rel="noopener noreferrer">book a call online</a>
              </>
            )}
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-amp-400 to-amp-600 px-7 font-medium text-white shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_8px_30px_-8px_rgb(13_139_255/0.7)] transition-all hover:-translate-y-px disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send my request <Send aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
