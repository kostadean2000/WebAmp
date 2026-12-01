import { Quote, Clock, TrendingUp, Users } from "lucide-react";
import { Section, SectionHeader, PlaceholderBadge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/**
 * CASE STUDIES — every value below is a placeholder.
 * Replace with documented, client-approved results only.
 */
const caseStudies = [
  { client: "[Client business name]", industry: "[Industry — e.g. HVAC]", problem: "[The challenge: e.g. outdated site, slow lead response]", solution: "[What WebAmp built and automated]" },
  { client: "[Client business name]", industry: "[Industry — e.g. Med Spa]", problem: "[The challenge]", solution: "[What WebAmp built and automated]" },
  { client: "[Client business name]", industry: "[Industry — e.g. Contractor]", problem: "[The challenge]", solution: "[What WebAmp built and automated]" },
];

/** TESTIMONIALS — placeholders. Use only genuine reviews, with the client's permission. */
const testimonials = [
  { quote: "[Replace with a genuine client testimonial describing the result they experienced working with WebAmp.]", name: "[Client name]", role: "[Title, Business]" },
  { quote: "[Replace with a genuine client testimonial — ideally specific about time saved, leads or bookings.]", name: "[Client name]", role: "[Title, Business]" },
  { quote: "[Replace with a genuine client testimonial about the experience of working with the WebAmp team.]", name: "[Client name]", role: "[Title, Business]" },
];

export function CaseStudies() {
  return (
    <Section id="results" labelledBy="results-title">
      <SectionHeader
        id="results-title"
        eyebrow="Results"
        title="Proof, not promises."
        description="Case studies with before-and-after details, leads generated and time saved will be published here as client projects are completed and approved."
      />
      <div className="mt-8 flex justify-center">
        <PlaceholderBadge>Case study placeholders — no results shown are real</PlaceholderBadge>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {caseStudies.map((c, i) => (
          <Reveal key={i} delay={i * 90}>
            <article className="card-surface group flex h-full flex-col overflow-hidden rounded-3xl">
              {/* before / after preview area */}
              <div className="relative grid aspect-[16/9] grid-cols-2 border-b border-line">
                <div className="flex flex-col items-center justify-center gap-1 border-r border-line bg-tint text-xs text-fg-subtle">
                  <span className="font-mono tracking-wide uppercase">Before</span>
                  <span>[Screenshot]</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-amp-500/10 to-volt-500/10 text-xs text-fg-muted">
                  <span className="font-mono tracking-wide text-accent uppercase">After</span>
                  <span>[Screenshot]</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-medium tracking-wide text-accent uppercase">{c.industry}</p>
                <h3 className="mt-2 text-lg font-semibold text-fg">{c.client}</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-fg-subtle">Problem</dt>
                    <dd className="text-fg-muted">{c.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-fg-subtle">Solution</dt>
                    <dd className="text-fg-muted">{c.solution}</dd>
                  </div>
                </dl>
                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5 text-center">
                  {[
                    [Users, "Leads"],
                    [TrendingUp, "Conversion"],
                    [Clock, "Time saved"],
                  ].map(([Icon, label]) => {
                    const I = Icon as typeof Users;
                    return (
                      <div key={label as string}>
                        <p className="flex items-center justify-center font-mono text-lg text-fg">[—]</p>
                        <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] text-fg-subtle">
                          <I aria-hidden className="size-3" /> {label as string}
                        </p>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-6 text-sm text-fg-subtle">Full case study coming soon</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  return (
    <Section id="testimonials" labelledBy="testimonials-title" className="pt-0 sm:pt-0">
      <SectionHeader id="testimonials-title" eyebrow="Testimonials" title="What our clients say" />
      <div className="mt-8 flex justify-center">
        <PlaceholderBadge>Example placeholders — not real customer reviews</PlaceholderBadge>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 90}>
            <figure className="glass relative flex h-full flex-col rounded-3xl p-7">
              <Quote aria-hidden className="size-7 text-accent/60" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-fg-muted italic">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span aria-hidden className="flex size-10 items-center justify-center rounded-full border border-dashed border-line-strong text-xs text-fg-subtle">
                  [ ]
                </span>
                <span>
                  <span className="block text-sm font-medium text-fg">{t.name}</span>
                  <span className="block text-xs text-fg-subtle">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
