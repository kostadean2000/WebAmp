import Image from "next/image";
import { cta } from "@/lib/site";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export const beliefs = [
  { title: "Businesses deserve better infrastructure", text: "The tools big companies use to win customers shouldn't be out of reach for a ten-person team." },
  { title: "A website should earn its keep", text: "If it isn't bringing you calls, bookings and quotes, it's a brochure — not a business asset." },
  { title: "Technology should make life easier", text: "You shouldn't need to learn five apps. We set it up, connect it and run it with you." },
  { title: "Automation should remove busywork", text: "Follow-ups, reminders and review requests are perfect jobs for software — not for your evenings." },
  { title: "Beautiful and effective, not either/or", text: "Great design builds trust. Great strategy turns that trust into revenue. You deserve both." },
];

export function AboutIntro({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow>About WebAmp</Eyebrow>
          <H id="about-title" className="mt-5 text-3xl font-semibold text-fg sm:text-5xl">
            We amplify the businesses that keep communities running.
          </H>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-fg-muted">
            <p>
              Most small businesses aren&apos;t short on skill or work ethic. They&apos;re short on time — and stuck with a website someone
              built years ago, a phone that rings while they&apos;re on a job, and a pile of tools that never quite connected.
            </p>
            <p>
              WebAmp exists to fix that. We combine modern web design, automation and growth strategy into one managed system, then stay on as
              your partner to keep improving it. No disappearing after launch. No jargon. Just a clearer path from &ldquo;someone found
              you&rdquo; to &ldquo;someone paid you.&rdquo;
            </p>
            <p className="text-fg">
              Our mission: simplify business growth through smart technology, automation and digital experiences people actually enjoy using.
            </p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={cta.strategyCall}>Let&apos;s grow your business</Button>
            <Button href="/services" variant="secondary">
              See our services
            </Button>
          </div>
        </Reveal>

        <div className="relative">
          <div aria-hidden className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.18),transparent)] blur-2xl" />
          <ul className="space-y-3">
            {beliefs.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 70}>
                <div className="card-surface flex gap-5 rounded-2xl p-5 transition-colors hover:border-line-strong">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-fg">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">{b.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
          <Image src="/webamp-mark.png" alt="" width={321} height={133} className="absolute -right-4 -bottom-10 -z-10 w-48 opacity-[0.07]" />
        </div>
      </div>
    </Section>
  );
}
