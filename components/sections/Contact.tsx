import { Suspense } from "react";
import { CalendarCheck, Clock, Mail, Phone, ShieldCheck } from "lucide-react";
import { bookingUrl, site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const nextSteps = [
  { t: "We review your business", d: "We look at your website, Google presence and how leads currently reach you." },
  { t: "A focused 30-minute call", d: "We walk through what we found and the opportunities with the biggest impact." },
  { t: "A clear recommendation", d: "You get a plan and a plan tier that fits — no pressure, no obligation." },
];

export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(ellipse_at_top,rgb(13_139_255/0.12),transparent_60%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Free growth audit</Eyebrow>
          <H id="contact-title" className="mt-5 text-4xl font-semibold text-fg sm:text-5xl">
            Let&apos;s find your next <span className="text-gradient">ten customers.</span>
          </H>
          <p className="mt-5 text-lg leading-relaxed text-fg-muted">
            Tell us a little about your business. We&apos;ll come back with honest, specific recommendations — whether or not you work with us.
          </p>

          <ol className="mt-10 space-y-6">
            {nextSteps.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-amp-400/40 bg-amp-500/10 font-mono text-xs text-accent">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-fg">{s.t}</p>
                  <p className="mt-0.5 text-sm text-fg-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          {bookingUrl && (
            <div className="glass mt-10 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <CalendarCheck aria-hidden className="size-5 text-accent" />
                <p className="text-sm text-fg">Prefer to skip the form? Pick a time that suits you.</p>
              </div>
              <Button href={bookingUrl} size="sm">Book a call</Button>
            </div>
          )}

          <ul className="mt-10 grid gap-3 text-sm text-fg-muted sm:grid-cols-2">
            <li className="flex items-center gap-2.5"><Mail aria-hidden className="size-4 text-fg-subtle" /> {site.contact.email}</li>
            <li className="flex items-center gap-2.5"><Phone aria-hidden className="size-4 text-fg-subtle" /> {site.contact.phone}</li>
            <li className="flex items-center gap-2.5"><Clock aria-hidden className="size-4 text-fg-subtle" /> {site.contact.hours}</li>
            <li className="flex items-center gap-2.5"><ShieldCheck aria-hidden className="size-4 text-fg-subtle" /> No spam. No obligation.</li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="ring-gradient relative rounded-3xl bg-surface-2/80 p-6 shadow-[0_40px_100px_-40px_rgb(13_139_255/0.5)] backdrop-blur sm:p-9">
            <Suspense fallback={<div className="h-[640px]" aria-busy="true" />}>
              <ContactForm />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
