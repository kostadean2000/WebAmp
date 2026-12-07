import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { planMatrix, plans, pricingFaqs, cta } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCards, PricingCTA, UsageNotice } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Pricing — Launch, Growth & Scale Plans",
  description:
    "WebAmp plans from $297/month: CRM, lead capture, missed-call text-back, AI chat, appointment booking, review automation and AI receptionist. Setup fees and usage charges shown up front.",
  alternates: { canonical: "/pricing" },
  openGraph: { url: "/pricing", title: "WebAmp Pricing — Launch, Growth & Scale" },
};

function Cell({ v, featured }: { v: boolean | string; featured: boolean }) {
  if (v === true) return <Check aria-label="Included" className={cn("mx-auto size-4.5", featured ? "text-accent" : "text-signal")} strokeWidth={2.5} />;
  if (v === false) return <Minus aria-label="Not included" className="mx-auto size-4 text-fg-subtle/60" />;
  return <span className="text-sm text-fg">{v}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Simple plans. <span className="text-gradient">No hidden costs.</span>
          </>
        }
        description="Choose the level of automation your business needs today. Every plan is set up and managed by the WebAmp team, and you can upgrade as you grow."
      />

      <section aria-label="Plans" className="mx-auto max-w-7xl px-5 pt-6 pb-10 sm:px-8">
        <PricingCards />
        <div className="mx-auto mt-14 max-w-4xl">
          <UsageNotice />
        </div>
        <div className="mt-12">
          <PricingCTA />
        </div>
      </section>

      <section aria-labelledby="compare-title" className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <Reveal>
          <h2 id="compare-title" className="text-center text-3xl font-semibold text-fg sm:text-4xl">
            Compare plans
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-fg-muted">Everything included in each plan, side by side.</p>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-surface">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Feature comparison of WebAmp plans</caption>
              <thead>
                <tr className="border-b border-line bg-surface-2">
                  <th scope="col" className="p-5 text-sm font-medium text-fg-subtle">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={cn("p-5 text-center", p.featured && "bg-amp-500/[0.07]")}>
                      <span className={cn("block text-sm font-semibold", p.featured ? "text-accent" : "text-fg")}>{p.name}</span>
                      <span className="mt-0.5 block text-xs font-normal text-fg-subtle tabular-nums">
                        ${p.price}/mo · ${p.setup.toLocaleString("en-US")} setup
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              {planMatrix.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <th colSpan={4} scope="colgroup" className="bg-surface-2/60 px-5 pt-6 pb-2 text-xs font-semibold tracking-wider text-accent uppercase">
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-t border-line">
                      <th scope="row" className="px-5 py-3.5 text-sm font-normal text-fg-muted">
                        {r.label}
                      </th>
                      {r.values.map((v, i) => (
                        <td key={i} className={cn("px-5 py-3.5 text-center", plans[i].featured && "bg-amp-500/[0.04]")}>
                          <Cell v={v} featured={!!plans[i].featured} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </Reveal>
      </section>

      <FAQ items={pricingFaqs} title="Pricing questions" eyebrow="Pricing FAQ" />
      <CTABand
        title="Find the right plan for your business"
        description="Book a free consultation. We'll look at how leads reach you today and recommend the plan that fits, even if it's the smallest one."
        primary={{ label: "Book a Free Consultation", href: cta.consultation }}
        secondary={{ label: "Contact Us", href: cta.contact }}
      />
    </>
  );
}
