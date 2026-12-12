import { Suspense } from "react";
import { Clock, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow, PlaceholderBadge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function ContactSection() {
  const rows = [
    { icon: Mail, label: "Email", value: site.contact.email },
    { icon: Phone, label: "Phone", value: site.contact.phone },
    { icon: Clock, label: "Hours", value: site.contact.hours },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pt-14 pb-24 sm:pt-20 sm:pb-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] overflow-hidden">
        <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
        <div className="absolute top-[-14rem] left-1/4 h-[30rem] w-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.12),transparent)] blur-2xl" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="space-y-8">
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
            <h1 id="contact-title" className="mt-5 text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-fg sm:text-6xl">
              Let&apos;s Grow <span className="text-gradient">Your Business.</span>
            </h1>
            <p className="mt-5 text-lg text-fg-muted">Tell us a little about your business and how we can help.</p>
          </Reveal>

          <Reveal delay={80}>
            <div className="theme-dark ring-gradient relative overflow-hidden rounded-3xl bg-surface-2 bg-gradient-to-br from-amp-600/30 via-surface-2 to-volt-500/15 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-fg">Reach us directly</h2>
                <PlaceholderBadge>Placeholders</PlaceholderBadge>
              </div>
              <dl className="mt-5 space-y-4">
                {rows.map((r) => (
                  <div key={r.label} className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amp-500 to-volt-500 text-white">
                      <r.icon aria-hidden className="size-4.5" />
                    </span>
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
            <Suspense fallback={<div className="h-[700px]" aria-busy="true" />}>
              <ContactForm />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
