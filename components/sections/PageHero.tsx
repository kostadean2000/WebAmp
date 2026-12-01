import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Section";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-12 sm:pt-44 sm:pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
        <div className="absolute top-[-16rem] left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(13_139_255/0.12),transparent)] blur-2xl" />
      </div>
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-fg sm:text-6xl">{title}</h1>
        {description && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">{description}</p>}
        {children}
      </div>
    </section>
  );
}
