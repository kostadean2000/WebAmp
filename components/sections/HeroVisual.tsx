import { Globe, MapPin, Navigation, Phone, Search, Star, TrendingUp, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/cn";

/* Illustration only: a generic local-search result, not real data and not a Google screenshot. */
const results = [
  { name: "Your Business", meta: "Plumber · Open now", rating: "4.9", reviews: "128", you: true },
  { name: "Another Plumbing Co.", meta: "Plumber · Closes 5 pm", rating: "4.2", reviews: "41" },
  { name: "Local Pipe Pros", meta: "Plumber · Open now", rating: "4.0", reviews: "19" },
];

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-3 fill-amber-400 text-amber-400" />
      ))}
    </span>
  );
}

export function HeroVisual() {
  return (
    <div
      className="theme-dark relative mx-auto w-full max-w-[600px] sm:pb-20 lg:max-w-none"
      role="img"
      aria-label="Illustration of a local map search where your business appears first with reviews, call, directions and website buttons"
    >
      <div aria-hidden className="absolute inset-x-6 top-6 bottom-24 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(13_139_255/0.35),transparent)] blur-3xl" />

      <div className="ring-gradient relative overflow-hidden rounded-3xl bg-surface-2 shadow-[0_40px_100px_-30px_rgb(10_20_40/0.45)]">
        {/* search bar */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-tint-2 px-4 py-2 text-sm text-fg">
            <Search className="size-4 text-fg-subtle" /> plumber near me
          </div>
          <span className="rounded-md border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[9.5px] text-fg-subtle uppercase">
            Illustration
          </span>
        </div>

        <div className="grid sm:grid-cols-[1fr_1.1fr]">
          {/* map */}
          <div className="relative h-56 overflow-hidden border-b border-line sm:h-auto sm:border-r sm:border-b-0">
            <svg viewBox="0 0 300 320" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <rect width="300" height="320" fill="#0f1420" />
              <path d="M-10 230 C60 210 120 250 190 220 S280 180 320 200 L320 320 L-10 320Z" fill="#12233a" />
              <circle cx="235" cy="70" r="38" fill="#11261f" />
              <g stroke="#1f2a3d" strokeWidth="10" fill="none" strokeLinecap="round">
                <path d="M-10 120 L320 90" />
                <path d="M90 -10 L120 330" />
                <path d="M200 -10 C190 120 230 200 210 330" />
              </g>
              <g stroke="#182133" strokeWidth="4" fill="none">
                <path d="M-10 60 L320 40" />
                <path d="M-10 180 L320 160" />
                <path d="M40 -10 L60 330" />
                <path d="M150 -10 L165 330" />
                <path d="M260 -10 L270 330" />
              </g>
              <g fill="#334155">
                <circle cx="60" cy="210" r="5" />
                <circle cx="255" cy="250" r="5" />
              </g>
            </svg>
            {/* your pin */}
            <div className="absolute top-[38%] left-[48%] -translate-x-1/2 -translate-y-full">
              <span className="absolute top-full left-1/2 -ml-3 -mt-2 size-6 animate-pulse-ring rounded-full bg-amp-400/50" />
              <span className="flex size-10 items-center justify-center rounded-full rounded-br-none bg-gradient-to-br from-amp-500 to-volt-500 text-white shadow-[0_8px_24px_-6px_rgb(13_139_255/0.9)] rotate-45">
                <MapPin className="size-5 -rotate-45" />
              </span>
            </div>
            <span className="absolute top-[6%] left-[52%] -translate-x-1/2 rounded-full bg-white sm:top-[16%] px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap text-ink-900 shadow-lg">
              Your Business
            </span>
            {[["22%", "70%"], ["74%", "64%"], ["30%", "26%"]].map(([l, t]) => (
              <span key={l + t} className="absolute flex size-5 -translate-x-1/2 -translate-y-full items-center justify-center rounded-full bg-slate-500 text-white" style={{ left: l, top: t }}>
                <MapPin className="size-3" />
              </span>
            ))}
          </div>

          {/* results */}
          <ul className="divide-y divide-line">
            {results.map((r) => (
              <li key={r.name} className={cn("p-4", r.you ? "bg-amp-500/10" : "opacity-60")}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-fg">
                      {r.name}
                      {r.you && <BadgeCheck className="size-4 text-cyan-300" />}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-fg-muted">
                      <span className="font-semibold text-fg">{r.rating}</span>
                      <Stars />
                      <span>({r.reviews})</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-fg-subtle">{r.meta}</p>
                  </div>
                  {r.you && <span className="rounded-md bg-gradient-to-r from-amp-500 to-volt-500 px-1.5 py-0.5 text-[10px] font-bold text-white">#1</span>}
                </div>
                {r.you && (
                  <div className="mt-3 flex gap-1.5">
                    {[
                      [Phone, "Call"],
                      [Navigation, "Directions"],
                      [Globe, "Website"],
                    ].map(([Icon, label]) => {
                      const I = Icon as typeof Phone;
                      return (
                        <span key={label as string} className="flex items-center gap-1 rounded-full border border-amp-400/40 bg-amp-500/15 px-2 py-1 text-[10.5px] font-medium text-cyan-200">
                          <I className="size-3" /> {label as string}
                        </span>
                      );
                    })}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* floating: profile insights */}
      <div className="absolute bottom-0 -left-4 hidden w-56 animate-float rounded-2xl border border-line bg-surface-3 p-4 shadow-[0_20px_50px_-15px_rgb(10_20_40/0.4)] sm:block xl:-left-12">
        <p className="flex items-center gap-1.5 text-[11px] text-fg-subtle">
          <TrendingUp className="size-3.5 text-signal" /> Profile views
        </p>
        <svg viewBox="0 0 120 36" className="mt-2 h-9 w-full" aria-hidden>
          <path d="M0 30 C15 28 25 26 40 22 S70 18 85 12 110 6 120 4" fill="none" stroke="#36a9ff" strokeWidth="2.2" />
          <path d="M0 30 C15 28 25 26 40 22 S70 18 85 12 110 6 120 4 L120 36 L0 36Z" fill="#36a9ff" fillOpacity="0.15" />
        </svg>
      </div>

      {/* floating: calls + profile complete */}
      <div className="absolute right-0 bottom-4 hidden flex-col items-end gap-2 sm:flex xl:-right-6">
        <span className="flex animate-float items-center gap-2 rounded-xl border border-line bg-surface-3 px-3 py-2 text-[11.5px] text-fg shadow-lg [animation-delay:-2s]">
          <Phone className="size-4 text-signal" /> New call from your profile
        </span>
        <span className="flex items-center gap-2 rounded-xl border border-line bg-surface-3 px-3 py-2 text-[11.5px] text-fg shadow-lg">
          <BadgeCheck className="size-4 text-cyan-300" /> Profile 100% complete
        </span>
      </div>
    </div>
  );
}
