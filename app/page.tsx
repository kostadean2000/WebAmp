import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesOverview } from "@/components/sections/Services";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Comparison } from "@/components/sections/Comparison";
import { Industries } from "@/components/sections/Industries";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { CaseStudies, Testimonials } from "@/components/sections/Proof";
import { CTABand } from "@/components/sections/CTABand";

/**
 * Home is the landing page: it introduces WebAmp and points to the dedicated
 * Services, Pricing, About and Contact pages instead of repeating them.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <Ecosystem />
      <Comparison />
      <Industries />
      <PricingTeaser />
      <CaseStudies />
      <Testimonials />
      <CTABand />
    </>
  );
}
