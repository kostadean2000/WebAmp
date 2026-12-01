import { industries, cta } from "@/lib/site";
import { industryIcons } from "@/components/ui/icons";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Industries() {
  return (
    <Section id="industries" labelledBy="industries-title">
      <SectionHeader
        id="industries-title"
        eyebrow="Industries we serve"
        title={
          <>
            Built for businesses that want to spend less time chasing customers —{" "}
            <span className="text-gradient">and more time serving them.</span>
          </>
        }
      />

      <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {industries.map((ind, i) => {
          const Icon = industryIcons[ind.icon];
          return (
            <Reveal as="li" key={ind.name} delay={(i % 5) * 50}>
              <div className="group card-surface relative h-full overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amp-400/30">
                <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-amp-500/0 to-volt-500/0 transition-colors duration-500 group-hover:from-amp-500/10 group-hover:to-volt-500/5" />
                <Icon aria-hidden className="relative size-6 text-accent" strokeWidth={1.6} />
                <h3 className="relative mt-4 font-medium text-fg">{ind.name}</h3>
                <p className="relative mt-1 text-[13px] leading-snug text-fg-subtle">{ind.note}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
        <p className="text-fg-muted">Don&apos;t see your industry? If customers find you online, we can help.</p>
        <Button href={cta.assessment} variant="secondary">
          Find your growth opportunities
        </Button>
      </Reveal>
    </Section>
  );
}
