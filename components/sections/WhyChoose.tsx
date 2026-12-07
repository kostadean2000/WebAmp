import { Gauge, Layers, Sparkles, Target, type LucideIcon } from "lucide-react";
import { advantages } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const icons: LucideIcon[] = [Target, Gauge, Layers, Sparkles];

export function WhyChoose() {
  return (
    <Section id="why-webamp" labelledBy="why-title" className="bg-surface-2">
      <SectionHeader id="why-title" eyebrow="Why WebAmp" title="A growth partner, not another software subscription" />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {advantages.map((a, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={a.title} delay={i * 60} className="h-full">
              <div className="card-surface h-full rounded-3xl p-6">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-fg">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
