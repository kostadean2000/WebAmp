import { Clock, Layers, MonitorSmartphone, ChartLine } from "lucide-react";
import { industries } from "@/lib/site";
import { industryIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  { icon: Clock, title: "Respond in seconds", text: "Automated replies reach new leads day or night — before they call the next business on the list." },
  { icon: MonitorSmartphone, title: "Mobile-first by default", text: "Most local customers find you on a phone. Every page is designed for thumbs first." },
  { icon: Layers, title: "One team, one system", text: "Website, CRM, automation, SEO and reviews — built to work together, managed by us." },
  { icon: ChartLine, title: "Plain-English reporting", text: "See where leads come from and what's working, without wading through jargon." },
];

export function TrustBar() {
  return (
    <section aria-label="Who WebAmp helps" className="relative border-y border-line bg-surface-2/60 py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-sm text-fg-subtle">
          Built for service and local businesses that live on calls, bookings and quotes
        </p>
      </div>

      <div className="mask-fade-x relative mt-7 overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...industries, ...industries].map((ind, i) => {
            const Icon = industryIcons[ind.icon];
            return (
              <span
                key={i}
                className="flex items-center gap-2 rounded-full border border-line bg-tint px-4 py-2 text-sm whitespace-nowrap text-fg-muted"
              >
                <Icon className="size-4 text-accent" />
                {ind.name}
              </span>
            );
          })}
        </div>
      </div>
      <p className="sr-only">Industries served: {industries.map((i) => i.name).join(", ")}.</p>

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-tint-2 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className="bg-surface p-6">
            <p.icon aria-hidden className="size-5 text-accent" />
            <h3 className="mt-4 text-[15px] font-semibold text-fg">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{p.text}</p>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}
