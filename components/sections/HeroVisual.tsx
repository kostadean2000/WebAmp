"use client";

import { useEffect, useState } from "react";
import {
  Bell, Bot, CalendarCheck, ChartLine, Funnel, Globe, Inbox, LayoutDashboard, MessageSquare, Star, Users, Zap,
} from "lucide-react";
import { cn } from "@/lib/cn";

/* All data below is SAMPLE data for an illustrative UI — not client results. */
const leads = [
  { name: "Jordan M.", source: "Website form", need: "AC not cooling — needs quote", tone: "amp" },
  { name: "Priya S.", source: "Google Business Profile", need: "Booked: Consultation · Thu 10:30", tone: "volt" },
  { name: "Marcus T.", source: "AI chat", need: "Qualified: kitchen remodel, 4–6 wks", tone: "signal" },
  { name: "Elena R.", source: "Missed call → SMS", need: "Replied: “Tomorrow works!”", tone: "amp" },
] as const;

const pipeline = [
  { stage: "New", count: 12, w: "w-[85%]" },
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
    <div className="theme-dark relative mx-auto mt-16 max-w-6xl sm:mt-20" aria-label="Illustration of the WebAmp growth dashboard with sample data" role="img">
      {/* glow under the product */}
      <div aria-hidden className="absolute inset-x-10 top-10 bottom-0 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(13_139_255/0.35),transparent)] blur-3xl" />

      {/* Main dashboard window */}
      <div className="ring-gradient relative overflow-hidden rounded-2xl bg-surface-2 shadow-[0_40px_120px_-30px_rgb(10_20_40/0.28)] backdrop-blur-xl sm:rounded-3xl">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-tint-3" />
          <span className="size-2.5 rounded-full bg-tint-3" />
          <span className="size-2.5 rounded-full bg-tint-3" />
          <div className="mx-auto flex items-center gap-2 rounded-md bg-tint-2 px-3 py-1 font-mono text-[11px] text-fg-subtle">
            <Globe className="size-3" /> growth.yourbusiness.com
          </div>
          <span className="hidden rounded-md border border-dashed border-line-strong px-2 py-0.5 font-mono text-[10px] text-fg-subtle uppercase sm:inline">
            Sample data
          </span>
        </div>

        <div className="grid grid-cols-12">
          {/* sidebar */}
          <aside className="col-span-2 hidden border-r border-line p-3 md:block">
            {[
              [LayoutDashboard, "Overview"],
              [Inbox, "Leads"],
              [Users, "Contacts"],
              [CalendarCheck, "Bookings"],
              [Zap, "Automations"],
              [Star, "Reviews"],
              [ChartLine, "Reports"],
            ].map(([Icon, label], i) => {
              const I = Icon as typeof Inbox;
              return (
                <div
                  key={label as string}
                  className={cn(
                    "mb-1 flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px]",
                    i === 0 ? "bg-tint-2 text-fg" : "text-fg-subtle",
                  )}
                >
                  <I className="size-3.5" /> {label as string}
                </div>
              );
            })}
          </aside>

          {/* content */}
          <div className="col-span-12 p-4 sm:p-6 md:col-span-10">
            <div className="flex items-end justify-between">
              <div className="text-left">
                <p className="text-[11px] tracking-wider text-fg-subtle uppercase">This month <span className="ml-1 rounded border border-dashed border-line-strong px-1 normal-case sm:hidden">sample data</span></p>
                <p className="mt-1 text-lg font-semibold text-fg sm:text-xl">Growth overview</p>
              </div>
              <div className="hidden gap-1 rounded-lg bg-tint-2 p-1 text-[11px] sm:flex">
                {["7d", "30d", "90d"].map((r, i) => (
                  <span key={r} className={cn("rounded-md px-2.5 py-1", i === 1 ? "bg-tint-3 text-fg" : "text-fg-subtle")}>
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* KPIs */}
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                ["New leads", "48", "+12"],
                ["Avg. response", "38s", "auto"],
                ["Booked calls", "21", "+5"],
                ["New reviews", "14", "4.9★"],
              ].map(([k, v, d]) => (
                <div key={k} className="rounded-xl border border-line bg-tint p-3 text-left sm:p-4">
                  <p className="text-[11px] text-fg-subtle">{k}</p>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-xl font-semibold text-fg sm:text-2xl">{v}</span>
                    <span className="rounded bg-signal/10 px-1.5 py-0.5 text-[10px] font-medium text-signal">{d}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-3 lg:grid-cols-5">
              {/* chart */}
              <div className="rounded-xl border border-line bg-tint p-4 lg:col-span-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-fg-muted">Leads by week</span>
                  <span className="flex items-center gap-3 text-fg-subtle">
                    <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-amp-400" /> Leads</span>
                    <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-volt-400" /> Booked</span>
                  </span>
                </div>
                <svg viewBox="0 0 400 140" className="mt-3 h-32 w-full sm:h-40" preserveAspectRatio="none" aria-hidden>
                  <defs>
                    <linearGradient id="hv-a" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#36a9ff" stopOpacity="0.45" />
                      <stop offset="1" stopColor="#36a9ff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[35, 70, 105].map((y) => (
                    <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="white" strokeOpacity="0.05" />
                  ))}
                  <path d="M0 112 C40 104 60 96 90 98 S150 78 180 74 240 60 270 52 330 40 360 28 390 22 400 18 L400 140 L0 140Z" fill="url(#hv-a)" />
                  <path d="M0 112 C40 104 60 96 90 98 S150 78 180 74 240 60 270 52 330 40 360 28 390 22 400 18" fill="none" stroke="#36a9ff" strokeWidth="2.2" />
                  <path d="M0 126 C40 122 70 118 100 116 S160 106 190 104 250 92 280 88 340 76 370 70 L400 64" fill="none" stroke="#a78bfa" strokeWidth="1.8" strokeDasharray="4 4" />
                  <circle cx="360" cy="28" r="4" fill="#36a9ff" />
                  <circle cx="360" cy="28" r="9" fill="#36a9ff" fillOpacity="0.2" />
                </svg>
              </div>

              {/* pipeline */}
              <div className="hidden rounded-xl border border-line bg-tint p-4 text-left sm:block lg:col-span-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-fg-muted">Pipeline</span>
                  <Funnel className="size-3.5 text-fg-subtle" />
                </div>
                <div className="mt-4 space-y-3.5">
                  {pipeline.map((p) => (
                    <div key={p.stage}>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-fg-muted">{p.stage}</span>
                        <span className="text-fg">{p.count}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-tint-2">
                        <div className={cn("h-full rounded-full bg-gradient-to-r from-amp-500 to-volt-400", p.w)} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating: live lead notification */}
      <div className="absolute border border-line bg-surface-3 shadow-[0_20px_60px_-15px_rgb(10_20_40/0.28)] -top-12 -right-2 hidden w-72 animate-float rounded-2xl p-4 text-left shadow-2xl sm:block lg:-right-10">
        <div className="flex items-center gap-2 text-[11px] text-fg-subtle">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-signal" />
            <span className="relative size-2 rounded-full bg-signal" />
          </span>
          New lead · just now
          <Bell className="ml-auto size-3.5" />
        </div>
        <div key={active} data-wa="lead" className="mt-2.5 animate-fade-in">
          <p data-wa="lead-name" className="text-sm font-medium text-fg">{lead.name}</p>
          <p data-wa="lead-need" className="mt-0.5 text-[12px] text-fg-muted">{lead.need}</p>
          <p className="mt-2 inline-flex rounded-md bg-tint-2 px-2 py-0.5 text-[10.5px] text-fg-muted">via <span data-wa="lead-source" className="ml-1">{lead.source}</span></p>
        </div>
      </div>

      {/* Floating: AI auto-reply */}
      <div className="absolute border border-line bg-surface-3 shadow-[0_20px_60px_-15px_rgb(10_20_40/0.28)] top-1/3 -left-3 hidden w-64 animate-float rounded-2xl p-4 text-left shadow-2xl [animation-delay:-3s] md:block lg:-left-14">
        <div className="flex items-center gap-2 text-[11px] text-fg-subtle">
          <span className="flex size-6 items-center justify-center rounded-lg bg-gradient-to-br from-amp-400 to-volt-500">
            <Bot className="size-3.5 text-fg" />
          </span>
          AI assistant replied · 4s
        </div>
        <p className="mt-3 rounded-xl rounded-tl-sm bg-tint-2 px-3 py-2 text-[12px] leading-relaxed text-fg">
          Thanks for reaching out! I can get you on the schedule — does tomorrow at 9am or 2pm work better?
        </p>
      </div>

      {/* Floating: automation workflow */}
      <div className="absolute border border-line bg-surface-3 shadow-[0_20px_60px_-15px_rgb(10_20_40/0.28)] -bottom-10 left-1/2 hidden -translate-x-1/2 rounded-2xl px-4 py-3 shadow-2xl sm:flex lg:left-auto lg:-right-6 lg:translate-x-0">
        <ol className="flex items-center gap-2 text-[11px] text-fg-muted">
          {[
            [MessageSquare, "Lead in"],
            [Bot, "Qualify"],
            [CalendarCheck, "Book"],
            [Users, "CRM"],
          ].map(([Icon, label], i, arr) => {
            const I = Icon as typeof Bot;
            return (
              <li key={label as string} className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-lg border border-line bg-tint-2 px-2 py-1.5">
                  <I className="size-3.5 text-accent" /> {label as string}
                </span>
                {i < arr.length - 1 && (
                  <svg width="22" height="2" aria-hidden className="overflow-visible">
                    <line x1="0" y1="1" x2="22" y2="1" stroke="#36a9ff" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash" />
                  </svg>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
