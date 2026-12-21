import { industries, cta } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0 opacity-60" />
        <div className="absolute top-[-16rem] left-[10%] h-[40rem] w-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.13),transparent)] blur-2xl" />
        <div className="absolute top-32 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(49_197_244/0.12),transparent)] blur-2xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-tint px-4 py-1.5 text-[13px] text-fg-muted">
            <span className="size-1.5 rounded-full bg-amp-500 shadow-[0_0_10px_2px_rgb(13_139_255/0.5)]" aria-hidden />
            Google Business Profile · SEO · Websites · AI
          </p>
          <h1 id="hero-title" className="mt-7 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-fg sm:text-6xl xl:text-[4.1rem]">
            Get Found. Get More Customers. <span className="text-gradient">Grow Your Business.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl lg:mx-0">
            WebAmp helps local businesses dominate their online presence through Google Business Profile optimization, SEO, professional
            websites, and AI automation.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button href={cta.getStarted} size="lg" className="w-full sm:w-auto">
              Book Appointment
            </Button>
            <Button href={cta.services} variant="secondary" size="lg" className="w-full sm:w-auto">
              Explore Services
            </Button>
          </div>
        </div>
        <HeroVisual />
      </div>

      <div className="relative mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <p className="text-center text-sm text-fg-subtle">Built for local service businesses</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {industries.map((i) => (
            <li key={i} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-fg-muted">
              {i}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
