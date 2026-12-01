import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { plans, cta } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/** Compact plan overview for the Home page; the full comparison lives on /pricing. */
export function PricingTeaser() {
  return (
    <Section id="plans" labelledBy="plans-title">
      <SectionHeader
        id="plans-title"
        eyebrow="Plans"
        title="Three plans. One monthly subscription."
        description="Every plan includes design, build, hosting and ongoing management. Start where you are and upgrade as you grow."
      />
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal key={plan.id} delay={i * 80} className="h-full">
            <article
              aria-labelledby={`teaser-${plan.id}`}
              className={cn(
                "relative flex h-full flex-col rounded-3xl p-7",
                plan.featured ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-b from-amp-600/30 via-surface-2 to-surface-2" : "card-surface",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amp-500 to-volt-500 px-3 py-0.5 text-xs font-semibold text-white">
                  <Sparkles aria-hidden className="size-3" /> Recommended
                </span>
              )}
              <h3 id={`teaser-${plan.id}`} className="text-lg font-semibold text-fg">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">{plan.headline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{plan.description}</p>
              <p className="mt-5 flex items-end gap-1.5">
                <span className="text-3xl font-semibold tracking-tight text-fg">{plan.price}</span>
                <span className="mb-0.5 text-sm text-fg-subtle">/month</span>
              </p>
              <Link
                href={`${cta.contact}?intent=plan-${plan.id}`}
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg"
                aria-label={`Get started with the ${plan.name} plan`}
              >
                Get started with {plan.name}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 flex justify-center">
        <Button href="/pricing" variant="secondary">
          Compare plans in detail
        </Button>
      </Reveal>
    </Section>
  );
}
