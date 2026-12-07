import type { Metadata } from "next";
import Image from "next/image";
import { Blocks, Gauge, Lightbulb, TrendingUp, type LucideIcon } from "lucide-react";
import { aboutDifferences, cta } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { Approach } from "@/components/sections/Stages";
import { CTABand } from "@/components/sections/CTABand";
import { Section, SectionHeader, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About — Technology That Moves Your Business Forward",
  description: "WebAmp builds websites, CRM and AI automation systems for high-ticket clinics and contractors.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About WebAmp" },
};

const diffIcons: LucideIcon[] = [Gauge, Lightbulb, Blocks, TrendingUp];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About WebAmp"
        title={
          <>
            Technology That Moves <span className="text-gradient">Your Business Forward.</span>
          </>
        }
        description="We help high-ticket clinics and contractors spend less time on admin and more time with patients and customers."
      >
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={cta.consultation} size="lg">
            Book a Consultation
          </Button>
          <Button href={cta.services} variant="secondary" size="lg">
            Explore Our Services
          </Button>
        </div>
      </PageHero>

      <section aria-labelledby="mission-title" className="px-5 py-12 sm:px-8 sm:py-16">
        <Reveal className="theme-dark ring-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-surface-2 bg-gradient-to-br from-amp-600/25 via-surface-2 to-volt-500/15 px-6 py-14 sm:px-14 sm:py-16">
          <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-40" />
          <Image src="/webamp-mark.png" alt="" width={321} height={133} className="absolute -right-6 -bottom-6 w-56 opacity-10" />
          <div className="relative max-w-3xl">
            <Eyebrow>Our mission</Eyebrow>
            <h2 id="mission-title" className="sr-only">
              Our mission
            </h2>
            <p className="mt-6 text-2xl leading-snug font-medium text-fg sm:text-[2rem] sm:leading-tight">
              To give businesses accessible technology and intelligent systems that improve efficiency, strengthen customer relationships and
              drive sustainable growth.
            </p>
          </div>
        </Reveal>
      </section>

      <Approach />

      <Section id="why-webamp" labelledBy="diff-title" className="bg-surface-2">
        <SectionHeader id="diff-title" eyebrow="Why WebAmp" title="What makes us different" />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutDifferences.map((d, i) => {
            const Icon = diffIcons[i];
            return (
              <Reveal as="li" key={d.title} delay={i * 70}>
                <div className="card-surface h-full rounded-3xl p-6">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-amp-500/10 text-accent">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-fg">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{d.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <CTABand
        title="Let's build your growth system."
        description="Tell us where you want to grow."
        primary={{ label: "Contact WebAmp", href: cta.contact }}
      />
    </>
  );
}
