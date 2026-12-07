import type { Metadata } from "next";
import { Check, CircleHelp, Settings2, Sparkles, Target } from "lucide-react";
import { services, cta } from "@/lib/site";
import { serviceIcons } from "@/components/ui/icons";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/sections/CTABand";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Services — Websites, AI Automation, CRM, Booking, Reviews & SEO",
  description:
    "Website design, AI automation and AI receptionists, lead generation and CRM, appointment booking and follow-up, review management and local SEO for local service businesses.",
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
            The systems that help <span className="text-gradient">local businesses grow</span>
          </>
        }
        description="Six services that work on their own or together as one connected growth system. Here's what each one does, why it matters and how we set it up."
      >
        <nav aria-label="Jump to a service" className="mt-10 flex flex-wrap justify-center gap-2">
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

      <div className="mx-auto max-w-7xl space-y-8 px-5 pb-8 sm:px-8">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          const dark = i % 2 === 1;
          return (
            <Reveal key={s.slug}>
              <section
                id={s.slug}
                aria-labelledby={`${s.slug}-title`}
                className={cn(
                  "relative scroll-mt-6 overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-12",
                  dark ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-br from-amp-600/20 via-surface-2 to-volt-500/10" : "card-surface",
                )}
              >
                <div aria-hidden className="absolute -top-40 -right-40 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.14),transparent)]" />
                <div className="relative grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white shadow-[0_10px_30px_-10px_rgb(13_139_255/0.8)]">
                        <Icon aria-hidden className="size-6" />
                      </span>
                      <span className="font-mono text-sm text-fg-subtle">
                        0{i + 1} / 0{services.length}
                      </span>
                    </div>
                    <h2 id={`${s.slug}-title`} className="mt-6 text-3xl font-semibold text-fg sm:text-4xl">
                      {s.title}
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-fg-muted">{s.summary}</p>

                    <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                      {[
                        { icon: Sparkles, label: "What it does", text: s.what },
                        { icon: CircleHelp, label: "Why your business needs it", text: s.why },
                        { icon: Settings2, label: "How WebAmp implements it", text: s.how },
                      ].map((b) => (
                        <div key={b.label} className={cn("rounded-2xl border border-line bg-tint p-5", b.label.startsWith("How") && "sm:col-span-2")}>
                          <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-accent uppercase">
                            <b.icon aria-hidden className="size-4" /> {b.label}
                          </dt>
                          <dd className="mt-2 text-sm leading-relaxed text-fg-muted">{b.text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="flex flex-col">
                    <h3 className="text-sm font-semibold tracking-wide text-fg-subtle uppercase">What&apos;s included</h3>
                    <ul className="mt-4 grid gap-2.5">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-fg">
                          <Check aria-hidden className="size-4 shrink-0 text-accent" strokeWidth={2.5} /> {f}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-8 flex items-center gap-2 text-sm font-semibold tracking-wide text-fg-subtle uppercase">
                      <Target aria-hidden className="size-4" /> Benefits
                    </h3>
                    <ul className="mt-3 grid gap-2">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-fg">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-amp-400 to-cyan-400" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
                      <Button href={`/contact?service=${s.slug}`}>Ask About {s.short}</Button>
                      <Button href={cta.pricing} variant="secondary">
                        View Pricing
                      </Button>
                    </div>
                  </div>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      <CTABand
        title="Not sure which services you need?"
        description="Tell us about your business and we'll recommend the right combination, from a single service to a complete growth system."
        primary={{ label: "Book a Free Consultation", href: cta.consultation }}
        secondary={{ label: "View Pricing", href: cta.pricing }}
      />
    </>
  );
}
