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
              "relative flex h-full flex-col rounded-3xl p-7 sm:p-9",
              plan.featured
                ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-b from-amp-600/30 via-surface-2 to-surface-2 shadow-[0_30px_80px_-30px_rgb(13_139_255/0.6)]"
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
            <p className="mt-2 text-sm">
              {plan.setupFee === null ? (
                <span className="text-warn">+ setup fee [to be confirmed]</span>
              ) : plan.setupFee === 0 ? (
                <span className="text-fg-muted">No setup fee</span>
              ) : (
                <span className="font-medium text-fg">+ {money(plan.setupFee)} one-time setup</span>
              )}
            </p>
            <p className="mt-3 text-fg-muted">{plan.tagline}</p>

            <Button href={plan.cta === "Book Appointment" ? cta.getStarted : `/contact?package=${plan.id}`} variant={plan.featured ? "primary" : "secondary"} className="mt-7 w-full shrink-0">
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
      <p className="mx-auto flex max-w-2xl items-start justify-center gap-2.5 text-center text-sm leading-relaxed text-fg-muted">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
        <span>{usageNote} No payment is taken on this website.</span>
      </p>
    </Reveal>
  );
}

export function PricingCTA() {
  return (
    <Reveal className="flex flex-col items-center gap-4 text-center">
      <p className="text-lg text-fg-muted">Not sure which plan fits?</p>
      <Button href={cta.contact}>Contact Us</Button>
    </Reveal>
  );
}
