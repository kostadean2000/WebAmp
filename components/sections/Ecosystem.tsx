"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Bot, CalendarCheck, ChartLine, Globe, Inbox, Mail, Megaphone, Star, Users, Workflow, type LucideIcon,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const nodes: { label: string; icon: LucideIcon; text: string }[] = [
  { label: "Website", icon: Globe, text: "Your always-on storefront. Every page is built to guide visitors toward a call, booking or quote request." },
  { label: "Leads", icon: Inbox, text: "Form fills, chats, calls and messages are captured automatically and routed into one place." },
  { label: "AI assistant", icon: Bot, text: "Answers common questions instantly, qualifies inquiries and hands warm leads to you or your calendar." },
  { label: "Booking", icon: CalendarCheck, text: "Customers pick a time that works — reminders go out automatically to reduce no-shows." },
  { label: "CRM", icon: Users, text: "Every contact, conversation and deal stage in one pipeline, so you always know who to follow up with." },
  { label: "Email & SMS", icon: Mail, text: "Timely follow-ups, confirmations and nurture messages — SMS only to customers who've opted in." },
  { label: "Automations", icon: Workflow, text: "The connective tissue: triggers and workflows that move information between tools without manual work." },
  { label: "Reviews", icon: Star, text: "Happy customers get a friendly review request after each job; feedback is monitored for you." },
  { label: "Campaigns", icon: Megaphone, text: "Email campaigns and funnels that bring past customers back and convert new prospects." },
  { label: "Analytics", icon: ChartLine, text: "Dashboards that connect traffic and marketing to real leads, bookings and revenue." },
];

export function Ecosystem() {
  const [active, setActive] = useState(0);
  const n = nodes.length;

  return (
    <Section id="platform" labelledBy="platform-title" className="overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-1/3 -z-10 h-[40rem] bg-[radial-gradient(ellipse_at_center,rgb(139_92_246/0.10),transparent_60%)]" />
      <SectionHeader
        id="platform-title"
        eyebrow="The WebAmp growth system"
        title={
          <>
            Not just a website. <span className="text-gradient">A connected growth system.</span>
          </>
        }
        description="Most businesses run on disconnected tools that don't talk to each other. We connect your website, leads, conversations, bookings and reviews so information flows automatically — and nothing falls through the cracks."
      />

      <Reveal className="mt-16 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        {/* Diagram (desktop / tablet) */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[560px] sm:block">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full text-fg" aria-hidden>
            <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.25" />
            <circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.25" strokeDasharray="1 1.5" />
            {nodes.map((node, i) => {
              const a = (i / n) * Math.PI * 2 - Math.PI / 2;
              const x = 50 + Math.cos(a) * 38;
              const y = 50 + Math.sin(a) * 38;
              const on = i === active;
              return (
                <line
                  key={node.label}
                  x1="50" y1="50" x2={x} y2={y}
                  stroke="currentColor"
                  strokeOpacity={0.1}
                  strokeWidth={0.25}
                  data-wa-eco-line={i}
                  data-on={on}
                  className="data-[on=true]:animate-dash data-[on=true]:[stroke-dasharray:1.2_1.2] data-[on=true]:[stroke-opacity:1] data-[on=true]:[stroke-width:0.45] data-[on=true]:[stroke:url(#eco-line)]"
                />
              );
            })}
            <defs>
              <linearGradient id="eco-line" x1="0" x2="1">
                <stop offset="0" stopColor="#36a9ff" />
                <stop offset="1" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </svg>

          {/* hub */}
          <div className="absolute top-1/2 left-1/2 flex size-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-line bg-surface-2/90 shadow-[0_0_80px_-10px_rgb(13_139_255/0.7)] backdrop-blur">
            <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-amp-400/30" />
            <Image src="/webamp-mark.png" alt="" width={321} height={133} className="w-16" />
            <span className="mt-1.5 text-[11px] font-medium tracking-wider text-fg-muted uppercase">Your business</span>
          </div>

          {/* nodes */}
          {nodes.map((node, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            const left = 50 + Math.cos(a) * 38;
            const top = 50 + Math.sin(a) * 38;
            const on = i === active;
            return (
              <button
                key={node.label}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-pressed={on}
                data-wa-eco={i}
                style={{ left: `${left}%`, top: `${top}%` }}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl px-2 py-1 transition-transform duration-300 aria-pressed:scale-110"
              >
                <span
                  data-wa="eco-icon-src"
                  className="flex size-12 items-center justify-center rounded-2xl border border-line bg-surface-2 text-fg-muted transition-all duration-300 hover:text-fg group-aria-pressed:border-transparent group-aria-pressed:bg-gradient-to-br group-aria-pressed:from-amp-500 group-aria-pressed:to-volt-500 group-aria-pressed:text-white group-aria-pressed:shadow-[0_0_30px_-4px_rgb(13_139_255/0.8)]"
                >
                  <node.icon aria-hidden className="size-5" />
                </span>
                <span className="text-xs whitespace-nowrap text-fg-subtle group-aria-pressed:text-fg">{node.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile chips */}
        <div className="flex flex-wrap justify-center gap-2 sm:hidden">
          {nodes.map((node, i) => (
            <button
              key={node.label}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              data-wa-eco={i}
              className="flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-sm text-fg-muted aria-pressed:border-transparent aria-pressed:bg-amp-600 aria-pressed:text-white"
            >
              <node.icon aria-hidden className="size-4" /> {node.label}
            </button>
          ))}
        </div>

        {/* Detail */}
        <div>
          <div className="glass rounded-3xl p-7 sm:p-9" aria-live="polite">
            <div key={active} data-wa="eco-detail" className="animate-fade-in">
              <span data-wa="eco-icon" className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-400 to-volt-500 text-white">
                {(() => {
                  const I = nodes[active].icon;
                  return <I aria-hidden className="size-5" />;
                })()}
              </span>
              <h3 data-wa="eco-title" className="mt-5 text-2xl font-semibold text-fg">{nodes[active].label}</h3>
              <p data-wa="eco-text" className="mt-3 text-lg leading-relaxed text-fg-muted">{nodes[active].text}</p>
            </div>
            <div className="mt-8 flex gap-1.5" aria-hidden>
              {nodes.map((_, i) => (
                <span key={i} data-wa-eco-bar={i} data-on={i === active} className="h-1 flex-1 rounded-full bg-tint-3 transition-colors data-[on=true]:bg-amp-400" />
              ))}
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-fg-subtle">
            WebAmp designs, configures and manages this system using proven, industry-standard platforms for CRM, scheduling, messaging and
            analytics — chosen to fit your business and plan — rather than locking you into a single proprietary app.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
