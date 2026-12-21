import type { Metadata } from "next";
import { pricingFaqs, cta } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCards, PricingCTA, UsageNotice } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Pricing — Google Business Profile Plans from $297/month",
  description:
    "WebAmp plans for local businesses: Starter $297, Growth $497 and Dominate $997 per month. Google Business Profile optimization, local SEO, websites and AI automation.",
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
            Simple plans. <span className="text-gradient">Built around your profile.</span>
          </>
        }
        description="Every plan starts with Google Business Profile."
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
      <CTABand title="Ready to Grow Your Local Business?" primary={{ label: "Book Appointment", href: cta.getStarted }} />
    </>
  );
}
