import { HardHat, Stethoscope } from "lucide-react";
import { markets, cta } from "@/lib/site";
import { industryIcons } from "@/components/ui/icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const groupIcons = { healthcare: Stethoscope, contractors: HardHat };

/** "Who we serve": the two high-ticket markets WebAmp focuses on. */
export function Industries() {
  return (
    <Section id="industries" labelledBy="industries-title">
      <SectionHeader
        id="industries-title"
        eyebrow="Who we serve"
        title={
          <>
            Built for <span className="text-gradient">high-ticket</span> businesses
          </>
        }
        description="When a single patient or job is worth thousands, every missed call matters."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {markets.map((m, i) => {
          const GroupIcon = groupIcons[m.id];
          const dark = i === 0;
          return (
            <Reveal key={m.id} delay={i * 90} className="h-full">
              <div
                className={cn(
                  "relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-9",
                  dark ? "theme-dark ring-gradient bg-surface-2 bg-gradient-to-br from-amp-600/30 via-surface-2 to-volt-500/15" : "card-surface",
                )}
              >
                <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(49_197_244/0.18),transparent)]" />
                <div className="relative flex items-center gap-4">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white shadow-[0_10px_30px_-10px_rgb(13_139_255/0.8)]">
                    <GroupIcon aria-hidden className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-fg">{m.name}</h3>
                    <p className="mt-1 text-fg-muted">{m.note}</p>
                  </div>
                </div>
                <ul className="relative mt-7 grid gap-3 sm:grid-cols-2">
                  {m.segments.map((seg) => {
                    const Icon = industryIcons[seg.icon];
                    return (
                      <li key={seg.name} className="rounded-2xl border border-line bg-tint p-5">
                        <Icon aria-hidden className="size-6 text-accent" strokeWidth={1.8} />
                        <p className="mt-3 font-semibold text-fg">{seg.name}</p>
                        <p className="mt-1 text-sm leading-snug text-fg-muted">{seg.detail}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <Button href={cta.contact} variant="secondary">
          Contact Us
        </Button>
      </Reveal>
    </Section>
  );
}
