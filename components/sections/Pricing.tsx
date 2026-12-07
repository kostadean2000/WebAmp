import { Check, Info, Sparkles } from "lucide-react";
import { plans, usageNote, cta } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export function PricingCards() {
  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-3">
      {plans.map((plan, i) => (
        <Reveal key={plan.id} delay={i * 90} className="h-full">
          <article
            aria-labelledby={`plan-${plan.id}`}
            className={cn(
              "relative flex h-full flex-col rounded-3xl p-7 sm:p-8",
              plan.featured
                ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-b from-amp-600/30 via-surface-2 to-surface-2 shadow-[0_30px_80px_-30px_rgb(13_139_255/0.6)] lg:-my-5 lg:h-[calc(100%+2.5rem)] lg:py-11"
                : "card-surface",
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-amp-500 to-volt-500 px-3.5 py-1 text-xs font-semibold whitespace-nowrap text-white shadow-lg">
                <Sparkles aria-hidden className="size-3.5" /> Recommended
              </span>
            )}
            <h3 id={`plan-${plan.id}`} className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
              {plan.name}
            </h3>
            <p className="mt-6 flex items-end gap-1.5">
              <span className="text-5xl font-semibold tracking-tight text-fg tabular-nums">{money(plan.price)}</span>
              <span className="mb-1.5 text-fg-subtle">/month</span>
            </p>
            <p className="mt-2 text-sm font-medium text-fg">
              + {money(plan.setup)} one-time setup fee
            </p>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">{plan.tagline}</p>

            <Button
              href={`/contact?package=${plan.id}`}
              variant={plan.featured ? "primary" : "secondary"}
              className="mt-7 w-full shrink-0"
            >
              {plan.cta}
            </Button>

            <div className="mt-8 border-t border-line pt-7">
              <p className="mb-4 text-xs font-medium tracking-wide text-fg-subtle uppercase">{plan.includesLabel ?? "Includes"}</p>
              <ul className="space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-fg">
                    <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", plan.featured ? "text-accent" : "text-signal")} strokeWidth={2.5} />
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

export function UsageNotice() {
  return (
    <Reveal>
      <div className="flex gap-4 rounded-2xl border border-line bg-surface-2 p-5 sm:p-6">
        <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
        <div>
          <p className="font-semibold text-fg">Usage-based charges</p>
          <p className="mt-1 text-sm leading-relaxed text-fg-muted">{usageNote}</p>
          <p className="mt-2 text-sm text-fg-muted">
            Prices are in USD. Selecting a plan sends you to our contact form; no payment is taken on this website.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function PricingCTA() {
  return (
    <Reveal className="flex flex-col items-center gap-4 text-center">
      <p className="text-lg text-fg-muted">Not sure which plan fits your business?</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href={cta.consultation}>Book a Free Consultation</Button>
        <Button href={cta.services} variant="secondary">
          Explore Our Services
        </Button>
      </div>
    </Reveal>
  );
}
