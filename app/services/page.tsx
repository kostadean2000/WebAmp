import type { Metadata } from "next";
import { Check } from "lucide-react";
import { services, cta } from "@/lib/site";
import { serviceIcons } from "@/components/ui/icons";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Process } from "@/components/sections/Process";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Services — Web Design, AI Automation, CRM, SEO & Reviews",
  description:
    "Website design and development, AI business automation, lead generation and CRM, local SEO, digital marketing, review management and analytics — managed by one team.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Seven services. <span className="text-gradient">One growth system.</span></>}
        description="Each service solves a specific problem on its own. Together, they turn your online presence into a predictable source of new customers."
      >
        <nav aria-label="Jump to a service" className="mt-10 flex flex-wrap justify-center gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="mx-auto max-w-7xl space-y-6 px-5 pb-12 sm:px-8">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          return (
            <Reveal key={s.slug}>
              <section id={s.slug} aria-labelledby={`${s.slug}-title`} className="card-surface relative scroll-mt-28 overflow-hidden rounded-3xl p-7 sm:p-10">
                <div aria-hidden className="absolute -top-40 -right-40 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.12),transparent)]" />
                <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="flex size-14 items-center justify-center rounded-2xl border border-line bg-gradient-to-b from-surface to-surface-3 shadow-[0_0_30px_-8px_rgb(13_139_255/0.6)]">
                        <Icon aria-hidden className="size-6 text-accent" />
                      </span>
                      <span className="font-mono text-sm text-fg-subtle">0{i + 1} / 0{services.length}</span>
                    </div>
                    <h2 id={`${s.slug}-title`} className="mt-6 text-3xl font-semibold text-fg sm:text-4xl">{s.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-fg-muted">{s.short}</p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-line bg-tint p-5">
                        <p className="text-xs font-medium tracking-wide text-fg-subtle uppercase">The problem</p>
                        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.problem}</p>
                      </div>
                      <div className="rounded-2xl border border-amp-400/20 bg-amp-500/[0.06] p-5">
                        <p className="text-xs font-medium tracking-wide text-accent uppercase">What you get</p>
                        <p className="mt-2 text-sm leading-relaxed text-fg">{s.outcome}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-sm font-medium tracking-wide text-fg-subtle uppercase">What&apos;s included</h3>
                    <ul className="mt-5 grid gap-3">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 rounded-xl border border-line bg-surface/60 px-4 py-3 text-fg">
                          <Check aria-hidden className="size-4 shrink-0 text-accent" strokeWidth={2.5} /> {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto lg:pt-6">
                      <Button href={cta.audit} size="sm">Get a free audit</Button>
                      <Button href="/pricing" variant="secondary" size="sm">See plans</Button>
                    </div>
                  </div>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      <Process />
      <CTABand />
    </>
  );
}
