"use client";

import { useEffect, useState } from "react";
import { Bell, Bot, Funnel, Globe, PhoneMissed, Star } from "lucide-react";
import { cn } from "@/lib/cn";

/* All data below is SAMPLE data for an illustrative product UI. It is not client results. */
const leads = [
  { name: "Jordan M.", source: "Website form", need: "Dental implant consultation request" },
  { name: "Priya S.", source: "AI receptionist", need: "Booked: MRI appointment, Thu 10:30" },
  { name: "Marcus T.", source: "Missed-call text-back", need: "Panel upgrade quote requested" },
  { name: "Elena R.", source: "Google Business Profile", need: "Whole-home repipe estimate" },
] as const;

const pipeline = [
  { stage: "New leads", count: 12, w: "w-[85%]" },
  { stage: "Contacted", count: 9, w: "w-[64%]" },
  { stage: "Booked", count: 6, w: "w-[44%]" },
  { stage: "Won", count: 4, w: "w-[30%]" },
];

function useCycle(length: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % length), ms);
    return () => clearInterval(t);
  }, [length, ms]);
  return i;
}

export function HeroVisual() {
  const active = useCycle(leads.length, 3200);
  const lead = leads[active];

  return (
    <div
      className="theme-dark relative mx-auto w-full max-w-[600px] sm:pt-10 sm:pb-20 lg:max-w-none"
      role="img"
      aria-label="Illustration of a WebAmp growth dashboard with sample leads, appointments and reviews"
    >
      <div aria-hidden className="absolute inset-x-6 top-16 bottom-24 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(13_139_255/0.35),transparent)] blur-3xl" />

      {/* Dashboard window */}
      <div className="ring-gradient relative overflow-hidden rounded-3xl bg-surface-2 shadow-[0_40px_100px_-30px_rgb(10_20_40/0.45)]">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-tint-3" />
          <span className="size-2.5 rounded-full bg-tint-3" />
          <span className="size-2.5 rounded-full bg-tint-3" />
          <span className="mx-auto flex items-center gap-1.5 rounded-md bg-tint-2 px-3 py-1 font-mono text-[11px] text-fg-subtle">
            <Globe className="size-3" /> growth.yourbusiness.com
          </span>
          <span className="rounded-md border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[9.5px] text-fg-subtle uppercase">
            Sample
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10.5px] tracking-wider text-fg-subtle uppercase">This month</p>
              <p className="mt-0.5 text-lg font-semibold text-fg">Growth overview</p>
            </div>
            <span className="rounded-full bg-signal/10 px-2.5 py-1 text-[11px] font-medium text-signal">● Live</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {[
              ["New leads", "48", "+12"],
              ["Avg. response", "38s", "auto"],
              ["Booked appointments", "21", "+5"],
              ["New reviews", "14", "4.9★"],
            ].map(([k, v, d]) => (
              <div key={k} className="rounded-xl border border-line bg-tint p-3">
                <p className="text-[11px] text-fg-subtle">{k}</p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="text-xl font-semibold text-fg sm:text-2xl">{v}</span>
                  <span className="rounded bg-signal/10 px-1.5 py-0.5 text-[10px] font-medium text-signal">{d}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-[1.25fr_1fr]">
            <div className="rounded-xl border border-line bg-tint p-3.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-fg-muted">Leads by week</span>
                <span className="flex items-center gap-2.5 text-fg-subtle">
                  <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-amp-400" /> Leads</span>
                  <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-volt-400" /> Booked</span>
                </span>
              </div>
              <svg viewBox="0 0 300 120" className="mt-2 h-28 w-full" preserveAspectRatio="none" aria-hidden>
                <defs>
                  <linearGradient id="hv-a" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#36a9ff" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#36a9ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[30, 60, 90].map((y) => (
                  <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity="0.05" />
                ))}
                <path d="M0 98 C30 92 50 86 75 87 S120 70 145 66 190 52 215 46 260 30 300 16 L300 120 L0 120Z" fill="url(#hv-a)" />
                <path d="M0 98 C30 92 50 86 75 87 S120 70 145 66 190 52 215 46 260 30 300 16" fill="none" stroke="#36a9ff" strokeWidth="2.2" />
                <path d="M0 110 C30 107 55 104 80 102 S130 94 155 92 205 82 230 78 L300 66" fill="none" stroke="#a78bfa" strokeWidth="1.8" strokeDasharray="4 4" />
                <circle cx="300" cy="16" r="4" fill="#36a9ff" />
              </svg>
            </div>
            <div className="hidden rounded-xl border border-line bg-tint p-3.5 sm:block">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-fg-muted">CRM pipeline</span>
                <Funnel className="size-3.5 text-fg-subtle" />
              </div>
              <div className="mt-3 space-y-3">
                {pipeline.map((p) => (
                  <div key={p.stage}>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">{p.stage}</span>
                      <span className="text-fg">{p.count}</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-tint-2">
                      <div className={cn("h-full rounded-full bg-gradient-to-r from-amp-500 via-volt-400 to-cyan-400", p.w)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating: new lead */}
      <div className="absolute top-0 -left-4 hidden w-60 animate-float rounded-2xl border border-line bg-surface-3 p-4 text-left shadow-[0_20px_50px_-15px_rgb(10_20_40/0.4)] sm:block xl:-left-12">
        <div className="flex items-center gap-2 text-[11px] text-fg-subtle">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-signal" />
            <span className="relative size-2 rounded-full bg-signal" />
          </span>
          New lead · just now
          <Bell className="ml-auto size-3.5" />
        </div>
        <div key={active} data-wa="lead" className="mt-2 animate-fade-in">
          <p data-wa="lead-name" className="text-sm font-medium text-fg">{lead.name}</p>
          <p data-wa="lead-need" className="mt-0.5 text-[12px] text-fg-muted">{lead.need}</p>
          <p className="mt-2 inline-flex rounded-md bg-tint-2 px-2 py-0.5 text-[10.5px] text-fg-muted">
            via <span data-wa="lead-source" className="ml-1">{lead.source}</span>
          </p>
        </div>
      </div>

      {/* Floating: missed-call text-back */}
      <div className="absolute bottom-0 -left-2 hidden w-64 animate-float rounded-2xl border border-line bg-surface-3 p-4 text-left shadow-[0_20px_50px_-15px_rgb(10_20_40/0.4)] [animation-delay:-3s] md:block xl:-left-10">
        <div className="flex items-center gap-2 text-[11px] text-fg-subtle">
          <span className="flex size-6 items-center justify-center rounded-lg bg-gradient-to-br from-amp-500 to-volt-500 text-white">
            <PhoneMissed className="size-3.5" />
          </span>
          Missed call · text sent in 5s
        </div>
        <p className="mt-3 rounded-xl rounded-tl-sm bg-tint-2 px-3 py-2 text-[12px] leading-relaxed text-fg">
          Sorry we missed your call! We&apos;re with another customer. How can we help today?
        </p>
      </div>

      {/* Floating: AI + review chips */}
      <div className="absolute right-0 bottom-2 hidden flex-col items-end gap-2 sm:flex xl:-right-6">
        <span className="flex items-center gap-2 rounded-xl border border-line bg-surface-3 px-3 py-2 text-[11.5px] text-fg shadow-lg">
          <Bot className="size-4 text-accent" /> AI receptionist booked a consult
        </span>
        <span className="flex items-center gap-2 rounded-xl border border-line bg-surface-3 px-3 py-2 text-[11.5px] text-fg shadow-lg">
          <Star className="size-4 fill-amber-400 text-amber-400" /> Review request sent
        </span>
      </div>
    </div>
  );
}
