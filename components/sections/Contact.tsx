import { Suspense } from "react";
import { CalendarCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { bookingUrl, site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow, PlaceholderBadge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  const contactRows = [
    { icon: Mail, label: "Email", value: site.contact.email },
    { icon: Phone, label: "Phone", value: site.contact.phone },
    { icon: Clock, label: "Hours", value: site.contact.hours },
    { icon: MapPin, label: "Location", value: site.contact.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pt-14 pb-24 sm:pt-20 sm:pb-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] overflow-hidden">
        <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
        <div className="absolute top-[-14rem] left-1/4 h-[30rem] w-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.12),transparent)] blur-2xl" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="space-y-8">
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
            <h1 id="contact-title" className="mt-5 text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-fg sm:text-5xl">
              Let&apos;s Talk About <span className="text-gradient">Growing Your Business.</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-fg-muted">
              Tell us about your practice or company and what you want to improve.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <div className="theme-dark ring-gradient relative overflow-hidden rounded-3xl bg-surface-2 bg-gradient-to-br from-amp-600/30 via-surface-2 to-volt-500/15 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white">
                  <CalendarCheck aria-hidden className="size-5" />
                </span>
                <h2 className="text-lg font-semibold text-fg">Book a Consultation</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">Free and no obligation.</p>
              <Button href={bookingUrl || "/contact?intent=consultation#contact-form"} size="sm" className="mt-5">
                {bookingUrl ? "Choose a time" : "Request a consultation"}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card-surface rounded-3xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-fg">Contact information</h2>
                <PlaceholderBadge>Placeholders</PlaceholderBadge>
              </div>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                {contactRows.map((r) => (
                  <div key={r.label} className="flex gap-3">
                    <r.icon aria-hidden className="mt-0.5 size-4.5 shrink-0 text-accent" />
                    <div>
                      <dt className="text-xs text-fg-subtle">{r.label}</dt>
                      <dd className="text-sm font-medium break-words text-fg">{r.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div
            id="contact-form"
            className="relative scroll-mt-6 rounded-3xl border border-line bg-surface p-6 shadow-[0_40px_100px_-50px_rgb(13_139_255/0.45)] sm:p-9"
          >
            <h2 className="mb-6 text-2xl font-semibold text-fg">Send us a message</h2>
            <Suspense fallback={<div className="h-[900px]" aria-busy="true" />}>
              <ContactForm />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
