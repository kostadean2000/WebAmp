import { Check, Minus, Sparkles, MapPin, ShieldCheck, BadgeDollarSign, Ban, DoorOpen, Star, Info } from "lucide-react";
import { plans, planComparison, addOns, bestFit, onboardingSteps, pricingPromises, cta } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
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
            <p className="mt-2 text-sm font-medium text-fg">+ {money(plan.setupFee)} one-time setup</p>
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

export function PerProfileNote() {
  return (
    <Reveal>
      <p className="mx-auto flex max-w-2xl items-start justify-center gap-2.5 text-center text-sm leading-relaxed text-fg-muted">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
        <span>Both plans work out to $400 per profile. Premium adds deeper SEO and AI, not a volume discount. No payment is taken on this website.</span>
      </p>
    </Reveal>
  );
}

function Cell({ text }: { text: string }) {
  if (text === "Not included")
    return (
      <span className="inline-flex items-center gap-2 text-fg-subtle">
        <Minus aria-hidden className="size-4 shrink-0" /> Not included
      </span>
    );
  if (text === "Included")
    return (
      <span className="inline-flex items-center gap-2 text-fg">
        <Check aria-hidden className="size-4 shrink-0 text-signal" strokeWidth={2.5} /> Included
      </span>
    );
  return <span className="text-fg">{text}</span>;
}

export function ComparePlans() {
  return (
    <Section id="compare" labelledBy="compare-title" className="bg-surface-2">
      <SectionHeader id="compare-title" eyebrow="Compare" title="Every feature, side by side." />
      {/* Table on larger screens */}
      <Reveal className="card-surface mt-14 hidden overflow-hidden rounded-3xl md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Growth and Premium plan features</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-[28%] px-6 py-5 font-medium text-fg-subtle">Feature</th>
              <th scope="col" className="w-[36%] px-6 py-5">
                <span className="block text-base font-semibold text-fg">Growth</span>
                <span className="text-fg-muted">$1,200 a month</span>
              </th>
              <th scope="col" className="w-[36%] bg-tint px-6 py-5">
                <span className="block text-base font-semibold text-fg">Premium</span>
                <span className="text-fg-muted">$2,000 a month</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {planComparison.map((row) => (
              <tr key={row.feature} className="border-b border-line last:border-0">
                <th scope="row" className="px-6 py-4 align-top font-medium text-fg">{row.feature}</th>
                <td className="px-6 py-4 align-top"><Cell text={row.growth} /></td>
                <td className="bg-tint px-6 py-4 align-top"><Cell text={row.premium} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      {/* Stacked rows on phones */}
      <ul className="mt-10 space-y-3 md:hidden">
        {planComparison.map((row) => (
          <li key={row.feature} className="card-surface rounded-2xl p-5">
            <p className="font-semibold text-fg">{row.feature}</p>
            <dl className="mt-3 grid gap-3 text-sm">
              <div>
                <dt className="text-xs font-medium tracking-wide text-fg-subtle uppercase">Growth</dt>
                <dd className="mt-1"><Cell text={row.growth} /></dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-wide text-accent uppercase">Premium</dt>
                <dd className="mt-1"><Cell text={row.premium} /></dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <Reveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Button href={cta.getStarted}>Book Appointment</Button>
        <Button href={cta.contact} variant="secondary">Contact Us</Button>
      </Reveal>
    </Section>
  );
}

export function AddOns() {
  return (
    <Section id="add-ons" labelledBy="add-ons-title">
      <SectionHeader id="add-ons-title" eyebrow="Fees and add-ons" title="Setup fees and extras." />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {addOns.map((a, i) => (
          <Reveal as="li" key={a.item} delay={i * 50}>
            <div className="card-surface flex h-full items-start justify-between gap-4 rounded-3xl p-6">
              <div>
                <h3 className="font-semibold text-fg">{a.item}</h3>
                {a.note && <p className="mt-1 text-sm text-fg-muted">{a.note}</p>}
              </div>
              <p className="shrink-0 text-2xl font-semibold tracking-tight text-fg tabular-nums">{a.price}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-fg-muted">
          Need 5 profiles? Growth with two extra profiles is $1,900 a month. Premium covers 5 for $2,000 and adds advanced SEO and AI.
        </p>
      </Reveal>
    </Section>
  );
}

export function BestFit() {
  return (
    <Section id="who-its-for" labelledBy="fit-title" className="bg-surface-2">
      <SectionHeader
        id="fit-title"
        eyebrow="Who it's for"
        title="Built for businesses with 2 to 5 locations."
        description="Google allows one profile per real location, so these plans fit businesses with several offices, shops or branches."
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2">
        {bestFit.map((b, i) => (
          <Reveal as="li" key={b.who} delay={i * 60}>
            <div className="card-surface flex h-full flex-col rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-fg">{b.who}</h3>
              <p className="mt-1.5 text-sm text-fg-muted">{b.why}</p>
              <p className="mt-4 inline-flex self-start rounded-full bg-gradient-to-r from-amp-500 to-volt-500 px-3 py-1 text-xs font-semibold text-white">
                Best plan: {b.plan}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-fg-muted">
          One location? Growth still gives you the SEO, review and lead features, using one profile. We never create profiles at virtual offices, mailboxes or made-up addresses: they aren&apos;t allowed and can get a business suspended.
        </p>
      </Reveal>
    </Section>
  );
}

export function Onboarding() {
  return (
    <Section id="getting-started" labelledBy="onboarding-title">
      <SectionHeader id="onboarding-title" eyebrow="Getting started" title="Your first 30 days." />
      <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {onboardingSteps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 60}>
            <div className="card-surface h-full rounded-3xl p-6">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 font-mono text-sm font-semibold text-white">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-fg">{s.title}</h3>
              <p className="mt-1.5 text-sm text-fg-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

const promiseIcons = [ShieldCheck, BadgeDollarSign, Ban, DoorOpen, Star];

export function Promises() {
  return (
    <Section id="our-promises" labelledBy="promises-title" className="bg-surface-2">
      <SectionHeader
        id="promises-title"
        eyebrow="Terms"
        title="Clear terms. No surprises."
        description="Plans start with a 90-day term, then continue month to month with 30 days' notice. Billed monthly in advance by card or bank transfer."
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {pricingPromises.map((p, i) => {
          const Icon = promiseIcons[i];
          return (
            <Reveal as="li" key={p.title} delay={i * 50}>
              <div className="card-surface h-full rounded-3xl p-6">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold text-fg">{p.title}</h3>
                <p className="mt-1.5 text-sm text-fg-muted">{p.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
