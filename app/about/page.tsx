import type { Metadata } from "next";
import Image from "next/image";
import { Cpu, MapPin, Puzzle, TrendingUp } from "lucide-react";
import { aboutBenefits, aboutSteps, cta } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { Benefits, Steps } from "@/components/sections/Blocks";
import { CTABand } from "@/components/sections/CTABand";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About — Helping Local Businesses Grow Smarter",
  description: "WebAmp combines digital marketing and modern technology to help local businesses improve their online presence.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About WebAmp" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About WebAmp"
        title={
          <>
            Helping Local Businesses <span className="text-gradient">Grow Smarter.</span>
          </>
        }
        description="WebAmp combines digital marketing and modern technology to help businesses improve their online presence and reach more customers."
      />

      <section aria-labelledby="mission-title" className="px-5 py-10 sm:px-8 sm:py-14">
        <Reveal className="theme-dark ring-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-surface-2 bg-gradient-to-br from-amp-600/25 via-surface-2 to-volt-500/15 px-6 py-14 text-center sm:px-14 sm:py-16">
          <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-40" />
          <Image src="/webamp-mark.png" alt="" width={321} height={133} className="absolute -right-6 -bottom-6 w-56 opacity-10" />
          <div className="relative mx-auto max-w-3xl">
            <Eyebrow>Our mission</Eyebrow>
            <h2 id="mission-title" className="mt-6 text-3xl font-semibold text-fg sm:text-[2.6rem] sm:leading-tight">
              Make powerful digital tools accessible to every local business.
            </h2>
            <p className="mt-5 text-lg text-fg-muted">We simplify digital growth through visibility, technology and automation.</p>
          </div>
        </Reveal>
      </section>

      <Steps id="approach" eyebrow="Our approach" title="How we work" steps={aboutSteps} />
      <Benefits id="why-webamp" eyebrow="Why WebAmp" title="What you can expect" items={aboutBenefits} icons={[Cpu, Puzzle, MapPin, TrendingUp]} />
      <CTABand title="Ready to Grow Your Online Presence?" primary={{ label: "Let's Work Together", href: cta.contact }} />
    </>
  );
}
