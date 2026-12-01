import type { ReactNode } from "react";
import { PlaceholderBadge } from "@/components/ui/Section";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-40 pb-24 sm:px-8">
      <PlaceholderBadge>Template — have this reviewed by a qualified attorney before launch</PlaceholderBadge>
      <h1 className="mt-6 text-4xl font-semibold text-fg sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-fg-subtle">Last updated: [Date]</p>
      <div className="mt-10 space-y-8 leading-relaxed text-fg-muted [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-fg [&_li]:ml-5 [&_li]:list-disc [&_ul]:mt-3 [&_ul]:space-y-1.5 [&_p]:mt-3">
        {children}
      </div>
    </article>
  );
}
