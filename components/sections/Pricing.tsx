import { Check, Minus, Sparkles, MapPin, Info } from "lucide-react";
import { plans, planComparison, cta } from "@/lib/site";
import { SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export function PricingCards() {
  return (
    <div className="mx-auto grid max-w-5xl items-stretch gap-5 md:grid-cols-2">
      {plans.map((plan, i) => (
        <Reveal key={plan.id} delay={i * 90} className="h-full">
          <article
            id={`plan-${plan.id}-card`}
            aria-labelledby={`plan-${plan.id}`}
            className={cn(
              "relative flex h-full flex-col rounded-3xl p-7 sm:p-9",
              plan.featured
                ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-b from-amp-600/30 via-surface-2 to-surface-2 shadow-[0_30px_80px_-30px_rgb(13_139_255/0.6)]"
                : "card-surface",
            )}
          >
            {plan.badge && (
              <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-amp-500 to-volt-500 px-3.5 py-1 text-xs font-semibold whitespace-nowrap text-white shadow-lg">
                <Sparkles aria-hidden className="size-3.5" /> {plan.badge}
              </span>
            )}
            <h2 id={`plan-${plan.id}`} className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
              {plan.name}
            </h2>
            <p className="mt-6 flex items-end gap-1.5">
              <span className="text-5xl font-semibold tracking-tight text-fg tabular-nums">{money(plan.price)}</span>
              <span className="mb-1.5 text-fg-subtle">/month</span>
            </p>
            <p className="mt-2 text-sm font-medium text-fg">No setup fee</p>
            <p className="mt-4 inline-flex items-center gap-2 self-start rounded-full border border-line bg-tint px-3 py-1.5 text-sm font-medium text-fg">
              <MapPin aria-hidden className="size-4 text-accent" /> {plan.profiles}
            </p>
            <p className="mt-4 text-fg-muted">{plan.tagline}</p>

            <Button href={cta.getStarted} variant={plan.featured ? "primary" : "secondary"} className="mt-7 w-full shrink-0">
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

export function PricingNote() {
  return (
    <Reveal>
      <p className="mx-auto flex max-w-2xl items-start justify-center gap-2.5 text-center text-sm leading-relaxed text-fg-muted">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
        <span>Billed monthly. No payment is taken on this website.</span>
      </p>
    </Reveal>
  );
}

function Cell({ text }: { text: string }) {
  if (text === "—")
    return (
      <span className="inline-flex items-center text-fg-subtle">
        <Minus aria-hidden className="size-4" />
        <span className="sr-only">Not included</span>
      </span>
    );
  if (text === "Yes")
    return (
      <span className="inline-flex items-center gap-1.5 text-fg">
        <Check aria-hidden className="size-4 shrink-0 text-signal" strokeWidth={2.5} /> Yes
      </span>
    );
  return <span className="font-medium text-fg">{text}</span>;
}

export function ComparePlans() {
  return (
    <section id="compare" aria-labelledby="compare-title" className="relative bg-surface-2 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">
        <SectionHeader id="compare-title" eyebrow="Compare" title="Compare the plans." />
        <Reveal className="card-surface mt-12 overflow-hidden rounded-3xl">
          <table className="w-full table-fixed text-left text-sm">
            <caption className="sr-only">Essential and Premium plan features</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[46%] px-4 py-4 font-medium text-fg-subtle sm:w-1/2 sm:px-6 sm:py-5">Features</th>
                <th scope="col" className="px-3 py-4 text-base font-semibold text-fg sm:px-6 sm:py-5">Essential</th>
                <th scope="col" className="bg-tint px-3 py-4 text-base font-semibold text-fg sm:px-6 sm:py-5">Premium</th>
              </tr>
            </thead>
            <tbody>
              {planComparison.map((row) => (
                <tr key={row.feature} className="border-b border-line last:border-0">
                  <th scope="row" className="px-4 py-3.5 align-top font-normal text-fg-muted sm:px-6">{row.feature}</th>
                  <td className="px-3 py-3.5 align-top sm:px-6"><Cell text={row.essential} /></td>
                  <td className="bg-tint px-3 py-3.5 align-top sm:px-6"><Cell text={row.premium} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button href={cta.getStarted}>Book Appointment</Button>
          <Button href={cta.contact} variant="secondary">Contact Us</Button>
        </Reveal>
      </div>
    </section>
  );
}
