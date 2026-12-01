import { Check, X } from "lucide-react";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const rows: [string, string][] = [
  ["A static website that just sits there", "A high-converting website built to generate inquiries"],
  ["Leads lost in voicemail, inboxes and DMs", "Every lead captured automatically in one place"],
  ["Hours — or days — to respond", "Instant replies, even after hours"],
  ["Manual follow-ups that get forgotten", "Automated, personal follow-up sequences"],
  ["Five tools that don't talk to each other", "One connected system, managed for you"],
  ["No idea which marketing actually works", "Clear tracking from first click to booked job"],
  ["Reviews only when customers remember", "Review requests sent after every job"],
];

export function Comparison() {
  return (
    <Section id="why-webamp" labelledBy="why-title">
      <SectionHeader
        id="why-title"
        eyebrow="Why WebAmp"
        title="The difference between having a website and having a growth system"
        description="Customers don't wait. The business that responds first and follows up best usually wins the job."
      />

      <Reveal className="mt-16 grid gap-4 lg:grid-cols-2">
        <div className="card-surface rounded-3xl p-7 sm:p-9">
          <p className="text-sm font-medium tracking-wide text-fg-subtle uppercase">The typical setup</p>
          <h3 className="mt-2 text-2xl font-semibold text-fg-muted">Disconnected &amp; manual</h3>
          <ul className="mt-8 space-y-4">
            {rows.map(([before]) => (
              <li key={before} className="flex items-start gap-3 text-fg-muted">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-tint-2">
                  <X aria-hidden className="size-3 text-fg-subtle" strokeWidth={3} />
                </span>
                {before}
              </li>
            ))}
          </ul>
        </div>

        <div className="theme-dark ring-gradient relative overflow-hidden rounded-3xl bg-surface-2 bg-gradient-to-b from-amp-600/25 via-surface-2 to-surface-2 p-7 sm:p-9">
          <div aria-hidden className="absolute -top-32 -right-32 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.35),transparent)]" />
          <div className="relative flex items-center justify-between">
            <p className="text-sm font-medium tracking-wide text-accent uppercase">With WebAmp</p>
            <Image src="/webamp-mark.png" alt="" width={321} height={133} className="w-12" />
          </div>
          <h3 className="relative mt-2 text-2xl font-semibold text-fg">Connected &amp; automated</h3>
          <ul className="relative mt-8 space-y-4">
            {rows.map(([, after]) => (
              <li key={after} className="flex items-start gap-3 text-fg">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amp-500/25">
                  <Check aria-hidden className="size-3 text-accent" strokeWidth={3} />
                </span>
                {after}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
