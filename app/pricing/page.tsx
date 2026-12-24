import type { Metadata } from "next";
import { cta } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCards, PricingNote, ComparePlans } from "@/components/sections/Pricing";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Pricing — Essential $1,200 and Premium $2,000 a Month",
  description:
    "Essential $1,200/month for 3 Google Business Profiles. Premium $2,000/month for 5, with advanced SEO, AI and automated follow-up. No setup fee.",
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
            Two plans. <span className="text-gradient">More calls from Google.</span>
          </>
        }
        description="Google Business Profile, SEO and AI for local businesses. No setup fee."
      />
      <section aria-label="Plans" className="mx-auto max-w-7xl px-5 pt-6 pb-16 sm:px-8">
        <PricingCards />
        <div className="mt-10">
          <PricingNote />
        </div>
      </section>
      <ComparePlans />
      <CTABand title="Ready to Get More Calls?" primary={{ label: "Book Appointment", href: cta.getStarted }} secondary={{ label: "Contact Us", href: cta.contact }} />
    </>
  );
}
