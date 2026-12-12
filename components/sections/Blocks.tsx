import type { LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Numbered steps with a connecting line (How it works / Our approach). */
export function Steps({
  id,
  eyebrow,
  title,
  steps,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  steps: { title: string; text: string }[];
  className?: string;
}) {
  return (
    <Section id={id} labelledBy={`${id}-title`} className={className}>
      <SectionHeader id={`${id}-title`} eyebrow={eyebrow} title={title} />
      <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
        <div aria-hidden className="absolute top-8 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-amp-400 via-volt-400 to-cyan-400 opacity-50 md:block" />
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 90} className="relative text-center">
            <span className="relative mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 font-mono text-lg font-semibold text-white shadow-[0_12px_30px_-10px_rgb(13_139_255/0.8)]">
              0{i + 1}
            </span>
            <h3 className="mt-5 text-xl font-semibold text-fg">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-fg-muted">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

/** Four short benefits with icons. */
export function Benefits({
  id,
  eyebrow,
  title,
  items,
  icons,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  items: { title: string; text: string }[];
  icons: LucideIcon[];
  className?: string;
}) {
  return (
    <Section id={id} labelledBy={`${id}-title`} className={cn("bg-surface-2", className)}>
      <SectionHeader id={`${id}-title`} eyebrow={eyebrow} title={title} />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((b, i) => {
          const Icon = icons[i];
          return (
            <Reveal as="li" key={b.title} delay={i * 60}>
              <div className="card-surface h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amp-500 to-volt-500 text-white">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-fg">{b.title}</h3>
                <p className="mt-1.5 text-sm text-fg-muted">{b.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
