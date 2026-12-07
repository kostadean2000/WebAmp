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
        eyebrow="Industries we help"
        title={
          <>
            Built for businesses that run on <span className="text-gradient">calls, quotes and appointments</span>
          </>
        }
        description="We know how local service businesses win work, so every system is set up around the way your customers actually buy."
      />

      <ul className="mt-16 flex flex-wrap justify-center gap-3">
        {industries.map((ind, i) => {
          const Icon = industryIcons[ind.icon];
          return (
            <Reveal as="li" key={ind.name} delay={(i % 4) * 50} className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
              <div className="group card-surface relative h-full overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amp-400/40">
                <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-amp-500/0 to-volt-500/0 transition-colors duration-500 group-hover:from-amp-500/8 group-hover:to-volt-500/5" />
                <span className="relative flex size-11 items-center justify-center rounded-xl bg-amp-500/10 text-accent">
                  <Icon aria-hidden className="size-5.5" strokeWidth={1.8} />
                </span>
                <h3 className="relative mt-4 font-semibold text-fg">{ind.name}</h3>
                <p className="relative mt-1 text-[13px] leading-snug text-fg-muted">{ind.note}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
        <p className="text-fg-muted">Run a different kind of local business? We can likely help.</p>
        <Button href={cta.contact} variant="secondary">
          Contact Us
        </Button>
      </Reveal>
    </Section>
  );
}
