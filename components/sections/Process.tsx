"use client";

import { useState } from "react";
import { Check, Compass, Hammer, Rocket, TrendingUp, Workflow } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    n: "01",
    title: "Discover",
    icon: Compass,
    summary: "We analyze your business, goals, current website and the opportunities you're missing.",
    details: ["Free website & growth audit", "Competitor and local search review", "Goals, offers and ideal customer", "A clear, written growth plan"],
  },
  {
    n: "02",
    title: "Build",
    icon: Hammer,
    summary: "We design and develop your website, CRM and the digital infrastructure behind it.",
    details: ["Custom, conversion-focused design", "Copy structured around your services", "CRM and pipeline configuration", "Tracking and analytics set up from day one"],
  },
  {
    n: "03",
    title: "Automate",
    icon: Workflow,
    summary: "We connect lead capture, AI responses, booking and follow-ups so nothing slips.",
    details: ["Instant replies to new inquiries", "AI assistant trained on your FAQs", "Booking, reminders and follow-ups", "Review requests after every job"],
  },
  {
    n: "04",
    title: "Launch",
    icon: Rocket,
    summary: "We test everything end-to-end, go live, and make sure every lead lands where it should.",
    details: ["Speed, mobile and accessibility QA", "Form and workflow testing", "Google Business Profile alignment", "Team walkthrough of your new tools"],
  },
  {
    n: "05",
    title: "Grow",
    icon: TrendingUp,
    summary: "We monitor, report and keep improving — your partner long after launch day.",
    details: ["Monthly performance reporting", "Ongoing SEO and page improvements", "New automations as you grow", "Regular strategy check-ins"],
  },
];

export function Process() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <Section id="how-it-works" labelledBy="process-title" className="overflow-hidden">
      <SectionHeader
        id="process-title"
        eyebrow="How WebAmp works"
        title="From first call to a growth system that runs itself"
        description="A clear five-step process. You stay focused on your customers; we handle the technology."
      />

      <Reveal className="mt-16">
        {/* step selector */}
        <div role="tablist" aria-label="Process steps" className="relative grid grid-cols-5 gap-2">
          <div aria-hidden className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-tint-3 sm:block">
            <div
              data-wa="step-progress"
              className="h-full bg-gradient-to-r from-amp-400 to-volt-400 transition-all duration-700"
              style={{ width: `${(active / (steps.length - 1)) * 100}%` }}
            />
          </div>
          {steps.map((s, i) => (
            <button
              key={s.n}
              role="tab"
              id={`step-tab-${i}`}
              aria-selected={active === i}
              aria-controls="step-panel"
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") setActive((active + 1) % steps.length);
                if (e.key === "ArrowLeft") setActive((active - 1 + steps.length) % steps.length);
              }}
              tabIndex={active === i ? 0 : -1}
              data-wa-step={i}
              data-done={i <= active}
              className="group relative flex flex-col items-center gap-3 rounded-2xl py-2 text-center"
            >
              <span className="relative flex size-12 items-center justify-center rounded-2xl border border-line bg-surface-2 text-fg-subtle transition-all duration-500 group-hover:text-fg group-data-[done=true]:border-transparent group-data-[done=true]:bg-gradient-to-br group-data-[done=true]:from-amp-500 group-data-[done=true]:to-volt-500 group-data-[done=true]:text-white group-data-[done=true]:shadow-[0_0_30px_-5px_rgb(13_139_255/0.7)]">
                <s.icon aria-hidden className="size-5" />
              </span>
              <span className="font-mono text-[11px] text-fg-subtle">{s.n}</span>
              <span className="-mt-2 text-sm font-medium text-fg-muted group-aria-selected:text-fg sm:text-base">{s.title}</span>
            </button>
          ))}
        </div>

        {/* detail panel */}
        <div
          id="step-panel"
          role="tabpanel"
          aria-labelledby={`step-tab-${active}`}
          className="ring-gradient relative mt-10 grid gap-8 overflow-hidden rounded-3xl bg-surface-2/70 p-7 sm:p-10 lg:grid-cols-2"
        >
          <div key={active} data-wa="step-text" className="animate-fade-in">
            <p className="font-mono text-sm text-accent">Step <span data-wa="step-n">{step.n}</span></p>
            <h3 data-wa="step-title" className="mt-2 text-3xl font-semibold text-fg">{step.title}</h3>
            <p data-wa="step-summary" className="mt-3 text-lg leading-relaxed text-fg-muted">{step.summary}</p>
          </div>
          <ul key={`d${active}`} data-wa="step-details" className="grid animate-fade-in content-center gap-3 sm:grid-cols-2">
            {step.details.map((d) => (
              <li key={d} className="flex items-start gap-3 rounded-2xl border border-line bg-tint p-4 text-sm text-fg">
                <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amp-500/20">
                  <Check aria-hidden className="size-3 text-accent" strokeWidth={3} />
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
