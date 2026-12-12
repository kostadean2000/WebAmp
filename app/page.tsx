import { Bot, Eye, PhoneCall, Sparkles } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/Services";
import { Benefits, Steps } from "@/components/sections/Blocks";
import { CTABand } from "@/components/sections/CTABand";
import { homeBenefits, homeSteps } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Benefits id="why-webamp" eyebrow="Why WebAmp" title="Built for local growth" items={homeBenefits} icons={[Eye, PhoneCall, Sparkles, Bot]} />
      <Steps id="how-it-works" eyebrow="How it works" title="Three simple steps" steps={homeSteps} />
      <CTABand />
    </>
  );
}
