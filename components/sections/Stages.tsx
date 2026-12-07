"use client";

import { useState } from "react";
import {
  Check, Hammer, HeartHandshake, Lightbulb, Magnet, Inbox, Search, TrendingUp, Workflow, CalendarCheck,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

interface Stage {
  n: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  details: string[];
}

/** Interactive stage selector: tabs across the top, details below. Works with arrow keys. */
function StageTabs({ stages, label }: { stages: Stage[]; label: string }) {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  const last = stages.length - 1;
  const cols = stages.length === 5 ? "grid-cols-5" : "grid-cols-4";

  return (
    <Reveal className="mt-16">
      <div role="tablist" aria-label={label} className={`relative grid ${cols} gap-2`}>
        <div aria-hidden className={`absolute top-6 hidden h-px bg-tint-3 sm:block ${stages.length === 5 ? "right-[10%] left-[10%]" : "right-[12.5%] left-[12.5%]"}`}>
          <div
            data-wa="step-progress"
            className="h-full bg-gradient-to-r from-amp-400 via-volt-400 to-cyan-400 transition-all duration-700"
            style={{ width: `${(active / last) * 100}%` }}
          />
        </div>
        {stages.map((s, i) => (
          <button
            key={s.n}
            role="tab"
            type="button"
            id={`step-tab-${i}`}
            aria-selected={active === i}
            aria-controls="step-panel"
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setActive((active + 1) % stages.length);
              if (e.key === "ArrowLeft") setActive((active - 1 + stages.length) % stages.length);
            }}
            tabIndex={active === i ? 0 : -1}
            data-wa-step={i}
            data-done={i <= active}
            className="group relative flex flex-col items-center gap-3 rounded-2xl py-2 text-center"
          >
            <span className="relative flex size-12 items-center justify-center rounded-2xl border border-line bg-surface text-fg-subtle shadow-sm transition-all duration-500 group-hover:text-fg group-data-[done=true]:border-transparent group-data-[done=true]:bg-gradient-to-br group-data-[done=true]:from-amp-500 group-data-[done=true]:to-volt-500 group-data-[done=true]:text-white group-data-[done=true]:shadow-[0_0_30px_-5px_rgb(13_139_255/0.7)]">
              <s.icon aria-hidden className="size-5" />
            </span>
            <span className="font-mono text-[11px] text-fg-subtle">{s.n}</span>
            <span className="-mt-2 text-[13px] font-semibold tracking-wide text-fg-muted group-aria-selected:text-fg sm:text-sm">{s.title}</span>
          </button>
        ))}
      </div>

      <div
        id="step-panel"
        role="tabpanel"
        aria-labelledby={`step-tab-${active}`}
        className="ring-gradient relative mt-10 grid gap-8 overflow-hidden rounded-3xl bg-surface-2 p-7 sm:p-10 lg:grid-cols-2"
      >
        <div key={active} data-wa="step-text" className="animate-fade-in">
          <p className="font-mono text-sm text-accent">
            Stage <span data-wa="step-n">{stage.n}</span>
          </p>
          <h3 data-wa="step-title" className="mt-2 text-3xl font-semibold text-fg">
            {stage.title}
          </h3>
          <p data-wa="step-summary" className="mt-3 text-lg leading-relaxed text-fg-muted">
            {stage.summary}
          </p>
        </div>
        <ul key={`d${active}`} data-wa="step-details" className="grid animate-fade-in content-center gap-3">
          {stage.details.map((d) => (
            <li key={d} className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-sm text-fg">
              <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amp-500/15">
                <Check aria-hidden className="size-3 text-accent" strokeWidth={3} />
              </span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

const growthStages: Stage[] = [
  { n: "01", title: "ATTRACT", icon: Magnet, summary: "Get found by people searching for your high-value services.", details: ["Website", "Local SEO", "Google Business Profile"] },
  { n: "02", title: "CAPTURE", icon: Inbox, summary: "Turn every call, form and message into a tracked lead.", details: ["Missed-call text-back", "AI chat", "CRM pipeline"] },
  { n: "03", title: "CONVERT", icon: CalendarCheck, summary: "Respond instantly and book the appointment.", details: ["Instant replies", "Online booking", "Estimate follow-up"] },
  { n: "04", title: "AUTOMATE", icon: Workflow, summary: "Let automation handle reminders and follow-ups.", details: ["AI receptionist", "Reminders", "SMS and email workflows"] },
  { n: "05", title: "RETAIN", icon: HeartHandshake, summary: "Earn reviews, referrals and repeat business.", details: ["Review requests", "Reactivation campaigns", "Recall reminders"] },
];

const approachStages: Stage[] = [
  { n: "01", title: "Understand", icon: Search, summary: "We learn your business and where leads are being lost.", details: ["Discovery call", "Lead-flow review", "Clear goals"] },
  { n: "02", title: "Strategize", icon: Lightbulb, summary: "We design the system around your goals.", details: ["Plan and scope", "Workflow design", "Timeline"] },
  { n: "03", title: "Implement", icon: Hammer, summary: "We build, connect, test and launch it.", details: ["Setup and integrations", "AI configuration", "Team walkthrough"] },
  { n: "04", title: "Optimize", icon: TrendingUp, summary: "We track results and keep improving.", details: ["Reporting", "Ongoing improvements", "New automations"] },
];

export function GrowthSystem() {
  return (
    <Section id="growth-system" labelledBy="growth-title" className="overflow-hidden">
      <SectionHeader
        id="growth-title"
        eyebrow="The WebAmp Growth System"
        title={
          <>
            Five stages. <span className="text-gradient">One connected system.</span>
          </>
        }
      />
      <StageTabs stages={growthStages} label="Growth system stages" />
    </Section>
  );
}

export function Approach() {
  return (
    <Section id="approach" labelledBy="approach-title" className="overflow-hidden">
      <SectionHeader
        id="approach-title"
        eyebrow="Our approach"
        title="How we work with you"
      />
      <StageTabs stages={approachStages} label="Our approach stages" />
    </Section>
  );
}
