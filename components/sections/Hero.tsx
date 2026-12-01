import { CalendarCheck, Check, Zap } from "lucide-react";
import { cta } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0 opacity-60" />
        <div className="absolute top-[-18rem] left-1/2 h-[42rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.13),transparent)] blur-2xl" />
        <div className="absolute top-40 right-[-12rem] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.10),transparent)] blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-line bg-tint px-4 py-1.5 text-[13px] text-fg-muted backdrop-blur">
            <Zap aria-hidden className="size-3.5 text-accent" fill="currentColor" />
            <span>
              Websites <span className="text-fg-subtle">·</span> AI automation <span className="text-fg-subtle">·</span> CRM{" "}
              <span className="text-fg-subtle">·</span> SEO <span className="text-fg-subtle">·</span> Reviews
            </span>
            <span className="hidden text-fg sm:inline">— one monthly plan</span>
          </p>

          <h1 id="hero-title" className="mt-7 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.6rem]">
            Your website shouldn&apos;t just look good.{" "}
            <span className="text-gradient">It should grow your business.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            WebAmp builds and runs the complete growth system for small businesses — a high-converting website, instant AI-assisted
            lead response, a CRM, local SEO and review automation — so more visitors become paying customers while you do the work you&apos;re
            best at.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={cta.audit} size="lg" className="w-full sm:w-auto">
              Get Your Free Growth Audit
            </Button>
            <Button href={cta.strategyCall} variant="secondary" size="lg" className="w-full sm:w-auto">
              <CalendarCheck aria-hidden className="size-4" />
              Book a Strategy Call
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-fg-muted">
            {["Free, no-obligation audit", "Built and managed for you", "One team, one monthly plan"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-4 text-signal" strokeWidth={2.5} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
