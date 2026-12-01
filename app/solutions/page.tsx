import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Comparison } from "@/components/sections/Comparison";
import { Industries } from "@/components/sections/Industries";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { cta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solutions — Connected Business Growth Systems",
  description:
    "See how WebAmp connects your website, CRM, AI assistant, booking, email & SMS, reviews and analytics into one automated business growth system.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={<>Stop juggling tools. <span className="text-gradient">Start running a system.</span></>}
        description="WebAmp connects every step between a stranger finding you online and a happy customer leaving a review — and automates the busywork in between."
      >
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={cta.assessment} size="lg">Find your growth opportunities</Button>
          <Button href="/pricing" variant="secondary" size="lg">Compare plans</Button>
        </div>
      </PageHero>
      <Ecosystem />
      <Comparison />
      <Industries />
      <CTABand />
    </>
  );
}
