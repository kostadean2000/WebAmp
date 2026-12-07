import { CalendarCheck, Check } from "lucide-react";
import { cta } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0 opacity-60" />
        <div className="absolute top-[-16rem] left-[10%] h-[40rem] w-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.13),transparent)] blur-2xl" />
        <div className="absolute top-32 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.12),transparent)] blur-2xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-tint px-4 py-1.5 text-[13px] text-fg-muted">
            <span className="size-1.5 rounded-full bg-amp-500 shadow-[0_0_10px_2px_rgb(13_139_255/0.5)]" aria-hidden />
            Websites, CRM, AI automation & reviews for local businesses
          </p>

          <h1
            id="hero-title"
            className="mt-7 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-fg sm:text-6xl xl:text-[4.25rem]"
          >
            Power Your Business Growth with <span className="text-gradient">Smarter Technology.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl lg:mx-0">
            WebAmp helps businesses attract more customers, capture more leads, automate operations, and grow with powerful websites,
            AI-driven solutions, and intelligent business systems.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button href={cta.services} size="lg" className="w-full sm:w-auto">
              Explore Our Services
            </Button>
            <Button href={cta.consultation} variant="secondary" size="lg" className="w-full sm:w-auto">
              <CalendarCheck aria-hidden className="size-4" />
              Book a Free Consultation
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-fg-muted lg:justify-start">
            {["Built for HVAC, plumbing, roofing, dental & more", "Set up and managed for you"].map((t) => (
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
