import type { Metadata } from "next";
import { BadgeCheck, Camera, Check, Clock, Globe, MapPin, Navigation, Phone, Star } from "lucide-react";
import { services, cta } from "@/lib/site";
import { serviceIcons } from "@/components/ui/icons";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Services — Google Business Profile, SEO, Website Design & AI Automation",
  description:
    "Google Business Profile setup and optimization, local SEO, website design and AI automation for local service businesses.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "WebAmp Services" },
};

export default function ServicesPage() {
  const [gbp, ...others] = services;
  const GbpIcon = serviceIcons[gbp.slug];
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Four services. <span className="text-gradient">One goal: more customers.</span>
          </>
        }
      >
        <nav aria-label="Jump to a service" className="mt-9 flex flex-wrap justify-center gap-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.slug];
            return (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-fg-muted shadow-sm transition-colors hover:border-amp-400/50 hover:text-fg"
              >
                <Icon aria-hidden className="size-4 text-accent" />
                {s.name}
              </a>
            );
          })}
        </nav>
      </PageHero>

      {/* Core service: Google Business Profile */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <section
            id={gbp.slug}
            aria-labelledby={`${gbp.slug}-title`}
            className="theme-dark ring-gradient relative scroll-mt-6 overflow-hidden rounded-[2rem] bg-surface-2 bg-gradient-to-br from-amp-600/30 via-surface-2 to-volt-500/20 p-7 sm:p-10 lg:p-14"
          >
            <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-30" />
            <div aria-hidden className="absolute -right-24 -bottom-24 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(49_197_244/0.25),transparent)]" />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white shadow-[0_10px_30px_-10px_rgb(13_139_255/0.8)]">
                    <GbpIcon aria-hidden className="size-7" />
                  </span>
                  <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-300 uppercase">
                    {gbp.name} · Core service
                  </span>
                </div>
                <h2 id={`${gbp.slug}-title`} className="mt-6 text-4xl font-semibold text-fg sm:text-5xl">
                  {gbp.headline}
                </h2>
                <p className="mt-4 max-w-lg text-lg text-fg-muted">{gbp.description}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {gbp.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-fg">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-cyan-300" strokeWidth={2.5} /> {f}
                    </li>
                  ))}
                </ul>
                <Button href={`/contact?service=${gbp.slug}`} size="lg" className="mt-10">
                  Get Started
                </Button>
              </div>
              <ProfileCard />
            </div>
          </section>
        </Reveal>
      </div>

      {/* Other services */}
      <div className="mx-auto mt-6 grid max-w-7xl gap-5 px-5 pb-8 sm:px-8 lg:grid-cols-3">
        {others.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          return (
            <Reveal key={s.slug} delay={i * 80} className="h-full">
              <section id={s.slug} aria-labelledby={`${s.slug}-title`} className="card-surface flex h-full scroll-mt-6 flex-col rounded-[2rem] p-7 sm:p-8">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white">
                  <Icon aria-hidden className="size-5.5" />
                </span>
                <p className="mt-6 text-xs font-semibold tracking-wide text-accent uppercase">{s.name}</p>
                <h2 id={`${s.slug}-title`} className="mt-2 text-2xl font-semibold text-fg">
                  {s.headline}
                </h2>
                <p className="mt-3 text-fg-muted">{s.description}</p>
                <ul className="mt-6 grid gap-2.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-fg">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.5} /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button href={`/contact?service=${s.slug}`} variant="secondary" className="w-full">
                    Get Started
                  </Button>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      <CTABand title="Let's Build a Better Online Presence for Your Business." primary={{ label: "Contact WebAmp", href: cta.contact }} />
    </>
  );
}

/** Illustration of an optimized business profile (not real data). */
function ProfileCard() {
  const checks = ["Categories", "Services", "Photos", "Hours", "Description", "Website"];
  return (
    <div role="img" aria-label="Illustration of a complete, optimized business profile" className="relative mx-auto w-full max-w-md">
      <div className="rounded-3xl border border-line bg-surface-3 p-6 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)]">
        <div className="grid grid-cols-3 gap-1.5" aria-hidden>
          <div className="col-span-2 row-span-2 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-amp-500/40 to-volt-500/30">
            <Camera className="size-6 text-white/70" />
          </div>
          <div className="h-[3.875rem] rounded-xl bg-gradient-to-br from-cyan-400/30 to-amp-500/20" />
          <div className="h-[3.875rem] rounded-xl bg-gradient-to-br from-volt-500/30 to-amp-500/20" />
        </div>
        <p className="mt-5 flex items-center gap-1.5 text-lg font-semibold text-fg">
          Your Business <BadgeCheck className="size-5 text-cyan-300" />
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-fg-muted">
          <span className="font-semibold text-fg">4.9</span>
          <span className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
            ))}
          </span>
          · Plumber
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-fg-muted">
          <Clock className="size-3.5 text-signal" /> Open now
          <MapPin className="ml-2 size-3.5" /> Serving your area
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            [Phone, "Call"],
            [Navigation, "Directions"],
            [Globe, "Website"],
          ].map(([I, l]) => {
            const Icon = I as typeof Phone;
            return (
              <span key={l as string} className="flex flex-col items-center gap-1 rounded-xl border border-line bg-tint py-2 text-[11px] text-cyan-200">
                <Icon className="size-4" /> {l as string}
              </span>
            );
          })}
        </div>
      </div>
      <div className="absolute -right-3 -bottom-20 w-52 animate-float rounded-2xl border border-line bg-surface-2 p-4 shadow-xl sm:-right-8">
        <p className="text-[11px] font-semibold tracking-wide text-fg-subtle uppercase">Optimized</p>
        <ul className="mt-2 grid grid-cols-2 gap-1.5 text-[11.5px] text-fg">
          {checks.map((c) => (
            <li key={c} className="flex items-center gap-1">
              <Check className="size-3.5 text-signal" strokeWidth={3} /> {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
