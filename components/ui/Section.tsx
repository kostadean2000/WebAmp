import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 sm:py-28", className)}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-tint px-3 py-1 text-xs font-medium tracking-wide text-accent uppercase",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-amp-400 shadow-[0_0_10px_2px_rgb(54_169_255/0.7)]" aria-hidden />
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  id,
  align = "center",
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading
        id={id}
        className={cn(
          "mt-5 font-semibold text-fg",
          Heading === "h1" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-5xl",
        )}
      >
        {title}
      </Heading>
      {description && <p className="mt-5 text-lg leading-relaxed text-fg-muted">{description}</p>}
    </Reveal>
  );
}

/** Small label used to clearly flag content that must be replaced before launch. */
export function PlaceholderBadge({ children = "Placeholder", className }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-dashed border-amber-300/40 bg-amber-300/[0.06] px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-wide text-warn uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
