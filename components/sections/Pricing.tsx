import { Check, Sparkles } from "lucide-react";
import { plans, pricingIsPlaceholder, cta } from "@/lib/site";
import { Section, SectionHeader, PlaceholderBadge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function PricingCards() {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-3">
      {plans.map((plan, i) => (
        <Reveal key={plan.id} delay={i * 90} className="h-full">
          <article
            aria-labelledby={`plan-${plan.id}`}
            className={cn(
              "relative flex h-full flex-col rounded-3xl p-7 sm:p-8",
              plan.featured
                ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-b from-amp-600/30 via-surface-2 to-surface-2 shadow-[0_30px_80px_-30px_rgb(13_139_255/0.6)] lg:-my-4 lg:py-12"
                : "card-surface",
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-amp-500 to-volt-500 px-3.5 py-1 text-xs font-semibold text-white shadow-lg">
                <Sparkles aria-hidden className="size-3.5" /> Recommended
              </span>
            )}
            <h3 id={`plan-${plan.id}`} className="text-lg font-semibold text-fg">
              {plan.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-accent">{plan.headline}</p>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">{plan.description}</p>

            <div className="mt-7 flex items-end gap-1.5">
              <span className="text-4xl font-semibold tracking-tight text-fg">{plan.price}</span>
              <span className="mb-1 text-fg-subtle">/month</span>
            </div>
            <p className="mt-1.5 text-xs text-fg-subtle">{plan.setup}</p>

            <Button
              href={`${cta.contact}?intent=plan-${plan.id}`}
              variant={plan.featured ? "primary" : "secondary"}
              className="mt-7 w-full"
            >
              {plan.cta}
            </Button>

            <div className="mt-8 border-t border-line pt-7">
              {plan.includesLabel && <p className="mb-4 text-xs font-medium tracking-wide text-fg-subtle uppercase">{plan.includesLabel}</p>}
              <ul className="space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-fg">
                    <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", plan.featured ? "text-accent" : "text-fg-muted")} strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function Pricing({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <Section id="pricing" labelledBy="pricing-title">
      {showHeader && (
        <SectionHeader
          id="pricing-title"
          eyebrow="Pricing"
          title="Simple monthly plans that grow with you"
          description="No patchwork of vendors and surprise invoices. Pick the level of growth you're ready for — upgrade any time as your business scales."
        />
      )}
      {pricingIsPlaceholder && (
        <div className="mt-8 flex justify-center">
          <PlaceholderBadge>Pricing placeholders — set real prices in lib/site.ts</PlaceholderBadge>
        </div>
      )}
      <div className="mt-14">
        <PricingCards />
      </div>
      <Reveal className="mt-12 text-center text-fg-muted">
        Not sure which plan fits?{" "}
        <a href={cta.assessment} className="font-medium text-fg underline decoration-amp-400/60 underline-offset-4 hover:decoration-amp-400">
          Get a free growth assessment
        </a>{" "}
        and we&apos;ll recommend one.
      </Reveal>
    </Section>
  );
}
