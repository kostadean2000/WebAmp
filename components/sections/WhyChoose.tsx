import { Blocks, Bot, Gauge, Layers, MessagesSquare, Puzzle, TrendingUp, type LucideIcon } from "lucide-react";
import { advantages } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const icons: LucideIcon[] = [Layers, Bot, Gauge, MessagesSquare, Blocks, TrendingUp, Puzzle];

export function WhyChoose() {
  return (
    <Section id="why-webamp" labelledBy="why-title" className="bg-surface-2">
      <SectionHeader
        id="why-title"
        eyebrow="Why choose WebAmp"
        title="A growth partner, not just another software subscription"
        description="We set up, connect and manage the technology for you, then keep improving it as your business grows."
      />
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {advantages.map((a, i) => {
          const Icon = icons[i];
          const featured = i === 0;
          return (
            <Reveal key={a.title} delay={(i % 4) * 60} className={cn("h-full", featured && "sm:col-span-2")}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl p-6",
                  featured
                    ? "theme-dark ring-gradient relative overflow-hidden bg-surface-2 bg-gradient-to-br from-amp-600/30 via-surface-2 to-volt-500/20 p-7 sm:p-8"
                    : "card-surface",
                )}
              >
                {featured && (
                  <div aria-hidden className="absolute -right-24 -bottom-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(49_197_244/0.25),transparent)]" />
                )}
                <span
                  className={cn(
                    "relative flex items-center justify-center rounded-2xl",
                    featured ? "size-14 bg-gradient-to-br from-amp-500 to-volt-500 text-white" : "size-11 bg-amp-500/10 text-accent",
                  )}
                >
                  <Icon aria-hidden className={featured ? "size-6" : "size-5"} />
                </span>
                <h3 className={cn("relative font-semibold text-fg", featured ? "mt-auto pt-6 text-2xl sm:text-3xl" : "mt-5 text-lg")}>{a.title}</h3>
                <p className={cn("relative mt-2 leading-relaxed text-fg-muted", featured ? "max-w-md" : "text-sm")}>{a.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
