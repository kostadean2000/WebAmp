import Image from "next/image";
import { cta } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTABand({
  title = "Ready to Take Your Business to the Next Level?",
  description = "Let's build a smarter system that helps your business attract, convert, and retain more customers.",
  primary = { label: "Let's Get Started", href: cta.contact },
  secondary,
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-title" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="theme-dark ring-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-surface-2 px-6 py-16 text-center sm:px-16 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
          <div className="absolute -top-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.45),transparent)] blur-2xl" />
          <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgb(49_197_244/0.22),transparent)] blur-2xl" />
          <div className="absolute right-0 -bottom-40 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.3),transparent)] blur-2xl" />
        </div>
        <div className="relative">
          <Image src="/webamp-mark.png" alt="" width={321} height={133} className="mx-auto w-16" />
          <h2 id="cta-title" className="mx-auto mt-7 max-w-3xl text-3xl font-semibold text-fg sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">{description}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={primary.href} size="lg" className="w-full sm:w-auto">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="secondary" size="lg" className="w-full sm:w-auto">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
