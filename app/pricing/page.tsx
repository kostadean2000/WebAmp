import type { Metadata } from "next";
import { pricingFaqs, cta } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCards, PerProfileNote, ComparePlans, BestFit, Onboarding, Promises } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Pricing — Google Business Profile Plans for Multi-Location Businesses",
  description:
    "Growth $1,200/month for up to 3 locations. Premium $2,000/month for up to 5, with AI that answers and books for you. No setup fee.",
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
            Two plans. <span className="text-gradient">More calls to every location.</span>
          </>
        }
        description="We help local businesses get found on Google and get more calls, for every location."
      />
      <section aria-label="Plans" className="mx-auto max-w-7xl px-5 pt-6 pb-16 sm:px-8">
        <PricingCards />
        <div className="mt-10">
          <PerProfileNote />
        </div>
      </section>
      <ComparePlans />
      <BestFit />
      <Onboarding />
      <Promises />
      <FAQ items={pricingFaqs} title="Pricing questions" eyebrow="FAQ" />
      <CTABand title="Ready for More Calls to Every Location?" primary={{ label: "Book Appointment", href: cta.getStarted }} secondary={{ label: "Contact Us", href: cta.contact }} />
    </>
  );
}
