import type { Metadata } from "next";
import { pricingFaqs, cta } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCards, PricingCTA, UsageNotice } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Pricing — Launch $1,000/mo · Scale $2,000/mo",
  description:
    "Two WebAmp plans for high-ticket clinics and contractors: Launch at $1,000/month and Scale at $2,000/month. CRM, follow-up, booking, reviews and AI automation.",
  alternates: { canonical: "/pricing" },
  openGraph: { url: "/pricing", title: "WebAmp Pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Two plans. <span className="text-gradient">Clear pricing.</span>
          </>
        }
        description="Fully set up and managed by WebAmp."
      />

      <section aria-label="Plans" className="mx-auto max-w-7xl px-5 pt-6 pb-16 sm:px-8">
        <PricingCards />
        <div className="mt-10">
          <UsageNotice />
        </div>
        <div className="mt-12">
          <PricingCTA />
        </div>
      </section>

      <FAQ items={pricingFaqs} title="Pricing questions" eyebrow="FAQ" />
      <CTABand
        title="Find the right plan for your business"
        description="Book a free consultation and we'll recommend one."
        primary={{ label: "Book a Free Consultation", href: cta.consultation }}
      />
    </>
  );
}
