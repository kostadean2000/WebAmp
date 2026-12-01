import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { planMatrix, plans } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Pricing — Monthly Website, Automation & Growth Plans",
  description:
    "Compare WebAmp's Launch, Growth and Scale plans: managed websites, CRM, AI chat, automated follow-ups, local SEO, review automation and reporting on one monthly subscription.",
  alternates: { canonical: "/pricing" },
};

function Cell({ v, featured }: { v: boolean | string; featured: boolean }) {
  if (v === true) return <Check aria-label="Included" className={cn("mx-auto size-4.5", featured ? "text-accent" : "text-fg")} strokeWidth={2.5} />;
  if (v === false) return <Minus aria-label="Not included" className="mx-auto size-4 text-fg-subtle/60" />;
  return <span className={cn("text-sm", v.startsWith("[") ? "font-mono text-warn" : "text-fg")}>{v}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>One monthly plan. <span className="text-gradient">Your whole growth system.</span></>}
        description="Every plan includes design, build, hosting and ongoing management by the WebAmp team. Upgrade as your business grows."
      />
      <div className="-mt-24 sm:-mt-28">
        <Pricing showHeader={false} />
      </div>

      <section aria-labelledby="compare-title" className="mx-auto max-w-5xl px-5 pb-12 sm:px-8">
        <Reveal>
          <h2 id="compare-title" className="text-center text-3xl font-semibold text-fg sm:text-4xl">Compare plans in detail</h2>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-line">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Feature comparison of WebAmp plans</caption>
              <thead>
                <tr className="border-b border-line bg-tint">
                  <th scope="col" className="p-5 text-sm font-medium text-fg-subtle">Feature</th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={cn("p-5 text-center text-sm font-semibold", p.featured ? "bg-amp-500/[0.08] text-accent" : "text-fg")}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {planMatrix.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <th colSpan={4} scope="colgroup" className="bg-surface-2 px-5 pt-6 pb-2 text-xs font-medium tracking-wider text-accent uppercase">
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-t border-line">
                      <th scope="row" className="px-5 py-3.5 text-sm font-normal text-fg-muted">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={cn("px-5 py-3.5 text-center", plans[i].featured && "bg-amp-500/[0.05]")}>
                          <Cell v={v} featured={!!plans[i].featured} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="mt-4 text-center text-xs text-fg-subtle">
            SMS messaging is only sent to contacts who have given consent, in line with applicable messaging regulations. Third-party software and messaging usage fees, if any, are [placeholder — define how these are billed].
          </p>
        </Reveal>
      </section>

      <FAQ />
      <CTABand title="Not sure which plan is right?" description="Get a free growth assessment. We'll look at where your leads come from today and recommend the plan that fits — even if that's the smallest one." />
    </>
  );
}
