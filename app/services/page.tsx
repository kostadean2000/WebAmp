import type { Metadata } from "next";
import { Check } from "lucide-react";
import { services, cta } from "@/lib/site";
import { serviceIcons } from "@/components/ui/icons";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/sections/CTABand";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Services — Websites, AI Receptionists, CRM, Booking, Reviews & SEO",
  description:
    "Websites, AI receptionists, CRM, booking, reviews and SEO for dental practices, imaging centers, plumbers and electricians.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "WebAmp Services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything you need to <span className="text-gradient">win high-value clients</span>
          </>
        }
        description="Use one service or combine them into a complete system."
      >
        <nav aria-label="Jump to a service" className="mt-9 flex flex-wrap justify-center gap-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.slug];
            return (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-fg-muted shadow-sm transition-colors hover:border-amp-400/50 hover:text-fg"
              >
                <Icon aria-hidden className="size-4 text-accent" />
                {s.title}
              </a>
            );
          })}
        </nav>
      </PageHero>

      <div className="mx-auto grid max-w-7xl gap-5 px-5 pb-8 sm:px-8 lg:grid-cols-2">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          const dark = i === 1 || i === 2 || i === 5;
          return (
            <Reveal key={s.slug} className="h-full">
              <section
                id={s.slug}
                aria-labelledby={`${s.slug}-title`}
                className={cn(
                  "relative flex h-full scroll-mt-6 flex-col overflow-hidden rounded-[2rem] p-7 sm:p-9",
                  dark ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-br from-amp-600/25 via-surface-2 to-volt-500/10" : "card-surface",
                )}
              >
                <div aria-hidden className="absolute -top-32 -right-32 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.14),transparent)]" />
                <span className="relative flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white shadow-[0_10px_30px_-10px_rgb(13_139_255/0.8)]">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h2 id={`${s.slug}-title`} className="relative mt-6 text-2xl font-semibold text-fg sm:text-3xl">
                  {s.title}
                </h2>
                <p className="relative mt-3 text-lg leading-relaxed text-fg-muted">{s.summary}</p>
                <ul className="relative mt-6 grid gap-2.5 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-fg">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} /> {f}
                    </li>
                  ))}
                </ul>
                <p className="relative mt-6 rounded-2xl border border-line bg-tint px-4 py-3 text-sm font-medium text-fg">
                  <span className="text-accent">Result:</span> {s.result}
                </p>
                <div className="relative mt-auto flex flex-wrap gap-3 pt-7">
                  <Button href={`/contact?service=${s.slug}`}>Ask About {s.short}</Button>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      <CTABand
        title="Not sure what you need?"
        description="We'll recommend the right setup on a free consultation."
        primary={{ label: "Book a Free Consultation", href: cta.consultation }}
        secondary={{ label: "View Pricing", href: cta.pricing }}
      />
    </>
  );
}
