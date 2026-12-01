import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/site";
import { serviceIcons } from "@/components/ui/icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

/* Bento spans for 7 cards on a 3-column grid: [2,1] [1,1,1] [1,2] */
const spans = ["lg:col-span-2", "", "", "", "", "", "lg:col-span-2"];

export function ServicesOverview() {
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="Services"
        title={
          <>
            Everything your business needs to <span className="text-gradient">win customers online</span>
          </>
        }
        description="Seven services that usually take five vendors — designed, connected and managed by one team, so each piece makes the others work harder."
      />

      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          const wide = spans[i] !== "";
          return (
            <Reveal key={s.slug} delay={(i % 3) * 80} className={cn("h-full", spans[i], i === 6 && "md:col-span-2")}>
              <article className="group card-surface relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:border-line-strong hover:bg-tint-2 sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.22),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-line bg-gradient-to-b from-surface to-surface-3 shadow-[0_0_30px_-8px_rgb(13_139_255/0.6)]">
                    <Icon aria-hidden className="size-5.5 text-accent" />
                  </span>
                  <span className="font-mono text-xs text-fg-subtle">0{i + 1}</span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">{s.short}</p>

                <div className={cn("mt-6 grid gap-6", wide && "lg:grid-cols-2")}>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-xs font-medium tracking-wide text-fg-subtle uppercase">The problem</dt>
                      <dd className="mt-1 text-fg-muted">{s.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium tracking-wide text-accent uppercase">What you get</dt>
                      <dd className="mt-1 text-fg">{s.outcome}</dd>
                    </div>
                  </dl>
                  {wide && (
                    <ul className="grid content-start gap-2 text-sm text-fg-muted">
                      {s.features.slice(0, 5).map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" /> {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Link
                  href={`/services#${s.slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium text-fg"
                  aria-label={`Learn more about ${s.title}`}
                >
                  Learn more
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/services">Explore all services</Button>
        <Button href="/about" variant="secondary">
          About WebAmp
        </Button>
      </Reveal>
    </Section>
  );
}
