import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/site";
import { serviceIcons } from "@/components/ui/icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Home: four service cards. Google Business Profile is the featured, larger card. */
export function ServicesOverview() {
  return (
    <Section id="what-we-do" labelledBy="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="Services"
        title={
          <>
            Everything Your Business Needs to <span className="text-gradient">Grow Online.</span>
          </>
        }
      />
      <div className="mt-14 grid gap-4 md:grid-cols-[1.15fr_1fr]">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          const featured = i === 0;
          return (
            <Reveal key={s.slug} delay={i * 70} className={cn("h-full", featured && "md:row-span-3")}>
              <Link
                href={`/services#${s.slug}`}
                aria-label={`Learn more about ${s.name}`}
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1",
                  featured
                    ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-br from-amp-600/35 via-surface-2 to-volt-500/20 sm:p-9"
                    : "card-surface hover:border-amp-400/40 hover:shadow-[0_24px_60px_-30px_rgb(13_139_255/0.45)]",
                )}
              >
                {featured && (
                  <div aria-hidden className="absolute -right-20 -bottom-20 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(49_197_244/0.3),transparent)]" />
                )}
                <span
                  className={cn(
                    "relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white shadow-[0_10px_30px_-10px_rgb(13_139_255/0.8)]",
                    featured ? "size-14" : "size-12",
                  )}
                >
                  <Icon aria-hidden className={featured ? "size-7" : "size-5.5"} />
                </span>
                {featured && (
                  <span className="relative mt-6 w-fit rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-300 uppercase">
                    Core service
                  </span>
                )}
                <h3 className={cn("relative font-semibold text-fg", featured ? "mt-4 text-3xl" : "mt-6 text-xl")}>{s.name}</h3>
                <p className={cn("relative mt-2 leading-relaxed text-fg-muted", featured && "max-w-sm text-lg")}>{s.card}</p>
                {featured && (
                  <ul className="relative mt-6 grid gap-2.5 text-fg sm:grid-cols-2">
                    {s.features.slice(0, 6).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan-300" strokeWidth={2.5} /> {f}
                      </li>
                    ))}
                  </ul>
                )}
                {featured && <MiniProfile />}
                <span className="relative mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
                  Learn More
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/** Small decorative profile-completeness card inside the featured service. */
function MiniProfile() {
  const rows = ["Business info", "Categories", "Photos", "Services"];
  return (
    <div aria-hidden className="relative mt-8 max-w-sm rounded-2xl border border-line bg-tint p-4">
      <div className="flex items-center justify-between text-xs text-fg-muted">
        <span>Profile optimization</span>
        <span className="font-semibold text-signal">Complete</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-tint-2">
        <div className="h-full w-full rounded-full bg-gradient-to-r from-amp-400 via-volt-400 to-cyan-400" />
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-fg">
        {rows.map((r) => (
          <li key={r} className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-signal" /> {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
