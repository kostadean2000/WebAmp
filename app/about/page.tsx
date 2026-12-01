import type { Metadata } from "next";
import { Gauge, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { AboutIntro } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { CTABand } from "@/components/sections/CTABand";
import { Section, SectionHeader, PlaceholderBadge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About — A Technology-Driven Growth Partner for Small Businesses",
  description:
    "WebAmp helps small and medium-sized businesses grow with modern websites, automation and growth strategy — and stays on as a long-term partner after launch.",
  alternates: { canonical: "/about" },
};

const principles = [
  { icon: Gauge, title: "Outcomes over output", text: "We measure success in calls, bookings and revenue — not in pages delivered." },
  { icon: Lightbulb, title: "Plain English, always", text: "You'll always know what we're doing, why, and what it's achieving." },
  { icon: ShieldCheck, title: "Honest by default", text: "No inflated promises, fake reviews or vanity metrics. Ever." },
  { icon: HeartHandshake, title: "Partners, not vendors", text: "Launch day is the start. We stay, improve and grow with you." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About WebAmp"
        title={<>Smart technology for the businesses <span className="text-gradient">that keep communities running.</span></>}
        description="We started WebAmp because too many great businesses were losing customers to slow websites, missed calls and disconnected tools. We believed they deserved better."
      />
      <AboutIntro />

      <Section labelledBy="principles-title" className="pt-0 sm:pt-0">
        <SectionHeader id="principles-title" eyebrow="How we work" title="Principles we don't compromise on" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="card-surface h-full rounded-3xl p-7">
                <p.icon aria-hidden className="size-6 text-accent" />
                <h3 className="mt-5 text-lg font-semibold text-fg">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="team-title" className="pt-0 sm:pt-0">
        <SectionHeader id="team-title" eyebrow="The team" title="The people behind WebAmp" description="Add founder and team bios here — real names, faces and backgrounds build far more trust than any headline." />
        <div className="mt-8 flex justify-center"><PlaceholderBadge>Team placeholders</PlaceholderBadge></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card-surface rounded-3xl p-7 text-center">
              <div className="mx-auto flex size-24 items-center justify-center rounded-full border border-dashed border-line-strong text-xs text-fg-subtle">[Photo]</div>
              <p className="mt-5 font-semibold text-fg">[Team member name]</p>
              <p className="text-sm text-fg-subtle">[Role]</p>
              <p className="mt-3 text-sm text-fg-muted">[Short bio — experience, specialty and why they love helping local businesses.]</p>
            </div>
          ))}
        </div>
      </Section>

      <Process />
      <CTABand />
    </>
  );
}
