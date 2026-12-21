import type { Metadata } from "next";
import { CalendarCheck, CalendarClock, MailCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CalendarEmbed } from "@/components/CalendarEmbed";
import { cta } from "@/lib/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Book a Call — Make an Appointment",
  description: "Schedule an appointment to discuss how WebAmp services can best meet your business needs.",
  alternates: { canonical: "/book" },
  openGraph: { url: "/book", title: "Book a Call with WebAmp" },
};

const steps = [
  { icon: CalendarClock, text: "Pick a time" },
  { icon: MailCheck, text: "Get a confirmation" },
  { icon: CalendarCheck, text: "Meet with our team" },
];

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a Call"
        title={
          <>
            Make an <span className="text-gradient">Appointment.</span>
          </>
        }
        description="Fill out the form below to schedule an appointment and discuss how WebAmp services can best meet your business needs. Under additional information, please include your business type and which WebAmp services you are most interested in."
      >
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {steps.map((s) => (
            <li key={s.text} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-fg-muted shadow-sm">
              <s.icon aria-hidden className="size-4 text-accent" />
              {s.text}
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-label="Booking calendar" className="px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal className="mx-auto max-w-3xl">
          <div className="ring-gradient relative overflow-hidden rounded-[2rem] border border-line bg-surface p-2 shadow-[0_40px_100px_-50px_rgb(13_139_255/0.45)] sm:p-4">
            <CalendarEmbed />
          </div>
          <p className="mt-6 text-center text-sm text-fg-muted">
            Prefer to send a message instead?{" "}
            <a href={cta.contact} className="font-medium text-fg underline decoration-amp-400/60 underline-offset-4 hover:decoration-amp-400">
              Contact us
            </a>
          </p>
        </Reveal>
        <div className="mt-10 flex justify-center">
          <Button href={cta.services} variant="secondary">
            Explore Services
          </Button>
        </div>
      </section>
    </>
  );
}
