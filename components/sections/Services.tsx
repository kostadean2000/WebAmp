import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, cta } from "@/lib/site";
import { serviceIcons } from "@/components/ui/icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Home page "What We Do": one card per service, each linking to its section on /services. */
export function ServicesOverview() {
  return (
    <Section id="what-we-do" labelledBy="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="What we do"
        title={
          <>
            One system to <span className="text-gradient">capture, convert and keep</span> high-value clients
          </>
        }
      />

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          return (
            <Reveal key={s.slug} delay={(i % 3) * 80} className="h-full">
              <Link
                href={`/services#${s.slug}`}
                aria-label={`Learn more about ${s.title}`}
                className="group card-surface relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-amp-400/40 hover:shadow-[0_24px_60px_-30px_rgb(13_139_255/0.45)]"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white shadow-[0_10px_30px_-10px_rgb(13_139_255/0.8)]">
                  <Icon aria-hidden className="size-5.5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">{s.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
                  Learn more
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href={cta.services}>Explore All Services</Button>
        <Button href={cta.pricing} variant="secondary">
          View Pricing
        </Button>
      </Reveal>
    </Section>
  );
}
