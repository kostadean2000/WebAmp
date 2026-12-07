import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/Services";
import { GrowthSystem } from "@/components/sections/Stages";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Industries } from "@/components/sections/Industries";
import { CTABand } from "@/components/sections/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <GrowthSystem />
      <WhyChoose />
      <Industries />
      <CTABand />
    </>
  );
}
