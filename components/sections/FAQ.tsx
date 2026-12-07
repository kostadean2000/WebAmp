import { Plus } from "lucide-react";
import { cta } from "@/lib/site";
import { Section, SectionHeader, PlaceholderBadge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

function Answer({ text }: { text: string }) {
  // Visually flag any [bracketed] placeholder copy so it can't ship by accident.
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <p className="pr-8 leading-relaxed text-fg-muted">
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <mark key={i} className="rounded bg-amber-300/15 px-1 text-warn">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </p>
  );
}

/** Accessible FAQ accordion built on native <details>/<summary>. */
export function FAQ({
  items,
  title = "Frequently asked questions",
  eyebrow = "FAQ",
  id = "faq",
}: {
  items: { q: string; a: string }[];
  title?: string;
  eyebrow?: string;
  id?: string;
}) {
  const hasPlaceholders = items.some((f) => f.a.includes("["));
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeader
            id={`${id}-title`}
            align="left"
            eyebrow={eyebrow}
            title={title}
            description={
              <>
                Have a question that isn&apos;t covered here?{" "}
                <a href={cta.contact} className="font-medium text-fg underline decoration-amp-400/60 underline-offset-4 hover:decoration-amp-400">
                  Contact us
                </a>
                .
              </>
            }
          />
          {hasPlaceholders && <PlaceholderBadge className="mt-6">Highlighted answers are policy placeholders</PlaceholderBadge>}
        </div>

        <Reveal>
          <div className="divide-y divide-line border-y border-line">
            {items.map((f) => (
              <details key={f.q} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-left text-[17px] font-medium text-fg transition-colors hover:text-accent">
                  <h3>{f.q}</h3>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:border-amp-400/50 group-open:bg-amp-500/15">
                    <Plus aria-hidden className="size-4" />
                  </span>
                </summary>
                <div className="animate-fade-in pb-6">
                  <Answer text={f.a} />
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
